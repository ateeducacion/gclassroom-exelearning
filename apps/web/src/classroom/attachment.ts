import { APP_BASE_URL } from '../config';
import { postAttachment } from '../api/backend-client';
import { createAddOnAttachment, type AddOnAttachmentInput } from './api';

export interface SelectedCourse {
  fileId: string;
  resourceKey?: string;
  name: string;
}

export function courseTitle(name: string): string {
  return name.replace(/\.elpx$/i, '') || name;
}

// Use the same selection for the Classroom URLs and the server's Drive mapping.
export async function attachCourse(
  context: Omit<AddOnAttachmentInput, 'body'>,
  file: SelectedCourse,
  title: string,
  maxPoints: number,
  accessToken: string,
): Promise<string> {
  const ref = encodeURIComponent(`${context.courseId}:${context.itemId}:${file.fileId}`);
  const view = (page: string) => ({ uri: `${window.location.origin}${APP_BASE_URL}addon/${page}?attachmentRef=${ref}` });
  const attachment = await createAddOnAttachment({
    ...context,
    body: {
      title, maxPoints,
      teacherViewUri: view('teacher'),
      studentViewUri: view('student'),
      studentWorkReviewUri: view('review'),
    },
  }, { accessToken });

  try {
    await postAttachment({
      ...context,
      attachmentId: attachment.id,
      driveFileId: file.fileId,
      driveResourceKey: file.resourceKey,
      title, maxPoints,
      gradingMode: 'review',
    }, accessToken);
  } catch (cause) {
    throw new Error(`Classroom created attachment ${attachment.id}, but its course details could not be saved. Check Classroom before retrying.`, { cause });
  }
  return attachment.id;
}
