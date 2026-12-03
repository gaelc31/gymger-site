// Hauteur réelle du bandeau d'atouts : l'accroche remplit l'écran moins ce bandeau (variable CSS --perks-h).
(function () {
  var perks = document.querySelector('.perks');
  if (!perks) return;
  function measure() { document.documentElement.style.setProperty('--perks-h', perks.offsetHeight + 'px'); }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
})();

// Bouton App Store flottant : il apparaît en bas à gauche quand celui de l'accroche
// est sorti de l'écran par le haut, et se cache quand le bandeau final « Télécharger » est visible.
(function () {
  var hero = document.getElementById('store-hero');
  var floating = document.getElementById('store-float');
  var finalBox = document.getElementById('telecharger');
  if (!hero || !floating || !('IntersectionObserver' in window)) return;

  var heroGone = false;   // bouton de l'accroche passé au-dessus de l'écran
  var finalSeen = false;  // bandeau final visible

  floating.hidden = false; // présent dans la page, mais invisible tant que la classe n'est pas posée

  function render() {
    var show = heroGone && !finalSeen;
    floating.classList.toggle('is-visible', show);
    floating.setAttribute('aria-hidden', show ? 'false' : 'true');
    floating.tabIndex = show ? 0 : -1;
  }

  new IntersectionObserver(function (entries) {
    var e = entries[0];
    heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
    render();
  }).observe(hero);

  if (finalBox) {
    new IntersectionObserver(function (entries) {
      finalSeen = entries[0].isIntersecting;
      render();
    }, { threshold: 0.2 }).observe(finalBox);
  }
  render();
})();
