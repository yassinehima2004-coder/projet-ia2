/**
 * Menu navigation mobile (hamburger) : le code s’exécute dans une IIFE
 * (fonction invoquée tout de suite) pour ne pas polluer l’espace global
 * avec nos variables (toggle, panel, mq, etc.).
 */
(function () {
  var toggle = document.getElementById('nav-toggle');
  var panel = document.getElementById('nav-panel');
  // Si le HTML change et qu’un id manque, on quitte pour éviter une erreur JavaScript.
  if (!toggle || !panel) return;

  /**
   * Détecte si la fenêtre correspond au breakpoint "md" de Tailwind (768px).
   * matchMedia renvoie un objet ; .matches est true quand la media query est vraie.
   * On réutilise le même seuil que les classes md: du HTML pour rester cohérent.
   */
  var mq = window.matchMedia('(min-width: 768px)');

  /**
   * Ouvre ou ferme le panneau sur mobile et met à jour l’accessibilité :
   * - aria-expanded : les lecteurs d’écran savent si le menu est déplié.
   * - aria-label sur le bouton : libellé dynamique (ouvrir / fermer).
   * - classe .is-open sur #nav-panel : le CSS (index.html) affiche ou masque le menu.
   */
  function setExpanded(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    panel.classList.toggle('is-open', open);
  }

  /** Ferme le menu seulement en vue mobile ; en desktop le bouton est caché (md:hidden). */
  function closeIfMobile() {
    if (!mq.matches) setExpanded(false);
  }

  /**
   * Quand la largeur de la fenêtre traverse 768px (rotation, redimensionnement) :
   * - Desktop (mq.matches) : on retire .is-open et on réinitialise le bouton, car le menu
   *   est toujours visible en barre horizontale (plus besoin d’état "ouvert").
   * - Mobile : on force la fermeture pour repartir d’un état propre après être passé par le desktop.
   */
  function onResize() {
    if (mq.matches) {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    } else {
      setExpanded(false);
    }
  }

  toggle.addEventListener('click', function () {
    // Sur desktop le menu n’est pas repliable : le clic ne fait rien (le bouton est de toute façon masqué).
    if (mq.matches) return;
    // Bascule : si aria-expanded était "true", on ferme, sinon on ouvre.
    setExpanded(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Après un clic sur une ancre (#about, etc.), on referme le menu mobile pour ne pas masquer la page.
  panel.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', closeIfMobile);
  });

  // 'change' : seulement quand le résultat de la media query change (ex. passage mobile → tablette).
  mq.addEventListener('change', onResize);
  // Au chargement : aligner l’état du menu avec la largeur actuelle (sans attendre un redimensionnement).
  onResize();
})();
