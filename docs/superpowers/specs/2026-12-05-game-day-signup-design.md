# Game Day sign-up on the website — design

Date: 2026-12-05 · Size: small change

## Intent

Let people sign up for Game Day on the café's own site instead of being sent to a Google
Form, while keeping every response in one place: the existing Google Form
("Game day", `1FAIpQLSfHwXwaqg8RysCcTqx9njKU0rV11w_4RLJH2NYO9Rp1dOGpxg`) and its
response sheet.

## Approaches

1. **Site-styled form that submits into the Google Form (chosen).** A form on the Game Day
   pages with the same four questions, posting to the form's `formResponse` endpoint
   using its field IDs. Responses land in the Google Form next to any sent from the form
   link. Matches the site's look and keeps visitors on the site. Trade-off: Google doesn't
   report back whether a submission was accepted, and if someone edits a question's
   options in the Google Form, the site's values must be updated to match.
2. Embed the Google Form in an iframe. Zero upkeep, but it looks like Google, not the café,
   and is awkward on phones.
3. Send sign-ups by email through Web3Forms (like the contact form). Matches the site, but
   responses would be split between an inbox and the Google Form.

## Decisions

- Same four required questions as the Google Form: names attending; time slot
  (1pm till 3pm / 3pm till 5pm); how they heard (Website / Friend / Poster /
  Instagram/TikTok); whether they sent the $12 e-transfer (Yes / No). The submitted values
  are the Google Form's exact option text; the labels are translated on the French page.
- **Hidden until dated** (decided by the café): the sign-up stays hidden until a date is set
  in one attribute, `data-date="YYYY-MM-DD"`, on each Game Day page. With a date that hasn't
  passed (Montréal time), the "next date coming soon" panel is swapped for a "Next Game
  Day: <date>" panel and the form appears. After the day passes, the page goes back to
  "coming soon" on its own.
- Placed as its own full-width section under the existing panels and video, so the video's
  height (it matches the panels beside it) is unaffected.
- Submitted without leaving the page; the confirmation shows in place.

## Left to the builder / known limits

- Visitors without JavaScript keep seeing "coming soon" (the date check needs JavaScript);
  that panel already gives the phone number.
- The Google Form doesn't record which Game Day a response is for. Before each new date,
  update the form's description and clear or archive the previous responses.
