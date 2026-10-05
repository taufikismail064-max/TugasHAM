/* CIVICSPACE — icons.js
   Subset ikon Lucide (lucide.dev, lisensi ISC) yang dipakai aplikasi ini.
   Disimpan lokal agar ikon tetap tampil tanpa koneksi internet.
   API kompatibel: window.lucide.createIcons() mengganti <i data-lucide="nama">. */
(function () {
  "use strict";
  var ICONS = {"bar-chart-3":[["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"M18 17V9"}],["path",{"d":"M13 17V5"}],["path",{"d":"M8 17v-3"}]],"book-open":[["path",{"d":"M12 7v14"}],["path",{"d":"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"compass":[["path",{"d":"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{"cx":"12","cy":"12","r":"10"}]],"flag":[["path",{"d":"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}],["line",{"x1":"4","x2":"4","y1":"22","y2":"15"}]],"home":[["path",{"d":"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{"d":"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]],"list-checks":[["path",{"d":"m3 17 2 2 4-4"}],["path",{"d":"m3 7 2 2 4-4"}],["path",{"d":"M13 6h8"}],["path",{"d":"M13 12h8"}],["path",{"d":"M13 18h8"}]],"search":[["circle",{"cx":"11","cy":"11","r":"8"}],["path",{"d":"m21 21-4.3-4.3"}]],"user":[["path",{"d":"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{"cx":"12","cy":"7","r":"4"}]]};
  var NS = "http://www.w3.org/2000/svg";
  function build(name, cls) {
    var nodes = ICONS[name];
    if (!nodes) return null;
    var svg = document.createElementNS(NS, "svg");
    var attrs = { xmlns: NS, width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", focusable: "false" };
    Object.keys(attrs).forEach(function (k) { svg.setAttribute(k, attrs[k]); });
    svg.setAttribute("class", ("lucide lucide-" + name + " " + (cls || "")).trim());
    nodes.forEach(function (n) {
      var el = document.createElementNS(NS, n[0]);
      Object.keys(n[1]).forEach(function (k) { el.setAttribute(k, n[1][k]); });
      svg.appendChild(el);
    });
    return svg;
  }
  function createIcons() {
    var list = document.querySelectorAll("i[data-lucide]");
    Array.prototype.forEach.call(list, function (i) {
      var svg = build(i.getAttribute("data-lucide"), i.getAttribute("class"));
      if (svg) i.parentNode.replaceChild(svg, i);
    });
  }
  window.lucide = { createIcons: createIcons, icons: ICONS };
})();
