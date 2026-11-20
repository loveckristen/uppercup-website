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

## Still needed from the café

Placeholders on the site are outlined in dashed red (`.tbc` in the HTML).

- Street address and a Google Maps link
- Opening hours
- Instagram handle
- Food menu, if there is one
- Original image files (the current ones are cropped from phone screenshots)
