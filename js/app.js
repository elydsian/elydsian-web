/* =====================================================================
   ELYDSIAN · LÓGICA DE LA WEB
   ---------------------------------------------------------------------
   Lee el contenido de js/data.js (window.SITE) y lo pinta en el HTML.
   Normalmente NO necesitas tocar este archivo: edita data.js.

   Secciones:
     A. Utilidades e iconos
     B. Metadatos, navegación y encabezado
     C. Pantalla de carga
     D. Hero (textos + MacBook)
     E. Frase introductoria + etiquetas
     F. Destacados (scroll horizontal)
     G. Enfoque (carpetas)
     H. About (foto, camino, tool kit)
     I. Work
     J. Contacto y formulario
     K. Pie
     L. Caso de estudio
     M. Router (#/proyecto/slug)
     N. Arranque
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE;
  if (!S) { console.error("No se ha cargado js/data.js"); return; }

  /* ------------------------------------------------------------------
     A. UTILIDADES E ICONOS
     ------------------------------------------------------------------ */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const has = (v) => (Array.isArray(v) ? v.filter(Boolean).length > 0 : !!(v && String(v).trim()));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fineDevice = window.matchMedia("(pointer: fine)").matches;
  const allProjects = () => (S.projects || []).filter((p) => !p.hidden);
  const bySlug = (slug) => allProjects().find((p) => p.slug === slug);
  const typeLabel = (t) => (S.work.types && S.work.types[t]) || t || "";
  const ARROW_LEFT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  const ARROW_UR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  const ARROW_R = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  const handSafe = (s) => !/[áéíóúÁÉÍÓÚñÑüÜ¿¡€]/.test(s);
  const handSpan = (word) => (has(word) ? `<span class="hand${handSafe(word) ? "" : " hand--fallback"}" aria-hidden="true">${esc(word)}</span>` : "");

  // Scroll con requestAnimationFrame (una sola escucha para toda la web)
  const scrollFns = [];
  const onScrollFrame = (fn) => { scrollFns.push(fn); fn(); };
  let scrollTicking = false;
  const runScroll = () => { scrollTicking = false; scrollFns.forEach((f) => f()); };
  window.addEventListener("scroll", () => { if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(runScroll); } }, { passive: true });
  window.addEventListener("resize", () => requestAnimationFrame(runScroll));

  function isDark(hex) {
    const m = String(hex || "").replace("#", "");
    if (m.length < 6) return true;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(m.substr(i, 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.35;
  }

  // Portada tipográfica para proyectos sin imagen
  function coverHTML(p) {
    const bg = p.coverColor || "#1d1d1b";
    const pinkBg = bg.toLowerCase() === "#eb648a";
    const dark = isDark(bg);
    const ink = dark && !pinkBg ? "var(--elydsian-white)" : "var(--elydsian-black)";
    const y = dark || pinkBg ? "assets/img/brand/simbolo-blanco.png" : "assets/img/brand/simbolo-rosa.png";
    return `<div class="cover" style="--cover-bg:${esc(bg)};--cover-ink:${ink}" aria-hidden="true">
      <span class="cover__meta">${esc(typeLabel(p.type))}${has(p.year) ? " / " + esc(p.year) : ""}</span>
      <span class="cover__title">${esc(p.title)}</span>
      <img class="cover__y" src="${y}" alt="" loading="lazy" />
    </div>`;
  }
  const isVideo = (src) => /\.(mp4|webm|mov)(\?|$)/i.test(src || "");
  // Vídeo en bucle, sin sonido; solo se reproduce cuando está en pantalla
  const videoHTML = (src, poster, alt, cls) =>
    `<video class="${cls || ""}" src="${esc(src)}"${poster ? ` poster="${esc(poster)}"` : ""} muted loop playsinline preload="none" data-auto aria-label="${esc(alt || "")}"></video>`;

  // card = true → tarjetas (Destacados y Proyectos): usan cardCover si existe
  function mediaHTML(p, card) {
    const useCard = card && has(p.cardCover);
    const cover = useCard ? p.cardCover : p.cover;
    const poster = useCard ? p.cardPoster : p.poster;
    if (has(cover)) {
      const contain = p.coverFit === "contain" ? "is-contain" : "";
      if (isVideo(cover)) return videoHTML(cover, poster, p.coverAlt || p.title, contain);
      return `<img src="${esc(cover)}" alt="${esc(p.coverAlt || p.title)}" loading="lazy" decoding="async"${contain ? ` class="${contain}"` : ""} />`;
    }
    return coverHTML(p);
  }

  // Reproduce los vídeos [data-auto] solo cuando se ven (ahorra batería y datos)
  const videoIO = "IntersectionObserver" in window ? new IntersectionObserver((entries) => entries.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) { if (v.preload === "none") v.preload = "auto"; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    else v.pause();
  }), { rootMargin: "200px 0px" }) : null;
  function bindVideos(ctx) {
    $$("video[data-auto]", ctx).forEach((v) => {
      if (reduceMotion) { v.removeAttribute("loop"); return; } // con movimiento reducido: se queda en la imagen fija
      if (videoIO) videoIO.observe(v); else { v.preload = "auto"; v.play().catch(() => {}); }
    });
  }

  // Iconos genéricos dibujados para la web (los logos oficiales van como archivos)
  const GLYPHS = {
    // Estilo común: ficha negra Elydsian, trazo blanco y acento rosa
    select: '<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 11h14M11 14v14M37 14v6M14 37h8" stroke="#fcfcfc" stroke-width="2.4" stroke-dasharray="3.4 3.6"/><g stroke="#fcfcfc" stroke-width="2.4"><rect x="8" y="8" width="6" height="6" rx="1"/><rect x="34" y="8" width="6" height="6" rx="1"/><rect x="8" y="34" width="6" height="6" rx="1"/></g><path d="m27 25 14 5-6 2.4L32.6 39z" fill="#eb648a" stroke="#fcfcfc" stroke-width="2.2"/></svg>',
    // Fichas blancas (light): enlace y gráfica
    link: '<svg viewBox="0 0 48 48" fill="none" stroke-width="3.4" stroke-linecap="round"><path d="M21 27a7 7 0 0 0 10 0l7-7a7 7 0 0 0-10-10l-2.5 2.5" stroke="#1d1d1b"/><path d="M27 21a7 7 0 0 0-10 0l-7 7a7 7 0 0 0 10 10l2.5-2.5" stroke="#eb648a"/></svg>',
    // Avión de "enviar": una sola línea, minimalista
    plane: '<svg viewBox="0 0 48 48" fill="none" stroke="#fcfcfc" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M40 8 8 21.5l13.2 5.3L26.5 40Z"/></svg>',
    chart: '<svg viewBox="0 0 48 48"><path d="M8 40h32" stroke="#1d1d1b" stroke-width="2.4" stroke-linecap="round"/><rect x="10" y="26" width="7" height="12" rx="2" fill="#1d1d1b"/><rect x="20.5" y="19" width="7" height="19" rx="2" fill="#1d1d1b"/><rect x="31" y="10" width="7" height="28" rx="2" fill="#eb648a"/></svg>',
    components: '<svg viewBox="0 0 48 48"><g stroke="#fcfcfc" stroke-width="2.2" stroke-linejoin="round"><path d="m24 6 6 6-6 6-6-6Z" fill="#eb648a"/><path d="m12 18 6 6-6 6-6-6Z" fill="none"/><path d="m36 18 6 6-6 6-6-6Z" fill="none"/><path d="m24 30 6 6-6 6-6-6Z" fill="#fcfcfc"/></g></svg>',
    heart: '<svg viewBox="0 0 48 48"><path d="M24 40S7 29.5 7 18.5A8.5 8.5 0 0 1 24 14a8.5 8.5 0 0 1 17 4.5C41 29.5 24 40 24 40Z" fill="#eb648a" stroke="#fcfcfc" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    eye: '<svg viewBox="0 0 48 48"><path d="M4 24s7.5-13 20-13 20 13 20 13-7.5 13-20 13S4 24 4 24Z" fill="none" stroke="#fcfcfc" stroke-width="2.4"/><circle cx="24" cy="24" r="7" fill="#eb648a"/><circle cx="24" cy="24" r="2.8" fill="#1d1d1b"/></svg>',
    pen: '<svg viewBox="0 0 48 48"><path d="M24 6 34 26l-6 14h-8l-6-14Z" fill="none" stroke="#fcfcfc" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 6v17" stroke="#fcfcfc" stroke-width="2.4"/><circle cx="24" cy="26" r="3.2" fill="#eb648a"/></svg>',
  };
  // Paleta de color (icono de "Identidad de marca"): nombre y HEX de cada banda
  const LIGHT_TILES = ["link", "chart"]; // iconos con ficha blanca
  const PALETTE = [["BLUSH", "#FBE4EA"], ["ELYDSIAN PINK", "#EB648A"], ["APRICOT", "#FFA24C"], ["DEEP PLUM", "#3A1426"]];
  // Logos oficiales → archivo en assets/img/tools/. Si no existe: icono genérico.
  const BRAND_ICONS = {
    illustrator: { file: "assets/img/tools/illustrator.png", label: "Illustrator", fallback: "letters:Ai" },
    figma: { file: "assets/img/tools/figma.png", label: "Figma", fallback: "glyph:components" },
    instagram: { file: "assets/img/tools/instagram.png", label: "Instagram", fallback: "glyph:heart" },
  };
  function fallbackTile(fb, label) {
    const [kind, val] = fb.split(":");
    if (kind === "glyph") return `<span class="tile" role="img" aria-label="${esc(label)}">${GLYPHS[val]}</span>`;
    return `<span class="tile tile--letters" role="img" aria-label="${esc(label)}">${esc(val)}</span>`;
  }
  // Imagen con plan B: si el archivo no carga, se cambia por la ficha
  function imgWithFallback(src, alt, fbHTML, cls) {
    return `<img class="${cls || ""}" src="${esc(src)}" alt="${esc(alt)}" data-fb="${encodeURIComponent(fbHTML)}" loading="lazy" />`;
  }
  function bindFallbacks(ctx) {
    $$("img[data-fb]", ctx).forEach((img) => {
      const swap = () => { const t = document.createElement("template"); t.innerHTML = decodeURIComponent(img.dataset.fb); img.replaceWith(t.content); };
      img.addEventListener("error", swap, { once: true });
      if (img.complete && img.naturalWidth === 0) swap();
    });
  }
  function objectHTML(key, i) {
    let inner;
    if (BRAND_ICONS[key]) {
      const b = BRAND_ICONS[key];
      inner = imgWithFallback(b.file, b.label, fallbackTile(b.fallback, b.label), "obj__logo");
    } else if (key === "palette") {
      inner = `<span class="palette" role="img" aria-label="Paleta de color">${PALETTE.map(([n, h]) => `<span style="background:${h};color:${isDark(h) || h === "#EB648A" ? "#fcfcfc" : "#1d1d1b"}"><b>${n}</b>HEX ${h}</span>`).join("")}</span>`;
    } else if (key === "pantone") {
      inner = `<span class="pantone" role="img" aria-label="Muestra Pantone en rosa Elydsian"><span class="pantone__color"></span><span class="pantone__label">PANTONE<sup>™</sup></span></span>`;
    } else if (key === "cursor") {
      inner = `<span class="tile tile--cursor" role="img" aria-label="Cursor"><img src="assets/img/brand/cursor.svg" alt="" /></span>`;
    } else if (GLYPHS[key]) {
      inner = `<span class="tile${LIGHT_TILES.includes(key) ? " tile--light" : ""}" role="img" aria-label="${esc(key)}">${GLYPHS[key]}</span>`;
    } else return "";
    return `<span class="obj obj--${i + 1}">${inner}</span>`;
  }

  /* ------------------------------------------------------------------
     B. METADATOS, NAVEGACIÓN Y ENCABEZADO
     ------------------------------------------------------------------ */
  function renderMeta() {
    if (S.meta.title) document.title = S.meta.title;
    const d = $('meta[name="description"]');
    if (d && S.meta.description) d.setAttribute("content", S.meta.description);
    if (S.meta.url) {
      const og = $('meta[property="og:image"]');
      if (og) og.setAttribute("content", S.meta.url.replace(/\/$/, "") + "/assets/img/brand/og-image.jpg");
    }
  }

  const navLinks = (cls) => (S.nav || []).map((n) => `<li><a class="${cls || ""}" href="#${esc(n.target)}" data-nav-target="${esc(n.target)}">${esc(n.label)}</a></li>`).join("");

  function renderNav() { $("[data-nav]").innerHTML = navLinks(); }

  function headerBehaviour() {
    const header = $("[data-header]");
    onScrollFrame(() => header.classList.toggle("is-scrolled", window.scrollY > 24 || document.body.dataset.view === "case"));

    // Sección visible → resalta su botón en el encabezado y en el mini mapa
    if (!("IntersectionObserver" in window)) return;
    const setCurrent = (id) => $$("[data-nav-target]").forEach((a) => a.setAttribute("aria-current", String(a.dataset.navTarget === id)));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting && document.body.dataset.view !== "case") setCurrent((S.nav || []).some((n) => n.target === en.target.id) ? en.target.id : ""); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  /* ------------------------------------------------------------------
     C. PANTALLA DE CARGA
     ------------------------------------------------------------------ */
  function runLoader() {
    const L = S.loader || {};
    const root = $("[data-loader]");
    let seen = false;
    try { seen = L.oncePerSession && sessionStorage.getItem("elydsian-loaded") === "1"; } catch (e) {}
    const done = () => {
      document.documentElement.classList.remove("is-loading");
      document.documentElement.classList.add("is-ready");
      try { sessionStorage.setItem("elydsian-loaded", "1"); } catch (e) {}
    };
    if (!L.enabled || seen) { root.remove(); done(); return 0; }

    const duration = reduceMotion ? 700 : clamp(L.duration || 2400, 800, 3000);
    root.style.setProperty("--loader-ms", duration + "ms");
    const media = $("[data-loader-media]");
    if (has(L.media)) {
      const isVideo = /\.(mp4|webm|mov)$/i.test(L.media);
      media.innerHTML = isVideo
        ? `<video src="${esc(L.media)}" autoplay muted playsinline preload="auto"></video>`
        : `<img src="${esc(L.media)}" alt="" />`;
    } else {
      media.innerHTML = `<img class="loader__logo" src="assets/img/brand/logo-elydsian.png" alt="" />`;
    }
    // Si el navegador bloquea el vídeo (p. ej. modo ahorro en iPhone), se muestra la imagen final
    const vid = $("video", media);
    if (vid) {
      const toPoster = () => { if (has(L.poster)) media.innerHTML = `<img src="${esc(L.poster)}" alt="" />`; };
      const pr = vid.play && vid.play();
      if (pr && pr.catch) pr.catch(toPoster);
      vid.addEventListener("error", toPoster, { once: true });
    }
    const count = $("[data-loader-count]");
    const bar = $("[data-loader-bar]");
    const t0 = performance.now();
    (function step(now) {
      const p = clamp((now - t0) / duration, 0, 1);
      const e = 1 - Math.pow(1 - p, 2.2);
      count.textContent = Math.round(e * 100);
      bar.style.transform = `scaleX(${e})`;
      if (p < 1) requestAnimationFrame(step);
      else {
        root.classList.add("is-done");
        done();
        setTimeout(() => root.remove(), 1000);
      }
    })(t0);
    return duration;
  }

  /* ------------------------------------------------------------------
     D. HERO
     ------------------------------------------------------------------ */
  function renderHero(delay) {
    const H = S.home;
    // Titular: la palabra "fadeWord" lleva el efecto cristal que se desvanece
    const fw = H.fadeWord || "";
    $("[data-hero-headline]").innerHTML = (H.headline || []).map((line, i) => {
      let html = esc(line);
      if (fw && line.includes(fw)) html = html.replace(esc(fw), `<span class="fade"><span class="fade__txt">${esc(fw)}</span><span class="fade__glass" aria-hidden="true">${esc(fw)}</span></span>`);
      return `<span class="hero__line hero__line--${i + 1}">${html}</span>`;
    }).join(" ");
    const nl = (t) => esc(t || "").replace(/\n/g, "<br>");
    const side = (img, txt) => has(img) ? `<img src="${esc(img)}" alt="${esc((txt || "").replace(/\n/g, " "))}" />` : nl(txt);
    $("[data-hero-left]").innerHTML = side(H.sideLeftImage, H.sideLeft);
    $("[data-hero-right]").innerHTML = side(H.sideRightImage, H.sideRight);
    // Botón: cada letra tiene una copia debajo que sube al pasar el ratón
    const cta = $("[data-hero-cta]");
    if (H.cta && has(H.cta.label)) {
      cta.href = "#" + (H.cta.target || "contact");
      // Al pasar el ratón, el rosa se expande desde la "y" hasta llenar el botón,
      // la "y" desaparece y el texto (en blanco) se centra
      cta.innerHTML = `<span class="roll__fill" aria-hidden="true"></span><span class="roll__label">${esc(H.cta.label)}</span><img class="roll__y" src="assets/img/brand/simbolo-rosa.png" alt="" />`;
    } else cta.remove();

    // Movimiento sutil del titular, en sentido contrario al ratón
    if (fineDevice && !reduceMotion) {
      const wrap = $("[data-hero-headline]");
      window.addEventListener("pointermove", (e) => {
        wrap.style.setProperty("--hx", ((e.clientX / innerWidth - 0.5) * -10).toFixed(1) + "px");
        wrap.style.setProperty("--hy", ((e.clientY / innerHeight - 0.5) * -6).toFixed(1) + "px");
      }, { passive: true });
    }

    const scene = $("[data-mac]");
    $("[data-mac-fallback]").src = S.home.fallbackImage;
    if (window.ElydsianMac && window.ElydsianMac.supported()) {
      window.ElydsianMac.init(scene, { logo: S.home.screenLogo, video: S.home.screenVideo || "", symbol: "assets/img/brand/simbolo-blanco.png", stage: $("[data-stage]"), delay });
    } else {
      document.documentElement.classList.add("no-3d");
    }
  }

  /* ------------------------------------------------------------------
     E. FRASE INTRODUCTORIA + ETIQUETAS
     ------------------------------------------------------------------ */
  function renderIntro() {
    const root = $("[data-intro]");
    const L = S.home.introLayout || { lines: [] };
    const fs = L.fontSize || 2.95;
    // línea base → borde superior de la caja (Nohemi con line-height 1: 0.775em)
    const top = (y) => (y - 0.775 * fs).toFixed(3);
    const words = (t) => esc(t).split(/(\s+)/).map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="w">${w}</span>`)).join("");
    const lines = (L.lines || []).map((l) =>
      `<span class="intro__line" data-w="${l.w}" style="--x:${l.x};--y:${top(l.y)};--wt:${l.weight || 400}">${words(l.text)}</span>`).join("");
    const ac = L.accent;
    const accent = ac && has(ac.src)
      ? `<span class="w w--img intro__accent" style="--x:${ac.x};--y:${ac.y};--aw:${ac.w}"><img src="${esc(ac.src)}" alt="${esc(ac.alt || "")}" /></span>` : "";
    root.innerHTML = `<p class="intro__art" style="--fs:${fs};--h:${L.height || 21.4}">${lines}${accent}</p>`;

    // Ajusta el espaciado de cada línea para que ocupe exactamente su ancho (w)
    const fit = () => {
      const art = $(".intro__art", root);
      const desktop = window.matchMedia("(min-width: 601px)").matches;
      $$(".intro__line", root).forEach((el) => {
        el.style.letterSpacing = "0";
        if (!desktop) return;
        const fontPx = parseFloat(getComputedStyle(el).fontSize);
        const n = el.textContent.length;
        const target = (+el.dataset.w / 100) * art.clientWidth;
        el.style.letterSpacing = ((target - el.getBoundingClientRect().width) / (n * fontPx)).toFixed(4) + "em";
      });
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(fit);
    window.addEventListener("resize", fit);

    const ws = $$(".w", root);
    const section = $("#intro");
    if (reduceMotion) { ws.forEach((w) => w.classList.add("is-on")); return; }
    const phone = window.matchMedia("(max-width: 600px)");
    onScrollFrame(() => {
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - innerHeight;
      // Móvil: la frase no se fija; se va coloreando mientras sube por la pantalla
      const p = phone.matches
        ? clamp((innerHeight * 0.9 - r.top) / (innerHeight * 0.5), 0, 1) // completa cuando la sección llega al 40 % de la pantalla
        : clamp((-r.top + innerHeight * 0.35) / (total * 0.8 + innerHeight * 0.35), 0, 1);
      const n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle("is-on", i < n));
    });
  }

  /* ------------------------------------------------------------------
     F. DESTACADOS (scroll horizontal en escritorio, vertical en móvil)
     ------------------------------------------------------------------ */
  function renderFeatured() {
    const F = S.featured || {};
    const list = (F.projects || []).map(bySlug).filter(Boolean);
    const section = $("[data-featured]");
    if (!list.length) { section.remove(); return; }
    $("[data-featured-title]").innerHTML = `<span class="featured__main">${esc(F.title)}</span> <span class="featured__sub">${esc(F.subtitle || "")}</span>`;
    $("[data-featured-hint]").innerHTML = has(F.hint) ? `<span>${esc(F.hint)}</span><i aria-hidden="true"></i>` : "";
    const track = $("[data-featured-track]");
    track.innerHTML = list.map((p, i) => `
      <li class="fcard${p.cardInk === "dark" ? " fcard--ink-dark" : ""}${p.lightCover ? " fcard--light" : ""}" style="--r:${[-3, 2.5, -1.5, 3][i % 4]}deg">
        <a href="#/proyecto/${esc(p.slug)}" class="fcard__link">
          <div class="fcard__media"${has(p.cardPosition) ? ` style="--pos:${esc(p.cardPosition)}"` : ""}>${mediaHTML(p, true)}</div>
          <div class="fcard__tags">${(p.services && p.services.length ? p.services : p.categories || []).slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="fcard__foot"><h3>${esc(p.title)}</h3><span class="fcard__go" aria-hidden="true">${ARROW_R}</span></div>
        </a>
      </li>`).join("");

    bindVideos(track);
    const mq = window.matchMedia("(min-width: 601px)");
    const cards = $$(".fcard", track);
    let horizontal = false, start = 0, end = 0;

    function layout() {
      horizontal = !reduceMotion; // pista horizontal también en móvil
      section.classList.toggle("is-horizontal", horizontal);
      if (!horizontal) { section.style.height = ""; track.style.transform = ""; cards.forEach((c) => (c.style.transform = "")); return; }
      const vw = innerWidth;
      const tw = track.scrollWidth;
      const last = cards[cards.length - 1];
      start = vw * 1.02;
      end = vw * 0.5 - (last.offsetLeft + last.offsetWidth / 2);
      section.style.height = innerHeight + (start - end) * 0.9 + "px";
      update();
    }
    function update() {
      // El encabezado se esconde mientras la sección negra ocupa la pantalla
      const rr = section.getBoundingClientRect();
      document.body.classList.toggle("hide-header", rr.top <= 1 && rr.bottom >= innerHeight * 0.6 && document.body.dataset.view !== "case");
      if (!horizontal) return;
      const r = section.getBoundingClientRect();
      const p = clamp(-r.top / (section.offsetHeight - innerHeight), 0, 1);
      const x = start + (end - start) * p;
      track.style.transform = `translate3d(${x.toFixed(1)}px, -50%, 0)`;
      const vw = innerWidth;
      cards.forEach((c) => {
        const cx = x + c.offsetLeft + c.offsetWidth / 2;
        const k = (cx / vw - 0.5); // −0.5 izquierda … 0.5 derecha
        c.style.transform = `rotate(calc(var(--r) + ${(k * 8).toFixed(2)}deg)) translateY(${(Math.abs(k) * 40).toFixed(1)}px)`;
      });
    }
    mq.addEventListener ? mq.addEventListener("change", layout) : mq.addListener(layout);
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    layout();
    onScrollFrame(update);
  }

  /* ------------------------------------------------------------------
     G. ENFOQUE (carpetas)
     ------------------------------------------------------------------ */
  function renderServices() {
    $("[data-services-title]").textContent = S.servicesTitle || "Enfoque";
    const list = $("[data-services]");
    list.innerHTML = (S.services || []).map((s) => {
      const icons = (s.icons || []).slice(0, 3);
      return `
      <li class="service" tabindex="0">
        <span class="folder folder--${icons.length}" aria-hidden="true">
          <img class="folder__back" src="assets/img/brand/carpeta.webp" alt="" loading="lazy" />
          <span class="folder__objs">${icons.map(objectHTML).join("")}</span>
          <span class="folder__front"></span>
        </span>
        <span class="service__text">
          <h3 class="service__title">${esc(s.title)} <span class="accent">${esc(s.highlight)}</span></h3>
          <p class="service__items">${(s.items || []).map((it, i, arr) => `<span class="service__item">${esc(it)}</span>${i < arr.length - 1 ? '&nbsp;<span class="service__sep" aria-hidden="true">//</span> ' : ""}`).join("")}</p>
        </span>
      </li>`;
    }).join("");
    bindFallbacks(list);

    // Sin ratón (móvil/tablet): la carpeta se abre al pasar por el centro de la pantalla
    if (!fineDevice && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => en.target.classList.toggle("is-open", en.isIntersecting)), { rootMargin: "-35% 0px -35% 0px" });
      $$(".service", list).forEach((s) => io.observe(s));
    }
  }

  /* ------------------------------------------------------------------
     H. ABOUT
     ------------------------------------------------------------------ */
  function renderAbout() {
    const a = S.about;
    const eb = $("[data-about-eyebrow]");
    if (has(a.eyebrow)) eb.textContent = a.eyebrow; else eb.remove();
    $("[data-about-title]").innerHTML = esc(a.title).replace(/\n/g, "<br>");
    const photo = $("[data-about-photo]");
    photo.src = a.photo; photo.alt = a.photoAlt || "";
    $("[data-about-bio]").innerHTML = (a.bio || []).map((p) => `<p>${esc(p)}</p>`).join("");

    // Formación: título + fechas (sin centro de estudios)
    $("[data-path-list]").innerHTML = (a.path || []).map((s) => `
      <li class="edu__item">
        <p class="edu__name">${esc(s.prefix)} <strong>${esc(s.title)}</strong></p>
        <p class="edu__dates">${esc(s.dates || "")}</p>
      </li>`).join("");
    // Rueda de "cargando": 12 radios
    $("[data-edu-spinner]").innerHTML = `<svg viewBox="-50 -50 100 100">${Array.from({ length: 12 }, (_, i) =>
      `<line class="edu__spoke" x1="0" y1="-22" x2="0" y2="-40" transform="rotate(${i * 30})" style="--i:${i}"/>`).join("")}</svg>`;

    // Tool kit
    $("[data-toolkit-title]").textContent = a.toolkitTitle || "TOOL KIT";
    const tk = $("[data-toolkit-list]");
    tk.innerHTML = (a.tools || []).map((t) => `
      <li class="tool"><span class="tool__inner">
        <span class="tool__icon">${imgWithFallback(t.icon, "", fallbackTile("letters:" + (t.short || t.name.slice(0, 2)), t.name), "tool__img")}</span>
        <span class="tool__name">${esc(t.name)}</span>
      </span></li>`).join("");
    bindFallbacks(tk);

    hangInteract();
    aboutEdu();
    toolkitEject();
  }

  // Credencial y llavero: cuelgan de su enganche y se balancean con el ratón,
  // con un pequeño giro 3D (un péndulo con muelle, muy suave)
  function hangInteract() {
    const items = $$("[data-hang]").map((wrap) => ({ wrap, el: $("[data-hang-item]", wrap), ang: 0, vel: 0, rx: 0, ry: 0, tx: 0, ty: 0, lastX: null }));
    if (!items.length || reduceMotion) return;
    let running = false;
    const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
    window.addEventListener("pointermove", (e) => {
      items.forEach((it) => {
        const r = it.wrap.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) { it.lastX = null; return; }
        it.tx = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.5), -1, 1);
        it.ty = clamp((e.clientY - (r.top + r.height / 2)) / (innerHeight * 0.5), -1, 1);
        // La velocidad del ratón da un pequeño empujón al péndulo
        if (it.lastX !== null) it.vel += clamp((e.clientX - it.lastX) * 0.012, -0.6, 0.6);
        it.lastX = e.clientX;
      });
      kick();
    }, { passive: true });
    // En móvil: un vaivén suave al aparecer en pantalla
    if (!fineDevice && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { const it = items.find((i) => i.wrap === x.target); if (it) { it.vel += 1.4; kick(); } } }), { threshold: 0.4 });
      items.forEach((it) => io.observe(it.wrap));
    }
    function tick() {
      let moving = false;
      items.forEach((it) => {
        const target = it.tx * 4; // grados de inclinación según la posición del ratón
        it.vel += (target - it.ang) * 0.035;
        it.vel *= 0.92;
        it.ang += it.vel;
        it.rx += (-it.ty * 7 - it.rx) * 0.08;
        it.ry += (it.tx * 16 - it.ry) * 0.08;
        it.el.style.transform = `rotateZ(${it.ang.toFixed(2)}deg) rotateY(${it.ry.toFixed(2)}deg) rotateX(${it.rx.toFixed(2)}deg)`;
        if (Math.abs(it.vel) > 0.003 || Math.abs(target - it.ang) > 0.02 || Math.abs(it.tx * 16 - it.ry) > 0.05) moving = true;
      });
      if (moving) requestAnimationFrame(tick); else running = false;
    }
  }

  // Formación: la rueda gira con el scroll y van apareciendo los estudios
  function aboutEdu() {
    const box = $("[data-edu]");
    const spinner = $("[data-edu-spinner]", box);
    const items = $$(".edu__item", box);
    if (!items.length) return;
    if (reduceMotion) { items.forEach((it) => it.classList.add("is-on")); box.classList.add("is-done"); return; }
    // Alto de la rueda + títulos, para centrarla en la pantalla en móvil
    const pin = $(".edu__pin", box);
    const pinH = () => box.style.setProperty("--pin-h", pin.offsetHeight + "px");
    pinH(); window.addEventListener("resize", pinH);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinH);
    onScrollFrame(() => {
      const r = box.getBoundingClientRect();
      const span = Math.max(1, box.offsetHeight - innerHeight * 0.55);
      const p = clamp((innerHeight * 0.3 - r.top) / span, 0, 1);
      // gira a saltos de 30º, como una rueda de carga real
      const step = Math.floor(p * 36);
      spinner.style.setProperty("--rot", step * 30 + "deg");
      spinner.style.setProperty("--p", p.toFixed(3));
      items.forEach((it, i) => it.classList.toggle("is-on", p >= (i + 0.6) / (items.length + 0.4)));
      box.classList.toggle("is-done", p >= 0.985);
    });
  }

  // Tool kit: los iconos salen de la ranura uno tras otro, en fila,
  // cuando la fila ya está bien a la vista (para que dé tiempo a verlo)
  function toolkitEject() {
    const list = $("[data-toolkit-list]");
    const items = $$(".tool", list);
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach((li) => li.classList.add("is-out")); return; }
    // Cada icono sale desde encima de la ranura, aunque esté en la segunda fila
    // (así no se queda esperando a la vista sobre la primera)
    const from = () => {
      const top0 = items.length ? items[0].offsetTop : 0;
      items.forEach((li) => li.style.setProperty("--ty", -(150 + li.offsetTop - top0) + "px"));
    };
    from(); window.addEventListener("resize", from);
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      items.forEach((li, i) => setTimeout(() => li.classList.add("is-out"), 500 + i * 260));
      io.disconnect();
    }), { rootMargin: "0px 0px -30% 0px", threshold: 1 });
    io.observe($("[data-toolkit] .toolkit__slot"));
  }

  /* ------------------------------------------------------------------
     I. WORK
     ------------------------------------------------------------------ */
  let currentFilter = "Todos";
  const workProjects = () => {
    const show = S.work.show || [];
    return show.length ? show.map(bySlug).filter(Boolean) : allProjects();
  };

  function renderWorkHead() {
    const w = S.work;
    $("[data-work-title]").innerHTML = `<span class="title-hand">${esc(w.title)}${handSpan(w.titleAccent)}</span>`;
  }
  function renderFilters() {
    const box = $("[data-filters]");
    if (!S.work.showFilters) { box.remove(); return; }
    const projects = workProjects();
    const items = ["Todos", ...(S.work.filters || [])]
      .map((f) => ({ f, n: f === "Todos" ? projects.length : projects.filter((p) => (p.categories || []).includes(f)).length }))
      .filter((x) => x.n > 0);
    box.innerHTML = items.map(({ f, n }) => `<button class="filter" type="button" data-filter="${esc(f)}" aria-pressed="${f === currentFilter}">${esc(f)}<sup>${n}</sup></button>`).join("");
    $$("[data-filter]", box).forEach((b) => b.addEventListener("click", () => {
      currentFilter = b.dataset.filter;
      $$("[data-filter]", box).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderGrid(true);
    }));
  }
  // Filas de la rejilla (data: work.rows). Los proyectos que no estén en ninguna
  // fila se añaden al final, de dos en dos.
  function gridRows(list) {
    const left = list.slice(), out = [];
    (S.work.rows || []).forEach((r) => {
      const row = r.map((slug) => left.find((p) => p.slug === slug)).filter(Boolean);
      row.forEach((p) => left.splice(left.indexOf(p), 1));
      if (row.length) out.push(row);
    });
    for (let k = 0; k < left.length; k += 2) out.push(left.slice(k, k + 2));
    return out;
  }
  function renderGrid(animate) {
    const grid = $("[data-work-grid]");
    const list = workProjects().filter((p) => currentFilter === "Todos" || (p.categories || []).includes(currentFilter));
    if (!list.length) { grid.innerHTML = `<li class="work__empty">${esc(S.work.emptyMessage)}</li>`; return; }
    // Misma altura en cada fila: el ancho de cada tarjeta es proporcional a su cardRatio.
    // Un proyecto solo en su fila ocupa la mitad.
    const cards = [];
    gridRows(list).forEach((row) => {
      const rs = row.map((p) => Number(p.cardRatio) || 1.2);
      const sum = row.length === 1 ? rs[0] * 2 : rs.reduce((a, b) => a + b, 0);
      row.forEach((p, k) => cards.push({ p, r: rs[k], f: rs[k] / sum }));
    });
    grid.innerHTML = cards.map(({ p, r, f }) => `
      <li class="card${animate && !reduceMotion ? " is-entering" : ""}" style="--r:${r};--f:${f.toFixed(5)}">
        <a class="card__link" href="#/proyecto/${esc(p.slug)}">
          <div class="card__media">${mediaHTML(p, true)}<span class="card__cta" aria-hidden="true"><span>Ver proyecto</span></span></div>
          <div class="card__info">
            <h3 class="card__title">${esc(p.title)}</h3>
            <span class="card__year">${esc(p.year || "")}</span>
            <p class="card__meta"><span class="pill pill--${esc(p.type)}">${esc(typeLabel(p.type))}</span>${esc((p.categories || []).join(", "))}</p>
          </div>
        </a>
      </li>`).join("");
    bindVideos(grid);
    if (fineDevice && !reduceMotion) {
      $$(".card__media", grid).forEach((m) => m.addEventListener("pointermove", (e) => {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--x", e.clientX - r.left + "px");
        m.style.setProperty("--y", e.clientY - r.top + "px");
      }));
    }
  }

  /* ------------------------------------------------------------------
     J. CONTACTO Y FORMULARIO
     ------------------------------------------------------------------ */
  function renderContact() {
    const cs = S.contactSection, f = cs.form;
    const img = $("[data-contact-image]");
    img.alt = cs.imageAlt || "";
    if (has(cs.imageFallback)) img.addEventListener("error", () => { if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = cs.imageFallback; } });
    img.src = cs.image;
    const acc = $("[data-contact-accent]");
    acc.textContent = cs.accent || "";
    if (!handSafe(cs.accent || "")) acc.style.fontFamily = "var(--font-nohemi)";
    $("[data-contact-title]").textContent = cs.title;
    $("[data-contact-text]").textContent = cs.text;
    $$("[data-label]").forEach((l) => (l.textContent = f[l.dataset.label] || ""));
    $("[data-submit]").textContent = f.submit;
    $("[data-service-options]").innerHTML = (f.serviceOptions || [])
      .map((o) => `<label class="chip"><input type="radio" name="servicio-ui" value="${esc(o)}" /><span>${esc(o)}</span></label>`).join("");
    setupForm();
  }

  function setupForm() {
    const form = $("[data-form]");
    const status = $("[data-form-status]");
    const btn = $("[data-submit]");
    const f = S.contactSection.form;
    const c = S.contact;
    const hiddenService = $("[data-service-value]");
    form.addEventListener("change", (e) => { if (e.target.name === "servicio-ui") { hiddenService.value = e.target.value; const fs = $(".field--chips", form); if (fs) fs.classList.remove("is-invalid"); } });
    const setStatus = (msg, isError) => { status.innerHTML = msg; status.classList.toggle("is-error", !!isError); };
    const mailtoFallback = (data) => {
      const body = `${data.get("mensaje") || ""}\n\n— ${data.get("nombre") || ""} (${data.get("email") || ""})${data.get("servicio") ? "\nServicio: " + data.get("servicio") : ""}`;
      window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(data.get("subject") || data.get("servicio") || "Contacto web")}&body=${encodeURIComponent(body)}`;
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let firstBad = null;
      $$("input[required], textarea[required]", form).forEach((inp) => {
        const ok = inp.checkValidity() && inp.value.trim() !== "";
        inp.closest(".field").classList.toggle("is-invalid", !ok);
        inp.setAttribute("aria-invalid", String(!ok));
        if (!ok && !firstBad) firstBad = inp;
      });
      // El servicio es obligatorio: es el asunto del email que te llega
      const chipsBox = $(".field--chips", form);
      const noService = !hiddenService.value;
      if (chipsBox) chipsBox.classList.toggle("is-invalid", noService);
      if (noService && !firstBad) firstBad = $("input[name='servicio-ui']", form);
      if (firstBad) { setStatus("Revisa los campos marcados: nombre, un email válido, qué necesitas y el mensaje.", true); firstBad.focus(); return; }
      // Asunto del email que te llega: el servicio elegido
      const subj = $("[data-subject]", form);
      if (subj) subj.value = hiddenService.value || f.defaultSubject || "Nuevo mensaje desde la web";
      const data = new FormData(form);
      data.delete("servicio-ui");
      const provider = c.formProvider || "mailto";
      if (provider === "mailto" || location.protocol === "file:" || (provider === "formspree" && !c.formEndpoint)) { mailtoFallback(data); return; }
      btn.disabled = true; btn.textContent = f.sending; setStatus("");
      try {
        const res = provider === "formspree"
          ? await fetch(c.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          : await fetch(c.formEndpoint || "/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(data).toString() });
        if (!res.ok) throw new Error(res.status);
        form.reset(); hiddenService.value = "";
        setStatus(esc(f.success));
      } catch (err) {
        setStatus(`${esc(f.error)} <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>.`, true);
      } finally { btn.disabled = false; btn.textContent = f.submit; }
    });
  }

  /* ------------------------------------------------------------------
     K. PIE
     ------------------------------------------------------------------ */
  function renderFooter() {
    const c = S.contact;
    const year = new Date().getFullYear();
    const socials = (S.socials || []).filter((s) => s.footer);
    $("[data-footer]").innerHTML = `
      <div class="footer__top">
        <nav class="minimap" aria-label="Mapa del sitio"><ul>${navLinks("minimap__link")}</ul></nav>
        <div class="footer__contact">
          <a class="footer__mail" href="mailto:${esc(c.email)}">${esc(c.email)}</a>
          <p class="footer__place">${esc(c.location)}</p>
          <ul class="footer__social">${socials.map((s) => `
            <li><a class="sbtn" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)} (se abre en una pestaña nueva)">
              <span class="sbtn__label">${esc(s.label)}</span><span class="sbtn__arrow">${ARROW_UR}${ARROW_UR}</span>
            </a></li>`).join("")}</ul>
        </div>
      </div>
      <div class="footer__brand">
        <img class="footer__logo" src="assets/img/brand/logo-elydsian.png" alt="Elydsian" loading="lazy" />
        <p class="footer__copy">${esc((S.footer.copyright || "").replace("{year}", year))}</p>
      </div>`;
  }

  /* ------------------------------------------------------------------
     L. CASO DE ESTUDIO
     ------------------------------------------------------------------ */
  // Una pieza de la galería (imagen o vídeo)
  function pieceHTML(g) {
    const r = Number(g.ratio) || 1;
    const inner = isVideo(g.src)
      ? videoHTML(g.src, g.poster, g.alt)
      : `<img src="${esc(g.src)}" alt="${esc(g.alt || "")}" loading="lazy" decoding="async" />`;
    return `<figure class="piece" style="--r:${r}">${inner}</figure>`;
  }
  // Filas: las piezas de una fila comparten altura (cada una ocupa según su proporción)
  function rowsHTML(rows) {
    return (rows || []).map((row) => {
      if (row && !Array.isArray(row) && row.text) {
        const ps = [].concat(row.text).filter(Boolean).map((t) => `<p>${tidy(t)}</p>`).join("");
        return `<div class="gtext">${ps}</div>`;
      }
      const items = (Array.isArray(row) ? row : [row]).filter((g) => g && has(g.src));
      if (!items.length) return "";
      const sum = items.reduce((t, g) => t + (Number(g.ratio) || 1), 0);
      return `<div class="row" style="--sum:${sum}">${items.map(pieceHTML).join("")}</div>`;
    }).join("");
  }
  // Sin viudas: la última palabra nunca se queda sola en una línea (une las dos
  // últimas con un espacio fijo; si la última es muy corta, también la anterior)
  function tidy(t) {
    const w = String(t).trim().split(/\s+/);
    if (w.length < 4) return esc(w.join(" "));
    const glue = w[w.length - 1].length + w[w.length - 2].length < 12 ? 3 : 2;
    const tail = w.splice(w.length - glue, glue).map(esc).join("&nbsp;");
    return w.map(esc).join(" ") + " " + tail;
  }
  // Párrafos: las líneas que empiezan por "— " se agrupan en una lista
  function descHTML(list) {
    let html = "", inList = false;
    (list || []).filter(Boolean).forEach((d) => {
      const m = d.match(/^\s*[—–-]\s+(.*)$/);
      if (m) { if (!inList) { html += '<ul class="case__list">'; inList = true; } html += `<li>${tidy(m[1])}</li>`; }
      else { if (inList) { html += "</ul>"; inList = false; } html += `<p>${tidy(d)}</p>`; }
    });
    return html + (inList ? "</ul>" : "");
  }

  // Ficha lateral: se queda fija arriba; si no cabe en pantalla, se fija por abajo
  function stickAside() {
    const aside = $(".case__aside");
    if (!aside) return;
    const top = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72) + 10;
    const h = aside.offsetHeight;
    aside.style.setProperty("--stick", Math.min(top, innerHeight - h - 16) + "px");
  }
  window.addEventListener("resize", stickAside);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(stickAside);

  function renderCase(slug) {
    const list = allProjects();
    const i = list.findIndex((p) => p.slug === slug);
    const root = $("[data-case]");
    if (i < 0) {
      root.className = "case case--missing";
      root.innerHTML = `<h1>No encuentro este proyecto</h1><p>Puede que haya cambiado de nombre.</p><p><a class="btn btn--pink" href="#work">Ver proyectos</a></p>`;
      document.title = `Proyecto no encontrado · ${S.meta.name}`;
      return;
    }
    const p = list[i];
    const meta = [["Contexto", p.context], ["Rol", p.role], ["Servicios", (p.services || []).join(", ")]]
      .filter(([, v]) => has(v)).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
    const title = (p.caseTitle || p.title).split("\n").map(esc).join("<br>");

    // Panel derecho: filas de imágenes/vídeos (y bloques de texto, si los hay)
    const panel = has(p.rows)
      ? `<div class="gallery${p.seamless ? " gallery--seamless" : ""}${p.fitScreen ? " gallery--fit" : ""}">${rowsHTML(p.rows)}</div>`
      : `<div class="gallery"><div class="row" style="--sum:1.6"><figure class="piece piece--cover" style="--r:1.6">${mediaHTML(p)}</figure></div></div>`;

    root.className = "case" + (reduceMotion ? "" : " is-entering");
    root.innerHTML = `
      <aside class="case__aside">
        <a class="case__back" href="#work">${ARROW_LEFT}Volver</a>
        <h1 class="case__title" tabindex="-1">${title}</h1>
        <div class="case__pills"><span class="pill pill--${esc(p.type)}">${esc(typeLabel(p.type))}</span>${(p.categories || []).map((c) => `<span class="pill pill--cat">${esc(c)}</span>`).join("")}</div>
        ${meta ? `<dl class="case__meta">${meta}</dl>` : ""}
        ${has(p.note) ? `<p class="case__note">${esc(p.note)}</p>` : ""}
        ${has(p.description) || has(p.footnote) ? `<div class="case__desc">${descHTML(p.description)}${has(p.footnote) ? `<p class="case__foot">*${esc(p.footnote)}</p>` : ""}</div>` : ""}
      </aside>
      <section class="case__panel" aria-label="Imágenes del proyecto">${panel}</section>`;
    document.title = `${p.title} · ${S.meta.name}`;
    bindVideos(root);
    stickAside();

    // Bloques de texto entre imágenes: aparecen al entrar en pantalla
    const txt = $$(".gtext", root);
    if (reduceMotion || !("IntersectionObserver" in window)) txt.forEach((c) => c.classList.add("is-on"));
    else {
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-on"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -15% 0px" });
      txt.forEach((c) => io.observe(c));
    }
  }

  /* ------------------------------------------------------------------
     M. ROUTER · #/proyecto/<slug> → caso · #seccion → home + scroll
     ------------------------------------------------------------------ */
  const views = { home: $('[data-view="home"]'), case: $('[data-view="case"]') };
  let lastHomeScroll = 0;

  function route() {
    const hash = decodeURIComponent(location.hash || "");
    const m = hash.match(/^#\/proyecto\/([^/?#]+)/);
    if (m) {
      if (document.body.dataset.view !== "case") lastHomeScroll = window.scrollY;
      document.body.dataset.view = "case";
      views.home.hidden = true; views.case.hidden = false;
      renderCase(m[1]);
      window.scrollTo({ top: 0, behavior: "instant" });
      const h = $(".case__title"); if (h) h.focus({ preventScroll: true });
      $$("[data-nav-target]").forEach((a) => a.setAttribute("aria-current", String(a.dataset.navTarget === "work")));
      runScroll();
      return;
    }
    const wasCase = document.body.dataset.view === "case";
    document.body.dataset.view = "home";
    views.home.hidden = false; views.case.hidden = true;
    if (S.meta.title) document.title = S.meta.title;
    const id = hash.replace(/^#\/?/, "");
    const target = id && document.getElementById(id);
    if (wasCase) window.dispatchEvent(new Event("resize")); // recalcula medidas al volver
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: wasCase || reduceMotion ? "instant" : "smooth" }));
    else if (wasCase) window.scrollTo({ top: hash === "#/" ? 0 : lastHomeScroll, behavior: "instant" });
    else if (hash === "#/") window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    runScroll();
  }

  /* ------------------------------------------------------------------
     N. ARRANQUE
     ------------------------------------------------------------------ */
  function init() {
    const loaderMs = runLoader();
    renderMeta();
    renderNav();
    renderHero(loaderMs ? loaderMs + 250 : 0);
    renderIntro();
    renderFeatured();
    renderServices();
    renderAbout();
    renderWorkHead();
    renderFilters();
    renderGrid(false);
    renderContact();
    renderFooter();
    headerBehaviour();
    window.addEventListener("hashchange", route);
    route();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
