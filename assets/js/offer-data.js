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
      en: { name: "Your brand", short: "The name, the logo and the whole look of your project.",
            inc: ["Project name, if needed", "Logo and its variations", "Colours and fonts", "Full brand guide (PDF)", "Photo guidelines", "Instagram templates"] },
      fr: { name: "Votre marque", short: "Le nom, le logo et tout le style de votre projet.",
            inc: ["Nom du projet, si besoin", "Logo et ses déclinaisons", "Couleurs et typographies", "Guide de marque complet (PDF)", "Conseils pour les photos", "Modèles pour Instagram"] } },
    { id: "visuals", icon: "cube", price: 1800, max: 1,
      en: { name: "Plans & 3D images", short: "Realistic images of your villas before they are built.",
            inc: ["1 floor plan, nicely laid out", "4 exterior 3D images", "2 interior 3D images", "For one villa model"] },
      fr: { name: "Plans et images 3D", short: "Des images réalistes de vos villas avant qu'elles existent.",
            inc: ["1 plan de la villa, mis en page", "4 images 3D de l'extérieur", "2 images 3D de l'intérieur", "Pour un modèle de villa"] } },
    { id: "film", icon: "play", price: 1800, max: 1,
      en: { name: "3D video", short: "A filmed tour of the villa, as if it were already built.",
            inc: ["30 to 60 second video", "Website and Instagram formats", "Animated logo included"] },
      fr: { name: "Vidéo 3D", short: "Une visite filmée de la villa, comme si elle était construite.",
            inc: ["Vidéo de 30 à 60 secondes", "Formats site et Instagram", "Logo animé inclus"] } },
    { id: "website", icon: "screen", price: 3000, max: 1,
      en: { name: "Website", short: "A site to present and sell your villas.",
            inc: ["Custom design, in your brand style", "One page per villa", "In English and French", "WhatsApp button and contact form", "Ready to go online"] },
      fr: { name: "Site web", short: "Un site pour présenter et vendre vos villas.",
            inc: ["Design sur mesure, à votre image", "Une page par villa", "En français et en anglais", "Bouton WhatsApp et formulaire de contact", "Prêt à mettre en ligne"] } },
    { id: "sales", icon: "doc", price: 1800, max: 1,
      en: { name: "Sales documents", short: "A brochure for buyers and a presentation for investors.",
            inc: ["Buyer brochure (PDF)", "Investor presentation (PDF)", "Plans, images and prices laid out"] },
      fr: { name: "Documents de vente", short: "Une brochure pour vos acheteurs et une présentation pour vos investisseurs.",
            inc: ["Brochure acheteurs (PDF)", "Présentation investisseurs (PDF)", "Plans, images et prix mis en page"] } },
    { id: "social", icon: "chat", price: 900, max: 1,
      en: { name: "Social media", short: "We post for you, every month.",
            inc: ["12 posts a month", "Stories", "Texts and visuals in your brand style", "Price for one month"] },
      fr: { name: "Réseaux sociaux", short: "On publie pour vous, chaque mois.",
            inc: ["12 publications par mois", "Des stories", "Textes et visuels dans le style de la marque", "Prix pour un mois"] } }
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
