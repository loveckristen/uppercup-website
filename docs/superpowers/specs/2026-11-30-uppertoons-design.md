# Uppertoons page — design

Date: 2026-11-30 · Size: small change (two new pages, images, nav on all pages)

## Intent

The Uppertoon is L'Uppercup's monthly comic, a tradition regulars look forward
to (Instagram post DeKsxWTpBeq, shared with Boxe Office). The page is a
**monthly showcase**: the newest Uppertoon front and centre, every earlier one
in an archive below, so regulars have a reason to check back each month.

## Source material

- No original files: stills were pulled from the post's 1080p video
  (1080×1398, one still per page, the sharpest mid-page frame). Text is
  legible at full size.
- 18 numbered issues, one page each, plus one unnumbered special:

| # | Month | Title as drawn |
|---|---|---|
| 1 | Avril 2025 | Séminaire échelle + Sugar Ray |
| 2 | Mai 2025 | Terrasse + Soft Boxe 3 |
| 3 | Juin 2025 | Une fête des pères pleine d'émotions |
| 4 | Juillet 2025 | Waving at buses |
| 5 | Août 2025 | Boxe Office au Gleason's Gym |
| 6 | Septembre 2025 | The double end bag |
| 7 | Octobre 2025 | Happy 91st birthday Tom! |
| 8 | Novembre 2025 | Happy 1 year L'Uppercup! |
| 9 | Décembre 2025 | Happy holidays! |
| 10 | Janvier 2026 | GPP |
| 11 | Février 2026 | Endurance |
| 12 | Mars 2026 | Cardio Boost |
| 13 | Avril 2026 | Burn & Blast |
| 14 | Mai 2026 | Power Burst |
| 15 | Juin 2026 | Run Club |
| 16 | Juillet 2026 | Norm et les pains aux bananes |
| 17 | Août 2026 | Ali punch le coach Norm |
| 18 | Septembre 2026 | Jump rope seminar & social media |
| — | Hors-série / Special | Barista Normand meets Dragon Ball |

- #18 is the newest (owner confirmed there are no newer ones yet).
- The video's last frame (logos only) is not a comic and is dropped.

## Goals

- New pages `uppertoons.html` (FR) and `en/uppertoons.html` (EN), same
  header/footer/comic style as the rest of the site.
- Nav link "Uppertoons" (same word in both languages) between
  Fidélité/Loyalty and Contact on all fourteen pages; footer link too.
- Adding next month's comic = add one image pair + one list entry at the top
  of each page. Nothing else moves.

## Non-goals

- Translating the comics (they are drawn bilingual as-is).
- A CMS, data file or build step.

## Anti-goals

- A page so heavy it's slow on phones (19 full PNGs ≈ 33 MB).
- Comics that only work with JavaScript.

## Approaches

1. **Plain list in the HTML, newest first; the first entry is styled as the
   featured "Ce mois-ci".** *Chosen.* One edit per language per month; works
   without JS; matches the site.
2. Data file rendered by a script. One edit per month, but blank without JS,
   invisible to search engines, unlike the rest of the site.
3. Separate featured block + archive. Two edits per language each month,
   easy to get out of sync.

## Page

- `h1` "Uppertoons"; lead "Une BD par mois, dessinée pour le café." /
  "A comic a month, drawn for the café."
- **Ce mois-ci / This month:** the first list entry, shown large (full page
  readable on desktop), caption "Uppertoon #18 · Septembre 2026" and the title.
- **Les numéros précédents / Past issues:** grid of thumbnails #17 → #1, each
  captioned "#N · Mois AAAA" + title; then the special, captioned
  "Hors-série" / "Special".
- Each entry is a link to the full-size image (works without JS). With JS, it
  opens a viewer (`<dialog>`): full page, caption, previous/next buttons,
  ←/→ keys, × and Escape close, focus returns to the thumbnail.
- Alt text: one short sentence per comic describing what happens (the comics
  are images of text, so this is the only way screen-reader users get them).
- Credits line: "Dessinées par l'équipe de L'Uppercup · Voir sur Instagram"
  linking the post. (Artist's name unknown; the pages carry a signature.)

## Images

- Crop the black side bars; export WebP to `assets/img/uppertoons/`:
  `uppertoon-NN.webp` (full, 1080 wide) and `uppertoon-NN-thumb.webp`
  (~480 wide); special = `uppertoon-hs-dragon-ball*.webp`.
- `width`/`height` on every img, `loading="lazy"` except the featured one.

## Left to the builder

Grid columns per breakpoint, viewer styling within the palette, exact
WebP quality (keep text crisp), alt-text wording.
