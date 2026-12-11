/**
 * import-blogs.mjs
 * ----------------------------------------------------------------------------
 * One-shot importer: client Webflow blog export -> Strapi `articles` collection.
 *
 * Input  : blog-export/blogs.json + blog-export/images/ (client handoff)
 * Output : published `article` entries (category=blog, type=news), upserted
 *          by slug so the script is safe to re-run in any environment.
 *
 * Mapping (article schema: cms/src/api/article/content-types/article/schema.json):
 *   name              -> title
 *   slug              -> slug (upsert key)
 *   summary           -> excerpt (+ seo.meta_description)
 *   mainImage         -> featured_image
 *   bigMainImage      -> hero_image (+ slug_hero_image), falls back to
 *                        backgroundImage, then mainImage
 *   bodyHtml          -> body (inline `images/...` srcs rewritten to uploaded
 *                        media URLs; Webflow embed boilerplate <link> tags
 *                        stripped — everything else verbatim, tables included)
 *   lastPublished     -> date (createdOn fallback)
 *   category          -> category="blog" (Webflow Software/Hardware/Business
 *                        kept in seo.keywords — article.category enum has no
 *                        matching values)
 *   author            -> NOT imported (article schema has no author field)
 *
 * Publishing: draft & publish is on, so every create/update is followed by
 * the v5 document-actions publish call (same pattern as
 * seed-developer-platform-rest.mjs), otherwise nothing renders in the UI.
 *
 * Reads STRAPI_URL / STRAPI_TOKEN from the repo-root .env; CLI flags override.
 * Run from anywhere:
 *   node cms/scripts/import-blogs.mjs [--dry-run] [--export <dir>]
 *        [--url <strapi>] [--token <tok>] [--only slug1,slug2]
 * ----------------------------------------------------------------------------
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// Parse root .env without printing secrets.
const env = Object.fromEntries(
  fs.readFileSync(path.join(root, '.env'), 'utf8')
    .split('\n')
    .filter((line) => /^[A-Z_]+=/.test(line))
    .map((line) => {
      const idx = line.indexOf('=');
      return [line.slice(0, idx), line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')];
    }),
);

// ---- CLI flags ------------------------------------------------------------
const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const DRY_RUN = argv.includes('--dry-run');
const EXPORT_DIR = flag('export') || '/Users/udayznanam/Downloads/blog-export';
const ONLY = flag('only') ? flag('only').split(',').map((s) => s.trim()).filter(Boolean) : null;

const STRAPI_URL = (
  flag('url') || process.env.STRAPI_URL || env.STRAPI_URL || env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1338'
).replace(/\/$/, '');
const TOKEN = flag('token') || process.env.STRAPI_TOKEN || env.STRAPI_TOKEN;
if (!TOKEN) {
  console.error('STRAPI_TOKEN missing (root .env or --token)');
  process.exit(1);
}
const headers = { Authorization: `Bearer ${TOKEN}` };
const jsonHeaders = { ...headers, 'Content-Type': 'application/json' };

// ---- helpers --------------------------------------------------------------
const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
};

function log(msg) { console.log(msg); }
function warn(msg) { console.warn(`  [warn] ${msg}`); }

/** Find an existing media file by exact name (idempotent re-runs). */
async function findMediaByName(name) {
  const res = await fetch(
    `${STRAPI_URL}/api/upload/files?filters[name][$eq]=${encodeURIComponent(name)}`,
    { headers },
  );
  if (!res.ok) throw new Error(`media lookup ${name} failed: ${res.status}`);
  const found = await res.json();
  return Array.isArray(found) && found.length > 0 ? found[0] : null;
}

