/* ============================================================
   Slider de imágenes - Tulip Land (Fase 4)
   - Avance automático con setInterval
   - Navegación manual: anterior / siguiente / puntos / flechas
   - Botón Pausar / Reanudar (WCAG 2.2.2)
   - Se detiene al pasar el ratón por encima
   - Respeta prefers-reduced-motion (no avanza solo)
   - Textos bilingües (ES/EN) según el atributo lang del documento
   ============================================================ */
(function () {
  "use strict";

  var slider = document.querySelector(".slider");
  if (!slider) return;

  var slides = slider.querySelectorAll(".slide");
  var puntos = slider.querySelectorAll(".slider-dot");
  var btnPrev = slider.querySelector(".slider-prev");
  var btnNext = slider.querySelector(".slider-next");
  var btnPausa = slider.querySelector(".slider-pause");
  var region = slider.querySelector(".slider-live");

  var TEXTOS = {
    es: { pausar: "Pausar", reanudar: "Reanudar", imagen: "Imagen", de: "de" },
    en: { pausar: "Pause", reanudar: "Resume", imagen: "Image", de: "of" }
  };

  var INTERVALO = 5000; // ms entre imágenes
  var actual = 0;
  var timer = null;
  var pausadoUsuario = false;
  var cursorSobre = false;

  function t() {
    return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"];
  }

  function mostrar(indice, anunciar) {
    actual = (indice + slides.length) % slides.length;

    slides.forEach(function (s, i) {
      var activa = i === actual;
      s.classList.toggle("is-active", activa);
      s.setAttribute("aria-hidden", activa ? "false" : "true");
    });

    puntos.forEach(function (p, i) {
      p.classList.toggle("is-active", i === actual);
      if (i === actual) p.setAttribute("aria-current", "true");
      else p.removeAttribute("aria-current");
    });

    if (anunciar && region) {
      var leyenda = slides[actual].querySelector("figcaption");
      region.textContent = t().imagen + " " + (actual + 1) + " " + t().de + " " +
        slides.length + (leyenda ? ": " + leyenda.textContent : "");
    }
  }

  function siguiente() { mostrar(actual + 1, false); }

  // Arranca o detiene el temporizador según el estado actual
  function sincronizar() {
    if (timer) { clearInterval(timer); timer = null; }
    if (!pausadoUsuario && !cursorSobre) {
      timer = setInterval(siguiente, INTERVALO);
    }
  }

  function actualizarBotonPausa() {
    btnPausa.textContent = pausadoUsuario ? t().reanudar : t().pausar;
    btnPausa.classList.toggle("is-paused", pausadoUsuario);
  }

  // Controles manuales
  btnNext.addEventListener("click", function () { mostrar(actual + 1, true); sincronizar(); });
  btnPrev.addEventListener("click", function () { mostrar(actual - 1, true); sincronizar(); });
  puntos.forEach(function (p, i) {
    p.addEventListener("click", function () { mostrar(i, true); sincronizar(); });
  });

  btnPausa.addEventListener("click", function () {
    pausadoUsuario = !pausadoUsuario;
    actualizarBotonPausa();
    sincronizar();
  });

  // Flechas del teclado dentro del slider
  slider.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { mostrar(actual + 1, true); sincronizar(); }
    if (e.key === "ArrowLeft")  { mostrar(actual - 1, true); sincronizar(); }
  });

  // Se detiene mientras el cursor está encima
  slider.addEventListener("mouseenter", function () { cursorSobre = true;  sincronizar(); });
  slider.addEventListener("mouseleave", function () { cursorSobre = false; sincronizar(); });

  // Cambio de idioma
  document.addEventListener("tulipland:langchange", actualizarBotonPausa);

  // Arranque
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    pausadoUsuario = true; // sin avance automático si el usuario lo desactivó
  }
  mostrar(0, false);
  actualizarBotonPausa();
  sincronizar();
})();
