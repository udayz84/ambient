# Client Conversion Audit — Case Study
### Ambient Scientific · ambientscientific.ai · December 2026

**Scope:** 8 audit pointers + client follow-up reply, traced end-to-end: what was flagged → what was fixed → how it was fixed → how it was verified.
**Outcome:** every pointer code-complete, verified, committed and pushed (`f00ca6c`, `9547f50` on `cms`). No open code work remains.

---

## Verification summary (pre-push gate)

| Gate | Result |
|---|---|
| `npm run verify` (schema + section audit) | ✅ PASSED — 29 UI sections across 9 pages, all rendered; *"All Strapi schemas match, build clean, zero errors. Safe for production."* |
| Production build | ✅ Clean — 21/21 routes |
| TypeScript (`tsc --noEmit`) | ✅ Clean |
| Unit tests | ✅ 54/54 pass |
| ESLint | ✅ 0 errors in `src/` (5 errors are pre-existing CMS build artifacts, not part of the deploy) |
| Full-route crawl (23 routes) | ✅ All HTTP 200, zero runtime error markers |
| Analytics instrumentation | ✅ `data-analytics-id` attributes render on every audited page; API routes return clean 422 validation (no 500s) |

**Commits:** `f00ca6c` (audit batch, 21 files, +377/−203) · `9547f50` (/CES-2027 redirect)

---

## Pointer 1 — Contact form: heavy, fed by stale calendars

### Client's finding
- 7-field form (first, last, company, job title, work email, phone, message), work-email-only required — heavy first-touch friction.
- "FAE Calendar" and "Commercial Calendar" CTAs point to the **same** Calendly link, which defaults to `month=2026-11` — a month in the past.

### What we fixed
| Layer | Fix | Status |
|---|---|---|
| Form length | CMS-driven form trimmed to **4 fields** (First Name, Corporate Email, Company Name + message) via the idempotent CMS script `fix-conversion-audit.mjs` | ✅ Live on prod |
| Form length (mobile) | **Bug found during verification:** mobile ignored the CMS count and rendered all 6 legacy slots — Job Title, a duplicate Business Email and Phone Number reappeared on phones. Fixed: mobile now slices to the CMS count exactly like desktop (`ContactMobile.tsx`) | ✅ Committed (`f00ca6c`) |
| Calendly past month | `month=2026-11` removed from all three code paths (desktop, mobile, booking API). Zero occurrences on prod | ✅ Live |
| Same-link for both CTAs | Old forced single-URL override removed; each card reads its own CMS `cta_href`. CMS data completed by client | ✅ Live |
| Stale leftover | Dead `ContactBookingPopup.tsx` still carried the past-month URL — cleaned so it can't resurface | ✅ Committed |

### How we verified
- Production HTML: desktop form shows exactly 4 fields; `grep month=2026-11` → **0 occurrences**; all Calendly references resolve to the live `schedule-meeting` event.
- Email-only enforcement confirmed client- and server-side (`business-email.ts` — format check + 22 personal-provider domains blocked).
- Mobile fix re-verified through the production build render audit.

---

## Pointer 2 — Model Zoo: gated download works, sibling CTAs dead

### Client's finding
"GitHub," "Get NuraSync App," "Read the Docs," "Watch Demo" were `href="#"` dead jumps.

### What we fixed
Already fixed and **live before this engagement** (commit `bffdb66`); we verified every item end-to-end:

| CTA | Now | Prod evidence |
|---|---|---|
| Get NuraSync App | Real Play Store URL | `play.google.com/store/apps/details?id=com.ambientscientific.applicationforge` in prod HTML |
| GitHub | Honest **"Coming Soon"** state — no fake link | Renders on prod |
| Read the Docs | Opens the gated lead-capture modal | Deployed wiring verified |
| Watch Demo | CTA removed from the page entirely | Zero trace in code or prod |

Structural guarantee: `CtaPrimary`/`CtaSecondary` render real `<button>` elements when a `#` href is supplied — the jump-to-top pattern can no longer occur on this page.

### How we verified
Production HTML extraction of every Calendly/Play/YouTube href; repo-wide reference audit (zero dead anchors remain on `/model-zoo` — the single `#` left is the header "Products" mega-menu trigger, which is functional, not dead).

---

## Pointer 3 — Developer page: docs/training layer dead ("most damaging finding")

### Client's finding
"Read the Documentation," "Browse Developer Docs," "View Training Playlist," "Read the Docs" — all dead on the highest-intent page.

### What we fixed
Already fixed and live (commit `bffdb66`); verified end-to-end:

| CTA | Now | Prod evidence |
|---|---|---|
| Read the Documentation | Gated docs modal → `Technical-Documents-Ambient-Scientific.zip` (20 MB) | Zip serves on prod (HTTP 206) |
| Browse Developer Docs | Same gated modal — label-based detection (`isDocs` → `onOpenDocs()`) | Wiring verified in deployed code |
| View Training Playlist | Real YouTube playlist | URL present in prod HTML; playlist public (HTTP 200, "Tutorials") |
| Read the Docs | Not on this page — lives on `/model-zoo`, where it opens the gated modal | Verified in Pointer 2 |