/** Upload one export image; reuse an existing media row with the same name. */
async function ensureMedia(relPath) {
  const basename = path.basename(relPath);
  const absPath = path.join(EXPORT_DIR, relPath);
  if (!fs.existsSync(absPath)) {
    warn(`image missing on disk: ${relPath}`);
    return null;
  }
  const existing = await findMediaByName(basename);
  if (existing) {
    log(`  [reuse]  ${basename} (id ${existing.id})`);
    return existing;
  }
  const type = MIME[path.extname(basename).toLowerCase()] || 'application/octet-stream';
  const form = new FormData();
  form.append('fileInfo', JSON.stringify({ name: basename, alternativeText: basename }));
  form.append('files', new Blob([fs.readFileSync(absPath)], { type }), basename);
  const up = await fetch(`${STRAPI_URL}/api/upload`, { method: 'POST', headers, body: form });
  if (!up.ok) throw new Error(`upload ${basename} failed: ${up.status} ${await up.text()}`);
  const uploaded = await up.json();
  const file = Array.isArray(uploaded) ? uploaded[0] : uploaded;
  log(`  [upload] ${basename} (id ${file.id})`);
  return file;
}

/** Absolute URL for an upload response (prod Azure provider returns absolute). */
function mediaAbsoluteUrl(file) {
  if (!file?.url) return null;
  return file.url.startsWith('http') ? file.url : `${STRAPI_URL}${file.url}`;
}

/**
 * Rewrite body HTML: relative export image srcs -> uploaded media URLs.
 * Also strips Webflow-embed boilerplate <link> tags (external font
 * preconnect/stylesheet injection); all other markup is kept verbatim.
 */
function rewriteBody(bodyHtml, urlByRelPath) {
  let html = bodyHtml || '';
  html = html.replace(/<link\b[^>]*>/gi, '');
  html = html.replace(/(src=["'])(images\/[^"']+)(["'])/gi, (m, p1, rel, p3) => {
    const url = urlByRelPath[rel];
    if (!url) {
      // expected in dry-run (nothing uploaded, so no URLs exist yet)
      if (!DRY_RUN) warn(`unresolved body image: ${rel}`);
      return m;
    }
    return `${p1}${url}${p3}`;
  });
  return html;
}

const truncate = (s, max) => (s && s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s || '');

// ---- load export ----------------------------------------------------------
const blogsJsonPath = path.join(EXPORT_DIR, 'blogs.json');
if (!fs.existsSync(blogsJsonPath)) {
  console.error(`blogs.json not found at ${blogsJsonPath} (pass --export <dir>)`);
  process.exit(1);
}
const exportData = JSON.parse(fs.readFileSync(blogsJsonPath, 'utf8'));
let posts = Array.isArray(exportData.posts) ? exportData.posts : [];
if (ONLY) posts = posts.filter((p) => ONLY.includes(p.slug));
if (posts.length === 0) {
  console.error('no posts matched');
  process.exit(1);
}
log(`Importing ${posts.length} post(s) from ${EXPORT_DIR}`);
log(`Target Strapi: ${STRAPI_URL}${DRY_RUN ? '  (DRY RUN — no writes)' : ''}\n`);

// ---- pass 1: upload all referenced images ---------------------------------
const urlByRelPath = {};   // "images/x.jpg" -> absolute URL (for body HTML)
const idByRelPath = {};    // "images/x.jpg" -> media id (for article fields)

for (const p of posts) {
  const refs = [];
  const main = p.mainImage?.file;
  if (main) refs.push(main);
  const hero = p.bigMainImage?.file || p.backgroundImage?.file || main;
  if (hero && !refs.includes(hero)) refs.push(hero);
  if (p.authorImage?.file) refs.push(p.authorImage.file);
  const bodyImages = typeof p.bodyImages === 'string' ? JSON.parse(p.bodyImages || '[]') : (p.bodyImages || []);
  for (const bi of bodyImages) if (bi?.file && !refs.includes(bi.file)) refs.push(bi.file);
  // inline srcs in bodyHtml not covered by bodyImages
  for (const m of (p.bodyHtml || '').matchAll(/src=["'](images\/[^"']+)["']/gi)) {
    if (!refs.includes(m[1])) refs.push(m[1]);
  }
  p._imageRefs = refs;
  p._heroFile = hero;
  p._bodyImages = bodyImages;

  if (refs.length) log(`${p.slug} (${refs.length} image(s))`);
  for (const rel of refs) {
    if (idByRelPath[rel]) continue; // already handled (shared across posts)
    const file = DRY_RUN ? null : await ensureMedia(rel);
    if (file) {
      idByRelPath[rel] = file.id;
      urlByRelPath[rel] = mediaAbsoluteUrl(file);
    }
    if (DRY_RUN) {
      const basename = path.basename(rel);
      const existing = await findMediaByName(basename);
      if (existing) log(`  [reuse]  ${basename} (id ${existing.id})`);
      else log(`  [upload] ${basename} (dry run)`);
    }
  }
}

