/* =========================================
   SCRIPT.JS — Interactions natives du site
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     1. Menu burger mobile
     Ouvre/ferme le menu de navigation sur petits écrans
     et bascule l'icône burger en croix (via classe .active)
  ----------------------------------------- */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  const allNavLinks = document.querySelectorAll('.nav-link');

  function toggleMenu() {
    burger.classList.toggle('active');
    navLinks.classList.toggle('active');
    const isOpen = navLinks.classList.contains('active');
    burger.setAttribute('aria-expanded', isOpen);
  }

  burger.addEventListener('click', toggleMenu);

  // Ferme automatiquement le menu mobile après le clic sur un lien
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  /* -----------------------------------------
     2. Défilement fluide vers les ancres
     (complète le "scroll-behavior: smooth" du CSS
     pour une meilleure compatibilité navigateurs)
  ----------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* -----------------------------------------
     3. Header : effet d'ombre renforcé au scroll
     Ajoute une classe "scrolled" quand la page défile
     pour accentuer visuellement la barre de navigation
  ----------------------------------------- */
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 25px rgba(74, 46, 35, 0.12)';
    } else {
      header.style.boxShadow = '0 2px 15px rgba(74, 46, 35, 0.06)';
    }
  });

  /* -----------------------------------------
     4. Année courante dans le footer
     Met à jour automatiquement l'année du copyright
  ----------------------------------------- */
  const anneeEl = document.getElementById('annee-courante');
  if (anneeEl) {
    anneeEl.textContent = new Date().getFullYear();
  }

  /* -----------------------------------------
     5. Menu à onglets ("Notre Carte")
     Un seul panneau de catégorie visible à la fois.
     Le clic sur un onglet masque les autres panneaux
     et affiche le bon avec une transition en fondu (fade-in).
  ----------------------------------------- */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');

  function activerOnglet(tabId) {
    // Met à jour l'état visuel et l'accessibilité des boutons d'onglet
    menuTabs.forEach(tab => {
      const estActif = tab.dataset.tab === tabId;
      tab.classList.toggle('active', estActif);
      tab.setAttribute('aria-selected', estActif);
    });

    // Affiche uniquement le panneau correspondant, avec fondu
    menuPanels.forEach(panel => {
      if (panel.dataset.panel === tabId) {
        panel.classList.add('active');
        // Double requestAnimationFrame : force le navigateur à peindre
        // l'état "opacity: 0" avant de passer à "opacity: 1", pour que
        // la transition CSS soit bien jouée (fondu progressif).
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            panel.classList.add('fade-in');
          });
        });
      } else {
        panel.classList.remove('active', 'fade-in');
      }
    });
  }

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) return;
      activerOnglet(tab.dataset.tab);
    });
  });

  // Initialise l'affichage du premier onglet ("Nos Salades & Entrées")
  if (menuTabs.length && menuPanels.length) {
    activerOnglet('entrees');
  }

  /* -----------------------------------------
     6. Carrousel d'avis (mobile)
     Fait défiler la piste des avis d'une carte à la fois
     via les flèches précédent/suivant. Le défilement tactile
     natif (overflow-x: auto) reste disponible en parallèle.
  ----------------------------------------- */
  const pisteAvis = document.getElementById('temoignages-grid');
  const flecheAvisPrec = document.getElementById('avis-prev');
  const flecheAvisSuiv = document.getElementById('avis-next');

  function faireDefilerAvis(direction) {
    if (!pisteAvis) return;
    const carte = pisteAvis.querySelector('.temoignage');
    if (!carte) return;
    // Largeur d'une carte + son gap, pour un défilement d'une carte à la fois
    const largeurDefilement = carte.getBoundingClientRect().width + 19; // 19px ≈ 1.2rem de gap
    pisteAvis.scrollBy({ left: direction * largeurDefilement, behavior: 'smooth' });
  }

  if (flecheAvisPrec) {
    flecheAvisPrec.addEventListener('click', () => faireDefilerAvis(-1));
  }
  if (flecheAvisSuiv) {
    flecheAvisSuiv.addEventListener('click', () => faireDefilerAvis(1));
  }

});
