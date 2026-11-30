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
