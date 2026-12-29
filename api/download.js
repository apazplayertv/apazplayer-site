// Redirige directement vers l'installateur ou package le plus récent sur GitHub Releases.
import { resolveLatest } from './latest.js';

export const config = { runtime: 'edge' };

export default async function handler(request) {
  const url = new URL(request.url);
  const target = (url.searchParams.get('target') || '').toLowerCase();
  const latest = await resolveLatest();

  const map = {
    windows: latest.windows.setup,
    'windows-portable': latest.windows.portable,
    android: latest.android.apk,
    ps5: latest.ps5.zip,
    mac: latest.mac.dmg,
    'mac-zip': latest.mac.zip,
    linux: latest.linux.deb,
    'linux-appimage': latest.linux.appimage,
  };

  const destination = map[target];
  if (!destination) {
    return new Response('Unknown target', { status: 400 });
  }

  return new Response(null, {
    status: 302,
    headers: {
      location: destination,
      'cache-control': 'no-store, no-cache, must-revalidate',
    },
  });
}
