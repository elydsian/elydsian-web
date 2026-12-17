/* =====================================================================
   ELYDSIAN · MACBOOK 3D (sin librerías)
   ---------------------------------------------------------------------
   Construye un MacBook rosa con caras 3D de CSS y lo gira siguiendo
   el ratón (o el dedo en móvil). Colores y medidas: css/styles.css,
   bloque "MACBOOK 3D". Aquí solo hay geometría y movimiento.

   Ajustes rápidos (cámbialos si quieres otro comportamiento):
   ===================================================================== */
window.ElydsianMac = (function () {
  const CONFIG = {
    pitch: 82, // inclinación base (grados): más alto = más de frente (se ve menos teclado)
    yawRange: 22, // giro horizontal máximo siguiendo el ratón
    pitchRange: 9, // giro vertical máximo siguiendo el ratón
    lidOpen: -94, // ángulo de la tapa abierta (−90 = vertical)
    lidClosed: -179, // ángulo de la tapa cerrada
    lidOnScroll: -150, // cuánto se cierra la tapa al bajar por la portada
    ease: 0.075, // suavidad del seguimiento (0.02 lento · 0.2 rápido)
  };

  // Teclado: cada fila es una lista de anchos relativos de tecla
  const KEY_ROWS = [
    { h: 0.62, keys: Array(14).fill(1) },
    { h: 1, keys: [...Array(13).fill(1), 1.5] },
    { h: 1, keys: [1.5, ...Array(13).fill(1)] },
    { h: 1, keys: [1.8, ...Array(11).fill(1), 1.8] },
    { h: 1, keys: [2.35, ...Array(10).fill(1), 2.35] },
    { h: 1, keys: [1, 1, 1, 1.3, 5.2, 1.3, 1, "arrows"] },
  ];

  function el(cls, parent, tag) {
    const n = document.createElement(tag || "div");
    n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }

  function buildKeyboard(parent) {
    const kb = el("mac__keyboard", parent);
    KEY_ROWS.forEach((row) => {
      const r = el("mac__krow", kb);
      r.style.flexGrow = row.h;
      row.keys.forEach((w) => {
        if (w === "arrows") {
          const a = el("mac__arrows", r);
          a.style.flexGrow = 3.1;
          el("mac__key mac__key--half", a).style.gridArea = "u";
          ["l", "d", "r"].forEach((g) => (el("mac__key mac__key--half", a).style.gridArea = g));
          return;
        }
        el("mac__key", r).style.flexGrow = w;
      });
    });
  }

  function build(root, opts) {
    root.innerHTML = "";
    const mac = el("mac", root);

    // Sombra en el suelo
    el("mac__shadow", mac);

    // Base: cara superior + 4 cantos + fondo
    const top = el("mac__face mac__deck", mac);
    el("mac__sheen", top);
    el("mac__notch-hinge", top);
    buildKeyboard(top);
    el("mac__trackpad", top);
    el("mac__face mac__deck-front", mac);
    el("mac__face mac__deck-back", mac);
    el("mac__face mac__deck-left", mac);
    el("mac__face mac__deck-right", mac);
    el("mac__face mac__deck-bottom", mac);

    // Tapa: pantalla delante, carcasa detrás, cantos
    const lid = el("mac__lid", mac);
    const screen = el("mac__face mac__screen", lid);
    el("mac__camera", screen);
    const display = el("mac__display", screen);
    // Pantalla: animación del logo en bucle (vídeo) o, si no hay, el logo fijo
    const showLogo = () => {
      display.innerHTML = "";
      const img = el("mac__logo", display, "img");
      img.src = opts.logo; img.alt = ""; img.decoding = "async";
    };
    if (opts.video) {
      const v = el("mac__video", display, "video");
      v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
      v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
      v.src = opts.video;
      const p = v.play && v.play();
      if (p && p.catch) p.catch(() => { if (opts.logo) showLogo(); });
      v.addEventListener("error", () => { if (opts.logo) showLogo(); }, { once: true });
    } else if (opts.logo) showLogo();
    el("mac__glare", screen);
    const back = el("mac__face mac__lid-back", lid);
    if (opts.symbol) {
      const s = el("mac__lid-symbol", back, "img");
      s.src = opts.symbol;
      s.alt = "";
    }
    el("mac__face mac__lid-top", lid);
    el("mac__face mac__lid-left", lid);
    el("mac__face mac__lid-right", lid);

    return { mac, lid };
  }

  function init(root, opts) {
    opts = opts || {};
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parts = build(root, opts);
    const stage = opts.stage || root;

    const state = {
      yaw: 0, pitch: CONFIG.pitch, lid: reduce ? CONFIG.lidOpen : CONFIG.lidClosed,
      tYaw: 0, tPitch: CONFIG.pitch, tLid: CONFIG.lidOpen,
      scroll: 0, dragging: false, lastInput: 0, visible: true,
    };

    // --- Entrada: ratón (escritorio) ---
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!reduce && fine) {
      window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        state.tYaw = nx * 2 * CONFIG.yawRange;
        state.tPitch = CONFIG.pitch + ny * 2 * CONFIG.pitchRange;
        state.lastInput = performance.now();
      }, { passive: true });
    }

    // --- Entrada: arrastrar con el dedo (móvil) ---
    if (!reduce) {
      let sx = 0, sy = 0, baseYaw = 0, basePitch = 0;
      stage.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        state.dragging = true;
        sx = e.clientX; sy = e.clientY; baseYaw = state.tYaw; basePitch = state.tPitch;
      });
      window.addEventListener("pointermove", (e) => {
        if (!state.dragging) return;
        state.tYaw = Math.max(-60, Math.min(60, baseYaw + (e.clientX - sx) * 0.35));
        state.tPitch = Math.max(35, Math.min(75, basePitch - (e.clientY - sy) * 0.12));
        state.lastInput = performance.now();
      }, { passive: true });
      const end = () => (state.dragging = false);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    }

    // --- Scroll: la tapa se cierra un poco al bajar ---
    function onScroll() {
      const h = stage.offsetHeight || window.innerHeight;
      state.scroll = Math.max(0, Math.min(1, window.scrollY / h));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Pausa la animación cuando la portada no se ve
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => {
        state.visible = en[0].isIntersecting;
        if (state.visible) requestAnimationFrame(tick);
      }).observe(stage);
    }

    const start = performance.now() + (opts.delay || 0); // espera a que termine la pantalla de carga
    function tick(now) {
      if (!state.visible) return;
      const t = (now - start) / 1000;

      // Apertura inicial de la tapa (orquestada una vez al cargar)
      const openP = reduce ? 1 : Math.min(1, Math.max(0, (t - 0.35) / 1.5));
      const eased = 1 - Math.pow(1 - openP, 4);
      const lidIntro = CONFIG.lidClosed + (CONFIG.lidOpen - CONFIG.lidClosed) * eased;
      state.lid = lidIntro + (CONFIG.lidOnScroll - CONFIG.lidOpen) * state.scroll * eased;

      // Balanceo suave si nadie toca nada (solo táctil / sin ratón)
      const idle = now - state.lastInput > 2500 && !state.dragging;
      if (idle && !reduce && !fine) {
        state.tYaw = Math.sin(t * 0.5) * 18;
        state.tPitch = CONFIG.pitch + Math.sin(t * 0.37) * 4;
      }

      state.yaw += (state.tYaw - state.yaw) * CONFIG.ease;
      state.pitch += (state.tPitch - state.pitch) * CONFIG.ease;

      const scale = 1 - state.scroll * 0.18;
      parts.mac.style.transform =
        `translate3d(-50%, calc(-50% + ${state.scroll * 6}vh), 0) scale(${scale}) rotateX(${state.pitch}deg) rotateZ(${state.yaw}deg)`;
      parts.lid.style.transform = `rotateX(${state.lid}deg)`;
      // Luz: desplaza el brillo del aluminio según el giro
      root.style.setProperty("--light", (50 + state.yaw * 1.4).toFixed(1) + "%");

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function supported() {
    return !!(window.CSS && CSS.supports && CSS.supports("transform-style", "preserve-3d"));
  }

  return { init, supported, CONFIG };
})();
