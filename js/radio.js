/* ==========================================================================
   Radio en vivo · Tropicana Bogotá (HJRX 102.9 FM)
   --------------------------------------------------------------------------
   Fuente: StreamWorldRadio lista la estación "Tropicana Bogotá (HJRX 102.9)
   Caracol Radio" con el montaje TROPICANA de StreamTheWorld (Triton Digital):
     playerservices.streamtheworld.com/m3u/TROPICANA.m3u → …/TROPICANA_SC
   Usamos el redireccionador HTTPS oficial de Triton, que siempre entrega el
   servidor disponible más cercano (MP3 128 kbps). Si falla, se prueban los
   montajes alternos de la misma emisora.

   El elemento <audio> vive fuera del libro, así que cambiar de página nunca
   interrumpe ni reinicia la transmisión.
   ========================================================================== */
(function () {
  "use strict";

  var STREAMS = [
    "https://playerservices.streamtheworld.com/api/livestream-redirect/TROPICANA_SC",
    "https://playerservices.streamtheworld.com/api/livestream-redirect/TROPICANA.mp3",
    "https://playerservices.streamtheworld.com/api/livestream-redirect/TROPICANAAAC.aac"
  ];
  var VOLUME_KEY = "novena-tropicana:volumen";

  var audio = new Audio();
  audio.preload = "none";
  audio.setAttribute("playsinline", "");

  var state = "idle";          // idle | armed | loading | playing | paused | error
  var streamIndex = 0;
  var wantPlay = false;
  var stallTimer = null;
  var listeners = [];

  /* ---- Volumen: en iOS es de solo lectura, así que se detecta ---------- */
  var volumeSupported = (function () {
    try {
      var a = document.createElement("audio");
      a.volume = 0.5;
      return Math.abs(a.volume - 0.5) < 0.01;
    } catch (e) { return false; }
  })();

  var savedVol = parseFloat(localStorage.getItem(VOLUME_KEY));
  audio.volume = isFinite(savedVol) ? Math.min(1, Math.max(0, savedVol)) : 0.85;

  function setState(s, detail) {
    state = s;
    listeners.forEach(function (fn) { fn(s, detail); });
    if ("mediaSession" in navigator) {
      try { navigator.mediaSession.playbackState = s === "playing" ? "playing" : (s === "loading" ? "playing" : "paused"); } catch (e) {}
    }
  }

  function clearStall() { if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; } }

  function armStall() {
    clearStall();
    // Si en 15 s no empieza a sonar, probamos el siguiente montaje.
    stallTimer = setTimeout(function () {
      if (wantPlay && state === "loading") tryNext();
    }, 15000);
  }

  function load(i) {
    streamIndex = i;
    // Parámetro anti-caché: cada reproducción arranca en el punto en vivo.
    audio.src = STREAMS[i] + "?t=" + Date.now();
    armStall();
    var p = audio.play();
    if (p && p.catch) {
      p.catch(function (err) {
        if (err && err.name === "NotAllowedError") {
          // El navegador no permite sonido sin interacción: se espera el primer toque.
          wantPlay = false; clearStall();
          stopDownload();
          if (autoMode) armGesture(); else setState("paused");
        }
        // Los demás errores llegan por el evento "error".
      });
    }
  }

  function tryNext() {
    if (streamIndex + 1 < STREAMS.length) {
      load(streamIndex + 1);
    } else {
      wantPlay = false; clearStall();
      stopDownload();
      setState("error");
    }
  }

  function stopDownload() {
    audio.pause();
    audio.removeAttribute("src");
    try { audio.load(); } catch (e) {}
  }

  function play() {
    wantPlay = true;
    setState("loading");
    setupMediaSession();
    load(0);
  }

  function pause() {
    wantPlay = false;
    clearStall();
    // En una transmisión en vivo no tiene sentido guardar búfer: se corta la
    // descarga (ahorra datos) y al reanudar se vuelve al punto en vivo.
    stopDownload();
    setState("paused");
  }

  function toggle() {
    disarmGesture();
    if (state === "playing" || state === "loading") pause(); else play();
  }

  /* ---- Reproducción automática ---------------------------------------
     Se intenta sonar apenas carga la página. Los navegadores (Chrome,
     Safari, Firefox) bloquean el audio con sonido hasta que la persona
     interactúa; en ese caso la emisora arranca sola con el primer toque,
     clic, tecla o gesto de pasar página. */
  var autoMode = false;
  var GESTURES = ["pointerup", "touchend", "keydown", "click"];

  function onFirstGesture(e) {
    // si el primer toque es el propio botón de la radio, él se encarga
    if (e && e.target && e.target.closest && e.target.closest('[data-action="radio-toggle"]')) { disarmGesture(); return; }
    disarmGesture();
    if (state === "armed") play();
  }
  function armGesture() {
    setState("armed");
    GESTURES.forEach(function (ev) { document.addEventListener(ev, onFirstGesture, true); });
  }
  function disarmGesture() {
    GESTURES.forEach(function (ev) { document.removeEventListener(ev, onFirstGesture, true); });
  }

  function autoplay() {
    autoMode = true;
    play();
  }

  audio.addEventListener("playing", function () { clearStall(); if (wantPlay) setState("playing"); });
  audio.addEventListener("waiting", function () { if (wantPlay) { setState("loading"); armStall(); } });
  audio.addEventListener("stalled", function () { if (wantPlay) armStall(); });
  audio.addEventListener("error", function () { if (wantPlay) tryNext(); });
  audio.addEventListener("ended", function () { if (wantPlay) load(streamIndex); });
  audio.addEventListener("pause", function () {
    // Pausa externa (auriculares, sistema operativo…)
    if (wantPlay && state === "playing" && !audio.ended) { wantPlay = false; clearStall(); setState("paused"); }
  });

  function setVolume(v) {
    v = Math.min(1, Math.max(0, v));
    audio.volume = v;
    try { localStorage.setItem(VOLUME_KEY, String(v)); } catch (e) {}
  }

  var mediaReady = false;
  function setupMediaSession() {
    if (mediaReady || !("mediaSession" in navigator)) return;
    mediaReady = true;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: "Tropicana Bogotá · En vivo",
        artist: "102.9 FM · Tropicana, la de aquí",
        album: "Novena de Aguinaldos",
        artwork: [
          { src: "assets/img/favicon-192.png", sizes: "192x192", type: "image/png" }
        ]
      });
      navigator.mediaSession.setActionHandler("play", play);
      navigator.mediaSession.setActionHandler("pause", pause);
      navigator.mediaSession.setActionHandler("stop", pause);
    } catch (e) {}
  }

  window.TropicanaRadio = {
    play: function () { disarmGesture(); play(); },
    pause: function () { disarmGesture(); pause(); },
    autoplay: autoplay,
    toggle: toggle,
    setVolume: setVolume,
    getVolume: function () { return audio.volume; },
    volumeSupported: volumeSupported,
    getState: function () { return state; },
    onChange: function (fn) { listeners.push(fn); fn(state); },
    streams: STREAMS.slice()
  };
})();
