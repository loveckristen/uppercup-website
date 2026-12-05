# Contact Page Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show an embedded Google map of the café on both contact pages, in place of the cup-and-map photo.

**Architecture:** Static HTML. A `<figure class="shot shot--map">` holding a lazy keyless Google Maps `<iframe>` replaces the photo figure in `.stack`; a few CSS rules size it. No JavaScript.

**Tech Stack:** Static HTML/CSS, no build. Preview "site" → http://localhost:4173. No test framework: checks run in the browser preview (RED before, GREEN after).

**Spec:** `docs/superpowers/specs/2026-12-02-contact-map-design.md`

**Branch:** `contact-map`, from `main`.

## Global Constraints

- Contact pages only; home "Nous trouver / Find us" and all footers unchanged.
- iframe src: `https://maps.google.com/maps?q=L%27Uppercup%2C+Montr%C3%A9al&hl=fr&z=16&output=embed` (EN: `hl=en`). This matches the café's Google listing (named pin + card); the earlier name+address query showed no pin.
- iframe attributes: `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, `title="Carte : Café L'Uppercup"` / `title="Map: Café L'Uppercup"`.
- Address link in the yellow panel stays as is.
- `style.css?v=14` → `v=15` on all fourteen pages.
- Delete `assets/img/cup-map.webp` (no other users).

## Review Focus

- Phone width (375px): map full width, 360px tall, no sideways scroll.
- ≥ 900px: map no shorter than 360px and no taller than the yellow panel column needs; no blank gap under it.
- Keyboard: Tab reaches the map (iframe) after the panel links and doesn't trap focus.
- No console errors from our pages (Google's own iframe warnings are out of scope).
- Page without network to Google: the bordered box still holds its size (no layout collapse).

---

### Task 1: Map on both contact pages

**Files:**
- Modify: `contact.html`, `en/contact.html` (replace `<figure class="shot">…cup-map…</figure>`)
- Modify: `assets/css/style.css` (after `.shot video` rules)
- Modify: all fourteen pages (`?v=15`)
- Delete: `assets/img/cup-map.webp`

- [ ] **Step 1: RED** — at http://localhost:4173/contact.html, `document.querySelector('.stack iframe')` → `null`; `.shot img[src*="cup-map"]` exists.
- [ ] **Step 2:** Replace the figure on both pages with `<figure class="shot shot--map"><iframe …per Global Constraints…></iframe></figure>`.
- [ ] **Step 3:** CSS: `.shot--map iframe { display:block; width:100%; height:360px; border:0; }`; inside `@media (min-width: 900px)`: `.shot--map { min-height:360px; }` with the iframe filling the figure (`height:100%`) and the figure stretching in the `.stack` grid (`.stack { grid-template-rows: auto 1fr; }` scoped to the contact layout).
- [ ] **Step 4:** Bump `v=14` → `v=15` on fourteen pages; delete the photo.
- [ ] **Step 5: GREEN** — both pages: iframe present with the right `title`, `hl` and `loading="lazy"`; map visible in a screenshot at 1280px and 375px; `scrollWidth == clientWidth` at 375px; counts `v=15` → 14, `v=14` → 0, `cup-map` → 0; console has no errors from localhost.
- [ ] **Step 6:** Commit.
