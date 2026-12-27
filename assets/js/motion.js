/* Animations d'apparition. Rien n'est caché sans JavaScript ni si l'appareil demande moins de mouvement.
   La classe « mv » (posée dans le <head>) retient la page le temps que ce fichier arrive ; le CSS la relâche tout seul s'il n'arrive pas. */
(() => {
  const root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate || !("IntersectionObserver" in window)) { root.classList.remove("mv"); return; }
  const EASE = "cubic-bezier(.16, 1, .3, 1)", $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Les mouvements */
  const go = (el, frames, duration, delay = 0) => el.animate(frames, { duration, delay, easing: EASE, fill: "backwards" });
  const MOVES = {
    up:    (el, d) => go(el, [{ opacity: 0, translate: "0 34px" }, { opacity: 1, translate: "0 0" }], 1100, d),
    title: (el, d) => go(el, [{ opacity: 0, clipPath: "inset(0 0 100% 0)", translate: "0 46px" }, { opacity: 1, clipPath: "inset(0 0 -20% 0)", translate: "0 0" }], 1300, d),
    card:  (el, d) => { go(el, [{ opacity: 0, translate: "0 64px" }, { opacity: 1, translate: "0 0" }], 1300, d); $$("img", el).forEach(i => go(i, [{ scale: "1.22" }, { scale: "1" }], 1900, d)); },
    photo: (el, d) => { go(el, [{ clipPath: "inset(100% 0 0 0 round 22px)" }, { clipPath: "inset(0 0 0 0 round 22px)" }], 1500, d); $$("img", el).forEach(i => go(i, [{ scale: "1.25" }, { scale: "1" }], 2000, d)); },
    stage: (el, d) => go(el, [{ opacity: 0, translate: "0 80px", scale: ".965" }, { opacity: 1, translate: "0 0", scale: "1" }], 1500, d)
  };

  /* Qui bouge, comment, et avec quel décalage quand plusieurs éléments d'un groupe entrent ensemble */
  const jobs = new Map();
  const add = (sel, move, step = 0, base = 0) => $$(sel).forEach(el => { if (!jobs.has(el)) jobs.set(el, { move, step, base }); });
  add("main .eyebrow", "up");
  add("main .sec-head h2, .faq-sec h2, .studio-txt h3", "title", 0, 70);
  add("main .sec-sub, main .sec-act", "up", 0, 200);
  add("#ba > *:not(.sec-head)", "stage", 0, 120);
  add(".off-c", "card", 130);
  add("#rail > .card", "card", 130);
  add("#offer .hero-box", "stage");
  add(".why-img, .studio-photo", "photo");
  add(".why-it", "up", 100, 120);
  add(".studio-lead, .flag-fr", "up", 90);
  add(".studio-p > li", "up", 100, 200);
  add(".method-steps > li", "up", 130);
  add(".faq > details", "up", 70, 100);

  const show = (el, play, rank = 0) => {
    const j = jobs.get(el); if (!j) return;
    jobs.delete(el); io.unobserve(el); el.classList.remove("mv-wait");
    if (play) MOVES[j.move](el, j.base + rank * j.step);
  };
  const io = new IntersectionObserver(es => {
    const ranks = new Map();   /* rang dans la fournée : sur mobile, une carte qui entre seule n'attend pas */
    const enter = el => {
      const j = jobs.get(el); if (!j) return;
      const key = el.parentElement, n = j.step ? ranks.get(key) || 0 : 0;
      if (j.step) ranks.set(key, n + 1);
      show(el, true, n);
    };
    es.forEach(e => {
      const el = e.target;
      if (e.isIntersecting) el.parentElement.id === "rail" ? [...el.parentElement.children].forEach(enter) : enter(el);   /* la rangée de projets entre d'un bloc */
      else if (e.boundingClientRect.bottom < 0) show(el, false);   /* déjà dépassé : on l'affiche sans mouvement */
    });
  }, { rootMargin: "0px 0px -9% 0px", threshold: 0.01 });
  [...jobs.keys()].forEach(el => { el.classList.add("mv-wait"); io.observe(el); });
  const all = () => [...jobs.keys()].forEach(el => show(el, false));
  addEventListener("beforeprint", all);

  /* L'accueil : le titre monte ligne par ligne, puis la phrase et le bouton, et la villa sort de la brume */
  const hero = $("#hero"), bg = $(".hx-bg", hero), img = $(".hx-bg img", hero), inn = $(".hx-in", hero), h1 = $("h1", hero);
  const lead = $(".lead", hero), btn = $(".hx-btn", hero), logo = $(".head-logo"), first = [h1, lead, btn, bg, logo];
  first.forEach(el => el.classList.add("mv-wait"));
  root.classList.remove("mv");
  /* Les lignes telles qu'elles s'affichent (le titre français en fait trois sur mobile) */
  const rows = el => {
    const out = [], r = document.createRange(); let top = null;
    el.childNodes.forEach(n => { if (n.nodeType === 3) for (const m of n.data.matchAll(/\S+/g)) {
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const t = r.getBoundingClientRect().top;
      if (top === null || Math.abs(t - top) > 6) { out.push([]); top = t; }
      out[out.length - 1].push(m[0]);
    } });
    return out.map(w => w.join(" "));
  };
  const intro = () => {
    const far = scrollY > innerHeight * .5, html = h1.innerHTML, texts = far ? [] : rows(h1);
    first.forEach(el => el.classList.remove("mv-wait"));
    if (far) return;
    const lines = texts.map(t => {
      const line = document.createElement("span"), txt = document.createElement("span");
      line.className = "mv-line"; txt.textContent = t; line.append(txt); return line;
    });
    h1.replaceChildren(...lines);
    const last = lines.map((l, i) => go(l.firstChild, [{ translate: "0 108%" }, { translate: "0 0" }], 1500, 150 + i * 130)).pop();
    last?.finished.then(() => { if ($(".mv-line", h1)) h1.innerHTML = html; }).catch(() => {});   /* le changement de langue réécrit déjà le titre */
    go(lead, [{ opacity: 0, translate: "0 22px" }, { opacity: 1, translate: "0 0" }], 1200, 620);
    go(btn, [{ opacity: 0, translate: "0 22px", scale: ".96" }, { opacity: 1, translate: "0 0", scale: "1" }], 1200, 760);
    go(bg, [{ opacity: 0 }, { opacity: 1 }], 2200, 250);
    go(img, [{ scale: "1.14" }, { scale: "1" }], 3000, 250);
    go(logo, [{ opacity: 0 }, { opacity: 1 }], 1200, 100);
  };

  /* En défilant : le titre s'efface doucement, la villa descend moins vite que la page */
  let tick = 0;
  const scroll = () => { if (tick) return; tick = requestAnimationFrame(() => {
    tick = 0;
    const h = hero.offsetHeight, y = Math.min(Math.max(scrollY, 0), h);
    img.style.translate = `0 ${(y * .16).toFixed(1)}px`;
    inn.style.translate = `0 ${(y * .1).toFixed(1)}px`;
    inn.style.opacity = Math.max(0, 1 - y / (h * .42)).toFixed(3);
    inn.style.pointerEvents = y > h * .36 ? "none" : "";
  }); };
  addEventListener("scroll", scroll, { passive: true });
  scroll();
  Promise.race([document.fonts?.ready, new Promise(ok => setTimeout(ok, 1200))]).then(intro);
})();
