/**
 * fix-conversion-audit.mjs
 * ----------------------------------------------------------------------------
 * CMS data fixes for the client conversion audit. All three fixes are data
 * changes on the `application-pages`, `contact-page` and `products-page`
 * content types — no code involved:
 *
 *   1. application-pages seo.meta_title — every vertical entry carries the
 *      copy-pasted "Wearables | Ambient Scientific"; each vertical gets its
 *      own title (analytics attribution reads <title>).
 *   2. contact-page form — trim each track to 4 fields (First Name,
 *      Corporate Email, Company Name + the "How can we help?" textarea),
 *      dropping Last Name, Job Title, Phone Number.
 *   3. products-page dead CTAs — hero "Download Product Brief" and the
 *      measured "Download the Full Datasheet" / "Read the Architecture
 *      Whitepaper" buttons point at "#"; set real document targets.
 *
 * Idempotent: entries already correct are reported and skipped.
 *
 * Reads STRAPI_URL / STRAPI_TOKEN from the repo-root .env; CLI flags override.
 * Run from anywhere:
 *   node cms/scripts/fix-conversion-audit.mjs [--dry-run]
 *        [--url <strapi>] [--token <tok>] [--only verticals|contact|products]
 * ----------------------------------------------------------------------------
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const env = Object.fromEntries(
  fs.readFileSync(path.join(root, '.env'), 'utf8')
    .split('\n')
    .filter((line) => /^[A-Z_]+=/.test(line))
    .map((line) => {
      const idx = line.indexOf('=');
      return [line.slice(0, idx), line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')];
    }),
);

const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const DRY_RUN = argv.includes('--dry-run');
const ONLY = flag('only'); // "verticals" | "contact" | "products"

const STRAPI_URL = (
  flag('url') || process.env.STRAPI_URL || env.STRAPI_URL || env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1338'
).replace(/\/$/, '');
const TOKEN = flag('token') || process.env.STRAPI_TOKEN || env.STRAPI_TOKEN;
if (!TOKEN) {
  console.error('STRAPI_TOKEN missing (root .env or --token)');
  process.exit(1);
}
const jsonHeaders = { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' };

const log = (m) => console.log(m);
const warn = (m) => console.warn(`  [warn] ${m}`);

/** Component payloads must not carry the component row id (Strapi v5 rejects
 *  it with "not related to the entity"); send editable attributes only. */
const cleanSeo = (seo, metaTitle, metaDescription) => ({
  meta_title: metaTitle,
  meta_description: metaDescription ?? seo?.meta_description ?? undefined,
  keywords: seo?.keywords ?? undefined,
  noindex: seo?.noindex ?? undefined,
  canonical_url: seo?.canonical_url ?? undefined,
});
const cleanButton = (btn) => ({ label: btn?.label, href: btn?.href, variant: btn?.variant });

const get = (p) =>
  fetch(`${STRAPI_URL}${p}`, { headers: { Authorization: `Bearer ${TOKEN}` } }).then(async (r) => {
    if (!r.ok) throw new Error(`GET ${p} failed: ${r.status}`);
    return r.json();
  });
const put = (p, body) =>
  fetch(`${STRAPI_URL}${p}`, { method: 'PUT', headers: jsonHeaders, body: JSON.stringify(body) }).then(async (r) => {
    if (!r.ok) throw new Error(`PUT ${p} failed: ${r.status} ${await r.text()}`);
    return r.json();
  });
// Single types update via PUT /api/<singular> — no documentId in the path.
// ?status=publish publishes the write (v5: a plain PUT updates the draft only).
const putSingle = (p, body) => put(`${p}?status=published`, body);

