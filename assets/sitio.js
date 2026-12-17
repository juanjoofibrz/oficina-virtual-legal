/* BRZofi · aviso de cookies y analíticas (Google Analytics solo se carga si la visita lo acepta) */
(function () {
  'use strict';
  var GA_ID = 'GTM-WVCWH94D'; // etiqueta de Google (Google Analytics de brzofi.com). Vacío = sin analíticas ni aviso.
  var CLAVE = 'brzofi-cookies';
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }
  function cargarGA() {
    if (!GA_ID || window.__gaCargado) return; window.__gaCargado = true;
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/' + (/^GTM-/.test(GA_ID) ? 'gtm.js' : 'gtag/js') + '?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); if (!/^GTM-/.test(GA_ID)) window.gtag('config', GA_ID);
  }
  function borrarCookiesGA() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) { ['', '.' + location.hostname, location.hostname].forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); }); }
    });
  }
  function aviso() {
    if (!GA_ID || document.getElementById('cookies')) return;
    var b = document.createElement('div'); b.id = 'cookies'; b.className = 'cookies'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Aviso de cookies');
    b.innerHTML = '<p><strong>Cookies</strong> · Usamos cookies de análisis de Google Analytics para saber cuántas personas visitan la web. Solo se activan si las aceptas. <a href="/politica-privacidad.html#cookies">Más información</a></p>' +
      '<div class="cookies-btns"><button type="button" class="btn s2" data-c="no">Rechazar</button><button type="button" class="btn p" data-c="si">Aceptar</button></div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute('data-c'); if (!v) return;
      guardar(v); b.remove();
      if (v === 'si') cargarGA(); else borrarCookiesGA();
    });
    document.body.appendChild(b);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var v = leer();
    if (v === 'si') cargarGA(); else if (v !== 'no') aviso();
    var cfg = document.querySelectorAll('[data-cookies]');
    for (var i = 0; i < cfg.length; i++) cfg[i].addEventListener('click', function (e) { e.preventDefault(); guardar(''); aviso(); });
    if (!GA_ID) for (var j = 0; j < cfg.length; j++) cfg[j].hidden = true;
    // email protegido contra robots de spam: se monta al cargar la página
    var m = document.querySelectorAll('[data-u][data-d]');
    for (var k = 0; k < m.length; k++) { var a = m[k].getAttribute('data-u') + '@' + m[k].getAttribute('data-d'); m[k].textContent = a; m[k].setAttribute('href', 'mailto:' + a); }
  });
})();
