// Sends the contact form to Web3Forms without leaving the page.
// Without JavaScript the form still posts normally and Web3Forms shows its own confirmation page.
(function () {
  var form = document.querySelector("[data-contact-form]");
  if (!form || !window.fetch) return;

  var status = form.querySelector("[data-form-status]");
  var button = form.querySelector('button[type="submit"]');
  var text = form.dataset; // messages in the page's language: sending, sent, failed, unset

  function show(message, state) {
    status.textContent = message;
    if (state) {
      status.dataset.state = state;
    } else {
      delete status.dataset.state;
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.elements.access_key.value.trim()) {
      show(text.unset, "error");
      return;
    }

    button.disabled = true;
    show(text.sending);

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    })
      .then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok || !data.success) throw new Error(data.message || "Send failed");
        });
      })
      .then(function () {
        form.reset();
        show(text.sent, "ok");
      })
      .catch(function () {
        show(text.failed, "error");
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
