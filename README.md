# Café L'Uppercup — Website

Website for Café L'Uppercup, a boxing-themed café in Montréal.

Plain static site: no build step, no dependencies.

## Pages

| Page | French | English |
| --- | --- | --- |
| Home | `index.html` | `en/index.html` |
| Menu | `menu.html` | `en/menu.html` |

Styles are in `assets/css/style.css`; images are in `assets/img/`.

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

- Confirmation that the Google listing details are current
- Food menu, if there is one
- Original image files (the current ones are cropped from phone screenshots)