async function run() {
  // ---- 1. vertical seo titles ------------------------------------------------
  if (!ONLY || ONLY === 'verticals') {
    log('\n== 1. application-pages seo.meta_title per vertical ==');
    const VERTICAL_TITLES = {
      wearables: 'Wearables',
      smarthomes: 'Smart Homes',
      hearables: 'Hearables',
      industrial_iot: 'Industrial IoT',
    };
    const VERTICAL_DESCRIPTIONS = {
      wearables: 'Ambient Scientific Edge AI for wearables.',
      smarthomes: 'Ambient Scientific Edge AI for smart homes.',
      hearables: 'Ambient Scientific Edge AI for hearables.',
      industrial_iot: 'Ambient Scientific Edge AI for industrial IoT.',
    };
    const { data: pages } = await get('/api/application-pages?populate[seo][populate]=*&pagination[pageSize]=25');
    for (const page of pages) {
      const wanted = VERTICAL_TITLES[page.slug];
      if (!wanted) {
        log(`  [skip]   ${page.slug} (no canonical title mapped)`);
        continue;
      }
      const seo = page.seo || {};
      if ((seo.meta_title || '').trim() === wanted) {
        log(`  [ok]     ${page.slug} — already "${wanted}"`);
        continue;
      }
      if (DRY_RUN) {
        log(`  [dry]    ${page.slug}: "${seo.meta_title}" -> "${wanted}"`);
        continue;
      }
      await put(`/api/application-pages/${page.documentId}`, {
        data: {
          seo: cleanSeo(
            seo,
            wanted,
            seo.meta_description || VERTICAL_DESCRIPTIONS[page.slug],
          ),
        },
      });
      log(`  [fixed]  ${page.slug}: "${seo.meta_title}" -> "${wanted}"`);
    }
  }

  // ---- 2. contact form trim ---------------------------------------------------
  if (!ONLY || ONLY === 'contact') {
    log('\n== 2. contact-page form trim (4 fields per track) ==');
    const KEEP = ['First Name', 'Corporate Email', 'Company Name'];
    const { data: page } = await get('/api/contact-page?populate[form][populate][tracks][populate][form][populate]=*');
    const form = page?.form;
    if (!form || !Array.isArray(form.tracks)) {
      warn('contact-page form/tracks not found — skipping');
    } else {
      const cleanField = (f) => ({ label: f.label, placeholder: f.placeholder, field_type: f.field_type });
      // Trim EVERY track and write the whole form back in ONE PUT — per-track
      // writes each carried stale siblings and overwrote earlier trims.
      const trimmedTracks = form.tracks.map((t) => {
        const fields = Array.isArray(t.form) ? t.form : [];
        const kept = fields.filter((f) => KEEP.includes((f.label || '').trim()) || f.field_type === 'textarea');
        return { label: t.label, before: fields.length, after: kept.length, kept, dropped: fields.length - kept.length };
      });
      const needsFix = trimmedTracks.some((t) => t.before !== t.after);
      if (!needsFix) {
        for (const t of trimmedTracks) log(`  [ok]     ${t.label} — already trimmed (${t.after} fields)`);
      } else if (DRY_RUN) {
        for (const t of trimmedTracks) {
          if (t.before !== t.after) log(`  [dry]    ${t.label}: ${t.before} -> ${t.after} fields`);
        }
      } else {
        await putSingle(`/api/contact-page`, {
          data: {
            form: {
              heading: form.heading,
              subtitle: form.subtitle,
              message_heading: form.message_heading,
              checkbox_label: form.checkbox_label,
              submit_label: form.submit_label,
              submit_href: form.submit_href,
              tracks: form.tracks.map((t, i) => ({
                label: t.label,
                description: t.description,
                icon: t.icon?.id ?? undefined,
                form: trimmedTracks[i].kept.map(cleanField),
              })),
            },
          },
        });
        for (const t of trimmedTracks) {
          if (t.before !== t.after) log(`  [fixed]  ${t.label}: ${t.before} -> ${t.after} fields`);
          else log(`  [ok]     ${t.label} — ${t.after} fields (unchanged)`);
        }
      }
    }
  }

  // ---- 3. products-page dead CTAs --------------------------------------------
  if (!ONLY || ONLY === 'products') {
    log('\n== 3. products-page dead CTA hrefs ==');
    const BRIEF = '/GPX10-Pro-Product-Brief.pdf';
    const WHITEPAPER = '/whitepapers/Ambient-UniqueArchitecture-Whitepaper.pdf';
    const { data: page } = await get('/api/products-page?populate[hero][populate]=*&populate[measured][populate]=*');
    const fixes = [];
    const hero = page.hero || {};
    if (hero.primary_button?.href === '#') fixes.push(['hero.primary_button.href', hero.primary_button, '/dvk']);
    if (hero.secondary_button?.href === '#') fixes.push(['hero.secondary_button.href', hero.secondary_button, BRIEF]);
    const measured = page.measured || {};
    if (measured.primary_button?.href === '#') fixes.push(['measured.primary_button.href', measured.primary_button, BRIEF]);
    if (measured.secondary_button?.href === '#') fixes.push(['measured.secondary_button.href', measured.secondary_button, WHITEPAPER]);

    if (fixes.length === 0) {
      log('  [ok]     no "#" CTA hrefs remain');
    } else {
      for (const [name, btn, target] of fixes) {
        if (DRY_RUN) log(`  [dry]    ${name}: "${btn.label}" -> ${target}`);
      }
      if (!DRY_RUN) {
        const data = {};
        // hero is a component: replacing it requires ALL of its attributes
        // (component ids are rejected — send editable attributes only).
        if (hero.primary_button?.href === '#' || hero.secondary_button?.href === '#') {
          data.hero = {
            title: hero.title,
            subtitle: hero.subtitle,
            chipset_image_alt: hero.chipset_image_alt,
            tags: (hero.tags || []).map((t) => ({ text: t.text })),
            chipset_image: hero.chipset_image?.id ?? null,
            chipset_image_mobile: hero.chipset_image_mobile?.id ?? null,
            primary_button: cleanButton({
              ...hero.primary_button,
              ...(hero.primary_button?.href === '#' ? { href: '/dvk' } : {}),
            }),
            secondary_button: cleanButton({
              ...hero.secondary_button,
              ...(hero.secondary_button?.href === '#' ? { href: BRIEF } : {}),
            }),
          };
        }
        // measured is a component too — same rules.
        if (measured.primary_button?.href === '#' || measured.secondary_button?.href === '#') {
          data.measured = {
            tag: measured.tag ? { text: measured.tag.text } : null,
            heading: measured.heading,
            subtitle: measured.subtitle,
            background_image: measured.background_image?.id ?? null,
            cards: (measured.cards || []).map((c) => ({ name: c.name, variant: c.variant })),
            primary_button: cleanButton({
              ...measured.primary_button,
              ...(measured.primary_button?.href === '#' ? { href: BRIEF } : {}),
            }),
            secondary_button: cleanButton({
              ...measured.secondary_button,
              ...(measured.secondary_button?.href === '#' ? { href: WHITEPAPER } : {}),
            }),
          };
        }
        await putSingle(`/api/products-page`, { data });
        for (const [name, btn, target] of fixes) log(`  [fixed]  ${name}: "${btn.label}" -> ${target}`);
      }
    }
  }

  log(`\nDone${DRY_RUN ? ' (dry run — nothing written)' : ''}.`);
}

run().catch((err) => {
  warn(err.message);
  process.exit(1);
});
