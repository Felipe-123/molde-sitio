/* MOLDE · carta, pedido y envío por WhatsApp. Sin librerías. */
(function () {
  "use strict";
  var M = window.MOLDE;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var porId = {};
  M.productos.forEach(function (p) { porId[p.id] = p; });
  var catPorId = {};
  M.categorias.forEach(function (c) { catPorId[c.id] = c; });

  /* ---------- estado (se guarda en el navegador de quien compra) ---------- */
  var CLAVE = "molde-pedido-v1";
  var pedido = {};   // id -> cantidad
  var datos = {};
  try {
    var g = JSON.parse(localStorage.getItem(CLAVE) || "{}");
    pedido = g.pedido || {};
    datos = g.datos || {};
    Object.keys(pedido).forEach(function (id) { if (!porId[id] || !(pedido[id] > 0)) delete pedido[id]; });
  } catch (e) { pedido = {}; datos = {}; }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify({ pedido: pedido, datos: datos })); } catch (e) { /* sin almacenamiento */ }
  }

  /* ---------- formato ---------- */
  var nf = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });
  var PLURAL = { paquete: "paquetes", pack: "packs", bolsa: "bolsas" };
  function cantidad(p, n) {
    if (p.unidad === "kg") return nf.format(n) + " kg";
    return n + " " + (n === 1 ? p.unidad : PLURAL[p.unidad] || p.unidad);
  }
  var pesos = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
  function plata(n) { return "$" + pesos.format(Math.round(n)); }
  function subtotal(id) { var p = porId[id]; return p.precio ? p.precio * (pedido[id] || 0) : 0; }
  function total() { return Object.keys(pedido).reduce(function (t, id) { return t + subtotal(id); }, 0); }
  function porUnidad(p) { return p.unidad === "kg" ? "/kg" : "/" + p.unidad; }
  function img(nombre, ancho) { return "assets/img/" + nombre + "-" + (ancho || 800) + ".webp"; }

  /* ---------- carta ---------- */
  var catActual = M.categorias[0].id;
  var pestanas = $("[data-pestanas]");
  var lista = $("[data-lista]");
  var imgA = $("[data-carta-img-a]"), imgB = $("[data-carta-img-b]"), pie = $("[data-carta-pie]");
  var fotoVisible = imgA, fotoActual = "";

  M.categorias.forEach(function (c, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pestana"; b.id = "tab-" + c.id;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.textContent = c.nombre;
    b.addEventListener("click", function () { elegirCategoria(c.id); });
    pestanas.appendChild(b);
  });
  pestanas.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var ids = M.categorias.map(function (c) { return c.id; });
    var i = ids.indexOf(catActual) + (e.key === "ArrowRight" ? 1 : -1);
    i = (i + ids.length) % ids.length;
    elegirCategoria(ids[i]);
    $("#tab-" + ids[i]).focus();
  });

  function mostrarFoto(nombre, titulo) {
    pie.textContent = titulo;
    if (nombre === fotoActual) return;
    fotoActual = nombre;
    var otra = fotoVisible === imgA ? imgB : imgA;
    var src = img(nombre, 1600);
    var cambiar = function () {
      otra.classList.remove("oculta");
      fotoVisible.classList.add("oculta");
      fotoVisible = otra;
    };
    if (otra.getAttribute("src") === src && otra.complete) { cambiar(); return; }
    otra.onload = function () { if (fotoActual === nombre) cambiar(); };
    otra.src = src;
  }

  function elegirCategoria(id) {
    catActual = id;
    $$(".pestana", pestanas).forEach(function (b) { b.setAttribute("aria-selected", b.id === "tab-" + id ? "true" : "false"); });
    lista.setAttribute("aria-labelledby", "tab-" + id);
    pintarLista();
    var c = catPorId[id];
    mostrarFoto(c.foto, c.nombre);
  }

  function controlCantidad(p, enPanel) {
    var n = pedido[p.id];
    if (!n) {
      return '<button type="button" class="sumar" data-sumar="' + p.id + '" aria-label="Sumar ' + p.nombre + ' al carrito">Sumar</button>';
    }
    return '<div class="paso" role="group" aria-label="Cantidad de ' + p.nombre + '">' +
      '<button type="button" data-menos="' + p.id + '" aria-label="Menos ' + p.nombre + '">−</button>' +
      '<output aria-live="polite">' + cantidad(p, n) + '</output>' +
      '<button type="button" data-mas="' + p.id + '" aria-label="Más ' + p.nombre + '">+</button></div>' +
      (p.precio ? '<span class="subtotal" title="Estimado según el peso elegido">≈ ' + plata(subtotal(p.id)) + '</span>' : '');
  }

  function pintarLista() {
    var html = "";
    M.productos.filter(function (p) { return p.cat === catActual; }).forEach(function (p) {
      var mini = p.foto
        ? '<img class="item__mini" src="' + img(p.foto) + '" alt="" loading="lazy" width="56" height="56">'
        : '<span class="item__mini item__mini--marca" aria-hidden="true"><img src="assets/img/isotipo-dorado.png" alt=""></span>';
      html += '<li class="item" data-item="' + p.id + '">' + mini +
        '<div><div class="item__nombre">' + p.nombre +
        (p.etiqueta ? ' <span class="insignia">' + p.etiqueta + '</span>' : '') + '</div>' +
        '<div class="item__detalle">' + p.detalle + '</div>' +
        (p.precio ? '<div class="item__precio">' + plata(p.precio) + ' <small>' + porUnidad(p) + '</small></div>' : '') +
        '</div>' +
        '<div class="item__accion">' + controlCantidad(p) + '</div></li>';
    });
    lista.innerHTML = html;
  }

  // foto que acompaña al corte que se mira (escritorio)
  lista.addEventListener("mouseover", function (e) {
    var li = e.target.closest("[data-item]");
    if (!li) return;
    var p = porId[li.getAttribute("data-item")];
    $$(".item.activo", lista).forEach(function (x) { x.classList.remove("activo"); });
    li.classList.add("activo");
    if (p.foto) mostrarFoto(p.foto, p.nombre);
    else mostrarFoto(catPorId[p.cat].foto, catPorId[p.cat].nombre);
  });

  /* ---------- acciones sobre el pedido ---------- */
  function cambiar(id, delta) {
    var p = porId[id];
    var n = pedido[id] || 0;
    if (delta > 0) n = n ? +(n + p.paso).toFixed(2) : p.minimo;
    else n = +(n - p.paso).toFixed(2);
    if (n < p.minimo) delete pedido[id]; else pedido[id] = n;
    guardar();
    actualizarTodo();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-sumar],[data-mas],[data-menos],[data-quitar]");
    if (!t) return;
    if (t.hasAttribute("data-sumar")) {
      var id = t.getAttribute("data-sumar");
      cambiar(id, 1);
      avisar("Sumaste " + porId[id].nombre.toLowerCase() + " al carrito");
      var nuevo = $('[data-item="' + id + '"] [data-mas]');
      if (nuevo) nuevo.focus();
    } else if (t.hasAttribute("data-mas")) {
      cambiar(t.getAttribute("data-mas"), 1);
      var b = $('[data-mas="' + t.getAttribute("data-mas") + '"]', t.closest(".panel") || lista); if (b) b.focus();
    } else if (t.hasAttribute("data-menos")) {
      var idm = t.getAttribute("data-menos");
      cambiar(idm, -1);
      var bm = $('[data-menos="' + idm + '"]', t.closest(".panel") || lista); if (bm) bm.focus();
    } else if (t.hasAttribute("data-quitar")) {
      delete pedido[t.getAttribute("data-quitar")];
      guardar(); actualizarTodo();
    }
  });

  /* ---------- mensaje de WhatsApp ---------- */
  function mensaje() {
    var ids = Object.keys(pedido);
    var l = ["Hola MOLDE, quiero hacer este pedido:", ""];
    ids.forEach(function (id) {
      var p = porId[id];
      l.push("• " + p.nombre + ": " + cantidad(p, pedido[id]) + (p.precio ? " (≈ " + plata(subtotal(id)) + ")" : ""));
    });
    if (total()) l.push("", "Total estimado: " + plata(total()) + " (lista " + M.lista + ")");
    var extra = [];
    if (datos.nombre) extra.push("Nombre: " + datos.nombre);
    if (datos.zona) extra.push("Barrio o localidad: " + datos.zona);
    if (datos.dia) extra.push("Día de entrega: " + datos.dia);
    if (datos.nota) extra.push("Aclaraciones: " + datos.nota);
    if (extra.length) { l.push(""); l = l.concat(extra); }
    l.push("", "¿Me confirman pesos, precio final y disponibilidad? Gracias.");
    return l.join("\n");
  }
  function linkWa(texto) { return "https://wa.me/" + M.whatsapp + "?text=" + encodeURIComponent(texto); }

  $$("[data-wa-simple]").forEach(function (a) {
    a.href = linkWa("Hola MOLDE, quiero hacer un pedido.");
  });

  /* ---------- panel ---------- */
  var panel = $("[data-panel]"), velo = $("[data-velo]"), ultimoFoco = null;
  var form = $("[data-form]");
  ["nombre", "zona", "dia", "nota"].forEach(function (k) {
    var el = form.elements[k];
    if (datos[k]) el.value = datos[k];
    el.addEventListener("input", function () { datos[k] = el.value.trim(); guardar(); actualizarEnvio(); });
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  function abrir() {
    ultimoFoco = document.activeElement;
    panel.hidden = false; velo.hidden = false;
    document.documentElement.style.overflow = "hidden";
    $(".panel__cerrar", panel).focus();
  }
  function cerrar() {
    panel.hidden = true; velo.hidden = true;
    document.documentElement.style.overflow = "";
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  $$("[data-abrir-pedido]").forEach(function (b) { b.addEventListener("click", abrir); });
  $$("[data-cerrar-pedido]").forEach(function (b) { b.addEventListener("click", cerrar); });
  velo.addEventListener("click", cerrar);
  document.addEventListener("keydown", function (e) {
    if (panel.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "Tab") {   // el foco queda dentro del panel
      var f = $$("button, a[href], input, textarea", panel).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $("[data-vaciar]").addEventListener("click", function () {
    pedido = {}; guardar(); actualizarTodo(); avisar("Carrito vacío");
  });

  function pintarPanel() {
    var ids = Object.keys(pedido);
    $("[data-panel-vacio]").hidden = ids.length > 0;
    $("[data-vaciar]").hidden = ids.length === 0;
    $("[data-panel-lista]").innerHTML = ids.map(function (id) {
      var p = porId[id];
      return '<li class="linea"><div class="linea__nombre">' + p.nombre +
        (p.precio ? ' <small>' + plata(p.precio) + porUnidad(p) + '</small>' : '') + '</div>' +
        '<div class="linea__accion">' + controlCantidad(p) + '</div>' +
        '<button type="button" class="linea__quitar" data-quitar="' + id + '">Quitar</button></li>';
    }).join("");
    var t = total();
    $("[data-total]").hidden = !t;
    $("[data-total-monto]").textContent = plata(t);
  }
  function actualizarEnvio() {
    var enviar = $("[data-enviar]");
    if (Object.keys(pedido).length) {
      enviar.href = linkWa(mensaje());
      enviar.removeAttribute("aria-disabled");
      enviar.removeAttribute("tabindex");
    } else {
      enviar.href = linkWa("Hola MOLDE, quiero hacer un pedido.");
      enviar.setAttribute("aria-disabled", "true");
      enviar.setAttribute("tabindex", "-1");
    }
  }

  function actualizarTodo() {
    var n = Object.keys(pedido).length;
    $$("[data-contador]").forEach(function (c) { c.textContent = n; c.hidden = n === 0; });
    $("[data-barra]").hidden = n === 0;
    document.body.classList.toggle("con-pedido", n > 0);
    $("[data-resumen]").textContent = (n === 1 ? "1 producto" : n + " productos") + (total() ? " · ≈ " + plata(total()) : "");
    pintarLista();
    pintarPanel();
    actualizarEnvio();
  }

  /* ---------- aviso breve ---------- */
  var aviso = $("[data-aviso]"), tAviso;
  function avisar(t) {
    aviso.textContent = t; aviso.hidden = false;
    clearTimeout(tAviso); tAviso = setTimeout(function () { aviso.hidden = true; }, 2200);
  }

  /* ---------- calculadora ---------- */
  var personas = $("#personas"), kg = $("[data-kg]");
  function calcular() {
    var n = Math.max(1, Math.min(60, parseInt(personas.value, 10) || 1));
    kg.textContent = nf.format(n * 0.4) + " a " + nf.format(n * 0.5);
  }
  $$("[data-personas]").forEach(function (b) {
    b.addEventListener("click", function () {
      personas.value = Math.max(1, Math.min(60, (parseInt(personas.value, 10) || 1) + +b.getAttribute("data-personas")));
      calcular();
    });
  });
  personas.addEventListener("input", calcular);

  /* ---------- cabecera y detalles ---------- */
  var cab = $("#cabecera");
  var marcar = function () { cab.classList.toggle("con-borde", window.scrollY > 10); };
  window.addEventListener("scroll", marcar, { passive: true }); marcar();
  $("[data-anio]").textContent = new Date().getFullYear();
  // redes: se muestran solo las que tienen dirección en catalogo.js
  Object.keys(M.redes || {}).forEach(function (red) {
    var el = $('[data-red="' + red + '"]');
    if (!el) return;
    if (M.redes[red]) { el.href = M.redes[red]; el.closest("li").hidden = false; }
    else el.closest("li").hidden = true;
  });
  $$("[data-mes-lista]").forEach(function (el) { el.textContent = M.lista; });

  // los videos se pausan fuera de pantalla (ahorra batería en el celu)
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !quieto) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (v.preload === "none") v.preload = "auto"; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.15 });
    $$("video").forEach(function (v) { io.observe(v); });
  }
  if (quieto) {
    $$("video").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.setAttribute("controls", ""); });
  }

  elegirCategoria(catActual);
  actualizarTodo();
})();
