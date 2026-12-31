# FlavorNest Vietnam – SEO & quality audit (31 Dec 2026)

Branch: `feature/seo-upgrade` (not pushed, not deployed). Base: `8953c74`.
Method: full production build (`npm run build`), `next start`, crawl of all sitemap URLs (1,000 pages),
Lighthouse 12 mobile (simulated slow 4G, 3 runs, median), browser checks with and without JavaScript.

Severity: **P0** hurts Google or users right now · **P1** clear loss · **P2** worth fixing · **P3** nice to have.
Status: ✅ fixed on this branch · 🟡 partly · ⬜ open.

---

## 1. SEO

| # | Sev | Finding | Status |
|---|---|---|---|
| S1 | P0 | **9 recipe pages showed empty steps.** Their data used `instruction` instead of `description`; RecipeLayout rendered nothing (thin pages, no HowToStep text). | ✅ RecipeLayout reads both |
| S2 | P0 | **/recipes had no content in the server HTML** (274 words, 0 H1). `useSearchParams` made the whole listing client-only. | ✅ listing prerendered, first 48 cards in HTML |
| S3 | P0 | **11 recipe URLs show another dish's content** (copy-paste: e.g. `ga-nuong-mat-ong` is a *canh rau ngót* recipe, `che-dau-xanh` is a flan). Duplicate titles/descriptions. | 🟡 canonical → original page and removed from sitemap (`src/data/canonical-overrides.json`). **Rewrite needed** |
| S4 | P1 | **2 × H1 on 889 recipe pages** (print card used an H1). | ✅ |
| S5 | P1 | **Missing canonical** on `/recipes/north`, 8 `/categories/*`, `/stories/about`. | ✅ |
| S6 | P1 | **"FlavorNest Vietnam" twice in the title** on 9 pages. | ✅ |
| S7 | P1 | **336 titles longer than 65 characters** (cut off in Google). | ✅ shortened at build to Vietnamese name + short English hint; 1 left |
| S8 | P1 | Sitemap listed non-canonical URLs (`bun-bo-hue`, `goi-cuon`, the 11 duplicates) and gave every URL the build date as `lastmod`. | ✅ |
| S9 | P2 | Recipe JSON-LD: no `url`/`mainEntityOfPage`, ingredient strings with double spaces, sentence as `alternateName`, empty steps possible. | ✅ |
| S10 | P2 | 30 recipe-shaped entries with invented `rating`/`reviews` sat in `stories-data.ts` (not shown, but fake data in the repo). | ✅ removed |
| S11 | P2 | Recipe data files still carry invented `rating`/`reviewCount` numbers (used only to sort "Trending" on the home page, **not** shown and **not** in schema). | ⬜ replace with real GA4 page views |
| S12 | P2 | ~480 recipes have no hero photo → no `image` in schema (correct, but no recipe rich result). | 🟡 tool ready: `scripts/hero-images/` + `docs/photos-needed.md` |
| S13 | P2 | 2 stories (`cafe-trung-hanoi-egg-coffee`, `vietnamese-iced-coffee-story`) have no H1 and ~275 words in HTML. | ⬜ |
| S14 | P3 | `/categories/*` overlap with `/recipes/*` listings (thin, ~310 words). | ⬜ add intro text or noindex |
| S15 | P3 | `robots.txt` did not block `/admin`, `/account`. | ✅ |

Checked and fine: every sitemap URL returns 200 · every page has its own title and description ·
no `noindex` page in the sitemap · no `aggregateRating` anywhere · JSON-LD parses on all pages.

## 2. Speed (Lighthouse mobile, median of 3)

| Page | Perf before | Perf after | LCP before | LCP after | A11y before → after |
|---|---|---|---|---|---|
| `/` | 68 | 70 | 11.1 s | 6.7 s | 92 → 96 |
| `/recipes` | 69 | 76 | 12.8 s | 4.8 s | 91 → 96 |
| `/recipes/pho-bo` | 70 | 82 | 7.1 s | 4.0 s | 91 → 96 |
| `/recipes/banh-mi` | 78 | 81 | 4.8 s | 4.2 s | 92 → 97 |
| `/recipes/che-kho` | 78 | 82 | 4.8 s | 4.0 s | 92 → 97 |
| `/stories/tet-2027` | 84 | 84 | 4.0 s | 3.9 s | 91 → 96 |
| `/how-to` | 76 | 81 | 5.1 s | ~3.9 s | 87 → 93 |

SEO 100 and Best Practices 96 before and after. Local lab numbers: Google Analytics is blocked in
this sandbox and the machine is shared, so single runs vary by ±8 points. Re-measure on Vercel.

| # | Sev | Finding | Status |
|---|---|---|---|
| P1 | P0 | **Hero text/images faded in from `opacity: 0`** on 42 pages: nothing visible until JavaScript ran (LCP render delay 3–5 s; invisible without JS). | ✅ content visible in HTML, slide-in kept |
| P2 | P0 | **/recipes shipped all recipe data files in client JS** (730 KB chunk). | ✅ cards built on the server; full index from static `/api/recipe-index` |
| P3 | P1 | 178 images over 120 KB (up to 800 KB, 2400 px); icons shown at 56 px were 300 KB PNGs. Images are served unoptimized (Vercel quota). | ✅ re-encoded in place: 52 MB → 32 MB (`scripts/optimize-public-images.mjs`) |
| P4 | P1 | `hero-bg.jpg` preloaded on **every** page. | ✅ only the home page loads it |
| P5 | P2 | Main thread 3–6 s: framer-motion on most components, large client pages (`pho-bo`, home sections). | ⬜ biggest remaining lever |
| P6 | P2 | 24 font CSS files (Playfair 12 weights/italics, Manrope, DM Sans). | ⬜ keep only used weights |
| P7 | P2 | Images unoptimized because of the Vercel quota (exceeded by bots in Nov). | ⬜ with bot protection on, try `unoptimized: false` again or a free image CDN |

