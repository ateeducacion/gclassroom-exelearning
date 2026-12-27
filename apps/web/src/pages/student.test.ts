import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Scorm2004Api } from '../scorm/scorm2004';
import { renderStudent } from './student';

const api = vi.hoisted(() => ({ post: vi.fn(), submit: vi.fn(), render: vi.fn() }));
vi.mock('../auth/google-token-client', () => ({ getTokenClient: () => ({ getAccessToken: async () => 'test' }) }));
vi.mock('../drive/drive-api', () => ({ downloadFile: async () => new Blob() }));
vi.mock('../viewer/elpx-loader', () => ({ loadElpx: async () => ({}) }));
vi.mock('../viewer/iframe-renderer', () => ({ renderElpx: api.render }));
vi.mock('../api/backend-client', () => ({
  getAttachment: async () => ({ attachmentId: 'item', driveFileId: 'file', maxPoints: 10 }),
  postAttempt: api.post,
  submitAttempt: api.submit,
}));

let scorm: Scorm2004Api;
let submit: HTMLButtonElement;
beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetAllMocks();
  api.post.mockResolvedValue({ attemptId: 'saved' });
  api.submit.mockResolvedValue({ gradeSyncState: 'synced' });
  window.history.replaceState(null, '', '/student?submissionId=s&attachmentId=item');
  await renderStudent(document.body);
  scorm = api.render.mock.calls[0]![0].scorm2004;
  submit = document.querySelector<HTMLButtonElement>('#submit')!;
  scorm.Initialize('');
  scorm.SetValue('cmi.completion_status', 'completed');
  scorm.SetValue('cmi.score.scaled', '0.3');
});
afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

it('does not deliver the old score after a failed write and retries the latest snapshot', async () => {
  await vi.advanceTimersByTimeAsync(30000);
  scorm.SetValue('cmi.score.scaled', '0.8');
  api.post.mockRejectedValueOnce(new Error('Offline'));
  submit.click();
  await vi.advanceTimersByTimeAsync(0);
  expect(api.submit).not.toHaveBeenCalled();
  expect(submit.disabled).toBe(false);
  expect(document.querySelector('#status')?.textContent).toContain('Offline');
  submit.click();
  await vi.advanceTimersByTimeAsync(0);
  expect(api.post.mock.calls.map(([r]) => r.clientNormalizedScore.pointsEarned)).toEqual([3, 8, 8]);
  expect(api.submit).toHaveBeenCalledExactlyOnceWith('saved', 'test');
});

it('waits for autosave and the newer revision before submitting once', async () => {
  let release!: () => void;
  api.post.mockImplementationOnce(() => new Promise(resolve => {
    release = () => resolve({ attemptId: 'saved' });
  }));
  await vi.advanceTimersByTimeAsync(30000);
  submit.click();
  scorm.SetValue('cmi.score.scaled', '0.8');
  expect(submit.disabled).toBe(true);
  await vi.advanceTimersByTimeAsync(30000);
  expect(api.post).toHaveBeenCalledTimes(1);
  expect(api.submit).not.toHaveBeenCalled();
  release();
  await vi.advanceTimersByTimeAsync(0);
  expect(api.post.mock.calls.map(([r]) => r.clientNormalizedScore.pointsEarned)).toEqual([3, 8]);
  expect(api.post.mock.calls[1]![0].attemptId).toBe('saved');
  expect(api.submit).toHaveBeenCalledExactlyOnceWith('saved', 'test');
});

it('keeps unsaved data for the next autosave and retries a failed submission without rewriting it', async () => {
  api.post.mockRejectedValueOnce(new Error('Offline'));
  await vi.advanceTimersByTimeAsync(30000);
  expect(document.querySelector('#status')?.textContent).toContain('Autosave failed');
  await vi.advanceTimersByTimeAsync(30000);
  api.submit.mockRejectedValueOnce(new Error('Busy'));
  submit.click();
  await vi.advanceTimersByTimeAsync(0);
  expect(submit.disabled).toBe(false);
  submit.click();
  await vi.advanceTimersByTimeAsync(0);
  expect(api.post).toHaveBeenCalledTimes(2);
  expect(api.submit).toHaveBeenCalledTimes(2);
});
