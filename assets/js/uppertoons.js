// Uppertoons viewer (uppertoons.html / en/uppertoons.html). Each comic is a
// plain link to its full-size image; this turns those links into a <dialog>
// with previous/next. Without JS (or without <dialog>) the links just open
// the image. Button labels come from data- attributes on [data-toons].
(function () {
  var root = document.querySelector('[data-toons]');
  if (!root || typeof HTMLDialogElement !== 'function') return;

  var links = root.querySelectorAll('.toon__link');
  if (!links.length) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'viewer';
  dialog.innerHTML =
    '<figure class="viewer__fig"><img class="viewer__img" alt=""><figcaption class="viewer__cap"></figcaption></figure>' +
    '<div class="viewer__bar">' +
    '<button type="button" class="btn viewer__prev"></button>' +
    '<button type="button" class="btn viewer__next"></button>' +
    '</div>' +
    '<button type="button" class="viewer__close"><span aria-hidden="true">×</span></button>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector('.viewer__img');
  var cap = dialog.querySelector('.viewer__cap');
  dialog.querySelector('.viewer__prev').textContent = '← ' + root.getAttribute('data-label-prev');
  dialog.querySelector('.viewer__next').textContent = root.getAttribute('data-label-next') + ' →';
  dialog.querySelector('.viewer__close').setAttribute('aria-label', root.getAttribute('data-label-close'));

  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + links.length) % links.length; // wraps at both ends
    var link = links[index];
    var thumb = link.querySelector('img');
    // Reserve the comic's shape before it loads so the buttons don't jump.
    img.style.setProperty('--ratio', thumb.getAttribute('width') / thumb.getAttribute('height'));
    img.src = link.getAttribute('href');
    img.alt = thumb.alt;
    cap.textContent = link.getAttribute('data-caption');
  }

  function open(i) {
    opener = links[i];
    show(i);
    document.documentElement.classList.add('has-viewer');
    dialog.showModal();
  }

  // Tidy up after closing. Called directly by our own close paths, and from
  // the dialog's 'close' event for Escape; safe to run twice.
  function finish() {
    document.documentElement.classList.remove('has-viewer');
    img.removeAttribute('src');
    if (opener) opener.focus();
    opener = null;
  }

  function close() {
    if (dialog.open) dialog.close();
    finish();
  }

  // The native event can arrive late (after a quick reopen), so only tidy up
  // if the dialog is really closed by then.
  dialog.addEventListener('close', function () {
    if (!dialog.open) finish();
  });

  for (var i = 0; i < links.length; i++) {
    (function (n) {
      links[n].addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
        e.preventDefault();
        open(n);
      });
    })(i);
  }

  dialog.querySelector('.viewer__prev').addEventListener('click', function () { show(index - 1); });
  dialog.querySelector('.viewer__next').addEventListener('click', function () { show(index + 1); });
  dialog.querySelector('.viewer__close').addEventListener('click', close);

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
  });

  // A click on the backdrop (outside the dialog's box) closes it.
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) close();
  });
})();
