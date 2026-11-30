# Uppertoons Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A bilingual monthly-showcase page of the Uppertoon comics: newest large, archive grid below, full-size viewer.

**Architecture:** Static list of `<li>` entries, newest first; CSS styles the first one as the featured issue. Each entry links to the full WebP; `assets/js/uppertoons.js` upgrades those links into a `<dialog>` viewer. Images are cropped/converted in-browser by a throwaway tool page and saved through the throwaway local helper used for frame extraction.

**Tech Stack:** Static HTML/CSS, vanilla ES5 JS, no build. Preview "site" → http://localhost:4173. Throwaway image tooling: `.superpowers/uppertoon/` (git-excluded) + scratchpad `frame_saver.py` on :4181 via a temporary launch.json entry that is removed afterwards.

**Spec:** `docs/superpowers/specs/2026-11-30-uppertoons-design.md`

**Branch:** `uppertoons`, cut from `loyalty-card` (PR #8 still open; the nav already has Fidélité there). PR base: `loyalty-card`.

## Global Constraints

- Issue table, months and titles exactly as in the spec; #18 is newest; Dragon Ball page = "Hors-série" / "Special", listed last.
- Files: `uppertoons.html`, `en/uppertoons.html`, `assets/img/uppertoons/uppertoon-NN.webp` + `uppertoon-NN-thumb.webp` (NN = 01…18), `uppertoon-hs-dragon-ball.webp` + `-thumb.webp`.
- Full images 1080 wide (after crop), thumbs 480 wide; every `<img>` has width/height; all lazy except the featured image.
- Works without JS (links open the image). Viewer motion inside `prefers-reduced-motion: no-preference` only.
- Nav order: Menu · Spécialités · Journée jeux · Fidélité · **Uppertoons** · Contact (EN: … Loyalty · **Uppertoons** · Contact). Footer link after the loyalty one.
- `style.css?v=14` on all fourteen pages; README table + "all fourteen pages".
- Instagram link: `https://www.instagram.com/p/DeKsxWTpBeq/`.

## Review Focus

- Text legibility after WebP compression: the small print on #10–#14 must stay readable at full size. (Task 1 step 3.)
- Crop: side bars gone, no comic content cut off, on every image — not only the ones checked first. (Task 1 step 3.)
- Viewer: prev on the first / next on the last item (stop or wrap — wrap chosen), Escape and × return focus to the opening thumbnail, page doesn't scroll behind the open dialog. (Task 2 step 3.)
- Six nav links between 521 px and ~900 px, where the nav sits beside the wordmark: no overlap, sensible wrap. (Task 4 step 3.)
- Page weight on phones: total transferred on first load (featured full + thumbs) reasonable, < ~3 MB. (Task 2 step 3.)

---

### Task 1: Images

**Files:**
- Create: `.superpowers/uppertoon/convert.html` (throwaway, git-excluded)
- Create: `assets/img/uppertoons/*.webp` (38 files)
- Temporary: `.claude/launch.json` "frame-saver" entry (removed at end of task)

**Interfaces:**
- Produces: the 38 WebP files named per Global Constraints, plus each full image's final width×height (recorded in the ledger for Task 2's `width`/`height`).

- [ ] **Step 1:** Extend `frame_saver.py` to accept `PUT /save-asset/<name>.webp` into `assets/img/uppertoons/` (name regex `uppertoon-[a-z0-9-]{1,30}\.webp`).
- [ ] **Step 2:** `convert.html`: for each `frames/page-NN.png`, detect the crop box by scanning columns/rows from each edge for near-black (luma < 24 across ≥ 95% of the line); crop; draw to canvas at 1080 wide → `toBlob('image/webp', 0.86)`; and at 480 wide → `0.8`. Map frame → issue: page-02…page-19 → 01…18; page-01 → `hs-dragon-ball`; page-20 skipped.
- [ ] **Step 3: Verify:** 38 files exist; read full #10 and #12 images and confirm the small print is legible; contact-sheet all thumbs to check crops; record dimensions; total full ≈ / thumbs ≈ sizes.
- [ ] **Step 4:** Remove the temporary launch entry; commit `assets/img/uppertoons/`.

