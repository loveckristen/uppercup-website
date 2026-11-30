# Loyalty card page — design

Date: 2026-11-29 · Size: small change (two new pages + nav on all pages)

## Intent

Turn the café's fidelity-card poster into a page on the site, so people ask for
a card at the counter and learn that coffee here can lead to a free class at
Boxe Office (where Normand coaches). The stamp card is tappable as a playful
demo of how it fills up.

## The offer (confirmed by the owner)

- 9 coffees → the 10th is free.
- Reach 19 → a free boxing class **or** a free fitness class, both at
  Boxe Office: https://www.boxeoffice.com/ (new tab).
- Cards are collected at the counter.
- 19 stamps earn the class; like the 10th-coffee reward, the card shows the
  reward as the next spot, so the card has 20 stamps with the 20th marked "K.O."
  (owner update, 2026-11-30).
  There is no café "open gym"; that line from the poster is dropped.

## Goals

- New pages: `fidelite.html` (FR) and `en/loyalty.html` (EN), same header,
  footer and comic style as the other pages.
- Nav link "Fidélité" / "Loyalty" before Contact on all ten existing pages and
  the two new ones; `aria-current="page"` on the new pages; EN/FR language
  toggle cross-links. Footer link added next to Journée jeux / Game Day.
- README page table gains the row; stylesheet `?v=` bumped on all pages.

## Non-goals

- A real digital loyalty card: nothing is saved, no accounts, no QR codes.
- Reproducing the poster image; the card is drawn in HTML/CSS.

## Anti-goals

- Anything a customer could show staff as proof of stamps. The demo resets
  on reload and says so.
- Hiding the offer behind the interaction: without JS, the card and both
  rewards still read as plain content.

## Approaches

1. **Stamp buttons + small `assets/js/loyalty.js`.** *Chosen.* Same pattern as
   the homepage owner bubbles; accessible; degrades to static content.
2. CSS-only radio trick. Can't fill "up to" a stamp or trigger the K.O.
   moment cleanly; weak with screen readers.
3. Canvas / animation library. Heavy for 20 circles, inaccessible, and the site
   has no dependencies.

## Page content (top to bottom)

- `h1` "Carte de fidélité" / "Loyalty card"; lead line "Votre café peut vous
  mener plus loin…" / "Your coffee can take you further…".
- **Stamp card:** yellow card, thick ink border, 20 round stamps numbered
  01–20 in rows. Stamp 10 is marked with a cup and "Offert" / "Free";
  stamp 20 is a starburst marked "K.O.".
- **Rewards list** under the card:
  - ☕ "9 cafés → le 10e est offert" / "9 coffees → your 10th is free"
  - 🥊 "19 → BOUM ! Un cours de boxe ou de mise en forme gratuit chez
    Boxe Office" / "19 → BOOM! A free boxing or fitness class at Boxe Office",
    with link "Voir Boxe Office →" / "Visit Boxe Office →".
- "Demandez votre carte au comptoir." / "Ask for your card at the counter."
- Small print: "Démo pour le plaisir : la vraie carte vous attend au
  comptoir." / "Just for fun: the real card is waiting at the counter."

## Tap behaviour

- Each stamp is a `<button aria-pressed>`. Count starts at 0.
- Tap stamp *n* → count becomes *n* (stamps 1…n filled), with a small
  comic "pow" on the tapped stamp.
- Tap the highest filled stamp again → count becomes *n − 1* (undo).
- Count ≥ 10 → the coffee reward lights up (yellow highlight + "Gagné !" /
  "Earned!"). Count reaches 20 → "K.O. !" burst over the card and the
  Boxe Office reward lights up.
- "Recommencer" / "Start over" button (shown once count > 0) resets to 0.
- A polite live region announces "7 tampons sur 20" / "7 of 20 stamps",
  plus the reward when one is reached.
- Nothing is stored; reload resets.
- `prefers-reduced-motion`: no pow/burst animation; states still change.
- On phones the card wraps to rows that fit 375px without sideways scroll;
  stamps stay at least 44px tap targets.

## Left to the builder

Exact stamp layout per breakpoint, colours within the existing palette,
icon drawing (CSS/inline SVG/emoji), and animation timing.
