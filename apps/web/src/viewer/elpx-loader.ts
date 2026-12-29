import { DEFAULT_LIMITS, readPackage, readPackageResponse, ZipReadError, type PackageEntries } from '../../vendor/reader/mount.js';

export interface LoadedElpx {
  sessionId: string;
  indexPath: string;
  entries: PackageEntries;
  /** The original package, for the course's own download button. */
  bytes: Blob;
  /** Total uncompressed size in bytes, useful for diagnostics. */
  totalSize: number;
}

export interface LoadElpxOptions {
  /** Caller-provided session id; defaults to a random UUID. */
  sessionId?: string;
}

const READ_ERRORS: Record<ZipReadError['code'], string> = {
  NOT_A_ZIP: 'File does not start with a ZIP signature; not a valid .elpx package.',
  TOO_MANY_ENTRIES: 'The .elpx package has too many files to open here.',
  PACKAGE_TOO_LARGE: 'The .elpx package is too large to open here.',
  UNSAFE_ENTRY: 'The .elpx package contains a file with an invalid name.',
  CORRUPT: 'The .elpx package is damaged and cannot be read.',
};

export function checkPackageSize(size: number | undefined): void {
  if (size !== undefined && size > DEFAULT_LIMITS.maxCompressedBytes) throw new Error(READ_ERRORS.PACKAGE_TOO_LARGE);
}

function readError(error: unknown): never {
  throw error instanceof ZipReadError ? new Error(READ_ERRORS[error.code], { cause: error }) : error;
}

export function downloadPackage(response: Response): Promise<Blob> {
  return readPackageResponse(response).catch(readError);
}

/**
 * Top-level entrypoint for the viewer: takes the .elpx downloaded from Drive
 * and returns its entries plus the path to its index.html. Stored audio and
 * video are parts of the Blob, not copies.
 */
export async function loadElpx(bytes: Blob, options: LoadElpxOptions = {}): Promise<LoadedElpx> {
  const { entries, totalUncompressedBytes } = await readPackage(bytes).catch(readError);
  const indexPath = findIndexHtml(entries);
  if (!indexPath) {
    throw new Error('The .elpx package does not contain an index.html — cannot render.');
  }
  return {
    sessionId: options.sessionId ?? randomSessionId(),
    indexPath,
    entries,
    bytes,
    totalSize: totalUncompressedBytes,
  };
}

/** Resolve which entry serves as the root index.html. */
export function findIndexHtml(entries: PackageEntries): string | null {
  // Prefer top-level index.html.
  if (entries.has('index.html')) return 'index.html';
  // Some packages put it under a top folder; pick the shallowest index.html.
  let best: { path: string; depth: number } | null = null;
  for (const path of entries.keys()) {
    if (!path.toLowerCase().endsWith('/index.html')) continue;
    const depth = path.split('/').length;
    if (!best || depth < best.depth) best = { path, depth };
  }
  return best?.path ?? null;
}

function randomSessionId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `sess-${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
}
