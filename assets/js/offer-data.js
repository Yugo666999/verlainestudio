/* VERLAINE — offre promoteurs de villas.
   Source unique : site (liste à cocher + devis), et plus tard les PDF.
   Prix en USD. Modifier ici, tout le reste suit. */
window.OFFER = {
  currency: "USD",
  deposit: 0.5,
  quoteValidityDays: 30,

  contact: {
    whatsapp: "84377906307",            // WhatsApp Business Verlaine, sans + ni espaces
    instagram: "verlainecreative",
    email: "",                          // à renseigner : vide = lien masqué
    formEndpoint: "https://formsubmit.co/ajax/contact@verlainestudio.com", // FormSubmit : demandes envoyées par email (vide = envoi par WhatsApp)
    founder: "Hugo Bouget"
  },

  /* Les prestations, regroupées. Chaque carte dit ce qu'elle comprend.
     Une carte = un choix, sans quantité à régler. */
  items: [
    { id: "identity", icon: "spark", price: 3500, max: 1,
      en: { name: "Your brand identity", short: "Unique, memorable and instantly recognisable.",
            inc: ["Brand name creation (if needed)", "Main logo and professional variations", "Colour palette and type system", "Visual world and art direction", "Professional Brand Book (PDF)", "Visual direction for your photos and content", "Ready-to-use Instagram templates"] },
      fr: { name: "Votre identité de marque", short: "Unique, mémorable et reconnaissable.",
            inc: ["Création du nom de marque (si nécessaire)", "Logo principal et déclinaisons professionnelles", "Palette de couleurs et système typographique", "Univers graphique et direction artistique", "Brand Book professionnel (PDF)", "Direction visuelle pour vos photos et contenus", "Templates Instagram prêts à l'emploi"] } },
    { id: "visuals", icon: "cube", price: 1800, max: 1,
      en: { name: "Plans & 3D images", short: "Realistic images of your villas before they are built.",
            inc: ["Floor plans, nicely laid out", "Exterior 3D images, true to life", "Interior 3D images buyers can see themselves in", "For one villa model"] },
      fr: { name: "Plans et images 3D", short: "Des images réalistes de vos villas avant qu'elles existent.",
            inc: ["Plans de la villa, mis en page", "Images 3D de l'extérieur, plus vraies que nature", "Images 3D de l'intérieur, pour que l'acheteur s'y projette", "Pour un modèle de villa"] } },
    { id: "film", icon: "play", price: 1800, max: 1,
      en: { name: "3D video", short: "A filmed tour of the villa, as if it were already built.",
            inc: ["Cinematic video, inside and out", "Website and Instagram formats"] },
      fr: { name: "Vidéo 3D", short: "Une visite filmée de la villa, comme si elle était construite.",
            inc: ["Vidéo au rendu cinéma, dedans comme dehors", "Formats site et Instagram"] } },
    { id: "website", icon: "screen", price: 3000, max: 1,
      en: { name: "Website", short: "A site to present and sell your villas.",
            inc: ["Custom design, in your brand style", "One page per villa", "In the languages your buyers speak", "WhatsApp button and contact form", "Ready to go online"] },
      fr: { name: "Site web", short: "Un site pour présenter et vendre vos villas.",
            inc: ["Design sur mesure, à votre image", "Une page par villa", "Dans les langues de vos acheteurs", "Bouton WhatsApp et formulaire de contact", "Prêt à mettre en ligne"] } },
    { id: "sales", icon: "doc", price: 1800, max: 1,
      en: { name: "Sales documents", short: "A brochure for buyers and a presentation for investors.",
            inc: ["Buyer brochure (PDF)", "Investor presentation (PDF)", "Plans, images and prices laid out"] },
      fr: { name: "Documents de vente", short: "Une brochure pour vos acheteurs et une présentation pour vos investisseurs.",
            inc: ["Brochure acheteurs (PDF)", "Présentation investisseurs (PDF)", "Plans, images et prix mis en page"] } },
    { id: "social", icon: "chat", price: 900, max: 1,
      en: { name: "Social media", short: "We post for you, every month.",
            inc: ["Posts that showcase your villas", "Stories", "Texts and visuals in your brand style"] },
      fr: { name: "Réseaux sociaux", short: "Nous publions pour vous, chaque mois.",
            inc: ["Des publications qui mettent vos villas en valeur", "Des stories", "Textes et visuels dans le style de la marque"] } }
  ],

  /* Calcul « est-ce rentable » : prix de vente d'une villa pris en exemple. */
  roi: { villaPrice: 400000 }
};

/* Calculs partagés : qty = { id: quantité } des prestations cochées */
window.OFFER_CALC = (function () {
  const O = window.OFFER;
  const item = id => O.items.find(i => i.id === id);
  function total(qty) {
    const lines = O.items.filter(it => (qty[it.id] || 0) > 0)
      .map(it => ({ id: it.id, qty: qty[it.id], unit: it.price, sum: qty[it.id] * it.price }));
    return { lines, total: lines.reduce((s, l) => s + l.sum, 0) };
  }
  return { item, total };
})();

/* Réalisations : fiche qui s'ouvre au clic sur une carte.
   size : full (toute la largeur), half (deux par ligne), third (trois par ligne) ; « contain » = image entière, sans recadrage. */
window.PROJECTS = [
  { id: "lavender", name: "Lavender", concept: false, caseId: "caseLav",   /* étude de cas complète : voir #caseLav dans index.html */
    sub: { en: "20-villa project · Lombok", fr: "Projet de 20 villas · Lombok" } },
  { id: "sable", name: "Maison Sable", concept: true,
    sub: { en: "Uluwatu, Bali", fr: "Uluwatu, Bali" },
    images: [["01", "full"], ["02", "third"], ["03", "third"], ["04", "third"], ["05", "half"], ["06", "half"]] },
  { id: "terrasses", name: "Les Terrasses", concept: true,
    sub: { en: "Ubud, Bali", fr: "Ubud, Bali" },
    images: [["01", "full"], ["02", "third"], ["03", "third"], ["04", "third"], ["05", "half"], ["06", "half"]] }
];