**Lighthouse 90+ on mobile is not reached yet.** Remaining blockers: client-side JavaScript (P5),
unoptimized images (P7), fonts (P6).

## 3. Mobile & accessibility

| # | Sev | Finding | Status |
|---|---|---|---|
| M1 | P1 | `maximumScale: 1, userScalable: false`: users could not zoom (WCAG 1.4.4). | ✅ |
| M2 | P2 | Low contrast: amber buttons with white text, grey captions `rgba(75,46,26,0.55)`. | ⬜ |
| M3 | P2 | Touch targets under 24 px in footer/language menu; `aria-label` of logo/language button differs from visible text. | ⬜ |
| M4 | P3 | `/how-to` `<dl>` structure invalid. | ⬜ |

## 4. Login security

| # | Sev | Finding | Status |
|---|---|---|---|
| A1 | P0 | **`getUserByEmail` was an exported server action** (= public endpoint) returning the whole user row **including the password hash**. Not used anywhere. | ✅ removed |
| A2 | P1 | No limit on password attempts (login) or sign-ups. | ✅ 10 logins / 15 min and 5 sign-ups / hour per email (in-memory, per instance). For a hard limit use Upstash Redis |
| A3 | P1 | `/account` not covered by the auth proxy (only `/profile`, `/favorites`). | ✅ |
| A4 | P2 | `/account` page shows mock data (`MOCK_USER`), not the signed-in user. | ⬜ |
| A5 | P2 | `@ts-ignore` in session callback. | ✅ typed |
| A6 | P3 | Password rule: 8+ chars, 1 upper case, 1 digit; bcrypt cost 10. OK. Google/Facebook OAuth via NextAuth v5. | – |

## 5. Broken links

| # | Sev | Finding | Status |
|---|---|---|---|
| L1 | P1 | 45 internal links to missing pages (fixed in the 29–30 Dec patches: nuoc-cham guide, canh-chua, ga-nuong…). | ✅ |
| L2 | P1 | `/stories/[slug]` showed the bún chả article for **any** unknown URL (200, duplicate content). | ✅ 404 |
| L3 | P2 | Internal `<a href>` instead of `<Link>` (7 places). | ✅ |

## 6. Duplicate / wrong content

Pages that need a real rewrite (canonical points to the original until then):

| URL | Shows | Canonical now |
|---|---|---|
| `/recipes/ga-nuong-mat-ong` | canh rau ngót | `canh-rau-ngot-thit-bam` |
| `/recipes/ga-nuong-muoi-ot` | canh rau ngót | `canh-rau-ngot-thit-bam` |
| `/recipes/che-dau-xanh` | bánh flan | `banh-flan` |
| `/recipes/xoai-lac-dua-nuoc-cot-dua` | bánh flan | `banh-flan` |
| `/recipes/nuoc-ep-dua-hau` | nước mía | `nuoc-mia` |
| `/recipes/nuoc-la-dua` | nước mía | `nuoc-mia` |
| `/recipes/nuoc-mat-ong-chanh` | nước sâm | `nuoc-sam` |
| `/recipes/mam-ruoc-quang-binh` | identical file to mắm nêm | `mam-nem-da-nang` |
| `/recipes/che-bap-quang-ngai` | identical file | `che-bap-da-nang` |
| `/recipes/com-tam-saigon` | same dish | `com-tam` |
| `/recipes/sweet-mango-sticky-rice` | same dish | `mango-sticky-rice` |

When a page is rewritten, delete its line in `src/data/canonical-overrides.json`.

## 7. Code health

| # | Finding | Status |
|---|---|---|
| C1 | `tsc` had 112 errors (hidden by `ignoreBuildErrors`). | ✅ 0 errors, `npm run typecheck` |
| C2 | ESLint had 452 errors. | ✅ 0 errors (175 warnings). Rule changes: `react/no-unescaped-entities` off (prose), `react-hooks/set-state-in-effect` → warning |
| C3 | Stray files in the repo root (`page.tsx`, `patch.js`, `che-*/page.tsx`, `findstr`, `git`, `npm`, `[0m` …). | ⬜ delete them yourself (ignored by lint for now) |
| C4 | `next.config.ts` still has `typescript.ignoreBuildErrors: true`. | ⬜ set to `false` once you are used to `npm run typecheck` |

## 8. New features on this branch

- **Shopping in Germany** on every recipe without hand-written swaps: German name, shop type, swap
  (`src/data/germany-ingredients.ts`, 70 ingredients).
- **Shopping list**: "🛒 Add to shopping list" on recipes (scaled to the chosen servings) → `/shopping-list`,
  grouped by shop with German names, copy/clear (localStorage `fn_shopping`).
- **Techniques in this recipe**: links from each recipe to the matching how-to guides.
- **/recipes filters**: ≤ 30 min, ≤ 1 hour, difficulty, 🛒 supermarket-friendly.
- Existing: servings scaler, large-text cook mode (screen stays on).
- **10 new recipes** `[CẦN NẤU THỬ]`: cá hồi kho tiêu, đậu hũ sốt cà chua, canh cải thảo thịt băm,
  cơm chiên trứng, cải thìa xào tỏi, bánh mì ốp la, cá sốt cà chua, mì xào bò, trứng chiên thịt băm,
  bò xào bông cải (`src/data/recipes-supermarket.ts`). Photos: `docs/photos-needed.md`.
