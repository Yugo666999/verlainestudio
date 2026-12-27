/* VERLAINE — pages de fond : pictos, menu mobile, apparitions douces.
   Tout le texte est dans le HTML : sans ce fichier, les pages restent complètes. */
(() => {
  const $$ = s => [...document.querySelectorAll(s)];
  $$("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });

  const burger = document.querySelector(".burger"), mnav = document.querySelector("#mnav");
  const menu = open => { burger.setAttribute("aria-expanded", open); mnav.classList.toggle("open", open); };
  burger.addEventListener("click", () => menu(burger.getAttribute("aria-expanded") !== "true"));
  mnav.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) menu(false); });

  /* Même mouvement que l'accueil. Ce qui est déjà à l'écran au chargement ne bouge pas. */
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    const el = e.target;
    if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
    io.unobserve(el); el.classList.remove("mv-wait");
    if (e.isIntersecting) el.animate([{ opacity: 0, translate: "0 34px" }, { opacity: 1, translate: "0 0" }], { duration: 1100, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" });
  }), { rootMargin: "0px 0px -9% 0px", threshold: 0.01 });
  const wait = $$("main > section:not(.pg-hero) > *").filter(el => el.getBoundingClientRect().top > innerHeight);
  wait.forEach(el => { el.classList.add("mv-wait"); io.observe(el); });
  addEventListener("beforeprint", () => wait.forEach(el => el.classList.remove("mv-wait")));
})();
