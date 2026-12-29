import { CLASSROOM_TEACHER_SCOPES, DRIVE_FILE_SCOPE, DRIVE_UPLOAD_FOLDER_NAME } from '../config';
import { parseClassroomContext, validateContext, ClassroomContextError } from '../classroom/context';
import { getTokenClient } from '../auth/google-token-client';
import { openElpxPicker } from '../drive/picker';
import { uploadElpxToDrive } from '../drive/upload';
import { extractDriveFileId, summarizeElpxFile } from '../drive/metadata';
import { getFileMetadata, downloadFile } from '../drive/drive-api';
import { attachCourse, courseTitle, type SelectedCourse } from '../classroom/attachment';
import { checkPackageSize, loadElpx } from '../viewer/elpx-loader';
import { renderElpx } from '../viewer/iframe-renderer';
import { StatusView, formActions, requireElement, escapeHtml } from '../ui/status';

export async function renderDiscovery(root: HTMLElement): Promise<void> {
  const ctx = parseClassroomContext(window.location.href);
  let validatedCtx;
  try {
    validatedCtx = validateContext(ctx, { required: ['courseId', 'itemId', 'itemType'] });
  } catch (error) {
    if (error instanceof ClassroomContextError) {
      root.innerHTML = `
        <main class="app-shell iframe">
          <h1>Discovery</h1>
          <p class="status" data-kind="error">Missing Classroom context: ${error.missing.join(', ')}.</p>
          <p>This page must be loaded inside Classroom's Attachment Discovery iframe.</p>
        </main>`;
      return;
    }
    throw error;
  }

  root.innerHTML = `
    <main class="app-shell iframe">
      <section class="toolbar">
        <div>
          <h1>Attach eXeLearning resource</h1>
          <p>Course <code>${escapeHtml(validatedCtx.courseId!)}</code> · Item <code>${escapeHtml(validatedCtx.itemId!)}</code> · ${escapeHtml(validatedCtx.itemType!)}</p>
        </div>
      </section>

      <section class="actions">
        <button id="signin" type="button">Sign in with Google</button>
        <button id="pick" type="button" class="secondary" disabled>Select from Drive</button>
        <label class="actions" style="margin:0;">
          <input id="upload" type="file" accept=".elpx" hidden>
          <button id="upload-btn" type="button" class="secondary" disabled>Upload .elpx</button>
        </label>
        <input id="paste-url" type="url" placeholder="Paste Drive file URL or fileId" disabled>
        <button id="paste-btn" type="button" class="secondary" disabled>Use URL</button>
      </section>

      <section class="panel">
        <h2>Selected resource</h2>
        <div id="summary">No file selected.</div>
        <label class="field">Title <input id="title" type="text" placeholder="Activity title"></label>
        <label class="field">Maximum points <input id="max-points" type="number" min="1" step="0.5" value="10"></label>
        <div class="actions" style="margin-top:0.5rem;">
          <button id="create" type="button" disabled>Create graded Classroom activity</button>
        </div>
      </section>

      <section class="panel">
        <h2>Preview</h2>
        <div id="preview-host"><p>Sign in and select a file to preview.</p></div>
      </section>

      <p id="status" class="status" role="status"></p>
    </main>
  `;

  const status = new StatusView(requireElement(root, '#status'));
  const summary = requireElement(root, '#summary');
  const titleInput = requireElement<HTMLInputElement>(root, '#title');
  const maxPointsInput = requireElement<HTMLInputElement>(root, '#max-points');
  const createBtn = requireElement<HTMLButtonElement>(root, '#create');
  const pickBtn = requireElement<HTMLButtonElement>(root, '#pick');
  const uploadInput = requireElement<HTMLInputElement>(root, '#upload');
  const uploadBtn = requireElement<HTMLButtonElement>(root, '#upload-btn');
  const pasteUrl = requireElement<HTMLInputElement>(root, '#paste-url');
  const pasteBtn = requireElement<HTMLButtonElement>(root, '#paste-btn');
  const previewHost = requireElement(root, '#preview-host');

  const tokenClient = getTokenClient({ scopes: [DRIVE_FILE_SCOPE, ...CLASSROOM_TEACHER_SCOPES] });
  const signIn = requireElement<HTMLButtonElement>(root, '#signin');
  let signedIn = false;
  let previousTitle = '';
  let selected: SelectedCourse | null = null;
  let lastRendered: Awaited<ReturnType<typeof renderElpx>> | undefined;

  const action = formActions(status, busy => {
    signIn.disabled = titleInput.disabled = maxPointsInput.disabled = busy;
    for (const control of [pickBtn, uploadBtn, uploadInput, pasteUrl, pasteBtn]) control.disabled = busy || !signedIn;
    createBtn.disabled = busy || !selected;
  });

  action(signIn, async () => {
    await tokenClient.getAccessToken({ interactive: true, hint: validatedCtx.loginHint ?? undefined });
    signedIn = true;
    status.set('Signed in. Select or upload an .elpx file.', 'success');
  });

  action(pickBtn, async () => {
    const accessToken = await tokenClient.getAccessToken();
    const picked = await openElpxPicker({ accessToken });
    if (!picked) { status.set('No file selected.', 'info'); return; }
    await preview(picked);
  });

  uploadBtn.addEventListener('click', () => uploadInput.click());
  action(uploadInput, async () => {
    const file = uploadInput.files?.[0];
    if (!file) return;
    uploadInput.value = '';
    await preview(file);
  });

  action(pasteBtn, async () => {
    const value = pasteUrl.value.trim();
    if (!value) { status.set('Paste a Drive URL or fileId first.', 'warn'); return; }
    await preview(extractDriveFileId(value));
  });

  action(createBtn, async () => {
    const current = selected;
    if (!current) return;
    const title = titleInput.value.trim() || current.name;
    const maxPoints = Number(maxPointsInput.value);
    if (!Number.isFinite(maxPoints) || maxPoints <= 0) {
      status.set('Maximum points must be a positive number.', 'error');
      return;
    }
    status.set('Creating Classroom add-on attachment…', 'info');
    const accessToken = await tokenClient.getAccessToken();

    selected = null;
    const id = await attachCourse({
      courseId: validatedCtx.courseId!,
      itemId: validatedCtx.itemId!,
      itemType: validatedCtx.itemType as 'COURSE_WORK' | 'COURSE_WORK_MATERIAL' | 'ANNOUNCEMENT',
    }, current, title, maxPoints, accessToken);
    status.set(`Attachment created (${id}). Close this dialog to return to Classroom.`, 'success');
  });

  async function preview(source: File | { fileId: string; resourceKey?: string } | null): Promise<void> {
    selected = null;
    if (titleInput.value === previousTitle) titleInput.value = '';
    summary.textContent = 'No file selected.';
    await lastRendered?.destroy();
    lastRendered = undefined;
    if (!source) throw new Error('Could not extract a Drive fileId from that input.');
    const accessToken = await tokenClient.getAccessToken();
    if (source instanceof File) {
      checkPackageSize(source.size);
      status.set(`Uploading ${source.name} to Drive…`, 'info');
      const uploaded = await uploadElpxToDrive({ accessToken, file: source, parentFolderName: DRIVE_UPLOAD_FOLDER_NAME });
      source = { fileId: uploaded.id, resourceKey: uploaded.resourceKey };
    }
    const { fileId, resourceKey } = source;
    status.set('Fetching Drive metadata…', 'info');
    const meta = await getFileMetadata(fileId, { accessToken, resourceKey });
    const elpx = summarizeElpxFile(meta);
    if (!elpx.isLikelyElpx) throw new Error(`Selected file is not a usable .elpx: ${elpx.rejectionReason}`);
    checkPackageSize(elpx.size);
    const blob = await downloadFile(fileId, { accessToken, resourceKey });
    const loaded = await loadElpx(blob);
    lastRendered = await renderElpx({ container: previewHost, loaded, scorm12: null, scorm2004: null });

    selected = { fileId, name: meta.name, resourceKey };
    previousTitle = courseTitle(meta.name);
    titleInput.value ||= previousTitle;
    summary.innerHTML = `
      <dl class="diagnostics">
        <div><dt>Name</dt><dd>${escapeHtml(meta.name)}</dd></div>
        <div><dt>File id</dt><dd><code>${escapeHtml(meta.id)}</code></dd></div>
        <div><dt>Size</dt><dd>${formatSize(elpx.size)}</dd></div>
        <div><dt>Modified</dt><dd>${escapeHtml(meta.modifiedTime ?? '—')}</dd></div>
      </dl>`;

    status.set('Preview ready.', 'success');
  }
}


function formatSize(bytes: number | undefined): string {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
