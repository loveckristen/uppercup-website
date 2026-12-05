# Contact page map — design (short)

**Intent:** visitors see where the café is without leaving the site. Today the
address is only a link out to Google Maps.

**Scope:** the contact pages only (`contact.html`, `en/contact.html`). The home
page "Nous trouver / Find us" section and every footer keep the plain address
link. *(Owner's choice: "Contact page only".)*

**Design**
- A Google Maps embed replaces the cup-and-map Instagram photo
  (`figure.shot`) under the yellow "Ou passez nous voir / Or drop by" panel.
  The photo already played the "where is it" role; Instagram stays linked from
  the panel.
- Embed: `https://maps.google.com/maps?q=L%27Uppercup%2C+Montr%C3%A9al&hl=fr|en&z=16&output=embed`, which opens the café's Google listing (pin labelled with its name, plus a card with address, rating and directions)
  in an `<iframe>` with `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`,
  `title="Carte : Café L'Uppercup"` / `"Map: Café L'Uppercup"`.
- Framed like the other media (`.shot`, ink border). Height 360px on phones;
  ≥ 900px the map stretches to match the yellow panel's height (min 360px).
- The address link in the panel stays, so phones still open the Maps app.
- `style.css?v=14` → `v=15` on all fourteen pages.

**Approaches**
- Keyless `output=embed` iframe — **picked**: free, nothing to set up.
- Maps Embed API with an API key — more options, but needs a Google Cloud
  account and key for no visible gain.
- Static map image — lightest, but not zoomable or pannable.

**Non-goals:** a map on the home page or in footers; directions or a custom styled map.

**Note for the owner:** an embedded Google map lets Google set its own cookies
for visitors who scroll to it (the old link didn't).

**Builder's calls:** the unused `assets/img/cup-map.webp` is deleted (it was
only used on the contact pages); map zoom 16.
