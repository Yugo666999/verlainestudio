/* VERLAINE — pictos maison : contour arrondi, bouts ronds, coins doux.
   Chaque picto a ses parties animables (classes a-*), jouées au survol de la carte
   et au clic (voir site.css, section « Pictos animés »). */
window.ICONS = {
  /* Votre marque : étoile douce + petite étincelle */
  spark: `<path class="a-spin" d="M11 4.5c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6z"/>
          <path class="a-twinkle" d="M18 3.5v3M16.5 5h3"/>`,

  /* Plans et images 3D : cube arrondi */
  cube: `<g class="a-hop">
           <path d="M10.6 3.5a2.8 2.8 0 0 1 2.8 0l5.2 3c.9.5 1.4 1.4 1.4 2.4v6.2c0 1-.5 1.9-1.4 2.4l-5.2 3a2.8 2.8 0 0 1-2.8 0l-5.2-3A2.8 2.8 0 0 1 4 15.1V8.9c0-1 .5-1.9 1.4-2.4z"/>
           <path class="a-draw" pathLength="1" d="M4.5 7.6 12 12l7.5-4.4M12 12v8.6"/>
         </g>`,

  /* Vidéo 3D : au survol, pause (deux barres) puis lecture (triangle) */
  play: `<g class="a-hop">
           <rect x="3.5" y="3.5" width="17" height="17" rx="5.5"/>
           <path class="a-pause" d="M10 9.2v5.6M14 9.2v5.6"/>
           <path class="a-tri" d="M10 9.3v5.4c0 .6.6.9 1.1.6l4.2-2.7c.5-.3.5-1 0-1.3l-4.2-2.6c-.5-.3-1.1 0-1.1.6z"/>
         </g>`,

  /* Site web : fenêtre de navigateur */
  screen: `<rect x="3" y="4.5" width="18" height="15" rx="4"/>
           <path d="M3 9h18"/>
           <path class="dot-s a-blink" d="M6.3 6.8h.01M8.8 6.8h.01"/>
           <path class="a-draw" pathLength="1" d="M7 13h5"/>
           <path class="a-draw a-late" pathLength="1" d="M7 16h9"/>`,

  /* Documents de vente : feuille pliée + lignes */
  doc: `<g class="a-tilt">
          <path d="M14 3H8.5A3.5 3.5 0 0 0 5 6.5v11A3.5 3.5 0 0 0 8.5 21h7a3.5 3.5 0 0 0 3.5-3.5V8z"/>
          <path d="M14 3v3.5A1.5 1.5 0 0 0 15.5 8H19"/>
          <path class="a-draw" pathLength="1" d="M9 13h6"/>
          <path class="a-draw a-late" pathLength="1" d="M9 16.5h4"/>
        </g>`,

  /* Réseaux sociaux : bulle + trois points qui rebondissent */
  chat: `<path d="M12 3.8c4.6 0 8.2 3.2 8.2 7.3s-3.6 7.3-8.2 7.3c-1 0-1.9-.1-2.8-.4l-3.7 1.9c-.5.3-1.1-.2-.9-.8l.8-2.6c-1.6-1.3-2.6-3.2-2.6-5.4 0-4.1 3.6-7.3 8.2-7.3z"/>
         <path class="dot-s a-dot a-d1" d="M8.6 11.1h.01"/>
         <path class="dot-s a-dot a-d2" d="M12 11.1h.01"/>
         <path class="dot-s a-dot a-d3" d="M15.4 11.1h.01"/>`,

  /* Prix fixes : étiquette qui se balance */
  tag: `<g class="a-swing">
          <path d="M3.5 11.4V5.8c0-1.3 1-2.3 2.3-2.3h5.6c.6 0 1.2.2 1.6.7l7.2 7.2c.9.9.9 2.4 0 3.3l-5.5 5.5c-.9.9-2.4.9-3.3 0l-7.2-7.2c-.5-.4-.7-1-.7-1.6z"/>
          <circle cx="8" cy="8" r="1.4"/>
        </g>`,

  /* Devis sous 24 h : horloge dont l'aiguille tourne */
  clock: `<circle cx="12" cy="12" r="8.5"/>
          <path class="a-hand" d="M12 7.6V12l2.8 1.8"/>`,

  /* Un seul interlocuteur : silhouette */
  user: `<circle class="a-bob" cx="12" cy="8" r="3.6"/>
         <path d="M5 19.6c.9-3.2 3.7-5.2 7-5.2s6.1 2 7 5.2"/>`,

  /* Prêt avant la 1re pierre : maison arrondie */
  home: `<g class="a-hop">
           <path d="M4 10.4c0-.8.4-1.6 1-2.1l5.4-4.2c.9-.7 2.2-.7 3.1 0L19 8.3c.6.5 1 1.3 1 2.1v7.1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/>
           <path class="a-stretch" d="M10 16.5h4"/>
         </g>`,

  /* Vendre plus vite : éclair */
  bolt: `<path class="a-flash" d="M13.2 3.6 6.4 12.4c-.4.5 0 1.1.6 1.1h4.3l-.9 6.2c-.1.6.6.9 1 .4l6.8-8.8c.4-.5 0-1.1-.6-1.1h-4.3l.9-6.2c.1-.6-.6-.9-1-.4z"/>`,

  /* Vendre plus cher : courbe qui monte */
  trend: `<path class="a-draw" pathLength="1" d="M4 16.5l4.6-4.6c.4-.4 1-.4 1.4 0l2.6 2.6c.4.4 1 .4 1.4 0L19.5 9"/>
          <path class="a-rise" d="M15 8.5h4.5V13"/>`,

  /* Inspirer confiance : bouclier + coche */
  shield: `<g class="a-hop">
             <path d="M11.3 3.7c.4-.2 1-.2 1.4 0l5.6 2.1c.7.3 1.2.9 1.2 1.7v4.3c0 4-2.7 7.3-6.9 8.5-.4.1-.8.1-1.2 0C7.2 19.1 4.5 15.8 4.5 11.8V7.5c0-.8.5-1.4 1.2-1.7z"/>
             <path class="a-draw" pathLength="1" d="M9 12l2.1 2.1L15.2 10"/>
           </g>`,

  /* Sortir du lot : étoile arrondie */
  star: `<path class="a-star" d="M11.1 4.3c.4-.8 1.4-.8 1.8 0l1.8 3.6 4 .6c.8.1 1.1 1.1.5 1.7l-2.9 2.8.7 4c.1.8-.7 1.4-1.4 1l-3.6-1.9-3.6 1.9c-.7.4-1.5-.2-1.4-1l.7-4-2.9-2.8c-.6-.6-.3-1.6.5-1.7l4-.6z"/>`,

  /* Confidentiel : cadenas */
  lock: `<rect x="5" y="10.5" width="14" height="10" rx="3"/>
         <path class="a-bob" d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>
         <path d="M12 14.5v2"/>`,

  /* Flèche : tige et pointe symétriques, bouts ronds */
  arrow: `<path class="a-slide" d="M5 12h14M13 6l6 6-6 6"/>`,

  /* Chevron (« Ce qui est compris ») */
  chev: `<path d="M7 10l5 5 5-5"/>`,

  /* Coche (cartes, devis, récap) */
  check: `<path d="M6.5 12.5l3.5 3.5 7.5-7.5"/>`
};
window.icon = name => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${window.ICONS[name] || ""}</svg>`;
