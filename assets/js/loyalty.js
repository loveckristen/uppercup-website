// Loyalty card demo (fidelite.html / en/loyalty.html): tapping stamp N fills
// stamps 1..N; tapping the last filled stamp again takes one back. Rewards
// light up at 10 and at the last (K.O.) stamp. Nothing is saved: the real card is at the counter.
// Wording comes from data- attributes on the section, so this file has no
// French or English text of its own.
(function () {
  var card = document.querySelector('[data-loyalty]');
  if (!card) return;

  var stamps = card.querySelectorAll('.stamp[data-n]');
  var rewards = card.querySelectorAll('.reward[data-at]');
  var status = card.querySelector('.loyalty__status');
  var reset = card.querySelector('.loyalty__reset');
  var last = stamps.length; // the K.O. stamp
  var count = 0;

  function setCount(next, tapped) {
    var prev = count;
    count = next;

    for (var i = 0; i < stamps.length; i++) {
      var on = Number(stamps[i].getAttribute('data-n')) <= count;
      stamps[i].classList.toggle('is-on', on);
      stamps[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    for (var j = 0; j < rewards.length; j++) {
      rewards[j].classList.toggle('is-won', count >= Number(rewards[j].getAttribute('data-at')));
    }
    card.classList.toggle('is-ko', count >= last);
    reset.hidden = count === 0;

    // data-status-one (optional) is the singular, used for 0 and 1 in French.
    var template = (count <= 1 && card.getAttribute('data-status-one')) || card.getAttribute('data-status');
    var message = template.replace('{n}', count);
    var won = [];
    if (prev < 10 && count >= 10) won.push(card.getAttribute('data-won-10'));
    if (prev < last && count >= last) won.push(card.getAttribute('data-won-ko'));
    if (won.length) message += '. ' + won.join(' ');
    status.textContent = message;

    if (tapped && tapped.classList.contains('is-on')) {
      tapped.classList.remove('is-pow');
      void tapped.offsetWidth; // restart the pop if the same stamp is tapped twice
      tapped.classList.add('is-pow');
    }
  }

  for (var i = 0; i < stamps.length; i++) {
    stamps[i].addEventListener('click', function () {
      var n = Number(this.getAttribute('data-n'));
      setCount(n === count ? n - 1 : n, this);
    });
    stamps[i].addEventListener('animationend', function () {
      this.classList.remove('is-pow');
    });
  }

  reset.addEventListener('click', function () {
    setCount(0);
    stamps[0].focus();
  });
})();