Mobile hero wires identically (`DeveloperMobile.tsx` — same zip, same modal).

### How we verified
Prod HTML extraction of all four CTA labels + targets; direct HTTP checks of the zip and the playlist; repo-wide audit confirming zero dead anchors on `/developer` beyond the functional header trigger.

---

## Pointer 4 — Shop: two different DigiKey destinations

### Client's finding
Header "SHOP" → generic DigiKey supplier center; the good direct-to-part link (`CRT6P1GPX10S11`) buried on the EVK page.

### What we fixed
Already fixed and live (commit `5cbfef2`); verified:
- Desktop header, mobile menu and the DVK page all **force** `href: DIGIKEY_PART_URL` — the exact purchasable part — even overriding any CMS-supplied value.
- The generic `supplier-centers/ambient-scientific` URL survives only as an unreachable fallback constant.

### How we verified
- Prod homepage: 2 header references → the part URL; prod `/dvk`: 4 references → the same part URL.
- Part page confirmed real and in stock via search index (DigiKey part `6417-CRT6P1GPX10S11-ND`, "ships today"). DigiKey returns 403 to automated fetchers (bot-blocking), so the click-through was validated against the indexed product listing.

---

## Pointer 5 — Case studies: clean funnel, two nits

### Client's finding
1. Every case study gated with **no preview** — suppresses consumption.
2. Contact page's "Case Studies & Whitepapers" → `/resources#whitepapers` pointed at an anchor that **didn't exist**.

### What we fixed
| Nit | Fix | Status |
|---|---|---|
| Missing anchor | `id="whitepapers"` exists on the Resources page (desktop + mobile); contact page links to it | ✅ Live, prod-verified |
| No preview | Resources page already showed an ungated teaser (deployed). The wins sections — home, applications hub, every vertical, products, technology, electronica — did **not**. We added an optional `preview` capability to the shared modal and wired all four click paths so each case's story excerpt appears (green "PREVIEW" label + text, pixel-matched to the resources pattern) above the gate | ✅ Committed (`f00ca6c`) |

### How we verified
Prod HTML: `id="whitepapers"` ×2 present; `/resources#whitepapers` links ×2 on prod contact page. All three case-study PDFs serve on prod (HTTP 206). Preview rendering confirmed in the production build audit; styling copied 1:1 from the existing `ProductBriefModal` preview block.

---

## Pointer 6 — Site-wide `#`-link pattern (fragile, partly broken)

### Client's finding
Resource/doc/social/demo links are `href="#"`; working ones break open-in-new-tab, middle-click and SEO; non-conversion ones are simply dead.

### What we did
A **23-route production crawl** found ~40 dead anchors beyond the (functional) header trigger. Root causes and fixes:

| Producer | Surface | Fix (committed `f00ca6c`) |
|---|---|---|
| News cards without slugs — the grid was silently degrading to 6 hardcoded stub cards while **57 published articles existed** (the rich CMS query failed in prod) | `/news-listing` | Progressive 3-tier fetch; final tier mirrors the proven sitemap query. Cards render non-link when no destination exists |
| Company article cards missing links (2: "Featured in IoT Insider", "Physical AI will not scale…") | `/company` | Non-link cards until links are supplied |
| "Request the SDK" anchor+JS ×2 | `/products` | Real `<button>` |
| "Register SOM Interest" anchor+JS ×2; eval-kit fallback dead | `/SOM` | Real `<button>`s; eval-kit fallback → `/evk` |
| Hero whitepaper/watch CTAs anchor+JS | `/technology` | Real buttons when they open modals, links when real URLs exist |
| "Read the Whitepaper" dead `#` | `/technology` | → `/resources#whitepapers` |
| "Explore GPX10" dead `#` | `/technology` | → `/products` |
| Role "Apply" without URL ×4 | `/careers` mobile | Honest "Coming soon" state |
| Leadership LinkedIn icons, empty hrefs | `/company` | Hidden until a URL exists (client later confirmed URLs present — icons render normally) |
| "COMING SOON" as dead anchors ×10 | `/applications` | Plain status chips — not clickable |

**Already correct (no change):** header mega-menu trigger (functional), developer hero CTAs (already buttons), careers profile CTA (already a button), the five live verticals.

### How we verified
Post-fix production build crawl: every page shows at most **one** `href="#"` — the functional header menu trigger. All changed files pass lint/typecheck; the news fix confirmed against the sitemap (57 article URLs) and a live article page (HTTP 200).

---

## Pointer 7 — SEO/analytics bug, newsletter popup, cookie banner

### Client's finding
1. `/applications/industrial_iot` titled "Wearables", no `<h1>`; verticals share titles — analytics possibly mis-attributed.
2. Newsletter popup stacks over other modals; its terms/privacy links are dead; Subscribe/Submit wiring unconfirmed.
3. Cookie banner overlays the hero and intercepts clicks until dismissed.

