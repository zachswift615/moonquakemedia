// Only offer files confirmed by the public release feed. A Mac release and a
// Windows release can ship on different dates or use different naming conventions.
const repo = 'zachswift615/substansive-releases';
const api = 'https://api.github.com/repos/' + repo + '/releases';
const web = 'https://github.com/' + repo + '/releases';

module.exports = async function substansiveReleases() {
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'moonquakemedia-site' };
  if (process.env.GITHUB_TOKEN) headers.authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  async function read(path) {
    const response = await fetch(api + path, { headers });
    if (!response.ok) throw new Error('Substansive release lookup failed: HTTP ' + response.status);
    return response.json();
  }
  const [releases, latest] = await Promise.all([read('?per_page=100'), read('/latest')]);
  const all = releases
    .filter(r => !r.draft && !r.prerelease && r.published_at && /^v\d+\.\d+\.\d+$/.test(r.tag_name))
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
    .map(r => {
      const version = r.tag_name.slice(1);
      const base = web + '/download/' + r.tag_name + '/';
      const uploaded = name => (r.assets || []).find(a => a.name === name && a.state === 'uploaded' && a.size > 0);
      function installer(platform, stableName, suffix) {
        const asset = uploaded(stableName) || uploaded('Substansive-' + version + '-' + suffix);
        if (!asset) return null;
        const name = asset.name;
        // GitHub's latest tag can belong to the other platform. Keep historical
        // links fixed even when the main download uses a rolling URL.
        // A trial download must keep pointing to its labelled version while
        // the other platform moves to the free release.
        const isTrial = ['1.0.0', '1.0.1'].includes(version);
        const rolling = !isTrial && r.tag_name === latest.tag_name && name === stableName;
        return {
          platform, version, name, isTrial, url: base + name,
          downloadUrl: rolling ? web + '/latest/download/' + name : base + name,
          checksumUrl: uploaded(name + '.sha256') ? base + name + '.sha256' : null,
          size: (asset.size / 1e6).toFixed(1) + ' MB',
          checksum: /^sha256:[a-f0-9]{64}$/i.test(asset.digest) ? asset.digest.slice(7) : null,
        };
      }
      return {
        version,
        date: new Date(r.published_at).toLocaleDateString('en-US', {
          month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
        }),
        url: web + '/tag/' + r.tag_name,
        mac: installer('Mac', 'Substansive.dmg', 'Mac.dmg'),
        windows: installer('Windows', 'Substansive-Windows-Setup.exe', 'Windows.exe'),
      };
    }).filter(r => r.mac || r.windows);

  if (!all.length) throw new Error('Substansive has no public installers. Keeping the previous build.');
  return {
    all, latest: all[0], hasWindows: all.some(r => r.windows),
    downloads: ['mac', 'windows'].map(os => all.find(r => r[os])?.[os]).filter(Boolean),
  };
};
