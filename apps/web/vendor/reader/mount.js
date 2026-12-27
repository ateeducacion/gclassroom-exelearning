import './exe-external-media-host.min.js';
import child from './exe-external-media-child.min.js?raw';
import { mountPackage } from './package-reader.min.js';

export { DEFAULT_LIMITS, readPackage, readPackageResponse, ZipReadError } from './package-reader.min.js';

export function mount(frame, input, bridge = '', onPage) {
  return mountPackage(frame, input, { child: child + '\n;' + bridge, onPage });
}
