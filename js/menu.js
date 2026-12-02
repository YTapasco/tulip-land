/* ============================================================
   Menú desplegable - Tulip Land (Fase 4)
   - Ratón: eventos mouseover (abre) y mouseout (cierra)
   - Teclado / táctil: botón con aria-expanded (Enter, Espacio, clic)
   - Escape cierra y devuelve el foco al botón
   ============================================================ */
(function () {
  "use strict";

  var DELAY_CIERRE = 200; // ms: evita parpadeos al cruzar entre elementos
  var items = document.querySelectorAll(".has-submenu");
  if (!items.length) return;

  function setEstado(item, abierto) {
    item.classList.toggle("is-open", abierto);
    item.querySelector(".submenu-toggle")
        .setAttribute("aria-expanded", abierto ? "true" : "false");
  }

  items.forEach(function (item) {
    var boton = item.querySelector(".submenu-toggle");
    var temporizador = null;
    var ultimoMouseover = 0;

    function abrir() {
      clearTimeout(temporizador);
      items.forEach(function (otro) { if (otro !== item) setEstado(otro, false); });
      setEstado(item, true);
    }

    function cerrar() {
      clearTimeout(temporizador);
      setEstado(item, false);
    }

    function cerrarConRetraso() {
      clearTimeout(temporizador);
      temporizador = setTimeout(cerrar, DELAY_CIERRE);
    }

    // Eventos pedidos por la guía
    item.addEventListener("mouseover", function () {
      ultimoMouseover = Date.now();
      abrir();
    });
    item.addEventListener("mouseout", cerrarConRetraso);

    // Botón (teclado y pantallas táctiles)
    boton.addEventListener("click", function () {
      // En táctil, el toque dispara mouseover y luego click: se ignora el
      // click inmediato para que el menú no se abra y se cierre al instante.
      if (Date.now() - ultimoMouseover < 350) return;
      item.classList.contains("is-open") ? cerrar() : abrir();
    });

    // Si el foco sale del menú, se cierra
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) cerrarConRetraso();
    });

    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && item.classList.contains("is-open")) {
        cerrar();
        boton.focus();
      }
    });
  });

  // Clic fuera del menú: se cierra
  document.addEventListener("click", function (e) {
    items.forEach(function (item) {
      if (!item.contains(e.target)) setEstado(item, false);
    });
  });
})();
