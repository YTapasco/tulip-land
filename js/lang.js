/**
 * Tulip Land — selector de idioma (EN/ES)
 * Cambia el texto de los elementos con [data-en] / [data-es] (incluido el <title>),
 * el atributo alt con [data-alt-en] / [data-alt-es], el aria-label con
 * [data-aria-en] / [data-aria-es], y actualiza el atributo lang del documento.
 * Fase 4: al terminar emite el evento "tulipland:langchange" para que el slider
 * y el mensaje de bienvenida actualicen sus textos generados con JavaScript.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "tulipland-lang";

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* almacenamiento no disponible: se continúa sin persistencia */
    }
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-" + lang + "]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });

    document.querySelectorAll("[data-alt-" + lang + "]").forEach(function (el) {
      el.setAttribute("alt", el.getAttribute("data-alt-" + lang));
    });

    document.querySelectorAll("[data-aria-" + lang + "]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("data-aria-" + lang));
    });

    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    storeLang(lang);

    document.dispatchEvent(
      new CustomEvent("tulipland:langchange", { detail: { lang: lang } })
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initialLang = getStoredLang() || document.documentElement.getAttribute("lang") || "es";
    applyLang(initialLang);

    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
  });
})();