### What we fixed — all three live on prod
| Issue | Fix | Prod evidence |
|---|---|---|
| Vertical titles | Per-vertical `<title>` via per-slug metadata fallbacks + CMS `meta_title` per entry | `Industrial IoT / Wearables / Hearables / Smart Homes \| Ambient Scientific` — each unique; `industrial_iot` has a real `<h1>` |
| Analytics attribution | Fixed Dec 11. **All vertical metrics before Dec 11 were polluted** (everything reported under "Wearables") — re-pull CRO numbers filtered to after the deploy date | — |
| Popup legal links | Real `/terms-conditions` + `/privacy-policy` hrefs | ×2 each in prod HTML |
| Popup stacking | Popup reads the site-wide body-scroll-lock as an "a modal is open" signal and holds itself back until every modal closes | Deployed code |
| Subscribe/Submit | Both await the server (`/api/newsletter`) with rendered error states; subscription persisted per visitor | Code + API route verified (422 on invalid, no 500s) |
| Cookie banner | Appears only after the visitor scrolls past the hero (or fallback delay); fixed to the bottom-left corner | Deployed code |

---

## Pointer 8 — Inconsistencies and coming-soon dead ends

### Client's finding
- `/dvk` and `/evk` — same page, two URLs.
- Architecture whitepaper at two paths — one may be stale.
- Datasheet ungated on `/products` but gated on `/contact`.
- Five verticals (Medical, Agriculture, Drones, Robotics, Automotive) click into nothing.

### What we found & fixed
| Item | Resolution | Status |
|---|---|---|
| Eval-kit canonical | Production reality: **Azure platform rule 301s `/dvk` → `/evk`**, so `/evk` is the enforced canonical. All internal links and the sitemap already use `/evk`; the one stray fallback now points there too. Single-URL ✅ | ✅ Committed |
| Whitepaper canonical | All CTAs point to `/resources#whitepapers`, which serves the CMS-managed file (`…WP_R2_1…`, revision 2.1, byte-verified against the repo copy). Three unreferenced PDFs remain in `/public` — client chose to leave them as-is | ✅ Closed |
| Datasheet gating | `/products` → **ungated direct PDFs** (client's stated "model to copy"), desktop + mobile. `/contact` → per client follow-up (Rohith), see below | ✅ Committed |
| Coming-soon verticals | Five vertical cards render dimmed **non-link chips**; ten "COMING SOON" buttons render as plain status labels. Honest states, no dead clicks | ✅ Committed |

---

## Client follow-up (Rohith) — contact "Datasheets & SDK" modal

### The reply
The button says "Download Datasheets & SDK" but the modal header says "Request The SDK" — a visitor looking for hardware documentation is greeted by a huge SDK doc. Better: after the form, offer **two choices — Download Datasheet / Download SDK — whichever they click downloads.**

### What we implemented (committed `f00ca6c`)
- Modal header on `/contact` renamed to **"Download Datasheet and SDK"** (desktop + mobile).
- Submit → **no auto-download** → confirmation step shows two buttons: **⬇ Download Datasheet** (`/GPX10-Pro-Datasheet.pdf`) and **⬇ Download SDK** (Model_Forge zip) — whichever they click downloads.
- Lead capture unchanged: form still posts to the newsletter/lead pipeline before the choice screen.
- Scoped strictly to `/contact` — all other SDK funnels (developer, products) keep their existing single-download flow.

### How we verified
Full verification gate passed; the rendered payload shows the new title and both options; APIs validated (422 on bad payloads, no 500s).

---

## "What's working well" — independently confirmed on prod
- **Vertical funnels:** every CTA wired — `/contact` ×6, `/contact#calendar` ×4, `/developer` ×4, `/SOM` ×3, `/model-zoo` ×3, `/evk` ×2 (spot-checked on `/applications/wearables`).
- **Partners page:** zero dead links (only the functional header trigger).
- **All three product PDFs** (datasheet, brief, architecture whitepaper) are real files serving on prod.
- **/products** confirmed as the model page; the rest of the site was brought to its standard.

---

## Outstanding items (none are code)

| # | Item | Owner |
|---|---|---|
| 1 | Post-deploy spot-checks (news grid ~57 linked cards, mobile 4-field form, contact modal choice flow, products direct PDFs, wins preview) | Engineering |
| 2 | External coverage URLs for the two company-page article cards (IoT Insider feature; Physical AI piece — an on-site candidate exists at `/article/physical-ai-will-not-scale-on-cloud-dependent-architectures`) | Client |
| 3 | GitHub repository URL — client confirmed no repo yet; "Coming Soon" state is correct until then | Client |
| 4 | Mailchimp end-to-end submit test (footer + popup) | Engineering |
| 5 | Analytics re-pull **filtered to after Dec 11** (pre-deploy vertical attribution was polluted) | Engineering + CRO agency |

---

## Commit record
| Commit | Contents |
|---|---|
| `f00ca6c` | Client audit batch — 21 files, +377/−203: mobile form fix, contact modal rename + download choices, ungated product downloads, case-study previews, news-grid query fix, site-wide dead-link sweep, SOM/tech canonical fallbacks |
| `9547f50` | `/ces` → `/CES-2027` 308 redirect (pre-existing working-tree change, committed and shipped) |
