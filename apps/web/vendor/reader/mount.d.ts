export const DEFAULT_LIMITS: { readonly maxCompressedBytes: number };
export type PackageEntries = ReadonlyMap<string, Uint8Array | Blob>;
export class ZipReadError extends Error {
  readonly code: 'NOT_A_ZIP' | 'TOO_MANY_ENTRIES' | 'PACKAGE_TOO_LARGE' | 'UNSAFE_ENTRY' | 'CORRUPT';
}
/** Prefer a Blob: stored audio and video are then parts of it, not copies. */
export function readPackageResponse(response: Response): Promise<Blob>;
export function readPackage(archive: Blob | ArrayBuffer): Promise<{ entries: PackageEntries; totalUncompressedBytes: number }>;
export function mount(frame: HTMLIFrameElement, input: { entries: PackageEntries; indexEntry: string; filename: string; bytes?: Blob | ArrayBuffer }, bridge?: string, onPage?: () => (data: unknown) => void): () => void;
