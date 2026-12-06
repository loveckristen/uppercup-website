// Game Day sign-up.
//
// 1. Shows the sign-up only once a date is set: put the date in data-date="YYYY-MM-DD" on
//    [data-gameday]. While that date hasn't passed (Montréal time), the "coming soon" panel
//    is swapped for the "next Game Day" panel and the form appears. With no date, or once
//    the day is over, the page stays on "coming soon".
// 2. Sends the form into the café's Google Form, so website sign-ups and sign-ups from the
//    form link end up in the same responses. Google doesn't say whether it accepted a
//    response (the request is "no-cors"), so a send that reaches Google counts as done.
(function () {
  var root = document.querySelector("[data-gameday]");
  if (!root) return;

  var iso = (root.dataset.date || "").trim();
  var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return;

  // Today's date in Montréal, as YYYY-MM-DD ("en-CA" formats dates that way).
  var today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Montreal", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  if (iso < today) return;

  var fr = document.documentElement.lang.indexOf("fr") === 0;
  // Noon UTC, formatted in UTC, so the day never shifts with the visitor's time zone.
  var day = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3], 12));
  var label = new Intl.DateTimeFormat(fr ? "fr-CA" : "en-CA", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric"
  }).format(day);

  document.querySelectorAll("[data-gameday-date]").forEach(function (el) { el.textContent = label; });
  document.querySelectorAll("[data-gameday-undated]").forEach(function (el) { el.hidden = true; });
  document.querySelectorAll("[data-gameday-dated]").forEach(function (el) { el.hidden = false; });

  var form = root.querySelector("form");
  if (!form || !window.fetch) return;

  var status = form.querySelector("[data-form-status]");
  var button = form.querySelector('button[type="submit"]');
  var text = form.dataset; // messages in the page's language: sending, sent, failed

  function show(message, state) {
    status.textContent = message;
    if (state) status.dataset.state = state;
    else delete status.dataset.state;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    button.disabled = true;
    show(text.sending);

    fetch(form.action, { method: "POST", mode: "no-cors", body: new URLSearchParams(new FormData(form)) })
      .then(function () {
        form.reset();
        show(text.sent.replace("{date}", label), "ok");
      })
      .catch(function () {
        show(text.failed, "error");
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
