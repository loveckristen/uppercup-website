# Loyalty Card Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a bilingual loyalty-card page with a tappable 19-stamp demo card, linked from every page.

**Architecture:** Two new static pages cloned from the Specialties template. The card is a list of 19 `<button>` stamps; `assets/js/loyalty.js` (ES5 IIFE, like `home.js`) holds a count in memory and syncs classes, `aria-pressed`, reward highlights and a live region. Styles are appended to `assets/css/style.css`.

**Tech Stack:** Static HTML, plain CSS, vanilla ES5 JS. No build, no dependencies. Preview: launch config "site" → http://localhost:4173.

**Spec:** `docs/superpowers/specs/2026-11-29-loyalty-card-design.md`

## Global Constraints

- Offer: "9 coffees → 10th free"; "19 → free boxing **or** fitness class at Boxe Office". Never 20. No café "open gym".
- Boxe Office link: `https://www.boxeoffice.com/`, `target="_blank" rel="noopener"`.
- Nothing stored (no localStorage/cookies). Reload resets.
- Without JS: card and both rewards readable as static content; reset button hidden.
- Colours only from `:root` vars; border `var(--rule) solid var(--ink)`; headings `var(--display)`.
- Motion only inside `@media (prefers-reduced-motion: no-preference)`.
- Stamps ≥ 44×44px; no horizontal scroll at 375px.
- All copy exactly as in the spec's "Page content" section.
- Stylesheet link becomes `style.css?v=13` on all twelve pages (README rule).

## Review Focus

- Undo rule: tapping the highest filled stamp drops to n−1; tapping a lower filled stamp sets count to that stamp (does not undo). Check 7→7 gives 6, and 7→3 gives 3. (Task 1 step 3.)
- Dropping below 19 after the K.O. removes the burst and the Boxe Office highlight; dropping below 10 removes the coffee highlight. (Task 1 step 3.)
- Live region announces each change once (no double announcements), and announces the reward when reached. (Task 1 step 3.)
- Start over returns focus somewhere sensible (stamp 01), since the button hides itself at count 0. (Task 1 step 3.)
- Nav with an extra link at 375px wraps cleanly and the EN/FR toggle doesn't overlap a link. (Task 3 step 3.)

---

### Task 1: French page, card styles and script

**Files:**
- Create: `fidelite.html`
- Create: `assets/js/loyalty.js`
- Modify: `assets/css/style.css` (append `/* ---------- Loyalty card ---------- */` block at end)

**Interfaces:**
- Produces markup contract (Task 2 copies it):
  - `<section class="loyalty" data-loyalty>` containing:
    - `<ol class="loyalty__card" aria-label="Carte de fidélité, 19 tampons">` with 19 `<li><button type="button" class="stamp" data-n="1..19" aria-pressed="false" aria-label="Tampon 1">01</button></li>`. Stamp 10 adds class `stamp--coffee` and inner `<span class="stamp__tag">Offert</span>`; stamp 19 adds `stamp--ko` and `<span class="stamp__tag">K.O.</span>`.
    - `<div class="loyalty__burst" aria-hidden="true">K.O. !</div>` (hidden unless `.is-ko` on section).
    - `<ul class="loyalty__rewards">` with `<li class="reward" data-at="10">…</li>` and `<li class="reward" data-at="19">… <a href="https://www.boxeoffice.com/" target="_blank" rel="noopener">Voir Boxe Office →</a></li>`; each has `<span class="reward__won">Gagné !</span>` (shown only when `.is-won`).
    - `<p class="loyalty__status" aria-live="polite"></p>` and `<button type="button" class="btn loyalty__reset" hidden>Recommencer</button>`.
  - Strings the script needs come from `data-` attributes on the section so the JS has no language text: `data-status="{n} tampons sur 19"`, `data-won-10="Café offert !"`, `data-won-19="K.O. ! Cours gratuit chez Boxe Office !"`.
- JS state classes: `.stamp.is-on`, `.stamp.is-pow` (tapped, transient), `.reward.is-won`, section `.is-ko`.

- [ ] **Step 1: Create `fidelite.html`** from `specialites.html`'s head/header/footer: title "Carte de fidélité | Café L'Uppercup", description, hreflang alternates to `fidelite.html` / `en/loyalty.html`, nav per Task 3's list with `aria-current="page"` on Fidélité, EN toggle → `en/loyalty.html`. `page-head` with h1 "Carte de fidélité" and lead "Votre café peut vous mener plus loin…". Then the `.loyalty` section per contract, then "Demandez votre carte au comptoir." and the small print. Load `assets/js/loyalty.js` with `defer`.

