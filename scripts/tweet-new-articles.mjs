// Announce newly published articles on X.
// Usage: node scripts/tweet-new-articles.mjs <beforeSha> <afterSha>
// An article counts as "new" when it was added in the range, or its `draft: true` was flipped to false.
// One tweet per slug (the ja version wins when both locales are new). DRY_RUN=1 prints instead of posting.
import { execFileSync } from 'node:child_process';
import { createHmac, randomBytes } from 'node:crypto';

const SITE = 'https://suiren91.dev';
const DIR = 'src/content/articles';
const [before, after] = process.argv.slice(2);
const dryRun = process.env.DRY_RUN === '1';

if (!after || !before || /^0+$/.test(before)) {
  console.log('No usable commit range; nothing to announce.');
  process.exit(0);
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const show = (sha, file) => {
  try {
    return git('show', `${sha}:${file}`);
  } catch {
    return null; // file did not exist at that commit
  }
};

function frontmatter(src) {
  const m = src?.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim().replace(/^(["'])(.*)\1$/, '$2');
  }
  return out;
}

const changed = git('diff', '--name-only', '--diff-filter=AM', before, after, '--', DIR)
  .split('\n')
  .filter((f) => /\.md$/.test(f));

const bySlug = new Map();
for (const file of changed) {
  const now = frontmatter(show(after, file));
  if (now.draft === 'true' || !now.title) continue;
  const prev = show(before, file);
  if (prev !== null && frontmatter(prev).draft !== 'true') continue; // already public before
  const [locale, ...rest] = file.slice(DIR.length + 1).replace(/\.md$/, '').split('/');
  const slug = rest.join('/');
  const url = `${SITE}${locale === 'ja' ? '' : `/${locale}`}/articles/${slug}/`;
  if (!bySlug.has(slug) || locale === 'ja') bySlug.set(slug, { title: now.title, url });
}

if (bySlug.size === 0) {
  console.log('No new articles.');
  process.exit(0);
}

// X's t.co wrapping counts every URL as 23 chars; leave room for the prefix and newline.
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

function authHeader(method, url) {
  const { X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_TOKEN_SECRET } = process.env;
  const oauth = {
    oauth_consumer_key: X_API_KEY,
    oauth_nonce: randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(Math.floor(Date.now() / 1000)),
    oauth_token: X_ACCESS_TOKEN,
    oauth_version: '1.0',
  };
  // The JSON body is not part of the signature base string, so only oauth_* params are signed.
  const params = Object.entries(oauth).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${enc(k)}=${enc(v)}`).join('&');
  const base = [method, enc(url), enc(params)].join('&');
  oauth.oauth_signature = createHmac('sha1', `${enc(X_API_SECRET)}&${enc(X_ACCESS_TOKEN_SECRET)}`).update(base).digest('base64');
  return 'OAuth ' + Object.entries(oauth).map(([k, v]) => `${enc(k)}="${enc(v)}"`).join(', ');
}

let failed = false;
for (const { title, url } of bySlug.values()) {
  const text = `📝 新しい記事を公開しました\n${clip(title, 200)}\n${url}`;
  if (dryRun) {
    console.log(`[dry-run]\n${text}\n`);
    continue;
  }
  const endpoint = 'https://api.x.com/2/tweets';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: authHeader('POST', endpoint), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (res.ok) console.log(`Tweeted: ${url}`);
  else {
    failed = true;
    console.error(`Failed (${res.status}) for ${url}: ${await res.text()}`);
  }
}
process.exit(failed ? 1 : 0);
