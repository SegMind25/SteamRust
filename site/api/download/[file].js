// Direct downloads from the website: /download/<file> (see vercel.json)
// starts the file straight away, without sending visitors to GitHub.
//
// It looks the file up in the "continuous" GitHub release and redirects the
// browser to the file itself. For a private repository, set GITHUB_TOKEN in
// the Vercel project (a fine-grained token with read-only "Contents" access
// to this repository); for a public one no token is needed.
const REPO = 'SegMind25/SteamRust';
const TAG = 'continuous';
const FILES = new Set([
  'RustSteam-Setup.exe',
  'RustSteam-portable.zip',
  'RustSteam-x86_64.AppImage',
  'RustSteam-x86_64.flatpak',
  'RustSteam-Linux-x86_64.tar.gz',
  'ruststeam_amd64.deb',
  'ruststeam.x86_64.rpm',
  'ruststeam-bin-x86_64.pkg.tar.zst',
  'SHA256SUMS.txt',
]);

function page(res, status, title, text) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · RustSteam</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#1A1C2C;color:#F4F4F4;font:16px/1.5 system-ui,sans-serif;text-align:center">
<div style="max-width:32rem;padding:2rem;border:2px solid #566C86;box-shadow:6px 6px 0 #000;background:#262B44">
<h1 style="margin:0 0 .5rem;color:#EF7D57;font-size:1.4rem">${title}</h1><p style="color:#94B0C2">${text}</p>
<p><a href="/" style="color:#FFCD75">Back to RustSteam</a></p></div></body>`);
}

module.exports = async (req, res) => {
  const file = String(req.query.file || '');
  if (!FILES.has(file)) return page(res, 404, 'Unknown download', 'There is no RustSteam download with that name.');

  const token = process.env.GITHUB_TOKEN;
  const headers = { 'User-Agent': 'ruststeam-website', Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const rel = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/${TAG}`, { headers });
    if (!rel.ok) return page(res, 503, 'No build yet', 'The newest build is not available right now. Please try again in a few minutes.');
    const asset = (await rel.json()).assets.find(a => a.name === file);
    if (!asset) return page(res, 404, 'Not in this build', `${file} is not part of the newest build. Please try again in a few minutes.`);

    let location = asset.browser_download_url;
    if (token) {
      // Private repository: ask GitHub for a short-lived signed link to the file.
      const r = await fetch(asset.url, { headers: { ...headers, Accept: 'application/octet-stream' }, redirect: 'manual' });
      location = r.headers.get('location');
      if (!location) return page(res, 502, 'Download failed', 'GitHub did not hand out the file. Please try again.');
    }
    res.statusCode = 302;
    res.setHeader('Location', location);
    res.setHeader('Cache-Control', 'no-store');
    res.end();
  } catch {
    page(res, 502, 'Download failed', 'Could not reach GitHub. Please try again.');
  }
};
