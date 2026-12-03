// Section « Fonctions » : choisit la fonction active selon la position du défilement.
(function () {
  var story = document.querySelector('.story');
  if (!story) return;
  var track = story.querySelector('.story__track');
  var steps = Array.prototype.slice.call(story.querySelectorAll('.story__step'));
  var screens = Array.prototype.slice.call(story.querySelectorAll('.story__screens img'));
  var dotsBox = story.querySelector('.story__dots');
  var n = steps.length;
  var current = -1;

  // Points de navigation (téléphone)
  var dots = steps.map(function (step, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', step.querySelector('.story__label').textContent);
    b.addEventListener('click', function () { goTo(i); });
    dotsBox.appendChild(b);
    return b;
  });

  story.style.setProperty('--steps', n);
  story.classList.add('is-ready');

  function setActive(i) {
    if (i === current) return;
    current = i;
    steps.forEach(function (s, k) {
      s.classList.toggle('is-active', k === i);
      s.querySelector('.story__btn').setAttribute('aria-expanded', k === i ? 'true' : 'false');
    });
    screens.forEach(function (img, k) { img.classList.toggle('is-active', k === i); });
    dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
  }

  function progress() {
    var r = track.getBoundingClientRect();
    var span = track.offsetHeight - window.innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  }

  function update() {
    ticking = false;
    setActive(Math.min(n - 1, Math.floor(progress() * n)));
  }

  // Fait défiler jusqu'au milieu de la tranche de la fonction i
  function goTo(i) {
    var span = track.offsetHeight - window.innerHeight;
    var top = track.getBoundingClientRect().top + window.scrollY;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: top + span * (i + 0.5) / n, behavior: reduce ? 'auto' : 'smooth' });
  }

  steps.forEach(function (step, i) {
    step.querySelector('.story__btn').addEventListener('click', function () { goTo(i); });
  });

  var ticking = false;
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
