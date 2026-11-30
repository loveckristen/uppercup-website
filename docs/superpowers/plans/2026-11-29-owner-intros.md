# Owner Intros Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clicking a boxer panel on the homepage opens a comic speech bubble below the pair introducing Lily or Normand.

**Architecture:** Each `.strip` image is wrapped in a `<button data-owner>`; one shared `.owners` bubble follows the strip. A small IIFE added to `assets/js/home.js` toggles it. Styles go in `assets/css/style.css` next to the existing About/strip rules.

**Tech Stack:** Static HTML, plain CSS, vanilla ES5 JS (match `home.js` style: `var`, IIFE). No build step. Served by `python3 -m http.server 4173` (launch config "site").

**Spec:** `docs/superpowers/specs/2026-11-29-owner-intros-design.md`

## Global Constraints

- Pages: `index.html` (FR) and `en/index.html` (EN); both load `home.js` and `style.css`.
- Colours only from existing vars: `--ink`, `--paper`, `--yellow`, `--blue`, `--red`. Border `var(--rule) solid var(--ink)`. Name in `var(--display)`.
- Boxe Office link: `https://www.boxeoffice.com/`, `target="_blank" rel="noopener"`.
- Placeholder copy exactly as in the spec's "Placeholder copy" section.
- Motion respects `prefers-reduced-motion`; the existing hook-in / slam-up entrance and hover tilt must keep working.

## Review Focus

- Wrapping imgs in buttons makes every img a `:first-child` and `:last-child` — the existing `.strip img:first-child` / `:last-child` rules must be re-targeted to `.strip > :first-child img` / `.strip > :last-child img`, or both panels get the same animation and offset. (Task 1, step 4 check.)
- His panel's 18% top offset moves from the img to his button, or the layout shifts. (Task 1, step 4 check.)
- Keyboard: Tab reaches both panels with a visible focus ring; Enter/Space opens; Escape closes and returns focus to the panel that opened it. (Task 1, step 4 check.)
- Phone width (375px): bubble fits inside the wrap with no horizontal scroll, tail sits under the active panel. (Task 1, step 4 check.)
- `home.js` listens for `animationend` on `strip.lastElementChild` (now a button); the event bubbles up from the img, so it still fires — confirm hover tilt works after the entrance. (Task 1, step 4 check.)

---

### Task 1: Owner bubble on the French homepage (markup, CSS, JS)

**Files:**
- Modify: `index.html:95-98` (the `.strip` div)
- Modify: `assets/css/style.css:421-495` (strip rules) + new `.owners` block after them
- Modify: `assets/js/home.js` (append a second IIFE)

**Interfaces:**
- Produces (markup contract Task 2 copies):
  - `<button type="button" class="strip__panel" data-owner="lily|normand" aria-controls="owners" aria-expanded="false" aria-label="…">` wrapping each existing `<img>` (img alt unchanged).
  - `<div class="owners" id="owners" hidden data-active="">` placed directly after `.strip` inside `.about__grid`'s first column — wrap `.strip` and `.owners` together in a new `<div class="about__people">` so the grid still has two children.
  - Inside: `<button type="button" class="owners__close" aria-label="Fermer">×</button>` and two `<div class="owners__card" data-owner="lily|normand">` each with `<h3 class="owners__name display">Lily</h3>`, `<p class="owners__role">…</p>`, `<p>…</p>`; Normand's card adds `<a class="owners__link" href="https://www.boxeoffice.com/" target="_blank" rel="noopener">…</a>`.
  - FR aria-labels: "Rencontrer Lily", "Rencontrer Normand".
- JS behaviour keyed only on `.strip__panel[data-owner]`, `#owners`, `.owners__card[data-owner]`, `.owners__close` — no page-specific strings.

- [ ] **Step 1: Update `index.html` markup** per the Interfaces block, with the FR placeholder copy from the spec.

- [ ] **Step 2: CSS**
  - Re-target strip rules: `.strip img:first-child` → `.strip > :first-child img`, `.strip img:last-child` → `.strip > :last-child img` (animation, hover). Move `margin-top: 18%` to `.strip > :last-child`.
  - `.strip__panel`: reset button (`padding:0; border:0; background:none; cursor:pointer; display:block`); `:focus-visible` outline `3px solid var(--blue)` offset 4px.
  - `.owners`: `position:relative; margin-top:28px; border:var(--rule) solid var(--ink); background:var(--paper); padding:1.25rem 3rem 1.25rem 1.5rem; box-shadow:6px 6px 0 var(--yellow)`.
  - Tail: `::before` (ink) and `::after` (paper) triangles on top edge; `left:25%` when `[data-active="lily"]`, `left:75%` when `[data-active="normand"]` (translateX(-50%)).
  - Only the card matching `data-active` shows (`.owners__card { display:none }` + attribute selectors).
  - `.owners__role` small caps-ish in `--red`; `.owners__link` bold ink with yellow underline.
  - Pop-in keyframe (scale .92→1, opacity 0→1, ~0.25s) inside the existing `prefers-reduced-motion: no-preference` block.

- [ ] **Step 3: JS** — append IIFE `setupOwners()` to `home.js`:
  - `open(name, panel)`: set `data-active`, remove `hidden`, set `aria-expanded="true"` on that panel and `false` on the other, remember panel.
  - `close()`: set `hidden`, clear `data-active`, both `aria-expanded="false"`, focus the remembered panel.
  - Panel click: if bubble open on same owner → `close()`, else `open()`. Close button click → `close()`. `keydown` Escape on document while open → `close()`.

- [ ] **Step 4: Verify in the preview** (`preview_start` "site", http://localhost:4173/)
  - Scroll to the section: her panel hooks in from the left, his slams up, his still sits lower. Hover tilts each differently.
  - Click Lily → bubble with Lily copy, tail under left panel; `aria-expanded="true"` on her button. Click Normand → switches, tail right, Boxe Office link present with `target="_blank"`. Click Normand again → closes. Open, press Escape → closes, focus on the panel.
  - Tab to panels: focus ring visible; Enter opens.
  - `resize_window` mobile: `document.documentElement.scrollWidth === innerWidth`, bubble readable, tail aligned. Reset to desktop.
  - `read_console_messages` onlyErrors: none.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/css/style.css assets/js/home.js
git commit -m "Add owner intro bubble to the French homepage"
```

### Task 2: English homepage

**Files:**
- Modify: `en/index.html:95-98`

**Interfaces:**
- Consumes: Task 1's markup contract exactly; EN aria-labels "Meet Lily", "Meet Normand", close "Close"; EN placeholder copy from the spec.

- [ ] **Step 1: Update `en/index.html`** with the same structure and EN copy.
- [ ] **Step 2: Verify** at http://localhost:4173/en/ — same click/switch/close/Escape checks as Task 1 step 4; EN text shows; no console errors.
- [ ] **Step 3: Commit**

```bash
git add en/index.html
git commit -m "Add owner intro bubble to the English homepage"
```
