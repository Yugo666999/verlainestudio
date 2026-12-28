/* VERLAINE — 6 cartes à choisir, devis qui se remplit (aucun prix affiché), contact */
(function () {
  const O = window.OFFER, C = window.OFFER_CALC, L = window.LANG;
  const $ = s => document.querySelector(s);
  const KEY = "vl-sel";

  /* Pictos : assets/js/icons.js */
  const CHECK = icon("check"), CHEV = icon("chev");
  document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  let popped = null;        // carte qui vient d'être cochée : son picto rejoue l'animation
  const open = new Set();   // cartes dont le détail est déroulé

  /* État : { id: quantité } des prestations cochées.
     Lien direct possible depuis une pub : ?sel=identity,website,visuals&lang=fr */
  const url = new URLSearchParams(location.search);
  let qty = {};
  try { qty = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (url.get("sel")) {
    qty = {};
    url.get("sel").split(",").forEach(x => { const [id, n] = x.split(":"); if (C.item(id)) qty[id] = Math.max(1, Math.min(+n || 1, C.item(id).max)); });
  }
  for (const id in qty) { if (C.item(id)) qty[id] = 1; else delete qty[id]; }   // anciennes sélections
  if (url.get("lang") === "fr" || url.get("lang") === "en") L.set(url.get("lang"));

  const save = () => localStorage.setItem(KEY, JSON.stringify(qty));
  const lang = () => L.get();
  const lineName = l => C.item(l.id)[lang()].name;

  /* Cartes à choisir (pas de prix) */
  function renderList() {
    $("#list").innerHTML = O.items.map(it => {
      const n = qty[it.id] || 0, t = it[lang()];
      return `<div class="svc ic-host${n ? " on" : ""}${open.has(it.id) ? " open" : ""}" data-id="${it.id}" role="checkbox" aria-checked="${!!n}" tabindex="0">
        <div class="svc-main">
          <span class="svc-ico${popped === it.id ? " pop" : ""}" data-i="${it.icon}">${icon(it.icon)}</span>
          <span class="svc-txt"><b>${t.name}</b><span>${t.short}</span></span>
          <span class="svc-check">${n ? CHECK : ""}</span>
        </div>
        <div class="svc-foot"><button class="svc-more" type="button" aria-expanded="${open.has(it.id)}">${L.t("list.more")}<span class="chev">${CHEV}</span></button></div>
        <ul class="svc-inc">${t.inc.map(x => `<li><span class="dot">${CHECK}</span>${x}</li>`).join("")}</ul>
      </div>`;
    }).join("");
    evenRows();
  }
  /* Deux cartes d'une même rangée = même hauteur (fermées), « Ce qui est compris » aligné. Une carte ouverte grandit seule. */
  function evenRows() {
    const g = $("#list"), mains = [...g.children].map(c => c.querySelector(".svc-main"));
    mains.forEach(m => { m.style.minHeight = ""; });
    if (getComputedStyle(g).gridTemplateColumns.split(" ").length < 2) return;
    for (let i = 0; i < mains.length; i += 2) {
      const pair = mains.slice(i, i + 2), h = Math.max(...pair.map(m => m.offsetHeight));
      pair.forEach(m => { m.style.minHeight = h + "px"; });
    }
  }
  addEventListener("resize", evenRows);
  if (document.fonts) document.fonts.ready.then(evenRows);
  function toggle(id) { if (qty[id]) delete qty[id]; else qty[id] = 1; popped = id; save(); render(); popped = null; }
  $("#list").addEventListener("click", e => {
    const card = e.target.closest(".svc"); if (!card) return;
    const id = card.dataset.id;
    if (e.target.closest(".svc-more")) { open.has(id) ? open.delete(id) : open.add(id); renderList(); return; }
    if (e.target.closest(".svc-inc")) return;
    toggle(id);
  });
  $("#list").addEventListener("keydown", e => {
    const card = e.target.closest(".svc"); if (card && e.target === card && (e.key === " " || e.key === "Enter")) { e.preventDefault(); toggle(card.dataset.id); }
  });

  /* Devis */
  function renderQuote() {
    const r = C.total(qty), n = r.lines.length;
    $("#qCount").textContent = n ? (n > 1 ? L.t("quote.nn", { n }) : L.t("quote.n1")) : "";
    $("#qLines").innerHTML = r.lines.map(l => `<li><span class="q-ok">${CHECK}</span><span>${lineName(l)}</span><button class="x" data-rm="${l.id}" aria-label="×">×</button></li>`).join("");
    $("#qEmpty").hidden = n > 0;
    $("#mbarTotal").textContent = $("#qCount").textContent;   /* pas de prix : le nombre de prestations */
    $("#qWa").href = waLink(); $("#mWa").href = waLink();
    $("#recap").innerHTML = `<div class="rc-top"><span>${L.t("contact.sel")}</span></div>
      <ul>${n ? r.lines.map(l => `<li><span class="dot">${CHECK}</span>${lineName(l)}</li>`).join("") : `<li class="muted">${L.t("contact.none")}</li>`}</ul>`;
  }
  $("#qLines").addEventListener("click", e => {
    const b = e.target.closest("[data-rm]"); if (!b) return;
    delete qty[b.dataset.rm]; save(); render();
  });

  /* WhatsApp et formulaire */
  function summary(extra) {
    const r = C.total(qty);
    const rows = [L.t("wa.intro"), ""].concat(r.lines.map(l => `• ${lineName(l)}`));
    if (extra) rows.push("", extra);
    return rows.join("\n");
  }
  const waLink = extra => `https://wa.me/${O.contact.whatsapp}?text=${encodeURIComponent(summary(extra))}`;
  $("#form").addEventListener("submit", async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries()), msg = $("#formMsg");
    if (!f.name.trim() || !(f.email.trim() || f.whatsapp.trim())) { msg.textContent = L.t("f.need"); return; }
    if (O.contact.formEndpoint) {
      try {
        const res = await fetch(O.contact.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...f, selection: summary(), total: L.money(C.total(qty).total) /* pour l'équipe seulement, jamais affiché */, lang: lang(),
            _subject: `Demande de devis · ${f.name.trim()}`, _template: "table", _replyto: f.email.trim() || undefined }) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || String(out.success) === "false") throw 0;
        msg.textContent = L.t("f.ok"); e.target.reset();
        if (window.gtag) gtag("event", "generate_lead");   /* compteur : une demande envoyée, sans aucun détail */
      } catch (_) { msg.textContent = L.t("f.err"); }
    } else {
      window.open(waLink([f.name, f.email, f.whatsapp, f.message].filter(Boolean).join("\n")), "_blank", "noopener");
      msg.textContent = L.t("f.ok");
    }
  });

  /* Pop-up devis : s'ouvre par-dessus la page, sans descendre */
  const modal = $("#modal");
  const openModal = msg => {
    $("#formMsg").textContent = "";
    if (msg) $("#form").message.value = L.t(msg);
    if (sheet.open) sheet.close();
    modal.showModal();
  };
  document.addEventListener("click", e => { const a = e.target.closest("[data-open]"); if (a) { e.preventDefault(); openModal(a.dataset.msg); } });
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); });

  /* Fiche projet : s'ouvre au clic sur une carte de « Nos réalisations » */
  const sheet = $("#proj"), P = window.PROJECTS.filter(p => !p.preview);   /* les aperçus flous ne s'ouvrent pas */
  let cur = 0;
  function showProject(i) {
    cur = (i + P.length) % P.length;
    const p = P[cur], nx = P[(cur + 1) % P.length];
    $("#pTitle").textContent = p.name;
    $("#pSub").textContent = p.sub[lang()];
    $("#pConcept").hidden = !p.concept;
    sheet.querySelectorAll(".case").forEach(c => c.hidden = c.id !== p.caseId);
    $("#pGrid").hidden = !!p.caseId;
    $("#pGrid").innerHTML = p.caseId ? "" : p.images.map(([f, size, fit], k) =>
      `<figure class="sh-${size}${fit ? " sh-" + fit : ""}"><img src="assets/img/work/${p.id}/${f}.jpg" alt="${k ? "" : p.name}" ${k > 2 ? 'loading="lazy"' : ""}></figure>`).join("");
    $("#pNextName").textContent = nx.name;
    sheet.querySelector(".sh-in").scrollTop = 0;
  }
  const openProject = id => { showProject(P.findIndex(p => p.id === id)); sheet.showModal(); };
  document.addEventListener("click", e => { const c = e.target.closest("[data-proj]"); if (!c || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openProject(c.dataset.proj); });   /* un vrai lien vers work/lavender/ pour Google et l'ouverture dans un onglet */
  document.addEventListener("keydown", e => { const c = e.target.closest && e.target.closest("[data-proj]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(c.dataset.proj); } });
  sheet.addEventListener("click", e => { if (e.target === sheet || e.target.closest("[data-close]")) sheet.close(); });
  $("#pNext").addEventListener("click", () => showProject(cur + 1));
  /* Vidéos de l'étude de cas : lecture seulement quand elles sont visibles */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && sheet.open) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
  }), { root: sheet.querySelector(".sh-in"), threshold: .25 });
  sheet.querySelectorAll("video[data-auto]").forEach(v => vio.observe(v));
  /* Le vrai site Lavender dans les maquettes : la vidéo de la home tourne, la page défile toute seule.
     Chargé au premier passage, en pause dès que la maquette sort de l'écran. */
  const lives = [...sheet.querySelectorAll(".cs-live")];
  let liveRaf = 0, liveT0 = 0, liveOn = false, liveHold = 0, liveStop = 0, liveEl = 0;
  const fit = f => { const s = f.parentElement, vw = +f.dataset.vw, k = s.clientWidth / vw;
    f.style.width = vw + "px"; f.style.height = s.clientHeight / k + "px"; f.style.transform = `scale(${k})`; };
  const liveVideos = play => lives.forEach(f => { try { f.contentDocument.querySelectorAll("video").forEach(v => play ? v.play().catch(() => {}) : v.pause()); } catch (_) {} });
  const liveTick = t => {
    lives.forEach(f => {
      if (!f.classList.contains("on")) return;
      const w = f.contentWindow, d = f.contentDocument.documentElement, max = d.scrollHeight - w.innerHeight;
      const v = +f.dataset.speed, hold = 1, down = max / v, rest = 1.5, back = 1.4;
      let x = ((t - liveT0) / 1000) % (hold + down + rest + back), y;
      if (x < hold) y = 0;
      else if ((x -= hold) < down) y = x * v;
      else if ((x -= down) < rest) y = max;
      else { const p = (x - rest) / back; y = max * (1 - (p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2)); }
      w.scrollTo(0, y);
    });
    liveRaf = requestAnimationFrame(liveTick);
  };
  const liveLoad = f => { if (!f.src) f.src = f.dataset.src; };
  const liveRun = on => {
    if (on === liveOn) return;
    cancelAnimationFrame(liveRaf); clearTimeout(liveHold);
    if (!on) { if (!liveStop) liveEl = performance.now() - liveT0; liveOn = false; liveStop = 0; liveVideos(false); return; }
    liveOn = true; liveStop = 0;
    lives.forEach(f => { liveLoad(f); fit(f); });
    /* reprend là où il s'était arrêté, au lieu de repartir de l'accueil */
    liveVideos(true); liveT0 = performance.now() - liveEl; liveRaf = requestAnimationFrame(liveTick);
  };
  /* Pendant qu'on fait défiler la fiche, le site s'arrête (sinon tout saccade) et repart d'où il était */
  sheet.querySelector(".sh-in").addEventListener("scroll", () => {
    if (!liveOn) return;
    if (!liveStop) { liveStop = performance.now(); cancelAnimationFrame(liveRaf); }
    clearTimeout(liveHold);
    liveHold = setTimeout(() => { if (!liveOn) return; liveT0 += performance.now() - liveStop; liveStop = 0; liveRaf = requestAnimationFrame(liveTick); }, 220);
  }, { passive: true });
  lives.forEach(f => {
    f.addEventListener("load", () => {
      const d = f.contentDocument, st = d.createElement("style");
      st.textContent = "html{scroll-behavior:auto!important;overflow:hidden!important;scrollbar-width:none}::-webkit-scrollbar{display:none}";
      d.head.appendChild(st); fit(f);
      /* premier site prêt pendant que la section est déjà à l'écran : le défilement part de l'accueil */
      if (liveOn && !lives.some(x => x.classList.contains("on"))) liveT0 = performance.now();
      f.classList.add("on"); if (liveOn) liveVideos(true);
    });
    new ResizeObserver(() => fit(f)).observe(f.parentElement);
  });
  sheet.addEventListener("close", () => { sheet.querySelectorAll("video").forEach(v => v.pause()); liveRun(false); });
  const wio = new IntersectionObserver(es => es.forEach(e => liveRun(e.isIntersecting && sheet.open)),
    { root: sheet.querySelector(".sh-in"), threshold: .3 });
  sheet.querySelectorAll(".cs-web").forEach(w => wio.observe(w));
  /* icônes du monogramme : animation au moment où la rangée arrive à l'écran */
  const iio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); iio.unobserve(e.target); } }),
    { root: sheet.querySelector(".sh-in"), threshold: .35 });
  sheet.querySelectorAll(".cs-icons").forEach(el => iio.observe(el));
  /* les deux sites se chargent bien avant d'arriver à la section, pour défiler tout de suite */
  const pio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && sheet.open) setTimeout(() => lives.forEach(liveLoad), 1200); }),
    { root: sheet.querySelector(".sh-in"), rootMargin: "0px 0px 40000px 0px" });
  sheet.querySelectorAll(".cs-web").forEach(w => pio.observe(w));
  L.on(() => { if (sheet.open) showProject(cur); });
  if (location.hash === "#devis") openModal();

  /* Menu mobile */
  const burger = $(".burger"), mnav = $("#mnav");
  /* Tant que l'accueil est à l'écran, l'en-tête ne montre que la marque ; le reste arrive une fois l'accueil passé */
  const head = $("#head"), heroSec = $("#hero");
  const headUpd = () => head.classList.toggle("at-hero", !!heroSec && !mnav.classList.contains("open") && heroSec.getBoundingClientRect().bottom > head.offsetHeight + 100);
  addEventListener("scroll", headUpd, { passive: true });
  addEventListener("resize", headUpd);
  headUpd();
  const menu = open => { burger.setAttribute("aria-expanded", open); mnav.classList.toggle("open", open); headUpd(); };
  burger.addEventListener("click", () => menu(burger.getAttribute("aria-expanded") !== "true"));
  mnav.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
  matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) menu(false); });

  /* Réalisations : flèches si la rangée dépasse (le glisser marche partout) */
  const rail = $("#rail"), railNav = $(".rail-nav");
  const railUpd = () => {
    railNav.classList.toggle("show", rail.scrollWidth > rail.clientWidth + 2);
    railNav.querySelector('[data-rail="-1"]').disabled = rail.scrollLeft < 4;
    railNav.querySelector('[data-rail="1"]').disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
  };
  railNav.addEventListener("click", e => {
    const b = e.target.closest("[data-rail]"); if (!b) return;
    rail.scrollBy({ left: +b.dataset.rail * (rail.querySelector(".card").offsetWidth + 14), behavior: "smooth" });
  });
  rail.addEventListener("scroll", railUpd, { passive: true });
  addEventListener("resize", railUpd);
  railUpd();

  /* Avant / après : la ligne suit le doigt ou la souris ; les flèches du clavier passent par le curseur caché */
  const ba = $("#baBox");
  if (ba) {
    const range = ba.querySelector(".ba-range");
    const setX = p => { const m = 28 / ba.clientWidth * 100; p = Math.max(m, Math.min(100 - m, p)); ba.style.setProperty("--x", p + "%"); range.value = Math.round(p); };
    const at = e => { const r = ba.getBoundingClientRect(); setX((e.clientX - r.left) / r.width * 100); };
    let drag = false;
    ba.addEventListener("pointerdown", e => { drag = true; ba.setPointerCapture(e.pointerId); at(e); });
    ba.addEventListener("pointermove", e => { if (drag) at(e); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(t => ba.addEventListener(t, () => { drag = false; }));
    range.addEventListener("input", () => setX(+range.value));
    L.on(() => range.setAttribute("aria-label", L.t("ba.drag")));
    // Animations en pause quand le bloc sort de l'écran
    if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => ba.classList.toggle("off", !e.isIntersecting))).observe(ba);
  }

  function render() { renderList(); renderQuote(); }
  L.on(render);
  L.apply();

  /* Barre mobile : total visible quand le devis sort de l'écran */
  const mbar = $("#mbar");
  let quoteSeen = true;
  const hero = $("#hero");
  const pastHero = () => !hero || hero.getBoundingClientRect().bottom < innerHeight * .4;   /* ne couvre pas le bouton de l'accueil */
  const onScroll = () => mbar.classList.toggle("show", !quoteSeen && pastHero() && Object.keys(qty).length > 0);
  new IntersectionObserver(es => { quoteSeen = es[0].isIntersecting; onScroll(); }).observe($("#quote"));
  addEventListener("scroll", onScroll, { passive: true });
})();

// Avant / après : les mockups animés de l’après préviennent quand ils tournent, on masque alors l’image fixe
addEventListener("message", e => {
  if (e.data !== "ombara-live") return;
  document.querySelectorAll("iframe.ba-live").forEach(f => { if (f.contentWindow === e.source) f.parentNode.classList.add("is-live"); });
});
