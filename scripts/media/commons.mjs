// Shared helpers for Wikimedia Commons metadata (no image files are downloaded).
const UA = { 'User-Agent': 'SportiyaDataBot/1.0' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function api(host, params) {
  const url = `https://${host}/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params });
  for (let i = 0; i < 8; i++) {
    const res = await fetch(url, { headers: UA });
    const text = await res.text();
    try { await sleep(1500); return JSON.parse(text); } catch { await sleep(15000); }
  }
  throw new Error('API unavailable: ' + url);
}

const plain = (s = '') => s.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

const FREE = /^(cc0|public domain|pd\b|cc by(-sa)? \d)/i;

export function parse(page) {
  const ii = page?.imageinfo?.[0];
  if (!ii) return null;
  const m = ii.extmetadata ?? {};
  const license = plain(m.LicenseShortName?.value);
  return {
    title: page.title,
    description: plain(m.ImageDescription?.value),
    categories: plain(m.Categories?.value),
    mime: ii.mime,
    free: FREE.test(license) && !/\b(nc|nd)\b/i.test(license),
    item: {
      url: ii.thumburl,
      pageUrl: ii.descriptionurl,
      author: (plain(m.Artist?.value) || plain(m.Credit?.value) || 'Unknown author').replace(/^Unknown author Unknown author$/, 'Unknown author'),
      license,
      licenseUrl: (m.LicenseUrl?.value || '').replace(/^http:/, 'https:') || undefined,
    },
  };
}

export const INFO = { prop: 'imageinfo', iiprop: 'url|mime|extmetadata', iiurlwidth: '800' };

/** Look up Commons files by "File:..." title. Returns Map(requested title -> parsed). */
export async function files(titles) {
  const out = new Map();
  for (let i = 0; i < titles.length; i += 25) {
    const chunk = titles.slice(i, i + 25);
    const j = await api('commons.wikimedia.org', { ...INFO, titles: chunk.join('|') });
    const norm = new Map((j.query.normalized ?? []).map((n) => [n.to, n.from]));
    for (const p of j.query.pages) out.set(norm.get(p.title) ?? p.title, parse(p));
  }
  return out;
}
