/* ==========================================================================
   Novena de Aguinaldos · Tropicana Bogotá
   Aplicación: libro (StPageFlip), índice, indicador, memoria de lectura,
   menú móvil, compartir y conexión con el reproductor de radio.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.NOVENA;
  var Radio = window.TropicanaRadio;
  var STORE_KEY = "novena-tropicana:posicion";
  var RATIO = 396 / 612;                         // proporción de la página impresa
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(pointer: coarse)").matches;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var els = {
    app: $("#app"),
    stage: $("#stage"),
    wrap: $("#bookWrap"),
    shift: $("#bookShift"),
    host: $("#bookHost"),
    loading: $("#bookLoading"),
    measure: $("#measure"),
    sidebar: $("#sidebar"),
    toc: $("[data-toc]"),
    scrim: $(".scrim"),
    toast: $("#toast"),
    player: $("#player")
  };

  var sectionsById = {};
  DATA.sections.forEach(function (s) { sectionsById[s.id] = s; });

  var state = {
    flip: null,
    pages: [],
    starts: {},
    layout: null,
    current: 0,
    opened: false
  };

  var today = window.NovenaPages.todayDay(DATA.meta);

  /* ------------------------------------------------------------------ */
  /* Memoria de lectura (LocalStorage)                                    */
  /* ------------------------------------------------------------------ */
  function loadPosition() {
    try {
      var p = JSON.parse(localStorage.getItem(STORE_KEY));
      if (p && sectionsById[p.section]) return p;
    } catch (e) {}
    return null;
  }

  function savePosition(index) {
    var pg = state.pages[index];
    // la portada no es una posición de lectura: no borra lo que se estaba leyendo
    if (!pg || !pg.section || pg.section.id === "portada") return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        section: pg.section.id,
        offset: pg.count > 1 ? pg.idx / pg.count : 0,
        label: pg.section.nav,
        at: Date.now()
      }));
    } catch (e) {}
  }

  function positionToIndex(pos) {
    if (!pos || state.starts[pos.section] == null) return 0;
    var start = state.starts[pos.section];
    var pg = state.pages[start];
    var off = Math.round((pos.offset || 0) * pg.count);
    return Math.min(start + off, start + pg.count - 1);
  }

  /* ------------------------------------------------------------------ */
  /* Tamaño del libro según la pantalla                                   */
  /* ------------------------------------------------------------------ */
  function computeLayout() {
    var availW = els.wrap.clientWidth;
    var availH = els.wrap.clientHeight;
    var desktop = window.innerWidth >= 1080;

    // Vista de dos páginas (libro abierto) cuando hay espacio suficiente.
    var H = Math.min(availH, 940);
    var W = H * RATIO;
    if (W * 2 > availW) { W = availW / 2; H = W / RATIO; }
    var spread = desktop && W >= 330;

    if (!spread) {
      // Celular horizontal: la página se ensancha para que el texto siga siendo legible.
      var phoneLandscape = window.innerHeight < 520 && window.innerWidth > window.innerHeight;
      W = availW; H = availH;
      if (H / W > 1.8) H = W * 1.8;
      if (phoneLandscape) {
        W = Math.min(W, H * 1.6);
      } else {
        if (W / H > 0.74) W = H * 0.74;
        if (desktop || window.innerWidth >= 700) {
          // tableta / escritorio angosto: página con proporción de libro
          W = Math.min(W, H * 0.7);
        }
      }
    }
    W = Math.floor(W); H = Math.floor(H);
    var base = Math.min(W, H * 0.72);
    // En celulares (página angosta) la letra es un poco más pequeña.
    var isPhone = !spread && Math.min(window.innerWidth, window.innerHeight) < 600;
    var fs = isPhone
      ? Math.max(13.2, Math.min(15, base * 0.0355))
      : Math.max(14.5, Math.min(18, base * 0.0385));
    return { W: W, H: H, spread: spread, fs: Math.round(fs * 10) / 10 };
  }

  function applyVars(L) {
    var r = document.documentElement.style;
    r.setProperty("--pw", L.W + "px");
    r.setProperty("--ph", L.H + "px");
    r.setProperty("--fs", L.fs + "px");
  }

  /* ------------------------------------------------------------------ */
  /* Construcción del libro                                               */
  /* ------------------------------------------------------------------ */
  function buildBook(keepPosition) {
    var L = computeLayout();
    if (L.W < 100 || L.H < 100) return;
    var prevPos = keepPosition && state.pages.length ? currentPosition() : null;
    state.layout = L;
    applyVars(L);
    els.app.classList.toggle("is-spread", L.spread);

    var saved = loadPosition();
    var ctx = {
      stage: els.measure,
      pw: L.W, ph: L.H, spread: L.spread,
      today: today,
      resume: saved && saved.section !== "portada" ? saved : null
    };
    state.resume = ctx.resume;
    var built = window.NovenaPages.build(DATA, ctx);
    state.pages = built.pages;
    state.starts = built.starts;

    if (state.flip) { try { state.flip.destroy(); } catch (e) {} state.flip = null; }
    els.host.innerHTML = "";
    var book = document.createElement("div");
    book.className = "book";
    book.style.width = (L.spread ? L.W * 2 : L.W) + "px";
    book.style.height = L.H + "px";
    els.host.appendChild(book);
    state.pages.forEach(function (p) { book.appendChild(p.el); });

    var start = 0;
    if (prevPos) start = positionToIndex(prevPos);
    else if (location.hash.length > 1 && state.starts[location.hash.slice(1)] != null) start = state.starts[location.hash.slice(1)];

    var flip = new St.PageFlip(book, {
      width: L.W,
      height: L.H,
      size: "fixed",
      autoSize: false,
      showCover: true,
      usePortrait: true,
      drawShadow: true,
      maxShadowOpacity: 0.45,
      flippingTime: reduceMotion ? 350 : (isTouch ? 650 : 850),
      mobileScrollSupport: false,
      swipeDistance: 24,
      clickEventForward: true,
      disableFlipByClick: true,
      showPageCorners: !isTouch,
      startPage: start,
      startZIndex: 1
    });
    flip.on("flip", function (e) { onPageChange(e.data); });
    flip.on("changeState", function (e) { els.app.classList.toggle("is-flipping", e.data === "flipping" || e.data === "user_fold"); });
    flip.loadFromHTML(book.querySelectorAll(".page"));
    state.flip = flip;
    els.loading.hidden = true;
    onPageChange(flip.getCurrentPageIndex(), true);
    buildToc();
  }

  function currentPosition() {
    var pg = state.pages[state.current];
    if (!pg || !pg.section) return null;
    return { section: pg.section.id, offset: pg.count > 1 ? pg.idx / pg.count : 0 };
  }

  /* ------------------------------------------------------------------ */
  /* Navegación                                                           */
  /* ------------------------------------------------------------------ */
  function goToIndex(i, instant) {
    if (!state.flip) return;
    i = Math.max(0, Math.min(state.pages.length - 1, i));
    var cur = state.flip.getCurrentPageIndex();
    if (i === cur) return;
    if (state.layout.spread && i > 0 && i < state.pages.length - 1) {
      // en vista doble, si la página ya está visible no se pasa de hoja
      var left = cur % 2 === 1 ? cur : cur - 1;
      if (i === left || i === left + 1) return;
    }
    if (instant || reduceMotion) state.flip.turnToPage(i), onPageChange(i);
    else state.flip.flip(i);
  }

  function goToSection(id) {
    if (state.starts[id] == null) return;
    goToIndex(state.starts[id]);
    closeMenu();
  }

  function next() { state.flip && state.flip.flipNext("bottom"); }
  function prev() { state.flip && state.flip.flipPrev("bottom"); }

  function visiblePages(i) {
    if (!state.layout.spread || i === 0 || i === state.pages.length - 1) return [i];
    var left = i % 2 === 1 ? i : i - 1;
    return [left, left + 1];
  }

  function onPageChange(i, initial) {
    state.current = i;
    var vis = visiblePages(i);
    // en doble página, si la derecha abre una sección nueva, se muestra esa
    var focus = vis[0];
    if (vis.length > 1) {
      var r = state.pages[vis[1]];
      if (r && r.section && r.idx === 0 && (!state.pages[vis[0]].section || state.pages[vis[0]].section !== r.section)) focus = vis[1];
    }
    var pg = state.pages[focus] || state.pages[i];
    var total = state.pages.length;

    // Indicador
    var label = pg.section ? pg.section.nav : "Tropicana";
    var pageTxt = pg.count > 1 ? (pg.idx + 1) + "/" + pg.count : "";
    $$("[data-indicator-label]").forEach(function (el) { el.textContent = label; });
    $$("[data-indicator-page]").forEach(function (el) {
      el.textContent = pageTxt ? " · " + pageTxt : "";
    });
    $$("[data-progress]").forEach(function (el) { el.style.transform = "scaleX(" + (i / (total - 1)) + ")"; });

    // Centrado del libro cerrado (portada / contraportada) en vista doble
    var shift = 0;
    if (state.layout.spread) {
      if (i === 0) shift = -state.layout.W / 2;
      else if (i === total - 1) shift = state.layout.W / 2;
    }
    els.shift.style.transform = "translateX(" + shift + "px)";
    els.app.classList.toggle("on-cover", i === 0);
    els.app.classList.toggle("on-back", i === total - 1);
    if (i > 0) els.app.classList.add("was-opened");

    // Índice activo
    var activeId = pg.section ? pg.section.id : null;
    $$(".toc [data-goto]").forEach(function (b) {
      var on = b.getAttribute("data-goto") === activeId;
      b.classList.toggle("is-active", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });

    // Botones anterior / siguiente
    $$('[data-action="prev"]').forEach(function (b) { b.disabled = i === 0; });
    $$('[data-action="next"]').forEach(function (b) { b.disabled = i >= total - 1; });

    // URL compartible y memoria
    if (!initial) {
      if (activeId) history.replaceState(null, "", activeId === "portada" ? location.pathname + location.search : "#" + activeId);
      savePosition(focus);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Índice                                                               */
  /* ------------------------------------------------------------------ */
  function buildToc() {
    var groups = [];
    var byGroup = {};
    DATA.sections.forEach(function (s) {
      if (!byGroup[s.group]) { byGroup[s.group] = []; groups.push(s.group); }
      byGroup[s.group].push(s);
    });
    var frag = document.createDocumentFragment();
    groups.forEach(function (g) {
      var box = document.createElement("section");
      box.className = "toc__group";
      box.setAttribute("data-group", g);
      var title = document.createElement("h3");
      title.className = "toc__group-title";
      title.textContent = g;
      box.appendChild(title);
      if (g === "Consideraciones") {
        var grid = document.createElement("div");
        grid.className = "toc__days";
        byGroup[g].forEach(function (s) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "toc__day" + (today === s.day ? " is-today" : "");
          b.setAttribute("data-goto", s.id);
          b.setAttribute("aria-label", s.nav + (today === s.day ? " (hoy)" : ""));
          b.innerHTML = "<small>Día</small>" + s.day;
          grid.appendChild(b);
        });
        box.appendChild(grid);
      } else {
        var ul = document.createElement("ul");
        ul.className = "toc__list";
        byGroup[g].forEach(function (s) {
          var li = document.createElement("li");
          var b = document.createElement("button");
          b.type = "button";
          b.className = "toc__link";
          b.setAttribute("data-goto", s.id);
          b.textContent = s.nav;
          li.appendChild(b);
          ul.appendChild(li);
        });
        box.appendChild(ul);
      }
      frag.appendChild(box);
    });
    els.toc.innerHTML = "";
    els.toc.appendChild(frag);
    onPageChangeTocOnly();
  }

  function onPageChangeTocOnly() {
    var pg = state.pages[state.current];
    var id = pg && pg.section ? pg.section.id : null;
    $$(".toc [data-goto]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-goto") === id); });
  }

  /* ------------------------------------------------------------------ */
  /* Menú móvil                                                           */
  /* ------------------------------------------------------------------ */
  function openMenu() {
    els.app.classList.add("menu-open");
    els.scrim.hidden = false;
    $$('[data-action="menu"]').forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    var active = $(".toc .is-active");
    if (active) active.scrollIntoView({ block: "center" });
    setTimeout(function () { var c = $(".drawer__close"); if (c) c.focus({ preventScroll: true }); }, 50);
  }
  function closeMenu() {
    if (!els.app.classList.contains("menu-open")) return;
    els.app.classList.remove("menu-open");
    els.scrim.hidden = true;
    $$('[data-action="menu"]').forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }

  /* ------------------------------------------------------------------ */
  /* Compartir                                                            */
  /* ------------------------------------------------------------------ */
  function share() {
    var pg = state.pages[state.current];
    var url = location.href;
    var title = "Novena de Aguinaldos · Tropicana Bogotá";
    var text = pg && pg.section && pg.section.id !== "portada"
      ? "Te comparto la Novena de Aguinaldos de Tropicana Bogotá: " + pg.section.nav
      : "Vive la Novena de Aguinaldos con Tropicana Bogotá, la de aquí.";
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast("Enlace copiado"); }, function () { toast(url); });
    } else {
      toast(url);
    }
  }

  var toastTimer;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    requestAnimationFrame(function () { els.toast.classList.add("is-on"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove("is-on");
      setTimeout(function () { els.toast.hidden = true; }, 300);
    }, 2400);
  }

  /* ------------------------------------------------------------------ */
  /* Radio: interfaz                                                      */
  /* ------------------------------------------------------------------ */
  var STATUS = {
    idle: "102.9 FM · Toca para escuchar",
    armed: "Toca la pantalla para activar el sonido",
    loading: "Conectando con la emisora…",
    playing: "Sonando en vivo",
    paused: "En pausa · 102.9 FM",
    error: "Sin conexión · Toca para reintentar"
  };

  function bindRadio() {
    var status = $("[data-radio-status]");
    var btn = $(".player__btn");
    Radio.onChange(function (s) {
      els.player.setAttribute("data-state", s);
      document.body.setAttribute("data-radio", s === "paused" || s === "armed" ? "idle" : s);
      status.textContent = STATUS[s] || "";
      btn.setAttribute("aria-label", s === "playing" || s === "loading" ? "Pausar Tropicana Bogotá" : "Reproducir Tropicana Bogotá en vivo");
      btn.setAttribute("aria-pressed", s === "playing" || s === "loading" ? "true" : "false");
    });

    var wrap = $("[data-volume-wrap]");
    var vol = $("[data-volume]");
    if (!Radio.volumeSupported) {
      wrap.hidden = true;
      els.player.classList.add("no-volume");
    } else {
      vol.value = Radio.getVolume();
      var paint = function () { vol.style.setProperty("--v", (vol.value * 100) + "%"); };
      paint();
      vol.addEventListener("input", function () { Radio.setVolume(parseFloat(vol.value)); paint(); });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Eventos                                                              */
  /* ------------------------------------------------------------------ */
  function onClick(e) {
    var t = e.target.closest("[data-goto], [data-action]");
    if (!t) return;
    var go = t.getAttribute("data-goto");
    if (go) { e.preventDefault(); goToSection(go); return; }
    switch (t.getAttribute("data-action")) {
      case "prev": prev(); break;
      case "next": next(); break;
      case "home": goToIndex(0); closeMenu(); break;
      case "open": next(); break;
      case "resume": goToIndex(positionToIndex(state.resume || loadPosition())); break;
      case "menu": els.app.classList.contains("menu-open") ? closeMenu() : openMenu(); break;
      case "menu-close": closeMenu(); break;
      case "share": share(); break;
      case "radio-toggle": Radio.toggle(); break;
    }
  }

  function onKey(e) {
    if (e.target.closest("input, textarea, select")) return;
    if (e.key === "Escape") { closeMenu(); return; }
    if (els.app.classList.contains("menu-open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    else if (e.key === "Home") { e.preventDefault(); goToIndex(0); }
    else if (e.key === "End") { e.preventDefault(); goToIndex(state.pages.length - 1); }
  }

  var resizeTimer;
  var lastSize = { w: window.innerWidth, h: window.innerHeight };
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      var w = window.innerWidth, hgt = window.innerHeight;
      // En móviles la barra del navegador cambia la altura al hacer scroll:
      // solo se vuelve a paginar si cambia el ancho o la altura de forma notable.
      var dw = Math.abs(w - lastSize.w), dh = Math.abs(hgt - lastSize.h);
      if (dw < 2 && dh < (isTouch ? 140 : 24)) return;
      lastSize = { w: w, h: hgt };
      var L = computeLayout();
      var old = state.layout;
      if (old && Math.abs(L.W - old.W) < 4 && Math.abs(L.H - old.H) < 4 && L.spread === old.spread) return;
      buildBook(true);
    }, 220);
  }

  function onHash() {
    var id = location.hash.slice(1);
    if (id && state.starts[id] != null) goToIndex(state.starts[id]);
  }

  /* ------------------------------------------------------------------ */
  /* Inicio                                                               */
  /* ------------------------------------------------------------------ */
  function init() {
    if (!window.St || !window.St.PageFlip) {
      els.loading.innerHTML = "<p>No se pudo cargar el libro. Recarga la página.</p>";
      return;
    }
    bindRadio();
    Radio.autoplay();   // la emisora arranca sola (o con el primer toque si el navegador lo exige)
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", function () { lastSize = { w: 0, h: 0 }; onResize(); });
    window.addEventListener("hashchange", onHash);

    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    // Las fuentes deben estar listas para medir bien los textos.
    Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 2500); })]).then(function () {
      buildBook(false);
      requestAnimationFrame(function () { els.app.classList.add("is-ready"); });
      if (!location.hash && state.current === 0) {
        setTimeout(function () { els.app.classList.add("hint-open"); }, reduceMotion ? 0 : 1600);
      }
    });
  }

  // API mínima (útil para integraciones o pruebas): NovenaBook.goTo("dia-3")
  window.NovenaBook = {
    goTo: goToSection,
    goToPage: function (i) { goToIndex(i, true); },
    next: next,
    prev: prev,
    pageCount: function () { return state.pages.length; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
