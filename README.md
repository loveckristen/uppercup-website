# Café L'Uppercup — Website

Website for Café L'Uppercup, a boxing-themed café in Montréal.

Plain static site: no build step, no dependencies.

## Pages

| Page | French | English |
| --- | --- | --- |
| Home | `index.html` | `en/index.html` |
| Menu | `menu.html` | `en/menu.html` |
| Contact | `contact.html` | `en/contact.html` |

Styles are in `assets/css/style.css`; images are in `assets/img/`.

## Contact form

The form on the contact pages sends through [Web3Forms](https://web3forms.com),
which emails each message to the café. `assets/js/contact.js` submits it without
leaving the page; without JavaScript the form posts normally.

To switch it on:

1. Enter the café's email address at web3forms.com to receive an access key.
2. Paste the key into the `access_key` hidden field in both `contact.html` and
   `en/contact.html`.
3. Delete the dashed-red "key missing" line in both files.

The key is meant to be public, so it is safe to commit.

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Where the details came from

The address, phone number, opening hours and Instagram link were copied from the
café's Google Maps listing on 2026-11-19. They appear on every page (info strip,
footer) and in the structured data in the `<head>` of both home pages, so update
all of those together if they change.

## Still needed from the café

Wrap any unconfirmed text in `<span class="tbc">` to outline it in dashed red.

- A Web3Forms access key for the contact form (see above)
- Confirmation that the Google listing details are current
- Food menu, if there is one
- Original image files (the current ones are cropped from phone screenshots)