- [ ] **Step 2: CSS + `loyalty.js`**
  - Card: `panel--yellow`-like yellow, ink border, `display:grid; grid-template-columns:repeat(auto-fill, minmax(52px,1fr)); gap:10px`, list-style none.
  - `.stamp`: 52px circle, ink border, paper fill, display font numbers; `.is-on` ink fill with yellow number; `--coffee` and `--ko` visually distinct (ko = red starburst via `clip-path: polygon(...)`); focus-visible blue outline.
  - `.reward.is-won`: yellow highlight + visible `.reward__won`; `.reward__won` hidden otherwise.
  - `.loyalty.is-ko .loyalty__burst`: shown, centred over the card, red display text; pop keyframes (motion-guarded). `.is-pow` scale bump keyframe (motion-guarded).
  - `loyalty.js`: `setCount(n)` updates stamps (`is-on`, `aria-pressed`), rewards, `.is-ko`, reset `hidden = n === 0`, status text from `data-status`, appended with the won message on the tap that crosses 10 or reaches 19. Click handler: `next = (n === count) ? n - 1 : n`. Reset: `setCount(0)` then focus stamp 1. Exit early if `[data-loyalty]` missing.

- [ ] **Step 3: Verify in preview** at http://localhost:4173/fidelite.html
  - RED first: before step 2's JS exists, tapping does nothing (confirms checks aren't vacuous).
  - Tap 7 → 7 stamps `is-on`, status "7 tampons sur 19". Tap 7 → 6. Tap 3 → 3.
  - Tap 10 → coffee reward `is-won`, status includes "Café offert !". Tap 19 → `.is-ko`, both rewards won. Tap 12 → no `.is-ko`, Boxe reward not won, coffee still won. Tap 9 → coffee not won.
  - Reset → count 0, reset hidden, focus on stamp 01.
  - Keyboard: Tab to stamps, Space/Enter toggles; focus ring visible.
  - 375px: `scrollWidth === innerWidth`, stamps ≥ 44px. Reset viewport.
  - JS disabled check: view with `loyalty.js` blocked (or confirm markup) — rewards readable, reset hidden.
  - Console errors: none. Screenshot desktop + mobile.

- [ ] **Step 4: Commit**

```bash
git add fidelite.html assets/js/loyalty.js assets/css/style.css
git commit -m "Add French loyalty card page with tappable stamp demo"
```

### Task 2: English page

**Files:**
- Create: `en/loyalty.html`

**Interfaces:**
- Consumes Task 1's contract. EN strings: title "Loyalty card | Café L'Uppercup"; h1 "Loyalty card"; lead "Your coffee can take you further…"; card label "Loyalty card, 19 stamps"; stamp labels "Stamp N"; tags "Free" / "K.O."; rewards and small print per spec; link "Visit Boxe Office →"; `data-status="{n} of 19 stamps"`, `data-won-10="Free coffee!"`, `data-won-19="K.O.! Free class at Boxe Office!"`; reset "Start over"; won tag "Earned!". Paths use `../assets/…`; FR toggle → `../fidelite.html`.

- [ ] **Step 1: Create `en/loyalty.html`.**
- [ ] **Step 2: Verify** at /en/loyalty.html: tap 10 → "Free coffee!", tap 19 → K.O., reset works, no console errors.
- [ ] **Step 3: Commit** `git add en/loyalty.html && git commit -m "Add English loyalty card page"`

### Task 3: Navigation, footer, README, cache bump

**Files:**
- Modify: nav + footer in `index.html`, `menu.html`, `specialites.html`, `journee-jeux.html`, `contact.html`, `en/index.html`, `en/menu.html`, `en/specialties.html`, `en/game-day.html`, `en/contact.html`
- Modify: `README.md` pages table
- Modify: `style.css?v=12` → `?v=13` on all twelve pages

**Interfaces:**
- Nav order: Menu · Spécialités · Journée jeux · **Fidélité** · Contact · EN (EN: Menu · Specialties · Game Day · **Loyalty** · Contact · FR). Link `href` relative like its neighbours.
- Footer: `<p class="foot__small"><a href="fidelite.html">Carte de fidélité</a></p>` after Journée jeux (EN: `loyalty.html`, "Loyalty card").
- README row: `| Loyalty | \`fidelite.html\` | \`en/loyalty.html\` |`, and "all ten pages" → "all twelve pages".

- [ ] **Step 1: Apply nav/footer edits** (scripted replace anchored on the Journée jeux / Game Day nav and footer lines; assert one match per file).
- [ ] **Step 2: README + `?v=13`**; `grep -c 'v=12'` across HTML → 0, `v=13` → 12 files; nav link count check: every page has exactly one `fidelite.html`/`loyalty.html` nav link.
- [ ] **Step 3: Verify** on a few pages in preview: link present, goes to the right page, at 375px nav wraps without overlap with the EN/FR toggle.
- [ ] **Step 4: Commit** `git commit -am "Link the loyalty card page from every page"`
