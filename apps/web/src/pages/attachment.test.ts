import { beforeEach, expect, it, vi } from 'vitest';
import { zipSync, strToU8 } from 'fflate';
import type { RenderElpxOptions } from '../viewer/iframe-renderer';
import { DEFAULT_LIMITS } from '../../vendor/reader/mount.js';
import { renderDiscovery } from './discovery';
import { renderPublish } from './publish';
import { renderView } from './view';

const api = vi.hoisted(() => ({
  download: vi.fn(), metadata: vi.fn(), create: vi.fn(), post: vi.fn(), upload: vi.fn(), work: vi.fn(),
}));
vi.mock('../auth/google-token-client', () => ({ getTokenClient: () => ({ getAccessToken: async () => 'test' }) }));
vi.mock('../drive/drive-api', () => ({ downloadFile: api.download, getFileMetadata: api.metadata }));
vi.mock('../drive/upload', () => ({ uploadElpxToDrive: api.upload }));
vi.mock('../classroom/api', () => ({
  createAddOnAttachment: api.create, createCourseWork: api.work, listMyCourses: async () => [{ id: 'course', name: 'Class' }],
}));
vi.mock('../api/backend-client', () => ({ postAttachment: api.post }));
vi.mock('../viewer/iframe-renderer', () => ({
  renderElpx: async ({ container, loaded }: RenderElpxOptions) => {
    container.textContent = new TextDecoder().decode(loaded.entries.get('index.html') as Uint8Array);
    return { destroy: () => container.replaceChildren() };
  },
}));

const first = 'A'.repeat(24);
const next = 'B'.repeat(24);
const limit = DEFAULT_LIMITS.maxCompressedBytes;
const button = (id: string) => document.getElementById(id) as HTMLButtonElement;
const input = (id: string) => document.getElementById(id) as HTMLInputElement;
const metadata = (id: string) => ({ id, mimeType: 'application/zip', name: id[0] + '.elpx', size: '222' });
const waitForError = () => vi.waitFor(() => expect(button('status').dataset.kind).toBe('error'));

beforeEach(() => {
  vi.resetAllMocks();
  api.metadata.mockImplementation(metadata);
  api.download.mockImplementation((id: string) => new Blob([
    new Uint8Array(zipSync({ 'index.html': strToU8('Page ' + id[0]) })),
  ]));
  api.create.mockResolvedValue({ id: 'test-attachment' });
  api.work.mockResolvedValue({ id: 'work' });
  window.history.replaceState(null, '', '/addon/discovery?courseId=course&itemId=work&itemType=COURSE_WORK');
  document.body.replaceChildren();
});

async function select(id: string) {
  input('paste-url').value = id;
  button('paste-btn').click();
  await vi.waitFor(() => expect(button('paste-btn').disabled).toBe(false));
}

async function discovery() {
  await renderDiscovery(document.body);
  button('signin').click();
  await vi.waitFor(() => expect(button('paste-btn').disabled).toBe(false));
  await select(first);
  expect(button('create').disabled).toBe(false);
  expect(button('preview-host').textContent).toBe('Page A');
}

it('removes the previous preview and cannot attach a rejected replacement', async () => {
  await discovery();
  api.download.mockResolvedValueOnce(new Blob(['not a zip']));
  await select(next);
  await waitForError();
  expect(button('create').disabled).toBe(true);
  expect(button('preview-host').textContent).toBe('');
  button('create').click();
  expect(api.create).not.toHaveBeenCalled();
});

it('keeps the preview failure visible after a successful upload', async () => {
  await discovery();
  api.upload.mockResolvedValueOnce({ id: next, name: 'B.elpx' });
  api.download.mockResolvedValueOnce(new Blob(['not a zip']));
  Object.defineProperty(input('upload'), 'files', { value: [new File(['test'], 'B.elpx')] });
  input('upload').dispatchEvent(new Event('change'));
  await waitForError();
  expect(api.download).toHaveBeenLastCalledWith(next, expect.anything());
  expect(button('create').disabled).toBe(true);
});

it('updates the default title on replacement while preserving a custom title', async () => {
  await discovery();
  await select(next);
  expect(input('title').value).toBe('B');
  input('title').value = 'Custom';
  await select(first);
  expect(input('title').value).toBe('Custom');
});

