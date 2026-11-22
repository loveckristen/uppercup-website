# Café L'Uppercup — Website

Website for Café L'Uppercup, a boxing-themed café in Montréal.

Plain static site: no build step, no dependencies.

## Pages

| Page | French | English |
| --- | --- | --- |
| Home | `index.html` | `en/index.html` |
| Menu | `menu.html` | `en/menu.html` |
| Catering | `traiteur.html` | `en/catering.html` |
| Contact | `contact.html` | `en/contact.html` |

Styles are in `assets/css/style.css`; images are in `assets/img/`.

Every page links the stylesheet as `style.css?v=N`. Raise the number on all eight
pages whenever the stylesheet changes, so returning visitors don't keep an old copy.

## Contact and catering forms

The forms on the contact and catering pages send through [Web3Forms](https://web3forms.com),
which emails each message to the café. `assets/js/contact.js` submits it without
leaving the page; without JavaScript the form posts normally.

To switch it on:

1. Enter the café's email address at web3forms.com to receive an access key.
2. Paste the key into the `access_key` hidden field in `contact.html`,
   `traiteur.html`, `en/contact.html` and `en/catering.html`.
3. Delete the dashed-red "key missing" line in each of those files.

The key is meant to be public, so it is safe to commit.

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Where the details came from

The address, phone number and opening hours were copied from the café's Google Maps
listing on 2026-11-19. The Instagram account is @cafeluppercup. They appear on every page (info strip,
footer) and in the structured data in the `<head>` of both home pages, so update
all of those together if they change.

## Still needed from the café

Wrap any unconfirmed text in `<span class="tbc">` to outline it in dashed red.

- A Web3Forms access key for the contact and catering forms (see above)
- Catering packages, à la carte items and prices
- Confirmation that the café may use the seating photo (`assets/img/seating.webp`),
  which came from its Google Maps listing
- Confirmation that the Google listing details are current
- Links to the Instagram posts the photo wall should point to (each photo opens the
  profile for now), and those posts' images if they should replace the current ones
- Food menu, if there is one
- Original image files (the current ones are cropped from phone screenshots)
