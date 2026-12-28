/* VERLAINE — compteur de visites (Google Analytics, flux « Verlaine site »).
   Rien ne se charge en dehors du vrai site, ni pour les appareils réglés sur un fuseau européen :
   là-bas il faudrait demander l'accord avant de poser un cookie, et le site n'a pas de bandeau. */
(() => {
  const ID = "G-QD6KDF3PXC";
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_) { return ""; } })();
  const europe = /^(Europe\/|Atlantic\/(Azores|Canary|Faeroe|Faroe|Madeira|Reykjavik)|Arctic\/|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|GB|Eire|Portugal|Poland|Iceland|CET|EET|MET|WET)/.test(tz);
  if (location.hostname !== "verlainestudio.com" || !tz || europe) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.append(s);

  /* Les deux gestes qui comptent : un clic vers WhatsApp, et une demande de devis envoyée (voir app.js). */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) gtag("event", "whatsapp_click");
  }, true);
})();
