# Owner intros on the homepage — design

Date: 2026-11-29 · Size: small change

## Intent

Put faces to the café. L'Uppercup is run by a couple, Lily and Normand, and
Normand is a real boxing coach at Boxe Office — the boxing theme is theirs,
not decoration. Clicking either comic-boxer panel in the "Dans notre coin" /
"In our corner" section opens a short, cute intro to that owner.

## Goals

- Clicking her panel (boxer-her) opens Lily's intro; his panel (boxer-him)
  opens Normand's.
- Normand's intro mentions he coaches at Boxe Office and links to
  https://www.boxeoffice.com/ (new tab).
- Both pages: French `index.html` and English `en/index.html`.

## Non-goals

- Final copy. Names and text are placeholders the owners will replace.
- Photos of the real owners; the illustrations stay.

## Anti-goals

- Breaking the existing scroll-in swing or hover tilt on the panels.
- A bubble that covers the "Dans notre coin" text or overflows on phones.

## Approaches

1. **Panels become buttons + one shared bubble, small script in `home.js`.**
   *Chosen.* Sits in the page flow below the panels, tail points at whoever
   was clicked, accessible (aria-expanded, Escape closes). Needs JS, which the
   homepage already relies on.
2. Native `popover`, no script. Floats over content; anchoring under the
   right panel needs CSS anchor positioning, unreliable on older Safari.
3. CSS-only radio-button trick. No JS, but awkward to close and poor for
   screen readers.

## Design

- **Markup:** wrap each `.strip` image in a `<button>` (`aria-controls`,
  `aria-expanded`, label like "Rencontrer Lily" / "Meet Lily"). Below the
  strip, one bubble element (`hidden` by default) holding two intro panels;
  only the active one shows.
- **Look:** comic speech bubble — `var(--ink)` thick border matching the
  panels, light fill, a triangular tail on top positioned under the clicked
  panel's column (left for Lily, right for Normand). Name in the site's
  `display` heading style with a role line, two short sentences, a small ×
  close button. A quick pop-in (scale/opacity) that respects
  `prefers-reduced-motion`.
- **Behaviour:** click a panel → bubble opens with that person. Click the other
  panel → switches. Click the same panel again, the ×, or press Escape →
  closes (focus returns to the panel). One open at a time.
- **Existing motion:** buttons carry no transform of their own, so the img
  keeps its `.strip img` animation and hover tilt. Layout stays the same
  (his panel still offset down 18%).
- **Placeholder copy:**
  - FR — *Lily · Copropriétaire*: « Texte temporaire. Lily tient le comptoir
    et connaît la commande de chaque habitué. »
  - FR — *Normand · Copropriétaire et entraîneur de boxe*: « Texte
    temporaire. Quand il n'est pas derrière la machine, Normand entraîne à
    Boxe Office. » Link: « S'entraîner avec Normand à Boxe Office → »
  - EN — *Lily · Co-owner*: "Placeholder text. Lily runs the counter and
    knows every regular's order."
  - EN — *Normand · Co-owner & boxing coach*: "Placeholder text. When he's not
    on the machine, Normand coaches at Boxe Office." Link: "Train with
    Normand at Boxe Office →"

## Left to the builder

Exact bubble colours/spacing within the existing palette, tail size, and
animation timing.