### Task 2: French page, styles, viewer

**Files:**
- Create: `uppertoons.html`, `assets/js/uppertoons.js`
- Modify: `assets/css/style.css` (append `/* ---------- Uppertoons ---------- */`)

**Interfaces:**
- Markup contract (Task 3 copies):
  - `<ol class="toons" data-toons data-label-prev="Précédente" data-label-next="Suivante" data-label-close="Fermer">`
  - Each `<li class="toon"><a class="toon__link" href="assets/img/uppertoons/uppertoon-18.webp"><img src="…-thumb.webp" (featured: full src) width height alt="…"></a><p class="toon__cap"><span class="toon__no">Uppertoon #18 · Septembre 2026</span> <span class="toon__title">Jump rope seminar &amp; social media</span></p></li>`
  - Featured = `.toon:first-child` (CSS); an `<h2>` "Ce mois-ci" above the list and an `<h2>` "Les numéros précédents" inserted before the second item is not possible in an `<ol>` → instead: featured `<figure class="toon-feature">` holds #18 and the `<ol>` holds #17…#1 + special. **Monthly edit:** move the current feature into the top of the `<ol>`, put the new one in the figure. *(Ruling vs spec's "first entry is featured": an `<ol>` can't carry a heading between items accessibly; two edits per month instead of one, both at the top of the page.)*
- `uppertoons.js`: builds one `<dialog class="viewer">` (img, caption, prev, next, close) from all `.toon__link` (feature + list) in DOM order; click → `showModal()`; ←/→ wrap; Escape/× close and focus the opener; `body.style.overflow` locked while open.

- [ ] **Step 1:** Create `uppertoons.html` from `fidelite.html`'s head/header/footer (title "Uppertoons | Café L'Uppercup", description, hreflang to `uppertoons.html` / `en/uppertoons.html`, nav with Uppertoons `aria-current`, EN toggle → `en/uppertoons.html`), page-head, feature figure, archive list (17 → 1, then hors-série), credits line with Instagram link. Alt texts: one sentence each, written from the comics read during brainstorming.
- [ ] **Step 2:** CSS (feature: two columns ≥ 900 px — image 60 %, caption; stacked below) + archive grid `repeat(auto-fill, minmax(150px, 1fr))`, ink borders, captions; viewer dialog full-height image `max-height: 90vh`, ink border, buttons in `.btn` style. JS per Interfaces.
- [ ] **Step 3: Verify** (RED first: before JS, clicking a thumb navigates to the image):
  - With JS: click #5 → dialog open, caption "#5", → shows #4 … wraps from special to #18; Escape closes, focus on #5 link; body not scrollable while open.
  - 375 px: no sideways scroll, feature stacked, grid 2 columns.
  - Network on first load: total image bytes noted (< ~3 MB); console errors none.
- [ ] **Step 4:** Commit.

### Task 3: English page

**Files:** Create `en/uppertoons.html`.

**Interfaces:** Task 2 contract. EN: lead "A comic a month, drawn for the café."; "This month", "Past issues", "Special"; months in English ("September 2026"); titles as drawn (unchanged); labels Previous/Next/Close; alt texts in English; credits "Drawn for L'Uppercup · See it on Instagram". Paths `../assets/…`.

- [ ] **Step 1:** Create the page. **Step 2:** Verify viewer + EN text, no console errors. **Step 3:** Commit.

### Task 4: Nav, footer, README, cache bump

**Files:** nav + footer on the twelve existing pages; `README.md`; `?v=13` → `?v=14` on all fourteen.

- [ ] **Step 1:** Scripted insert after the Fidélité/Loyalty nav and footer links (assert one match per file).
- [ ] **Step 2:** Counts: 14 pages × (nav 1, footer 1), v=13 → 0, v=14 → 14.
- [ ] **Step 3:** Verify nav at 375, 600, 800, 1024 px: no overlap, no sideways scroll.
- [ ] **Step 4:** Commit.
