/* ============================================================
   Mensaje de bienvenida personalizado - Tulip Land (Fase 4)
   Manipula el DOM para mostrar un saludo según la hora del
   dispositivo y el idioma elegido (ES / EN).
   ============================================================ */
(function () {
  "use strict";

  var cont = document.getElementById("saludo");
  if (!cont) return;

  var saludoEl = cont.querySelector(".saludo-saludo");
  var textoEl = cont.querySelector(".saludo-texto");

  var TEXTOS = {
    es: {
      manana: "Buenos días",
      tarde: "Buenas tardes",
      noche: "Buenas noches",
      bienvenida: "Bienvenido a Tulip Land: descubre la tierra de los tulipanes."
    },
    en: {
      manana: "Good morning",
      tarde: "Good afternoon",
      noche: "Good evening",
      bienvenida: "Welcome to Tulip Land: discover the land of tulips."
    }
  };

  function periodoDelDia(hora) {
    if (hora >= 5 && hora < 12) return "manana";
    if (hora >= 12 && hora < 19) return "tarde";
    return "noche";
  }

  function render() {
    var lang = document.documentElement.lang === "en" ? "en" : "es";
    var periodo = periodoDelDia(new Date().getHours());
    var saludo = TEXTOS[lang][periodo];

    cont.setAttribute("data-periodo", periodo);
    if (saludoEl.textContent !== saludo) saludoEl.textContent = saludo;
    if (textoEl.textContent !== TEXTOS[lang].bienvenida) {
      textoEl.textContent = TEXTOS[lang].bienvenida;
    }
  }

  render();
  document.addEventListener("tulipland:langchange", render);
})();