it.each([String(limit), undefined])('reads a Drive file of declared size %s', async size => {
  api.metadata.mockResolvedValueOnce({ ...metadata(first), size });
  await discovery();
  expect(api.download).toHaveBeenCalledTimes(1);
});

it('rejects oversized Drive files and local uploads before transferring them', async () => {
  await discovery();
  api.metadata.mockResolvedValueOnce({ ...metadata(next), size: String(limit + 1) });
  await select(next);
  await waitForError();
  expect(api.download).toHaveBeenCalledTimes(1);
  await select(first);
  const file = new File([], 'B.elpx');
  Object.defineProperty(file, 'size', { value: limit + 1 });
  Object.defineProperty(input('upload'), 'files', { value: [file] });
  input('upload').dispatchEvent(new Event('change'));
  await waitForError();
  expect(api.upload).not.toHaveBeenCalled();
  expect(button('create').disabled).toBe(true);
});

async function resolveCourse() {
  await renderPublish(document.body);
  button('signin').click();
  await vi.waitFor(() => expect(button('resolve').disabled).toBe(false));
  input('file-input').value = first;
  button('resolve').click();
  await vi.waitFor(() => expect(button('create-addon').disabled).toBe(false));
}

it('invalidates both publish buttons if the next file is too large', async () => {
  await resolveCourse();
  api.metadata.mockResolvedValueOnce({ ...metadata(next), size: String(limit + 1) });
  input('file-input').value = next;
  button('resolve').click();
  await waitForError();
  expect(button('create-addon').disabled).toBe(true);
  expect(button('create-link').disabled).toBe(true);
  expect(button('file-info').textContent).toBe('');
});

it('creates only the link assignment for the resolved file when requested', async () => {
  await resolveCourse();
  input('title').value = 'Custom';
  button('create-link').click();
  button('create-addon').click();
  await vi.waitFor(() => expect(api.work).toHaveBeenCalledTimes(1));
  expect(api.work.mock.calls[0]![0]).toMatchObject({
    title: 'Custom',
    link: { title: 'Custom', url: expect.stringContaining('fileId=' + first) },
  });
  expect(api.create).not.toHaveBeenCalled();
});

it.each(['discovery', 'publish'])('publishes the selected file only once in %s', async page => {
  const publish = page === 'publish';
  if (publish) await resolveCourse();
  else await discovery();
  const create = button(publish ? 'create-addon' : 'create');
  const replace = button(publish ? 'resolve' : 'paste-btn');
  let resolve!: (value: { id: string }) => void;
  api.create.mockReturnValue(new Promise(done => { resolve = done; }));
  create.click();
  create.click();
  await vi.waitFor(() => expect(api.create).toHaveBeenCalledTimes(1));
  expect(replace.disabled).toBe(true);
  input(publish ? 'file-input' : 'paste-url').value = next;
  replace.click();
  resolve({ id: 'test-attachment' });
  await vi.waitFor(() => expect(api.post).toHaveBeenCalledTimes(1));
  const uri = api.create.mock.calls[0]![0].body.studentViewUri.uri;
  expect(new URL(uri).searchParams.get('attachmentRef')).toBe('course:work:' + first);
  expect(api.post.mock.calls[0]![0]).toMatchObject({ driveFileId: first, title: 'A' });
  expect(api.metadata).toHaveBeenCalledTimes(1);
});

it('reports a partial save without inviting a duplicate submission', async () => {
  await discovery();
  api.post.mockRejectedValueOnce(new Error('Offline'));
  button('create').click();
  await waitForError();
  expect(button('status').textContent).toContain('test-attachment');
  expect(button('create').disabled).toBe(true);
});

it('shows a Drive file name as plain text in the standalone viewer', async () => {
  const name = 'Unit <b>One</b>.elpx';
  api.metadata.mockResolvedValueOnce({ ...metadata(first), name });
  window.history.replaceState(null, '', '/view?fileId=' + first);
  await renderView(document.body);
  button('signin').click();
  await vi.waitFor(() => expect(button('preview-host').textContent).toBe('Page A'));
  expect(button('source-info').textContent).toContain(name);
});
