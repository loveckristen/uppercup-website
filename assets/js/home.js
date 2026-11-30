// Plays the boxer panels' entrance (see .strip in style.css) once they scroll into view.
(function () {
  var strip = document.querySelector('.strip');
  if (!strip || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  strip.classList.add('is-armed');

  var observer = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    strip.classList.add('is-in');
    strip.classList.remove('is-armed');
    observer.disconnect();
  }, { threshold: 0.3 });

  // Once his panel lands, drop the animation so the hover tilt can take over
  // (a finished animation's fill would otherwise pin the transform).
  strip.lastElementChild.addEventListener('animationend', function () {
    strip.classList.remove('is-in');
  });

  observer.observe(strip);
})();

// Clicking a boxer panel opens that owner's intro in the speech bubble below
// the strip (.owners in style.css). Same panel again, ×, or Escape closes it.
(function () {
  var bubble = document.getElementById('owners');
  var panels = document.querySelectorAll('.strip__panel[data-owner]');
  if (!bubble || !panels.length) return;

  var opener = null;

  function setExpanded(active) {
    for (var i = 0; i < panels.length; i++) {
      panels[i].setAttribute('aria-expanded', panels[i] === active ? 'true' : 'false');
    }
  }

  function open(panel) {
    bubble.setAttribute('data-active', panel.getAttribute('data-owner'));
    bubble.hidden = false;
    setExpanded(panel);
    opener = panel;
  }

  function close() {
    bubble.hidden = true;
    bubble.setAttribute('data-active', '');
    setExpanded(null);
    if (opener) opener.focus();
    opener = null;
  }

  for (var i = 0; i < panels.length; i++) {
    panels[i].addEventListener('click', function () {
      if (!bubble.hidden && opener === this) close();
      else open(this);
    });
  }

  bubble.querySelector('.owners__close').addEventListener('click', close);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !bubble.hidden) close();
  });
})();
