export function mount(frame: HTMLIFrameElement, input: { entries: ReadonlyMap<string, Uint8Array>; indexEntry: string; filename: string; bytes?: ArrayBuffer }, bridge?: string): () => void;
