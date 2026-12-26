import { APP_BASE_URL, CLASSROOM_TEACHER_SCOPES, DRIVE_FILE_SCOPE } from '../config';
import { getTokenClient } from '../auth/google-token-client';
import { extractDriveFileId, summarizeElpxFile } from '../drive/metadata';
import { getFileMetadata } from '../drive/drive-api';
import { listMyCourses, createCourseWork } from '../classroom/api';
import { attachCourse, courseTitle, type SelectedCourse } from '../classroom/attachment';
import { checkPackageSize } from '../viewer/elpx-loader';
import { StatusView, formActions, requireElement, escapeHtml } from '../ui/status';

export async function renderPublish(root: HTMLElement): Promise<void> {
  const params = new URL(window.location.href).searchParams;
  const initialFileId = params.get('fileId') ?? '';

  root.innerHTML = `
    <main class="app-shell">
      <h1>Create Classroom assignment</h1>
      <p>Create a Google Classroom assignment from outside the Classroom UI. Used when you start from your Drive or this app.</p>
      <section class="actions">
        <button id="signin" type="button">Sign in</button>
      </section>
      <section class="panel">
        <h2>Source .elpx</h2>
        <label class="field">Drive fileId or URL <input id="file-input" type="text" value="${escapeHtml(initialFileId)}"></label>
        <button id="resolve" type="button" class="secondary" disabled>Resolve</button>
        <div id="file-info"></div>
      </section>
      <section class="panel">
        <h2>Course</h2>
        <label class="field">Class <select id="course-select" disabled></select></label>
        <label class="field">Title <input id="title" type="text" placeholder="Activity title"></label>
        <label class="field">Maximum points <input id="max-points" type="number" min="1" step="0.5" value="10"></label>
        <div class="actions" style="margin-top:0.5rem;">
          <button id="create-addon" type="button" disabled>Create as add-on activity</button>
          <button id="create-link" type="button" class="secondary" disabled>Create as link fallback</button>
        </div>
        <p style="font-size:0.85rem;color:var(--muted);margin-top:0.5rem;">
          Add-on attachments require the add-on to be installed for your domain. Use the link fallback if your domain has not allowlisted gclassroom-exelearning yet.
        </p>
      </section>
      <p id="status" class="status" role="status"></p>
    </main>`;

  const status = new StatusView(requireElement(root, '#status'));
  const fileInput = requireElement<HTMLInputElement>(root, '#file-input');
  const fileInfo = requireElement(root, '#file-info');
  const courseSelect = requireElement<HTMLSelectElement>(root, '#course-select');
  const titleInput = requireElement<HTMLInputElement>(root, '#title');
  const maxPointsInput = requireElement<HTMLInputElement>(root, '#max-points');
  const resolveBtn = requireElement<HTMLButtonElement>(root, '#resolve');
  const createAddOnBtn = requireElement<HTMLButtonElement>(root, '#create-addon');
  const createLinkBtn = requireElement<HTMLButtonElement>(root, '#create-link');

  const tokenClient = getTokenClient({ scopes: [DRIVE_FILE_SCOPE, ...CLASSROOM_TEACHER_SCOPES] });

  const signIn = requireElement<HTMLButtonElement>(root, '#signin');
  let signedIn = false;
  let previousTitle = '';
  let resolvedFile: SelectedCourse | null = null;
  const action = formActions(status, busy => {
    signIn.disabled = fileInput.disabled = titleInput.disabled = maxPointsInput.disabled = busy;
    courseSelect.disabled = busy || !courseSelect.options.length;
    resolveBtn.disabled = busy || !signedIn;
    createAddOnBtn.disabled = createLinkBtn.disabled = busy || !resolvedFile;
  });

  action(signIn, async () => {
    const accessToken = await tokenClient.getAccessToken({ interactive: true });
    const courses = await listMyCourses({ accessToken });
    courseSelect.innerHTML = courses.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}${c.section ? ` (${escapeHtml(c.section)})` : ''}</option>`).join('');
    signedIn = true;
    status.set(`Signed in. ${courses.length} class${courses.length === 1 ? '' : 'es'} loaded.`, 'success');
  });

  function clearFile() {
    if (titleInput.value === previousTitle) titleInput.value = '';
    resolvedFile = null;
    fileInfo.replaceChildren();
    createAddOnBtn.disabled = createLinkBtn.disabled = true;
  }
  fileInput.addEventListener('input', clearFile);

  action(resolveBtn, async () => {
    clearFile();
    const ref = extractDriveFileId(fileInput.value);
    if (!ref) throw new Error('Could not extract a Drive fileId.');
    const accessToken = await tokenClient.getAccessToken();
    const meta = await getFileMetadata(ref.fileId, { accessToken, resourceKey: ref.resourceKey });
    const summary = summarizeElpxFile(meta);
    if (!summary.isLikelyElpx) throw new Error(`Not a usable .elpx: ${summary.rejectionReason}`);
    checkPackageSize(summary.size);
    resolvedFile = { ...ref, name: meta.name };
    previousTitle = courseTitle(meta.name);
    titleInput.value ||= previousTitle;
    fileInfo.innerHTML = `<dl class="diagnostics"><div><dt>Name</dt><dd>${escapeHtml(meta.name)}</dd></div><div><dt>Size</dt><dd>${summary.size ?? '?'} B</dd></div></dl>`;
    status.set('File resolved.', 'success');
  });

  action(createAddOnBtn, () => publish(false));
  action(createLinkBtn, () => publish(true));

  async function publish(asLink: boolean) {
    const current = resolvedFile;
    if (!current) return;
    const courseId = courseSelect.value;
    const title = titleInput.value.trim() || courseTitle(current.name);
    const maxPoints = Number(maxPointsInput.value);
    if (!courseId || !Number.isFinite(maxPoints) || maxPoints <= 0) return;
    const accessToken = await tokenClient.getAccessToken();
    if (asLink) {
      const linkUrl = `${window.location.origin}${APP_BASE_URL}view?fileId=${encodeURIComponent(current.fileId)}`;
      await createCourseWork(
        {
          courseId,
          title,
          description: 'Opens the activity in gclassroom-exelearning. Automatic grading is NOT available in this fallback mode.',
          maxPoints,
          state: 'PUBLISHED',
          link: { url: linkUrl, title },
        },
        { accessToken },
      );
      status.set('Assignment created with link fallback. Automatic grade passback will not work in this mode.', 'warn');
      return;
    }

    const work = await createCourseWork({ courseId, title, maxPoints, state: 'PUBLISHED' }, { accessToken });
    resolvedFile = null;
    await attachCourse({ courseId, itemId: work.id, itemType: 'COURSE_WORK' }, current, title, maxPoints, accessToken);
    status.set('Created add-on activity. Open Classroom and grade as needed.', 'success');
  }
}
