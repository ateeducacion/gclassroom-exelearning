import './exe-external-media-host.min.js';
import child from './exe-external-media-child.min.js?raw';
import { PREVIEW_SANDBOX, renderPackage } from './package-reader.min.js';

export { DEFAULT_LIMITS, readPackage, ZipReadError } from './package-reader.min.js';

export function mount(frame, input, bridge = '') {
  frame.setAttribute('sandbox', PREVIEW_SANDBOX);
  const media = window.exeExternalMediaHost.attach(frame, { inline: true, policy: { strict: true } });
  try {
    const dispose = renderPackage(frame, input, { root: '', child: child + '\n;' + bridge });
    return () => {
      dispose();
      media.detach();
      frame.remove();
    };
  } catch (error) {
    media.detach();
    frame.remove();
    throw error;
  }
}
