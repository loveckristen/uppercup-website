# Café L'Uppercup — Website

Website for Café L'Uppercup, a boxing-themed café in Montréal.

Plain static site: no build step, no dependencies.

## Pages

| Page | French | English |
| --- | --- | --- |
| Home | `index.html` | `en/index.html` |
| Menu | `menu.html` | `en/menu.html` |
| Specialties | `specialites.html` | `en/specialties.html` |
| Game Day | `journee-jeux.html` | `en/game-day.html` |
| Loyalty | `fidelite.html` | `en/loyalty.html` |
| Uppertoons | `uppertoons.html` | `en/uppertoons.html` |
| Contact | `contact.html` | `en/contact.html` |

Styles are in `assets/css/style.css`; images are in `assets/img/`.

Every page links the stylesheet as `style.css?v=N`. Raise the number on all fourteen
pages whenever the stylesheet changes, so returning visitors don't keep an old copy.

## Adding a new Uppertoon

Each month, on both `uppertoons.html` and `en/uppertoons.html`:

1. Add the images to `assets/img/uppertoons/`: `uppertoon-NN.webp` (full page,
   about 1080 px wide) and `uppertoon-NN-thumb.webp` (480 px wide).
2. Move the issue currently in `<figure class="toon-feature">` to the top of
   the `<ol class="toons__grid">` list, as an `<li class="toon">` like its
   neighbours: point the `<img>` at the `-thumb.webp` file, use the thumb's
   `width`/`height`, add `loading="lazy"`, and turn `<figcaption>` into `<p>`.
3. Put the new issue in the figure: full image, its real `width`/`height`,
   a caption ("Uppertoon #NN · Mois AAAA" / "Uppertoon #NN · Month YYYY") and
   a one-sentence `alt` describing what happens in the comic.

## Contact form

The form on the contact pages sends through [Web3Forms](https://web3forms.com),
which emails each message to the café. `assets/js/contact.js` submits it without
leaving the page; without JavaScript the form posts normally.

To switch it on:

1. Enter the café's email address at web3forms.com to receive an access key.
2. Paste the key into the `access_key` hidden field in `contact.html` and
   `en/contact.html`.
3. Delete the dashed-red "key missing" line in both files.

The key is meant to be public, so it is safe to commit.

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

This simple server can't send part of a file, which Safari and every iPhone or iPad
browser need in order to play the Game Day video. The video still plays in Chrome and
Firefox on a computer, and on any real web host.

## Photo wall

The six photos under "Du comptoir" / "From the counter" on the home pages are taken from
posts on the café's Instagram, and each one links to its post. To change one, save the
new image in `assets/img/` and update the tile's image, link and label in both
`index.html` and `en/index.html`.

## Game Day

The Game Day pages say the next date is coming soon and point to Instagram. The "last
time" details (price, games, time slots, booking by e-transfer) come from the café's
sign-up form for the November 14, 2026 edition. When a new date is set, replace the
yellow panel's text and button in `journee-jeux.html` and `en/game-day.html` with the
date and the sign-up link, and update the details if they changed.

The video (`assets/video/game-day.mp4`) is the café's Instagram reel announcing that
edition, cut just before its closing card with the November 14 date so it doesn't
advertise a past event. It starts on its own, muted and looping; visitors
turn the sound on with the player's controls. It stays paused for visitors whose device
asks for reduced motion.

## Specialties

The Specialties pages feature the Sugar Ray: the photo is the home page's hero shot,
and the details (20 g of protein, maple syrup) come from the caption of the café's
Instagram reel. The video (`assets/video/sugar-ray.mp4`) is that reel, saved from
Instagram; `assets/img/sugar-ray-poster.jpg` is a still from it. Like the Game Day
video, it starts on its own, muted and looping, and stays paused for visitors whose
device asks for reduced motion. Side by side, the panel and the whole photo set the
height (the photo is never cropped) and the video fills the frame beside them,
trimming a little off its edges, so both columns end on the same line.

To feature another drink, add a panel like the Sugar Ray one in both
`specialites.html` and `en/specialties.html`.

## Where the details came from

The address, phone number and opening hours were copied from the café's Google Maps
listing on 2026-11-19. The Instagram account is @cafeluppercup. They appear on every page (info strip,
footer) and in the structured data in the `<head>` of both home pages, so update
all of those together if they change.

## Still needed from the café

Wrap any unconfirmed text in `<span class="tbc">` to outline it in dashed red.

- A Web3Forms access key for the contact form (see above)
- The date of the next Game Day and its sign-up link (see Game Day below)
- Confirmation that the Google listing details are current
- Food menu, if there is one
- Original image files (apart from the photo wall, the current ones are cropped from
  phone screenshots)
