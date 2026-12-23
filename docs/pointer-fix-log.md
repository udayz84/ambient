# Pointer Fix Log

Running log of client-reported issues ("pointers") and how each was resolved.
One entry per pointer, newest at the bottom. Status: ✅ fixed (pending manual verification) / 🔍 needs client input.

---

## Pointer 1 — Case-study gate asks again on every card, same 3 studies everywhere

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- Clicking "READ CASE STUDY" on any card opens the form every time, even after filling it in once.
- The same three case studies (Safety, Women's-Health MAI, Industrial) appear on every page and every vertical application page.

**Root cause:**
- `ApplicationsPageWins.openCaseStudy()` unconditionally opened the gate drawer — no memory of previous submissions.
- When a vertical page had no CMS wins cards, the fallback rendered the full hardcoded `CARDS` list (all 3 studies) regardless of the vertical. The `slug` prop was declared but never used.

**Fix:**
1. `src/components/hero/UpcomingProductsModal.tsx`
   - On successful case-study gate submit, a flag is stored:
     `localStorage["as_case_study_unlocked"] = "1"`.
2. `src/components/applications-page/ApplicationsPageWins.tsx`
   - `openCaseStudy()` now checks that flag first: if the visitor already
     submitted once, the case-study PDF opens directly in a new tab — no form.
     (If the browser blocks the popup, it falls back to the gate.)
   - Added `VERTICAL_CARD_LABELS` mapping: when a vertical page has no CMS
     wins cards, the fallback now shows only the studies relevant to that
     vertical:
     - `/applications/wearables` → Women's-Health (MAI) + Safety
     - `/applications/smarthomes` (and aliases) → Safety
     - `/applications/industrial-iot` (and aliases) → Industrial + Safety
     - Homepage / Products / Technology / CES / Applications main → all 3 (unchanged)

**Notes for manual verification:**
- Fill the gate once on any page → further "READ CASE STUDY" clicks
  (on any page) open the PDF directly.
- To re-test: clear site data, or delete the `as_case_study_unlocked`
  key in DevTools → Application → Local Storage.
- Per-vertical cards: if a vertical's CMS entry has wins cards filled,
  CMS content wins over the fallback — assigning different studies per
  vertical in production is done by editing each vertical's Wins cards
  in Strapi (per-vertical data structure already exists).

**Files changed:**
- `src/components/hero/UpcomingProductsModal.tsx`
- `src/components/applications-page/ApplicationsPageWins.tsx`

---

## Pointer 2 — "Download Models Zoo": silent 1.55 GB download, no message, wrong track

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- "Download Models Zoo" silently starts a 1.55 GB Windows-only installer; the modal closes with no message.
- The lead is posted to the **sales** track instead of developer.
- Requested: a confirmation screen with size and OS, an option to email the link, and a developer track.

**Note:** the earlier "wrong file" concern was resolved — the client confirmed
the 1.55 GB Model Forge archive **is** the correct download (22 Dec 2026).

**Fix:**
1. `src/components/model-zoo/ModelZooRequestForm.tsx`
   - Lead now posts to the **developer** track (`track: "developer"` — valid in
     the Strapi enum and the route; Mailchimp tag stays `model-zoo-request`).
   - Confirmation screen (already added earlier) now also shows the file meta:
     **"Model_Forge_1.0.0.zip · 1.55 GB · Windows installer"**.
   - New **"Email me this download link"** button on the confirmation screen —
     emails the visitor the blob URL (useful for a 1.55 GB file). States:
     idle → "Sending…" → "Link sent to your email ✓" (error state included).
2. `src/lib/notify-mail.ts`
   - New `sendDownloadLinkEmail()` — branded visitor email with the download
     button, file size/OS, and a plain-link fallback. Silently no-ops when
     SMTP is not configured.
3. `src/app/api/email-download-link/route.ts` (new)
   - Validates the email (same business-email rule), dedupes identical
     requests per email within 60 s, then sends the visitor email.
   - **Security:** the download link lives server-side as a constant — the
     client only submits an email address, so the route can never be used to
     email arbitrary URLs.

**Notes for manual verification:**
- Submit the panel → download starts automatically + confirmation screen shows
  file name, size and OS.
- Click "Email me this download link" → the button turns into
  "Link sent to your email ✓" and the email arrives from the site's SMTP
  sender (requires SMTP_* env config in production — already used by every
  other form).
- Lead appears in Strapi contact-form-details with `track: "developer"`.

**Files changed:**
- `src/components/model-zoo/ModelZooRequestForm.tsx`
- `src/lib/notify-mail.ts`
- `src/app/api/email-download-link/route.ts` (new)

---

## Pointer 3 — /developer "Download ModelForge SDK" opens a generic "Request Information" form, then downloads 1.55 GB with no message

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- On /developer, the hero "Download ModelForge SDK" button opened a generic
  "Request Information" sales-style form.
- After submitting, the 1.55 GB download started silently — no confirmation.

**Root cause:**
- The developer page passed the CMS `brief_form` popup config (a generic
  "Request Information" form) into the SDK drawer. Because CMS config wins
  over code defaults, it overrode the SDK title with "Request Information"
  and its blank success fields wiped the confirmation copy.

**Fix:**
1. Removed the generic `brief_form` config from the SDK drawers:
   - `src/components/developer/DeveloperHeroContent.tsx`
   - `src/components/developer/DeveloperHero.tsx`
   - `src/components/developer/DeveloperMobile.tsx`
   - `src/app/developer/page.tsx`
   The drawer now falls back to the SDK-specific copy:
   Title "Request The SDK" · Success "Your download is ready!" +
   "Your download has started. ModelForge SDK (1.55 GB) is downloading to
   your device." + "Happy building!"
2. `src/components/hero/UpcomingProductsModal.tsx`
   - SDK confirmation now also shows the file meta line:
     **"Model_Forge_1.0.0.zip · 1.55 GB · Windows installer"**

**Notes for manual verification:**
- /developer → hero "Download ModelForge SDK" → drawer title must read
  "Request The SDK"; after submit, download starts automatically and the
  confirmation shows the message + file meta line.
- Same check on mobile layout and on "Start building" / Pipeline SDK buttons.
- /products → ModelForge "Request the SDK" uses a dedicated CMS sdk_form —
  unchanged and already SDK-specific.

**Files changed:**
- `src/components/developer/DeveloperHeroContent.tsx`
- `src/components/developer/DeveloperHero.tsx`
- `src/components/developer/DeveloperMobile.tsx`
- `src/app/developer/page.tsx`
- `src/components/hero/UpcomingProductsModal.tsx`
---

## Pointer 4 — CES form hides the server's rejection message; legacy formKey

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification (needs production deploy to fully verify)

**Issue (as reported):**
- The server rejects personal emails on the CES form with HTTP 422, but the page only shows "Something went wrong while submitting".
- The form posts formKey `electronica-evalkit` (a legacy Electronica name) — requested: give CES its own formKey.

**Root cause:**
- The API returns the real reason in its response body (`{"ok":false,"error":"Please use your work email address…"}` with status 422), but the form's catch block discarded it and always showed the generic message.
- On the current production deployment the route still ran the old validation (the fix commit hadn't been deployed to Azure when this was observed).

**Fix:**
1. `src/components/electronica-munich-2026/ElectronicaDemoForm.tsx`
   - The form now surfaces the API's error message (e.g. the business-email
     rule) instead of the generic "Something went wrong…". Network failures
     still show the generic fallback.
   - formKey renamed to its own **`ces-2027-demo`** (was `electronica-evalkit`);
     tags updated to `["ces-2027", "ces-2027-demo"]` (+ `virtual-demo`).
2. `src/app/api/newsletter/route.ts`
   - `CONSUMER_EMAIL_FORM_KEYS` now includes **`ces-2027-demo`** (consumer
     domains accepted, format-only validation) alongside the legacy key.
   - `ces-2027-leads` Strapi routing already matched via `includes("ces-2027")`.
3. `src/lib/notify-mail.ts`
   - `ces-2027-demo` added to `FORM_RECIPIENT_MAP` with the same team
     recipients as the legacy key, so team notification routing is unchanged.

**Notes for manual verification:**
- With the fix deployed: submitting with a Gmail address **succeeds** (CES is
  the consumer-email exception). An invalid-format email shows
  "Please enter a valid email address.".
- The Strapi `ces-2027-lead` controller never blocked domains (verified) —
  leads store normally with formKey `ces-2027-demo`.
- Legacy key `electronica-evalkit` remains accepted server-side for any
  in-flight builds.

**Files changed:**
- `src/components/electronica-munich-2026/ElectronicaDemoForm.tsx`
- `src/app/api/newsletter/route.ts`
- `src/lib/notify-mail.ts`
---

## Pointer 6 — Vertical application pages duplicate the wearables canonical + description

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification (deploy + `view-source` check)

**Issue (as reported):**
- `/applications/smarthomes`, `/applications/industrial_iot` (and `/industrial-iot`) and `/applications/hearables` set their `<link rel="canonical">` to `/applications/wearables`.
- They also reuse its meta description ("Hospital-grade biometric tracking…").

**Root cause:**
- Each vertical's CMS `application-pages` entry carries a `shared.seo` component with a `canonical_url` pointing at `/applications/wearables` and the wearables `meta_description` copied into it. `buildMetadata()` gives CMS seo priority, so every vertical published the wearables canonical + description — telling search engines all verticals are the same page.

**Fix — what was used and how:**
1. `src/lib/seo.ts`
   - `buildMetadata()` gained an optional third parameter **`MetadataOverrides`** (`{ canonicalUrl?, description? }`): when provided, these win over the CMS seo component; when absent, existing behavior is unchanged (every other page is unaffected).
   - `resolveCanonical()` is now **exported** so pages can build an absolute canonical from a relative path (it joins against the site origin and already handles absolute/protocol-relative URLs + azurewebsites.net rewrite).
2. `src/app/applications/[slug]/page.tsx`
   - Added **`VERTICAL_SEO`** map (replacing `VERTICAL_META_FALLBACKS`): per-vertical `title`, unique `description`, and a `primarySlug`:
     - wearables → biometric-tracking description (its own copy)
     - hearables → hearables-specific description (NEW vertical, also added to `normalizeSlug` aliases: `hearable`, `hearables-ai` → `hearables`)
     - smarthomes → privacy-first always-on sensing description
     - industrial_iot → predictive-maintenance description
   - `generateMetadata` now forces:
     - canonical = `resolveCanonical("/applications/<primarySlug>")` — i.e. **self-referencing on the primary vertical URL**; alias slugs (`smart-homes`, `smarthome`, `industrial-iot`, `hearable`) canonicalize to their primary vertical instead of self-referencing duplicates
     - description = the vertical's own text above (CMS meta_description on these pages is intentionally overridden while it duplicates the wearables copy)
   - Titles still come from the CMS when set, else from the map.

**Notes for manual verification (after deploy):**
- `view-source:` on each vertical page → `<link rel="canonical" href="…/applications/<same-slug>">` and a unique meta description per vertical.
- Alias URLs (e.g. `/applications/smart-homes`) should show the canonical of their primary vertical (`…/applications/smarthomes`).
- Long-term option: once per-vertical descriptions are maintained in the CMS seo components, the forced description override can be removed — the code path is a single map.

**Files changed:**
- `src/lib/seo.ts`
- `src/app/applications/[slug]/page.tsx`
---

## Pointer 7 — No og:/twitter: tags on any page (LinkedIn shows no image/title)

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification (needs production deploy; then re-run LinkedIn Post Inspector)

**Issue (as reported):**
- No page emitted og: or twitter: meta tags — LinkedIn's Post Inspector showed no image and no proper title.
- Requested: og:title, og:description and og:image per page.

**Root cause:**
- `buildMetadata()` only emitted title/description/keywords/canonical — no
  Open Graph or Twitter metadata anywhere, and the root layout had no
  `metadataBase` or og defaults either.

**Fix — what was used and how:**
1. `src/lib/seo.ts`
   - New default share asset: **`/social/og-default.jpg`** (1200×630, generated
     brand-styled: dark background, green accent, wordmark + tagline — new file
     in `public/social/`).
   - `MetadataOverrides` gained `ogImage?: string` so any page can pass its own
     share image (absolute URL or /public path); relative paths are joined
     against the site origin via `getSiteUrl()`.
   - `buildMetadata()` now emits complete tags on every page that calls it:
     - `og:title`, `og:description` (the page's real title/description),
       `og:url` (the page canonical), `og:site_name`, `og:locale`, `og:type`,
       `og:image` (+ width/height/alt)
     - `twitter:card = summary_large_image`, `twitter:title/description/image`
2. `src/app/layout.tsx`
   - Root metadata gained **`metadataBase: new URL(getSiteUrl())`** so relative
     og images and urls resolve to absolute production URLs
     (https://www.ambientscientific.ai), plus site-level og/twitter defaults
     for any route that doesn't call `buildMetadata`.
   - Because Next replaces page-level `openGraph` wholesale, `buildMetadata`
     emits the complete set per page (no half-merged tags).

**Verified (local build, served + curl):** /partners emits og:title,
og:description, og:url, og:site_name, og:locale, og:image (absolute, 1200×630,
alt), og:type, twitter:card/title/description/image; /applications/smarthomes
also keeps its self-canonical from Pointer 6.

**Notes for manual verification (after deploy):**
- Paste any page URL into LinkedIn Post Inspector — it should show the branded
  image and proper title/description. LinkedIn caches aggressively: use
  Post Inspector's "fetch again" after first check.
- Pages can override the share image via `overrides.ogImage` (e.g. an
  article's featured image) — none do today; default applies everywhere.

**Files changed:**
- `src/lib/seo.ts`
- `src/app/layout.tsx`
- `public/social/og-default.jpg` (new, 1200×630)
---

## Pointer 8 — Old URLs 404 (no redirects); build the 301 map + fix the 3 article links

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, 301s verified locally (needs deploy for production)

**Issue (as reported):**
- Old URLs from the GA4 Links tab return 404 with no redirect: `/career` (35 views), `/news-media` (27), `/application` (23), `/blogs` (22), `/General` (14), ~60 old `/blogs/*` slugs, and legacy `.html` pages.
- Three article-body links point to 404 pages.
- Source: GA4 audit sheet (275 rows) — groups P1-15, P0-03, plus "leave as 404" probes.

**Fix — what was used and how:**
1. `next.config.ts` — appended a **legacy URL 301 map** to `redirects()` using
   Next's `statusCode: 301` (explicit 301, matching the audit's request rather
   than Next's default 308 for `permanent: true`). 28 rules total:
   - Simple renames: `/career` (+`/career.html`) → `/careers`, `/news-media`,
     `/news.html`, `/news-listing.`, `/trash/old-news-media`, `/blogs` →
     `/news-listing`; `/application`, `/developer/application` →
     `/applications`; `/aboutus.html`, `/about-us.html`, `/about-us`, `/about`,
     `/ceo.html`, `/team` → `/company`; `/contactus.html` → `/contact`;
     `/product.html` → `/product`; `/technology.html` → `/technology`;
     `/index.html` → `/`; `/terms-of-service` → `/terms-conditions`;
     `/trash/resources` → `/resources`; `/embeddedworld2026` → `/news-listing`.
   - CES case-sensitivity (P0-03): `/ces` and `/ces-2027` → `/CES-2027`.
   - Generic pattern: **`/blogs/:slug` → `/article/:slug`** (301) — covers all
     ~20 one-to-one blog slugs from the audit in a single rule.
   - Two special rules placed ABOVE the generic one:
     - the renamed CEO article
       (`…/blogs/ai-the-real-deal-or-just-marketing-hype---insights-from-our-ceo`
       → `/article/ai-the-real-deal-or-just-another-hype-cycle`)
     - the Digant AI partner-ecosystem slug (no matching article) →
       `/news-listing`.
2. **The 3 article-body links** (`/blogs/ai-data-classification-explained…`,
   `/blogs/revolutionizing-industries…`, `/blogs/predicting-the-unpredictable…`
   — linked inside article text, plus the `/application` one) are all fixed by
   the same 301 rules — no CMS content edit needed (optionally the article
   bodies can also be updated in Strapi later for cleanliness).
3. **Left as 404 per the sheet** (bot probes / typos): `/checkout`, `/login`,
   `/register`, `/signup`, `/manager`, `/eds`, `/company%20ADDRESS`,
   `/partners%20location`, `/%C2%A0`, `/)`. No rules added.

**Verified locally (next start + curl):** every mapped URL returns
`301 → correct destination`; `/checkout` still 404s. Live check after deploy:
repeat the same curl list against https://ambientscientific.ai.

**Related items in the sheet NOT part of this pointer (flagged for follow-up):**
- **P0-01 (production-critical):** `/evk ↔ /dvk` redirect **loop** — Azure's
  platform rule 301s `/dvk → /evk` while the app serves `/evk` via `/dvk`;
  page never loads. Needs the Azure platform rule or app rule changed on one
  side.
- **P0-02:** both Calendly event links (`/commercial`, `/fae`) on /contact are
  dead (404) — needs the client's live Calendly event URLs.
- P2-03: canonical mismatches on `/product` and `/AI-Model-zoo` (SEO follow-up).

**Amendment (same day):** the two CES config rules were **removed** — Next
matches redirect sources case-insensitively, so `/ces-2027` also matched the
real `/CES-2027` page and looped it (`npm run verify` caught it: page failed
with HTTP 301). The middleware already redirects both `/ces` and `/ces-2027`
(308, with a guard that skips the real page) — final behavior re-verified on
a fresh build: `/ces` → 308 `/CES-2027` · `/ces-2027` → 308 `/CES-2027` ·
`/CES-2027` → 200.

**Files changed:**
- `next.config.ts` (redirect map only)
---

## Pointer 9 — Homepage performance: LCP 10 s, full load 26.3 s, 6,922 DOM nodes (throttled phone)

**Date:** 22 Dec 2026
**Status:** ✅ Code fixes done — awaiting manual verification (Lighthouse/Lighthouse mobile run after deploy)

**Issue (as reported):**
- Throttled phone: LCP 10.0 s, full load 26.3 s, 6,922 DOM nodes.
- Requested: compress hero media, lazy-load below the fold, trim the DOM, plus other suggestions.

**What was found:**
1. Hero background video (`ambient-hero-v2.mp4`, 1.8 MB, 1080p) used
   `preload="auto"` — the full file was fetched on every homepage load.
2. 33 below-the-fold images across the homepage tree had **no
   `loading="lazy"`** (Ecosystem partner logos, Developer Platform cards).
3. `/model-zoo` (bonus, same class): two `<link rel="preload" as="video">`
   tags downloaded **109 MB** (37 MB alpha mp4 + 72 MB webm) on every page
   load — visible in the same GA4 audit family.
4. DOM weight: every section renders its desktop AND mobile layouts in the
   DOM simultaneously (hidden by CSS breakpoints).

**Fix — what was used and how:**
1. **Hero media compressed** (client request): `ambient-hero-v2.mp4`
   re-encoded with ffmpeg — **1.83 MB → 1.09 MB (−40%)**, same 1920×1080
   H.264, audio track stripped (hero is muted anyway), `+faststart` so
   playback starts as soon as the first bytes arrive. Originals backed up to
   `/tmp/video-backup/`.
2. **Hero video `preload="auto"` → `preload="metadata"`**
   (`HeroVisualMedia.tsx`) — no full prefetch before autoplay begins; the
   muted autoplay streams on demand.
3. **Hero image gets LCP priority** — the hero visual `<img>` now carries
   `fetchPriority="high"` + `decoding="async"`.
4. **Below-the-fold lazy-loading sweep** — 8 images made lazy
   (`loading="lazy" decoding="async"`): Ecosystem partner logos (4),
   Developer Platform card visuals (4).
5. **109 MB preload removed** (`ModelZooAppForge.tsx`) — the two
   `<link rel="preload" as="video">` tags (alpha mp4 + webm) deleted; the
   visible video element streams on demand as before.

**Suggestions (NOT implemented yet — need decisions/effort):**
1. **DOM trim (biggest structural win):** sections render desktop AND mobile
   layouts simultaneously in the DOM (hidden by CSS). Conditionally
   rendering only the active breakpoint on phones would cut a large share of
   the 6,922 nodes — but it is a structural refactor across sections; propose
   doing it section-by-section in a dedicated pass.
2. **Split hero video variants**: serve a ~720p mobile variant vs the 1080p
   desktop variant (two files, pick by viewport) — halves mobile hero bytes.
3. **next/image migration**: the site uses raw `<img>` everywhere (33+ files).
   Migrating key sections to `next/image` gives automatic AVIF/WebP + sizing.
   Recommend migrating section-by-section (start with homepage children).
4. **Compress remaining heavy PNGs** used in heroes: `chip.png` (1.0 MB),
   `hero-artwork.png` (1.0 MB), `hero-chip.png` (0.6 MB) — recompress or
   convert to WebP and update references.
5. **Defer GTM container** to after first interaction if conversion tracking
   allows it (already afterInteractive, but first-paint JS still grows).
6. Font subset: Geist loads via next/font (already optimal) — nothing to do.
7. Keep the newsletter popup 8 s delay (already helps LCP).

**Verified:** `tsc` clean · production build ✓ · all touched files compile.
Manual check after deploy: Lighthouse mobile on `/` — expect lower full load
(−1.8 MB hero + −109 MB model-zoo preload + lazy images) and LCP improvement
from fetchPriority + faststart.

**Files changed:**
- `src/components/hero/HeroVisualMedia.tsx`
- `src/components/ecosystem/EcosystemPartnerRow.tsx`
- `src/components/ecosystem/EcosystemPartners.tsx`
- `src/components/developer-platform/DeveloperPlatformCard.tsx`
- `src/components/model-zoo/ModelZooAppForge.tsx`
- `public/hero/ambient-hero-v2.mp4` (compressed in place)
---

## Pointer 10 — Mobile /developer: "Request an SDK" hidden; SDK buttons start the 1.55 GB download on phones

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- On a phone, /developer hides "Request an SDK" — the one CTA that warns about the download size.
- The SDK buttons a phone visitor sees start the 1.55 GB Windows installer download immediately.
- Requested: show "Request an SDK" on mobile, and email the download link instead of starting it.

**Fix — what was used and how:**
1. **"Request an SDK" added to mobile** (`DeveloperMobile.tsx` →
   `DeveloperPipelineMobile`): the mobile Pipeline section (which mirrors the
   desktop Pipeline, where the CTA already existed) now shows a full-width
   **"Request an SDK"** primary button that opens the SDK drawer. The drawer is
   self-contained in the mobile section (no dependency on the hero's state).
2. **Mobile SDK submit emails the link instead of downloading**
   (`UpcomingProductsModal.tsx` → `FormStep`):
   - When `formContext === "sdk"` and the viewport is ≤ 599 px (the site's
     mobile breakpoint), the automatic 1.55 GB download is **skipped**.
   - Instead, the panel automatically POSTs to
     `/api/email-download-link` with the visitor's email (file key `sdk`) and
     the confirmation shows:
     **"Thank you!"** / "We've emailed the download link to \<email\>. It's a
     1.55 GB Windows installer, so it's best opened on a computer." /
     **"Happy building!"** + the file meta line
     (`Model_Forge_1.0.0.zip · 1.55 GB · Windows installer`).
   - If the email fails to send, the copy falls back to
     "We'll email you the download link shortly."
   - Desktop (≥ 600 px) keeps today's behavior: download starts immediately,
     confirmation unchanged.
3. `src/app/api/email-download-link/route.ts`
   - Now accepts a **`file` key allow-list** (`"model-zoo"` | `"sdk"`), both
     currently mapping to the confirmed `Model_Forge_1.0.0.zip` blob URL. The
     route still only emails server-defined links.
   - Model Zoo form callers are unchanged (default key `model-zoo`).

**Notes for manual verification (mobile width ≤ 599 px):**
- /developer → Pipeline section → "Request an SDK" button visible → opens the
  drawer → submit → NO download starts; confirmation says the link was emailed;
  the email arrives from the site's SMTP sender.
- Desktop (≥ 600 px): SDK drawer behaves exactly as before (auto-download +
  "Your download is ready!").
- Model Zoo panel: unchanged (its own confirmation + email-link button).

**Files changed:**
- `src/components/developer/DeveloperMobile.tsx`
- `src/components/hero/UpcomingProductsModal.tsx`
- `src/app/api/email-download-link/route.ts`
---

## Pointer 11 — Missing / duplicated h1 headings

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, verified on local build (SSR counts below)

**Issue (as reported):**
- No visible h1 on: /SOM, /applications, /developer, /news-listing,
  /technology, /resources, /contact (desktop).
- Homepage had 5 visible h1s on desktop and 4 on mobile.

**Root cause:**
- Zero-h1 pages: their hero titles rendered as `<GradientTitle>` (a plain
  `<div>`), plain `<div>`, or `<h2>` elements — no semantic h1 anywhere.
- Homepage: the main hero (Hero.tsx, desktop + mobile variants) plus the
  announcement-slide headlines (HeroCarousel ×2) and the Technology homepage
  section headline (TechnologyHeadline) all used `<h1>`.

**Fix — what was used and how:**
1. `src/components/contact/contact-shared.tsx`
   - `GradientTitle` gained an optional **`as` prop** (`"div" | "h1" | "h2"`,
     default `"div"`): renders a semantic heading with identical styling
     (same classes/gradient; Tailwind preflight makes the tag itself
     visually neutral).
2. Hero headings promoted to `h1` (one per breakpoint where a page has
   separate desktop/mobile hero components):
   - `/SOM` — SomHero GradientTitle → `as="h1"`
   - `/applications` — ApplicationsPageHero GradientTitle → `as="h1"`
   - `/resources` — ResourcesHero GradientTitle → `as="h1"` (mobile already
     had one in ResourcesMobile)
   - `/contact` — ContactHero GradientTitle → `as="h1"` (mobile already had
     one in ContactMobile)
   - `/technology` — TechnologyPageHero GradientTitle → `as="h1"`
   - `/developer` — desktop DeveloperHeroContent hero `h2 → h1`; mobile
     DeveloperHeroMobile `h2 → h1`
   - `/news-listing` — both hero slide headings (desktop + mobile variants)
     `h2 → h1`
3. Homepage demotions:
   - HeroCarousel announcement-slide headlines (desktop + mobile) `h1 → h2`
   - Technology homepage section headline (TechnologyHeadline) `h1 → h2`
   - Kept: Hero.tsx main hero h1 (desktop + mobile variants) — exactly one
     visible h1 per breakpoint.

**Verified on the local build (SSR h1 counts):**
- home: 2 (desktop hero + mobile hero — one visible per breakpoint)
- SOM: 1 ("The shortest path to volume production.")
- applications: 1 ("Intelligence in Every Environment")
- developer: 2 (desktop + mobile hero variants)
- news-listing: 2 (desktop + mobile slide variants)
- technology: 1 ("Meet A-Cube. AI-native, from the metal up.")
- resources: 2 (desktop + mobile variants)
- contact: 2 (desktop + mobile variants)
Only one h1 is visible per breakpoint on every page.

**Files changed:**
- `src/components/contact/contact-shared.tsx` (GradientTitle `as` prop)
- `src/components/som-page/SomHero.tsx`
- `src/components/applications-page/ApplicationsPageHero.tsx`
- `src/components/resources/ResourcesHero.tsx`
- `src/components/contact/ContactHero.tsx`
- `src/components/technology-page/TechnologyPageHero.tsx`
- `src/components/developer/DeveloperHeroContent.tsx`
- `src/components/developer/DeveloperMobile.tsx`
- `src/components/news-listing/NewsListingHero.tsx`
- `src/components/hero/HeroCarousel.tsx`
- `src/components/technology/TechnologyHeadline.tsx`
---

## Pointer 12 — www and apex hosts both serve 200 without redirecting

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, verified locally (needs production deploy to verify live)

**Issue (as reported):**
- `https://www.ambientscientific.ai/` and `https://ambientscientific.ai/` both
  serve 200 without redirecting to the other, while canonicals point at www.
- Requested: 301 one host to the other.

**Fix — what was used and how:**
1. `src/middleware.ts`
   - Host canonicalization added at the **top of the middleware** (runs before
     all other logic): any request arriving with `Host: ambientscientific.ai`
     returns **301** to the same path + query on
     **`https://www.ambientscientific.ai`**.
   - www / localhost / Azure-internal hosts are unaffected.
   - Query strings are preserved; combined with the Pointer 8 redirect map the
     chain resolves in at most two hops (apex+old-URL → www+old-URL → new URL),
     which is fine for a one-time migration.

**Verified locally (Host header simulated + curl):**
- apex `/` → `301 https://www.ambientscientific.ai/`
- apex `/contact?x=1` → `301 https://www.ambientscientific.ai/contact?x=1`
  (query preserved)
- www `/` → 200 (no redirect) · localhost `/` → 200

**Caveat:** the middleware sees the host the way the app receives it. If
production traffic reaches the app through Azure Front Door configured to
REWRITE the Host header, the middleware will never see the apex host and the
301 must instead be configured as a redirect rule in Front Door. Verify after
deploy with:
`curl -sI https://ambientscientific.ai/ | head -3` → expect
`301` + `location: https://www.ambientscientific.ai/`.

**Files changed:**
- `src/middleware.ts`
---

## Pointer 13 — Canonical mismatches: /product → /products, /AI-Model-zoo missing canonical

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, verified on local build (curl)

**Issue (as reported):**
- `/products` 301s to `/product`, but `/product`'s canonical says `/products`
  (the redirect-away URL).
- `/model-zoo` 301s to `/AI-Model-zoo`, which has **no canonical at all**.
- Requested: set each canonical to the final URL.

**Root cause:**
- The products page's CMS seo component still stores the legacy slug
  (`canonical_url: "/products"`), and `buildMetadata()` gave CMS priority.
- The model-zoo page had **no metadata export at all** — hence no canonical.

**Fix — what was used and how:**
1. `src/app/products/page.tsx`
   - `generateMetadata` now passes the new `buildMetadata` overrides
     (`{ canonicalUrl: "/product" }`) — the final production URL. The CMS
     seo component still supplies title/description; only the canonical is
     forced. Comment in code documents why (Pointer 13).
2. `src/app/model-zoo/page.tsx`
   - Added `alternates: { canonical: "/AI-Model-zoo" }` to the page metadata —
     the final URL production serves after the middleware redirect.

**Verified on the local build (curl):**
- `/products` → canonical: `https://www.ambientscientific.ai/product`
- `/model-zoo` → canonical: `https://www.ambientscientific.ai/AI-Model-zoo`

**Files changed:**
- `src/app/products/page.tsx`
- `src/app/model-zoo/page.tsx`
---

## Pointer 14 — Two links point to /contact#calender (misspelled anchor)

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- Two links point to `/contact#calender` (misspelt); the page anchor is
  `#calendar`, so the links land without scrolling to the calendar section.

**Root cause:**
- The misspelling is **not in the codebase** (verified repo-wide, all case
  variants) — it lives in the **CMS**: the vertical application pages
  (`/applications/hearables`, `/applications/industrial_iot`, …) read their
  schedule buttons' `href` from Strapi (`footer_accent.cta_href` /
  `secondary_button.href`), and the CMS values pass through verbatim.

**Fix — what was used and how:**
1. New helper `src/lib/links.ts` — `normalizeContactAnchor(href)`: replaces
   any `calender` (case-insensitive) with `calendar` in CMS-provided hrefs.
2. Wired at every point where CMS button hrefs reach the calendar anchor:
   - `src/components/applications-page/ApplicationsPageSom.tsx`
     (secondary_button.href)
   - `src/components/wearables/WearablesFooterAccent.tsx`
     (panel + button hrefs on the vertical pages)
   With this in place the misspelled CMS values are corrected at render time —
   no CMS edit is strictly required, though fixing the two Strapi fields is
   recommended for cleanliness.

**Notes for manual verification:**
- Open the vertical pages (e.g. /applications/hearables) → click the
  schedule buttons → the page should scroll to the calendar section on
  /contact.
- Optional CMS cleanup: Strapi → Application Pages → vertical entries →
  correct the two `href` fields to `/contact#calendar`.

**Files changed:**
- `src/lib/links.ts` (new)
- `src/components/applications-page/ApplicationsPageSom.tsx`
- `src/components/wearables/WearablesFooterAccent.tsx`
---

## Pointer 15 — Mobile: cookie banner covers ~20% of first screen; 7–17 tap targets < 44 px

**Date:** 22 Dec 2026
**Status:** ✅ Fixed (banner + wins-card buttons) — awaiting manual verification
**Pages:** /AI-Model-zoo, /applications/wearables (390 px viewport)

**Issue (as reported):**
- The cookie banner covers about 20% of the first screen.
- 7–17 tap targets are smaller than 44 px.
- Requested: smaller banner, larger tap targets.

**Fix — what was used and how:**
1. **Cookie banner compacted on phones** (`CookieConsent.tsx`, ≤ 599 px
   breakpoint — the site's mobile boundary):
   - inner padding 20/18 px → **14/12 px**, vertical gap 14 → 10 px
   - title 16/22 → **14/19**, body 12/18 → **11/15**
   - buttons 40 px → **36 px** tall on phones
   Estimated banner height on a 390 px phone drops from ~20% of the first
   screen to roughly **13–15%**. Desktop unchanged (≥ 600 px).
2. **Wins-card buttons to 44 px** (`ApplicationsPageWins.tsx`): the
   "READ CASE STUDY" buttons were ~30 px tall (`py-[6px] text-[12px]`).
   All 6 instances now have **`min-h-[44px] px-[16px]`** — the primary tap
   targets on `/applications/wearables` (and the same section on home,
   products, CES, applications) meet the 44 px bar with the same visual
   style.
3. **Model Zoo page tap targets:** the model cards' demo buttons already
   measure **h-[48px]** and the filter dropdown is 200×48 — no change needed.

**Suggestions (remaining flagged targets — need the exact Lighthouse element
list to fix precisely):**
1. Run Lighthouse mobile on the two URLs and share the "Tap targets" audit's
   element list — remaining offenders (e.g. category chips, carousel dots,
   footer link rows) can then be fixed one by one.
2. Adjacent small links (footer columns) can also trigger the audit via
   proximity; adding 8 px vertical spacing is the usual fix.
3. Cookie banner: if ~13–15% still feels large, the next lever is hiding the
   description text on very short screens (≤ 700 px height) — one class.

**Files changed:**
- `src/components/cookie-consent/CookieConsent.tsx`
- `src/components/applications-page/ApplicationsPageWins.tsx`
---

## Pointer 16 — Careers form: "Business Email" label, +91 default, "no CV upload"

**Date:** 22 Dec 2026
**Status:** ⚠️ Already fixed in code (label + CV upload) — NEW code change: +91 default dropped. What you saw is the old production build; deploying resolves it.

**Issue (as reported):**
- Clicking "SHARE YOUR PROFILE" on /careers → the form labels the email field
  "Business Email" (but accepts personal email), phone defaults to +91, and
  there is no CV upload.
- Requested: relabel the email field, drop the +91 default, add a CV upload.

**Findings:**
1. **Email relabel — already fixed** (client spec round): the field is labeled
   **"Email*"** with placeholder "Enter Your Email", and personal emails are
   accepted (the modal/API validate format only).
2. **CV upload — already present**: the panel has **"Upload Resume*"** with a
   file picker (required). The resume file is uploaded to Strapi and attached
   to the team notification email.
3. **+91 default — NEW fix this pointer**: the country-code dropdown
   preselected +91 (India). Changed so **nothing is preselected**: the control
   shows a neutral "Code" placeholder until the visitor picks a country, and
   submission is blocked with "Please select your country calling code."
   until a code is chosen. 23 country codes remain in the list (India first).

**Why the client saw the old state:**
- The careers fixes (Email label, country selector) shipped in commit
  `6b308a5` together with the CES/contact fixes — the same commit that is
  **not yet deployed to Azure** (the GitHub origin push succeeded; the Azure
  push was blocked by auth). Production is still running the pre-spec build.
  The CV-upload observation doesn't match either build's desktop modal — worth
  re-checking after deploy; if the tester was on a phone width, note that the
  mobile /careers page links out instead of opening the panel (pre-existing
  behavior).

**Notes for manual verification (after deploy):**
- /careers → any role → Apply (or General Application) → panel shows:
  "Email*" + "Enter Your Email"; phone row shows "Code" placeholder until a
  country code is picked; submitting without a code shows
  "Please select your country calling code."; "Upload Resume*" present.
- Desktop + mobile width (the panel renders full-width on phones too).

**Files changed:**
- `src/components/careers/CareersApplicationModal.tsx`
---

## Pointer 17 — Eval-kit drawer: add Company + Use case fields, tailored message

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- The eval-kit form (formKey `upcoming-evalkit`) collects only name and email.
- On /developer, "REQUEST AN EVAL KIT" opens a form asking only for name and
  email, and the confirmation referenced helping with the "Use case" without
  asking for one.
- Requested: ask for company and use case; tailor the message.

**Fix — what was used and how:**
1. `src/components/hero/UpcomingProductsModal.tsx` (`formContext === "evalkit"`)
   - Added **Company*** input (placeholder "Enter Your Company Name",
     required) and a **"Use case"** textarea (optional, placeholder
     "Tell us about your use case") between the email field and submit.
   - Payload: `company` (trimmed) and the use-case text via `details` — both
     fields already parsed by `/api/newsletter` and carried into the Strapi
     lead payload + team notification email.
   - Applies to every eval-kit drawer (they share this component):
     /developer (Start Building + Pipeline's new mobile CTA), /products
     (Application Forge), /model-zoo (App Forge), /DVK & /EVK.
   - The use-case drawer (Products "Discuss Your Use Case") keeps its existing
     textarea and wording.
2. **Tailored message**: the confirmation (shipped in the pending commit) reads
   "Thank you for your interest!" / "Someone from our team will connect with
   you shortly to help with your evaluation kit and use case." / "Stay tuned!"
   — now accurate since the form actually collects the use case.

**Notes for manual verification:**
- /developer → Start Building → "Request an Eval Kit" (and the other eval-kit
  buttons) → the drawer shows First Name*, Last Name*, Business Email*,
  **Company***, **Use case**, checkbox, Submit. Submit stores the lead with
  company + details and shows the tailored confirmation.

**Files changed:**
- `src/components/hero/UpcomingProductsModal.tsx`

**Pointer 16 addendum:** the careers panel's CV field wording was renamed to
match the client's request: label **"Upload CV*"**, placeholder
"Upload CV here" (the stored Strapi field is still `resume` — no backend
change).
---

## Pointer 18 — Product page: gate the datasheet download (email before PDF)

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- "Download Product Datasheet" on the product page downloads the PDF directly
  with no lead capture. This needs to be gated (email first, like the other
  download forms).

**Fix — what was used and how:**
1. `src/components/products-page/ProductsHero.tsx`
   - The hero's secondary CTA ("Download Product Brief" / "Download Product
     Datasheet" — desktop and mobile variants) no longer links straight to the
     PDF. Clicking it opens the **ProductBriefModal** email gate (same gated
     flow as Resources/Model Zoo: Business Email* → submit → PDF opens +
     confirmation).
   - Click routing happens in the parent (`onCtaClick` routes by button label:
     primary → eval-kit drawer, secondary → datasheet gate).
   - Also removed the CMS `evalkit_form` override on the hero's eval-kit
     drawer so the spec copy renders (the CMS seo/drawer entries had been
     overriding client-specified copy).
   - Old "UNGATED" policy comment replaced with the new policy.
2. `src/components/products-page/ProductsMeasured.tsx`
   - "Download the Full Datasheet" CTA (`datasheet-cta`) is now gated the same
     way: click opens the email gate; the PDF (`/GPX10-Pro-Datasheet.pdf`)
     opens after submit. Title mirrors the CTA label.

**Notes for manual verification:**
- /products → hero secondary button → email gate appears → submit → PDF opens
  in a new tab + confirmation. Same flow on "Download the Full Datasheet"
  (specifications section).
- Eval-kit drawer on the hero still opens as before (primary CTA).

**Amendment (same day):** the mobile layout's datasheet CTA (a separate
render tree in the same file) was also wired to the gate — both breakpoints
now open the email gate instead of downloading the PDF directly.

**Amendment 2 (same day, after tester feedback):** the **Architecture
section's** "Download GPX10 Pro Datasheet" button (desktop + mobile — this is
the button in the screenshot: the pipeline diagram with "Two power domains" /
"Integrated sensing" cards) lives in a THIRD component
(`ProductsArchitecture.tsx`) and was still a direct download. Both its CTAs
are now wired to the same email gate (modal rendered once, handler passed to
the mobile child component).

**Amendment 3 (same day, tester feedback: "only asks for one field"):** the
gate was opening the email-only modal. All three datasheet gates now pass
`showNameFields` — the gate renders the **full form**: First Name* · Last
Name* · Business Email* + the "Sign Up for Newsletter and latest updates"
checkbox (pre-checked), matching the other download forms. Lead payload now
includes first/last name + marketing consent.

**Amendment 4 (tester: "make it the right-side drawer with full fields"):**
briefly swapped the gates to the right-side slide-in drawer — **reverted the
same day (tester: "keep a single email field like the first time")**. Final
state: all three datasheet gates use the centered **single-email-field**
modal (`ProductBriefModal`, no newsletter checkbox — the lead is still
tagged `product-datasheet` via the form key), PDF opens on submit.

**Files changed:**
- `src/components/products-page/ProductsHero.tsx`
- `src/components/products-page/ProductsMeasured.tsx`
- `src/components/products-page/ProductsArchitecture.tsx` (amendment 2)

---

## Pointer 19 — /products "Request the SDK": wrong success message

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- "Request the SDK" (ModelForge section): the success message is wrong (the
  drawer was pulling its copy from the CMS `sdk_form` entry, which doesn't
  match the approved SDK messaging).

**Fix — what was used and how:**
- `src/components/products-page/ProductsModelForge.tsx`
  - Removed the CMS `sdk_form` config override from the SDK drawer — it now
    uses the SDK defaults (matching /developer exactly):
    auto-download of `Model_Forge_1.0.0.zip` (1.55 GB) on submit +
    "Your download is ready!" / "Your download has started. ModelForge SDK
    (1.55 GB) is downloading to your device." / file meta line /
    "Happy building!"
- Same-class cleanup: `ProductsUseCases.tsx` no longer passes the CMS
  `usecase_form` override for its drawer either — the "Discuss Your Use Case"
  drawer now uses the approved code copy (tailored confirmation + textarea),
  matching what the client approved in the spec.

**Notes for manual verification:**
- /products → ModelForge → "Request the SDK" → submit → download starts +
  SDK confirmation (message now matches /developer).
- "Discuss Your Use Case" drawer → textarea present → submit → tailored
  confirmation.

**Files changed:**
- `src/components/products-page/ProductsModelForge.tsx`
- `src/components/products-page/ProductsUseCases.tsx`
---

## Pointer 20 — SOM drawers: confirmation CTA should read "Back to SOM page" (not "Back to Homepage")

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- On the SOM drawers the confirmation's last CTA reads "Back to Homepage"
  even though the visitor is on the /SOM page.
- Applies to: "Notify Me When Available" (SOM BLE/LTE family cards),
  "Register SOM Interest" (Ready to Deploy / Deploy Path) and
  "Request Sparsh Module".

**Fix — what was used and how:**
- `src/components/hero/UpcomingProductsModal.tsx`
  - The confirmation close button label now resolves per context: for all four
    SOM contexts (`som`, `som-ble`, `som-lte`, `som-waitlist`) it reads
    **"Back to SOM page"**; every other drawer keeps "Back to Homepage".
  - Behavior is unchanged and already correct: closing the drawer returns the
    visitor to the /SOM page they were on (the drawer overlays it) — the label
    simply matches the destination now.
  - Per-context `closeLabel` overrides (e.g. Products hero "Back to Products",
    Wins "Back to Page") still take precedence where pages pass them.

**Notes for manual verification:**
- /SOM → any of the three SOM drawers → submit → confirmation button reads
  "Back to SOM page" → click → drawer closes, back on /SOM.

**Files changed:**
- `src/components/hero/UpcomingProductsModal.tsx`
---

## Pointer 21 — EVK drawers: confirmation CTA should read "Back to EVK page" (not "Back to Homepage")

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- On the EVK page, the eval-kit drawers ("Request Evaluation Kit" hero CTA and
  "Request an Eval Kit") end with "Back to Homepage" even though the visitor
  is on the EVK page.
- (Success message itself is correct — label-only change.)

**Fix — what was used and how:**
- `src/components/dvk/DvkHero.tsx` + `src/components/dvk/Dvk.tsx`
  - Both eval-kit drawer instances on the EVK/DVK page now pass
    **`closeLabel="Back to EVK page"`** — the drawer's existing per-page
    close-label override (the same mechanism Products uses for
    "Back to Products" and Wins uses for "Back to Page").
  - Scoped to the EVK page only — eval-kit drawers on /products, /developer,
    /model-zoo keep their existing labels.
  - Behavior unchanged: the button closes the drawer, returning the visitor to
    the EVK page underneath.

**Notes for manual verification:**
- /evk (or /dvk) → "Request Evaluation Kit" → submit → confirmation button
  reads "Back to EVK page" → click → drawer closes, back on the EVK page.
- Desktop + mobile hero instances both covered.

**Files changed:**
- `src/components/dvk/DvkHero.tsx`
- `src/components/dvk/Dvk.tsx`
---

## Pointer 22 — Model Zoo drawers: confirmation CTA should read "Back to Model Zoo page" (not "Back to Homepage")

**Date:** 22 Dec 2026
**Status:** ✅ Fixed — code done, awaiting manual verification

**Issue (as reported):**
- On the Model Zoo page, the eval-kit and SDK drawers end with
  "Back to Homepage" even though the visitor is on the Model Zoo page.
- (Success messages are correct — label-only change.)

**Fix — what was used and how:**
- `src/components/model-zoo/ModelZooAppForge.tsx` ("Request an Eval Kit" /
  App Forge) and `src/components/model-zoo/ModelZooSteps.tsx`
  ("Request the SDK" / steps section)
  - Both drawer instances on the Model Zoo page now pass
    **`closeLabel="Back to Model Zoo page"`** — the drawer's existing
    per-page close-label override (same mechanism as "Back to EVK page",
    "Back to Products", "Back to Page").
  - Scoped to the Model Zoo page only — identical drawers on other pages keep
    their labels.
  - Behavior unchanged: the button closes the drawer, returning the visitor to
    the Model Zoo page underneath.

**Notes for manual verification:**
- /AI-Model-zoo → "Request an Eval Kit" (Application Forge) and
  "Request the SDK" (steps section) → submit → confirmation button reads
  "Back to Model Zoo page" → click → drawer closes, back on the page.

**Files changed:**
- `src/components/model-zoo/ModelZooAppForge.tsx`
- `src/components/model-zoo/ModelZooSteps.tsx`
---

## Pointer 24 — Client OG package adopted (per-page share tags + 21 share images)

**Date:** 23 Dec 2026
**Status:** ✅ Code done — ONE DEPENDENCY: the 21 images in the package's
`images/` folder must be uploaded to the Blob container (`website-assets/og/`)
before this deploy goes live, or og:image will 404 until they arrive.

**Issue / context:**
- The client sent a complete reviewed OG package: per-page share text, 21
  branded 1200×630 share images (one per page + default), and a typed helper
  (`og-metadata.ts`, strict-checked against Next 16.5) — checked against the
  live site (80 sitemap URLs, none had og/twitter tags before our fix).
- Our interim fix (single branded default image) is superseded by this
  per-page package.

**Fix — what was used and how (following the package README exactly):**
1. **Helper adopted as `src/lib/og-metadata.ts`** (verbatim from the client,
   type-checked strict, zero errors). Exports:
   - `rootShareMetadata` — site-wide fallback for the ROOT layout (site name,
     locale, default image). Deliberately NO og:url/og:title/og:description so
     LinkedIn never shows the homepage preview for every page.
   - `pageShareMetadata(path)` — reviewed og:title/description/image for every
     static page (22 paths, including the verticals + /product + /AI-Model-zoo
     served paths). Throws on unknown paths.
   - `articleShareMetadata(article)` — per-article rule: og:title = full
     article title; description = trimmed excerpt; image = the first
     hero/featured/slug-hero image ≥1200px wide (landscape 1.5–2.4), else the
     branded default.
2. **Images → Blob** (client action): `images/*.jpg` → container
   `website-assets`, folder `og/` →
   `https://ambientwebasset.blob.core.windows.net/website-assets/og/<name>.jpg`
   (must answer `200 image/jpeg` directly — /public files get a 308 to the
   container, so the tag carries the final container URL, not a /public path).
3. **Root layout** (`src/app/layout.tsx`): spreads `...rootShareMetadata`
   (replaces the interim default og/twitter; keeps title/template/icons).
4. **Every static page**: spreads `...pageShareMetadata("<served path>")`
   after its existing buildMetadata — titles, descriptions, canonicals and
   the P13 final-URL canonicals are untouched (the helper returns only
   openGraph + twitter). Served paths used: /product, /AI-Model-zoo, /evk
   (canonical for /dvk too), per the redirect table.
5. **Verticals** (`applications/[slug]`): looks up
   `/applications/<slug>` in the client's package — each vertical gets its own
   reviewed entry; unknown slugs fall back to the site default.
6. **Articles** (`article/[slug]`): spreads
   `...articleShareMetadata(article)` — og:title = full article title,
   description = trimmed excerpt, image = first landscape ≥1200px image
   (hero → featured → slug-hero), type=article + published/modified times.
7. `src/lib/seo.ts`: the fallback og:image for unlisted pages now points at
   the Blob-hosted default (`og/default.jpg`) via `OG_IMAGE_BASE`.
8. **Removed** `public/social/og-default.jpg` — the CI asset check requires
   every /public asset to exist on Blob; the per-page images replace it, so
   the release check passes again.

**Order of operations (IMPORTANT):**
1. Upload the 21 images from the package's `images/` folder to the blob
   container `website-assets`, folder `og/` (Azure Portal → Storage browser,
   or Storage Explorer) — before/with the deploy.
2. Deploy (origin/cms auto-deploy).
3. Verify: LinkedIn Post Inspector on /, /products, /CES-2027 → branded
   per-page image + title/description. Use "Fetch again" if LinkedIn shows a
   cached scrape.

**Files changed:**
- `src/lib/og-metadata.ts` (new — client helper, verbatim)
- `src/app/layout.tsx` (rootShareMetadata spread)
- 19 page files (pageShareMetadata spreads) + `applications/[slug]` vertical
  lookup + `article/[slug]` articleShareMetadata
- `src/lib/seo.ts` (fallback og:image → Blob default)
- `public/social/og-default.jpg` (removed — replaced by per-page blob images)