// ---- pass 2: upsert articles ----------------------------------------------
let created = 0, updated = 0, failed = 0;

async function findArticleBySlug(slug) {
  // status=draft returns documents regardless of publish state (published
  // docs also carry a draft version), so re-runs never duplicate entries.
  const res = await fetch(
    `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&status=draft`,
    { headers },
  );
  if (!res.ok) throw new Error(`article lookup ${slug} failed: ${res.status}`);
  const data = (await res.json()).data || [];
  return data.length > 0 ? data[0] : null;
}

for (const p of posts) {
  const mainFile = p.mainImage?.file ? idByRelPath[p.mainImage.file] : undefined;
  const heroFile = p._heroFile ? idByRelPath[p._heroFile] : undefined;
  const date = (p.lastPublished || p.createdOn || '').slice(0, 10) || undefined;
  const wfCategory = p.category || '';
  const body = rewriteBody(p.bodyHtml, urlByRelPath);

  const data = {
    title: p.name,
    slug: p.slug,
    type: 'news',
    category: 'blog',
    excerpt: p.summary || '',
    body,
    alt: p.mainImage?.alt || p.name,
    date,
    display_order: 0,
    ...(mainFile ? { featured_image: mainFile } : {}),
    ...(heroFile ? { hero_image: heroFile, slug_hero_image: heroFile } : {}),
    seo: {
      meta_title: truncate(p.name, 60),
      meta_description: truncate(p.summary, 160),
      keywords: wfCategory,
    },
  };

  if (DRY_RUN) {
    log(`[dry] ${p.slug}`);
    log(`      "${p.name}" | category=blog type=news date=${date} | body ${body.length} chars | ${p._imageRefs.length} img | seo.keywords="${wfCategory}"`);
    continue;
  }

  try {
    const existing = await findArticleBySlug(p.slug);
    // ?status=published makes the write publish the document directly
    // (v5 content API; the /actions/publish route is admin-API only).
    if (existing) {
      const put = await fetch(`${STRAPI_URL}/api/articles/${existing.documentId}?status=published`, {
        method: 'PUT', headers: jsonHeaders, body: JSON.stringify({ data }),
      });
      if (!put.ok) throw new Error(`update failed: ${put.status} ${await put.text()}`);
      updated += 1;
      log(`[update] ${p.slug} (documentId ${existing.documentId})`);
    } else {
      const post = await fetch(`${STRAPI_URL}/api/articles?status=published`, {
        method: 'POST', headers: jsonHeaders, body: JSON.stringify({ data }),
      });
      if (!post.ok) throw new Error(`create failed: ${post.status} ${await post.text()}`);
      const doc = (await post.json()).data;
      created += 1;
      log(`[create] ${p.slug} (documentId ${doc.documentId})`);
    }
    // Verify the published version is actually visible to the public API.
    const pubRes = await fetch(
      `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(p.slug)}`,
      { headers },
    );
    const pubData = pubRes.ok ? ((await pubRes.json()).data || []) : [];
    if (pubData.length === 0) warn(`${p.slug}: NOT visible via public API after write — check publish state`);
  } catch (err) {
    failed += 1;
    warn(`${p.slug}: ${err.message}`);
  }
}

log(`\nDone. created=${created} updated=${updated} failed=${failed}${DRY_RUN ? ' (dry run — nothing written)' : ''}`);
