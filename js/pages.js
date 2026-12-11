/* ==========================================================================
   Motor de páginas
   --------------------------------------------------------------------------
   Convierte el contenido de content/novena.js en páginas de libro.
   Los textos se miden en un contenedor oculto del mismo tamaño que la página
   real y se reparten automáticamente: los párrafos largos continúan en la
   página siguiente, las estrofas no se parten salvo que no quepan solas, etc.
   Así el libro se adapta a cualquier pantalla sin necesidad de hacer zoom.
   ========================================================================== */
(function () {
  "use strict";

  var IMG = "assets/img/";
  var MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* ------------------------------------------------------------------ */
  /* Utilidades DOM                                                       */
  /* ------------------------------------------------------------------ */
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (attrs[k] == null || attrs[k] === false) continue;
        if (k === "class") el.className = attrs[k];
        else if (k === "text") el.textContent = attrs[k];
        else if (k === "html") el.innerHTML = attrs[k];
        else el.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  function img(src, alt, cls, w, hgt, eager) {
    return h("img", {
      src: src, alt: alt || "", class: cls, width: w, height: hgt,
      loading: eager ? "eager" : "lazy", decoding: "async", draggable: "false"
    });
  }

  var ICONS = {
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.8l.5-3.4h-3.3V8.5c0-1 .3-1.6 1.7-1.6h1.7v-3A22 22 0 0 0 14.4 3.8c-2.5 0-4.2 1.5-4.2 4.3v2.5H7.4V14h2.8v8h3.3Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.5l11.2 14.5Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.7 2.5c.3 2.3 1.6 3.8 3.9 4v3.2a7 7 0 0 1-3.9-1.2v6.3c0 4-2.9 6.7-6.4 6.7a6.2 6.2 0 0 1-6.2-6.3c0-3.9 3.4-6.8 7.4-6.2v3.4c-1.9-.5-3.9.8-3.9 2.8 0 1.6 1.2 2.9 2.8 2.9 1.7 0 2.9-1.2 2.9-3.3V2.5h3.4Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>'
  };

  /* ------------------------------------------------------------------ */
  /* Esqueleto de página                                                  */
  /* ------------------------------------------------------------------ */
  function newPage(kind, section, running) {
    var page = h("div", { class: "page page--" + kind, "data-density": "soft" });
    if (section) page.setAttribute("data-section", section.id);
    if (running) page.appendChild(h("p", { class: "page__running", text: running }));
    var content = h("div", { class: "page__content" });
    page.appendChild(content);
    return { el: page, content: content, blocks: 0 };
  }

  function fits(content) {
    return content.scrollHeight <= content.clientHeight + 1;
  }

  function freeSpace(content) {
    var last = content.lastElementChild;
    var cr = content.getBoundingClientRect();
    var pb = parseFloat(getComputedStyle(content).paddingBottom) || 0;
    if (!last) return cr.height - pb;
    return (cr.bottom - pb) - last.getBoundingClientRect().bottom;
  }

  /* ------------------------------------------------------------------ */
  /* Encabezados                                                          */
  /* ------------------------------------------------------------------ */
  function dayDate(meta, n) {
    return (meta.startDay + n - 1) + " de " + MONTHS[meta.month - 1];
  }

  function renderHeader(sec, ctx) {
    switch (sec.header) {
      case "prayer":
        return h("h2", { class: "h-prayer" }, [h("span", { class: "accent", text: sec.accent }), " " + sec.title]);
      case "day":
        return h("header", { class: "h-day" + (ctx.today === sec.day ? " is-today" : "") }, [
          h("p", { class: "h-day__kicker", text: ctx.today === sec.day ? "Hoy · Consideración" : "Consideración" }),
          h("h2", { class: "h-day__title" }, ["Día ", h("span", { text: String(sec.day) })]),
          h("p", { class: "h-day__date", text: dayDate(ctx.meta, sec.day) })
        ]);
      case "carol":
      case "recipe":
        return h("header", { class: "h-carol h-carol--" + sec.header }, [
          img(IMG + "estrella.webp", "", "h-carol__star", 144, 166),
          h("h2", { class: "h-carol__title", text: sec.title }),
          img(IMG + "adorno.webp", "", "h-carol__flourish", 297, 185)
        ]);
      case "schedule":
        return h("header", { class: "h-schedule" }, [
          h("p", { class: "accent", text: sec.accent }),
          h("h2", { text: sec.title })
        ]);
      default:
        return null;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Bloques                                                              */
  /* ------------------------------------------------------------------ */
  function daysRow(ctx) {
    var row = h("div", { class: "days", role: "group", "aria-label": "Días de la novena" });
    for (var n = 1; n <= 9; n++) {
      row.appendChild(h("button", {
        type: "button", class: "days__chip" + (ctx.today === n ? " is-today" : ""),
        "data-goto": "dia-" + n, "aria-label": "Día " + n + (ctx.today === n ? " (hoy)" : "")
      }, [String(n)]));
    }
    return row;
  }

  function renderBlock(b, ctx) {
    switch (b.t) {
      case "p":
        return h("p", { class: "txt" + (b.cont ? " txt--cont" : "") + (b.split ? " txt--split" : ""), text: b.text });
      case "salute":
        return h("p", { class: "salute", text: b.text });
      case "rubric":
        return h("p", { class: "rubric", text: b.text });
      case "refrain":
        return h("p", { class: "refrain", text: b.text });
      case "stanza": {
        var lines = h("p", { class: "stanza__lines" });
        b.lines.forEach(function (l) { lines.appendChild(h("span", { class: "stanza__line", text: l })); });
        return h("div", { class: "stanza" + (b.chorus ? " stanza--chorus" : "") + (b.cont ? " stanza--cont" : "") }, [
          b.label && !b.cont ? h("p", { class: "stanza__label", text: b.label }) : null,
          lines,
          b.tail && !b.noTail ? h("p", { class: "stanza__tail", text: b.tail }) : null
        ]);
      }
      case "recipe": {
        var ul = h("ul", { class: "recipe__list" }, b.ingredients.map(function (i) { return h("li", { text: i }); }));
        var ol = h("ol", { class: "recipe__steps" }, b.steps.map(function (s) { return h("li", { text: s }); }));
        return h("div", { class: "recipe" }, [
          h("div", { class: "recipe__col" }, [h("h3", { text: "Ingredientes" }), ul]),
          h("div", { class: "recipe__col" }, [h("h3", { text: "Preparación" }), ol])
        ]);
      }
      case "recipe-part":
        return h("div", { class: "recipe recipe--single" }, [
          h("div", { class: "recipe__col" }, [
            h("h3", { text: b.title }),
            b.ordered
              ? h("ol", { class: "recipe__steps" }, b.items.map(function (s) { return h("li", { text: s }); }))
              : h("ul", { class: "recipe__list" }, b.items.map(function (i) { return h("li", { text: i }); }))
          ])
        ]);
      case "img": {
        var fig = h("figure", { class: "fig" }, [img(b.src, b.alt, "fig__img", b.w, b.hgt)]);
        fig.style.height = "calc(var(--ph) * " + (b.scale || b.h) + ")";
        if (b.center) fig.classList.add("fig--center");
        return fig;
      }
      case "steps": {
        var list = h("ol", { class: "steps", start: String(b.start || 1) });
        b.items.forEach(function (it) {
          list.appendChild(h("li", { class: "steps__item" }, [
            h("button", { type: "button", class: "steps__link", "data-goto": it.goto }, [it.label]),
            it.note ? h("span", { class: "steps__note", text: it.note }) : null,
            it.days ? daysRow(ctx) : null
          ]));
        });
        return list;
      }
      case "days":
        return daysRow(ctx);
      case "next":
        return h("div", { class: "next" }, [
          h("p", { class: "next__kicker", text: "Continúa con" }),
          b.days
            ? daysRow(ctx)
            : h("button", { type: "button", class: "next__btn", "data-goto": b.goto }, [b.label, h("span", { class: "next__arrow", "aria-hidden": "true", text: "→" })])
        ]);
      case "schedule-group": {
        return h("section", { class: "sched" + (b.cont ? " sched--cont" : "") }, [
          h("h3", { class: "sched__day", text: b.day }),
          h("ul", { class: "sched__list" }, b.items.map(function (it) {
            return h("li", { class: "sched__item" + (it.star ? " is-star" : "") }, [
              h("span", { class: "sched__name", text: it.name }),
              h("span", { class: "sched__time", text: it.time })
            ]);
          }))
        ]);
      }
      case "signature":
        return h("div", { class: "signature" }, [b.text ? h("p", { class: "signature__text", text: b.text }) : null, img(IMG + "logo-tropicana.webp", "Tropicana, la de aquí", "signature__logo", 667, 245)]);
      default:
        return h("p", { class: "txt", text: b.text || "" });
    }
  }

  /* Intenta colocar una parte del bloque en la página actual.
     Devuelve el resto del bloque, o null si no cabe nada útil. */
  function splitInto(b, page, ctx) {
    var c = page.content;
    function tryCount(make, total, min, minRest) {
      var lo = min, hi = total - minRest, best = 0;
      if (hi < lo) return 0;
      while (lo <= hi) {
        var mid = (lo + hi) >> 1;
        var el = renderBlock(make(mid), ctx);
        c.appendChild(el);
        var ok = fits(c);
        c.removeChild(el);
        if (ok) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
      }
      return best;
    }

    if (b.t === "p") {
      var words = b.text.split(/\s+/);
      var n = tryCount(function (k) {
        return { t: "p", text: words.slice(0, k).join(" "), cont: b.cont, split: true };
      }, words.length, 4, 3);
      if (!n) return null;
      c.appendChild(renderBlock({ t: "p", text: words.slice(0, n).join(" "), cont: b.cont, split: true }, ctx));
      return { t: "p", text: words.slice(n).join(" "), cont: true };
    }

    if (b.t === "recipe") {
      // Si no caben las dos columnas, se reparten en bloques de una columna.
      var ing = { t: "recipe-part", title: "Ingredientes", items: b.ingredients };
      var stp = { t: "recipe-part", title: "Preparación", items: b.steps, ordered: true };
      var el1 = renderBlock(ing, ctx);
      c.appendChild(el1);
      if (fits(c)) return stp;
      c.removeChild(el1);
      return null;
    }

    if (b.t === "stanza") {
      // Las estrofas cortas nunca se parten; las largas dejan al menos 3 versos a cada lado.
      if (b.lines.length < 6) return null;
      var k = tryCount(function (m) {
        return { t: "stanza", lines: b.lines.slice(0, m), label: b.label, chorus: b.chorus, cont: b.cont, noTail: true };
      }, b.lines.length, 3, 3);
      if (!k) return null;
      c.appendChild(renderBlock({ t: "stanza", lines: b.lines.slice(0, k), label: b.label, chorus: b.chorus, cont: b.cont, noTail: true }, ctx));
      return { t: "stanza", lines: b.lines.slice(k), chorus: b.chorus, tail: b.tail, cont: true };
    }

    if (b.t === "steps") {
      var s = tryCount(function (m) {
        return { t: "steps", items: b.items.slice(0, m), start: b.start };
      }, b.items.length, 1, 1);
      if (!s) return null;
      c.appendChild(renderBlock({ t: "steps", items: b.items.slice(0, s), start: b.start }, ctx));
      return { t: "steps", items: b.items.slice(s), start: (b.start || 1) + s };
    }

    if (b.t === "schedule-group") {
      var g = tryCount(function (m) {
        return { t: "schedule-group", day: b.day, items: b.items.slice(0, m), cont: b.cont };
      }, b.items.length, 2, 1);
      if (!g) return null;
      c.appendChild(renderBlock({ t: "schedule-group", day: b.day, items: b.items.slice(0, g), cont: b.cont }, ctx));
      return { t: "schedule-group", day: b.day + " (cont.)", items: b.items.slice(g), cont: true };
    }

    return null;
  }

  function expandBlocks(blocks) {
    var out = [];
    blocks.forEach(function (b) {
      if (b.t === "schedule") {
        b.groups.forEach(function (g) { out.push({ t: "schedule-group", day: g.day, items: g.items }); });
      } else {
        out.push(b);
      }
    });
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* Secciones de texto corrido                                           */
  /* ------------------------------------------------------------------ */
  function flowSection(sec, ctx) {
    var pages = [];
    var running = sec.header === "day" ? "Día " + sec.day : sec.nav;
    var page = newPage("flow", sec, null);
    ctx.stage.appendChild(page.el);
    var header = renderHeader(sec, ctx);
    if (header) page.content.appendChild(header);
    pages.push(page);

    var queue = expandBlocks(sec.blocks || []);
    var guard = 0;
    while (queue.length && guard++ < 500) {
      var b = queue.shift();
      var el = renderBlock(b, ctx);
      page.content.appendChild(el);
      if (fits(page.content)) { page.blocks++; continue; }

      page.content.removeChild(el);

      // El botón "Continúa con" nunca abre una página nueva solo para él.
      if (b.t === "next") continue;

      if (b.t === "img") {
        // La imagen se reduce si queda un espacio razonable; si no, pasa a la siguiente página.
        var free = freeSpace(page.content);
        if (free > ctx.ph * 0.15) {
          var smaller = Object.assign({}, b, { scale: Math.max(0.12, (free - 6) / ctx.ph) });
          page.content.appendChild(renderBlock(smaller, ctx));
          page.blocks++;
          continue;
        }
      } else {
        var rest = splitInto(b, page, ctx);
        if (rest) {
          page.blocks++;
          page = newPage("flow", sec, running);
          ctx.stage.appendChild(page.el);
          pages.push(page);
          queue.unshift(rest);
          continue;
        }
      }

      if (page.blocks > 0 || page.content.children.length > 0) {
        page = newPage("flow", sec, running);
        ctx.stage.appendChild(page.el);
        pages.push(page);
        // una imagen que queda sola en su página se muestra centrada y más grande
        queue.unshift(b.t === "img" ? Object.assign({}, b, { scale: Math.max(b.h, 0.42), center: true }) : b);
        continue;
      }

      // Página vacía y aun así no cabe: se coloca igualmente (caso extremo).
      page.content.appendChild(el);
      page.blocks++;
    }

    // Decoración de cierre: si sobra espacio, el skyline dorado de Bogotá o el sello.
    var last = pages[pages.length - 1];
    var room = freeSpace(last.content) / ctx.ph;
    if (room > 0.27) last.el.classList.add("has-skyline");
    else if (room > 0.13) last.el.classList.add("has-seal");

    return pages.map(function (p, i) {
      ctx.stage.removeChild(p.el);
      return { el: p.el, section: sec, idx: i, count: pages.length };
    });
  }

  /* ------------------------------------------------------------------ */
  /* Páginas especiales                                                   */
  /* ------------------------------------------------------------------ */
  function coverPage(sec, ctx) {
    var p = newPage("cover", sec);
    p.el.setAttribute("data-density", "hard");
    var actions = h("div", { class: "cover__actions" });
    actions.appendChild(h("button", { type: "button", class: "cover__btn", "data-action": "open" }, ["Abrir la novena"]));
    if (ctx.today) {
      actions.appendChild(h("button", { type: "button", class: "cover__btn cover__btn--alt", "data-goto": "dia-" + ctx.today }, ["Hoy: Día " + ctx.today]));
    } else if (ctx.resume) {
      actions.appendChild(h("button", { type: "button", class: "cover__btn cover__btn--alt", "data-action": "resume" }, ["Continuar: " + ctx.resume.label]));
    }
    p.content.appendChild(h("div", { class: "cover" }, [
      img(IMG + "logo-tropicana.webp", "Tropicana, la de aquí", "cover__logo", 667, 245, true),
      h("h1", { class: "cover__title" }, [
        img(IMG + "titulo-novena.webp", "Novena de Aguinaldos", "cover__title-img", 813, 306, true)
      ]),
      h("p", { class: "cover__tagline", text: ctx.meta.tagline }),
      actions,
      img(IMG + "skyline-portada.webp", "", "cover__skyline", 917, 371, true)
    ]));
    return [{ el: p.el, section: sec, idx: 0, count: 1 }];
  }

  function imagePage(sec) {
    var p = newPage("image", sec);
    p.content.appendChild(img(sec.src, sec.alt, "page__art", sec.w, sec.hgt));
    return [{ el: p.el, section: sec, idx: 0, count: 1 }];
  }

  function socialPage(sec) {
    var p = newPage("social", sec);
    var list = h("ul", { class: "social__list" });
    sec.links.forEach(function (l) {
      var a = h("a", { href: l.url, target: "_blank", rel: "noopener", class: "social__link", "aria-label": l.label + " de Tropicana" });
      a.innerHTML = ICONS[l.net] || "";
      list.appendChild(h("li", null, [a]));
    });
    p.content.appendChild(h("div", { class: "social" }, [
      img(IMG + "logo-tropicana.webp", "Tropicana, la de aquí", "social__logo", 667, 245),
      h("h2", { class: "social__title", text: "Síguenos en nuestras redes sociales" }),
      h("p", { class: "social__handle", text: sec.handle }),
      list,
      h("a", { href: sec.site.url, target: "_blank", rel: "noopener", class: "social__site", text: sec.site.label })
    ]));
    p.el.classList.add("has-skyline");
    return [{ el: p.el, section: sec, idx: 0, count: 1 }];
  }

  function livePage(sec) {
    var p = newPage("live", sec);
    p.el.setAttribute("data-density", "hard");
    var title = h("h2", { class: "live__title" });
    sec.title.forEach(function (t, i) { if (i) title.appendChild(document.createElement("br")); title.appendChild(document.createTextNode(t)); });
    p.content.appendChild(h("div", { class: "live" }, [
      img(IMG + "logo-tropicana.webp", "Tropicana, la de aquí", "live__logo", 667, 245),
      title,
      h("p", { class: "live__text", text: sec.text }),
      h("button", { type: "button", class: "live__btn", "data-action": "radio-toggle", "aria-label": "Escuchar o pausar Tropicana Bogotá en vivo" }, [
        img(IMG + "boton-en-vivo.webp", "", "live__btn-img", 519, 385),
        h("span", { class: "live__state" }, [
          h("span", { class: "when-idle", text: "Toca para escuchar en vivo" }),
          h("span", { class: "when-loading", text: "Conectando…" }),
          h("span", { class: "when-playing", text: "Sonando en vivo · Toca para pausar" }),
          h("span", { class: "when-error", text: "Sin conexión · Toca para reintentar" })
        ])
      ]),
      h("p", { class: "live__freq", text: "102.9 FM · tropicanafm.com" })
    ]));
    return [{ el: p.el, section: sec, idx: 0, count: 1 }];
  }

  function fillerPage() {
    var p = newPage("filler", null);
    p.content.appendChild(h("div", { class: "filler" }, [
      img(IMG + "estrella.webp", "", "filler__star", 144, 166),
      img(IMG + "sello-la-de-aqui.webp", "Tropicana, la de aquí", "filler__seal", 238, 128)
    ]));
    p.el.classList.add("has-skyline");
    return { el: p.el, section: null, idx: 0, count: 1 };
  }

  /* ------------------------------------------------------------------ */
  /* Construcción del libro completo                                      */
  /* ------------------------------------------------------------------ */
  function build(data, ctx) {
    ctx.meta = data.meta;
    var all = [];
    data.sections.forEach(function (sec) {
      var list;
      switch (sec.layout) {
        case "cover": list = coverPage(sec, ctx); break;
        case "image": list = imagePage(sec, ctx); break;
        case "social": list = socialPage(sec, ctx); break;
        case "live": list = livePage(sec, ctx); break;
        default: list = flowSection(sec, ctx);
      }
      all = all.concat(list);
    });

    // En vista de dos páginas la contraportada debe quedar sola a la derecha:
    // el total de páginas tiene que ser par.
    if (ctx.spread && all.length % 2 === 1) all.splice(all.length - 1, 0, fillerPage());

    var starts = {};
    all.forEach(function (p, i) {
      if (p.section && starts[p.section.id] == null) starts[p.section.id] = i;
      var isEdge = i === 0 || i === all.length - 1;
      if (!isEdge && p.el.className.indexOf("page--image") < 0) {
        p.el.appendChild(h("span", { class: "page__folio", "aria-hidden": "true", text: String(i) }));
      }
      p.el.setAttribute("data-page", String(i));
    });

    return { pages: all, starts: starts };
  }

  window.NovenaPages = { build: build, todayDay: todayDay };

  /* Día de la novena según la fecha en Bogotá (16 al 24 de diciembre). */
  function todayDay(meta) {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Bogota", month: "numeric", day: "numeric" }).formatToParts(new Date());
      var m = +parts.find(function (x) { return x.type === "month"; }).value;
      var d = +parts.find(function (x) { return x.type === "day"; }).value;
      if (m === meta.month && d >= meta.startDay && d < meta.startDay + 9) return d - meta.startDay + 1;
    } catch (e) {}
    return 0;
  }
})();
