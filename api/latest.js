// Résout dynamiquement les dernières versions Windows, Android et PS5 depuis GitHub Releases.
export const config = { runtime: 'edge' };

const REPO = 'apazplayertv/apazplayer';
const PS5_REPO = 'apazplayertv/apazplayer-ps5';
const DOWNLOAD_PREFIX = `https://github.com/${REPO}/releases/download/`;
const PS5_DOWNLOAD_PREFIX = `https://github.com/${PS5_REPO}/releases/download/`;

const FALLBACK = {
  windows: {
    version: '1.0.9',
    setup: `${DOWNLOAD_PREFIX}windows-v1.0.9/ApazPlayer-Setup-1.0.9-Windows-x64.exe`,
    portable: `${DOWNLOAD_PREFIX}windows-v1.0.9/ApazPlayer-Portable-1.0.9-Windows-x64.exe`,
  },
  android: {
    version: '1.0.8',
    apk: `${DOWNLOAD_PREFIX}android-v1.0.8/ApazPlayer-Android-TV-1.0.8.apk`,
  },
  ps5: {
    version: '1.0.16',
    zip: `${DOWNLOAD_PREFIX}ps5-v1.0.16/ApazPlayer-PS5-1.0.16-PPSA88127.zip`,
    pkg: `${DOWNLOAD_PREFIX}ps5-v1.0.14/ApazPlayer-PS5-1.0.14-PPSA88127.pkg`,
  },
  mac: {
    version: '0.9.5',
    dmg: `${DOWNLOAD_PREFIX}mac-v0.9.5/ApazPlayer-0.9.5-Mac-AppleSilicon.dmg`,
    zip: `${DOWNLOAD_PREFIX}mac-v0.9.5/ApazPlayer-0.9.5-Mac-AppleSilicon.zip`,
  },
};

function parseVersion(value) {
  const m = String(value || '').match(/(\d+)\.(\d+)\.(\d+)/);
  return m ? m.slice(1).map(Number) : null;
}

function isNewer(candidate, current) {
  const a = parseVersion(candidate);
  const b = parseVersion(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  return false;
}

function safeAssetUrl(assets, predicate, prefix = DOWNLOAD_PREFIX) {
  if (!Array.isArray(assets)) return null;
  const asset = assets.find(
    (a) =>
      a &&
      typeof a.name === 'string' &&
      typeof a.browser_download_url === 'string' &&
      a.browser_download_url.startsWith(prefix) &&
      predicate(a.name)
  );
  return asset ? asset.browser_download_url : null;
}

async function fetchReleases(repo, perPage) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=${perPage}`, {
      headers: {
        'User-Agent': 'apazplayer-site',
        Accept: 'application/vnd.github+json',
      },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function resolveLatest() {
  const result = {
    windows: { ...FALLBACK.windows },
    android: { ...FALLBACK.android },
    ps5: { ...FALLBACK.ps5 },
    mac: { ...FALLBACK.mac },
  };
  let bestWin = null;
  let bestAnd = null;
  let bestPs5 = null;
  let bestMac = null;

  try {
    const [releases, ps5Releases] = await Promise.all([
      fetchReleases(REPO, 20),
      fetchReleases(PS5_REPO, 10),
    ]);

    for (const rel of releases) {
      if (!rel || rel.draft || rel.prerelease) continue;
      const tag = String(rel.tag_name || '');
      const assets = rel.assets;

      let m = tag.match(/^windows-v(\d+\.\d+\.\d+)$/);
      if (m && (!bestWin || isNewer(m[1], bestWin))) {
        const setup = safeAssetUrl(assets, (n) => /^ApazPlayer-Setup-.*-Windows-x64\.exe$/i.test(n));
        const portable = safeAssetUrl(assets, (n) => /^ApazPlayer-Portable-.*-Windows-x64\.exe$/i.test(n));
        if (setup) {
          bestWin = m[1];
          result.windows = { version: m[1], setup, portable: portable || setup };
        }
        continue;
      }

      m = tag.match(/^android-v(\d+\.\d+\.\d+)$/);
      if (m && (!bestAnd || isNewer(m[1], bestAnd))) {
        const apk = safeAssetUrl(assets, (n) => /\.apk$/i.test(n));
        if (apk) {
          bestAnd = m[1];
          result.android = { version: m[1], apk };
        }
        continue;
      }

      m = tag.match(/^ps5-v(\d+\.\d+\.\d+)$/);
      if (m && (!bestPs5 || isNewer(m[1], bestPs5))) {
        const zip = safeAssetUrl(assets, (n) => /^ApazPlayer-PS5-.*\.zip$/i.test(n) && !/sources/i.test(n));
        const pkg = safeAssetUrl(assets, (n) => /\.pkg$/i.test(n));
        if (zip || pkg) {
          bestPs5 = m[1];
          result.ps5 = {
            version: m[1],
            zip: zip || FALLBACK.ps5.zip,
            pkg: pkg || FALLBACK.ps5.pkg,
          };
        }
        continue;
      }

      m = tag.match(/^mac-v(\d+\.\d+\.\d+)$/);
      if (m && (!bestMac || isNewer(m[1], bestMac))) {
        const dmg = safeAssetUrl(assets, (n) => /\.dmg$/i.test(n));
        const zip = safeAssetUrl(assets, (n) => /mac.*\.zip$/i.test(n));
        if (dmg || zip) {
          bestMac = m[1];
          result.mac = {
            version: m[1],
            dmg: dmg || FALLBACK.mac.dmg,
            zip: zip || FALLBACK.mac.zip,
          };
        }
      }
    }

    for (const rel of ps5Releases) {
      if (!rel || rel.draft || rel.prerelease) continue;
      const tag = String(rel.tag_name || '');
      const m = tag.match(/^v?(\d+\.\d+\.\d+)$/);
      if (m && (!bestPs5 || isNewer(m[1], bestPs5))) {
        const zip = safeAssetUrl(
          rel.assets,
          (n) => /^ApazPlayer-PS5-.*\.zip$/i.test(n) && !/sources/i.test(n),
          PS5_DOWNLOAD_PREFIX
        );
        const pkg = safeAssetUrl(rel.assets, (n) => /\.pkg$/i.test(n), PS5_DOWNLOAD_PREFIX);
        if (zip || pkg) {
          bestPs5 = m[1];
          result.ps5 = {
            version: m[1],
            zip: zip || result.ps5.zip,
            pkg: pkg || result.ps5.pkg,
          };
        }
      }
    }
  } catch {
    // Fallback to known latest versions.
  }
  return result;
}

export default async function handler() {
  const data = await resolveLatest();
  return new Response(JSON.stringify(data), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, s-maxage=300, stale-while-revalidate=3600',
    },
  });
}
