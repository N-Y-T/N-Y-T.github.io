/* Карта исследований: колонки — направления, строки — годы, линии — одна линия работ. */
(function () {
  "use strict";

  function Rmap(root) {
    this.root = root;
    this.filter = "all";
    this.pinned = null;
    this._hideT = null;
    var self = this;
    window.addEventListener("resize", function () { self.drawLines(); });
    document.addEventListener("click", function (e) {
      if (!self.root.contains(e.target)) self.hideTip(true);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") self.hideTip(true); });
  }

  Rmap.prototype.render = function () {
    var App = window.App, S = App.S, self = this;
    var works = S.works, themes = S.themes;
    var ys = works.map(function (w) { return w.year; });
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var years = [];
    for (var y = y1; y >= y0; y--) years.push(y);

    var sub = document.getElementById("mapSub");
    if (sub) sub.textContent = App.fmt(App.u("mapSub"), { n: works.length, t: themes.length, y0: y0, y1: y1 });

    // порядок внутри ячейки: одиночные сверху, работы с линией снизу (линия уходит вниз к прошлым годам)
    var lineCount = {};
    works.forEach(function (w) { if (w.line) lineCount[w.line] = (lineCount[w.line] || 0) + 1; });
    function inLine(w) { return w.line && lineCount[w.line] > 1; }

    function item(w, idPrefix, showYear) {
      var cls = "w t-" + w.type + (w.highlight ? " hl" : "");
      return '<button type="button" class="' + cls + '" id="' + idPrefix + w.id + '" data-id="' + w.id + '" data-line="' + (inLine(w) ? w.line : "") + '" data-type="' + w.type + '">' +
        '<i class="dot"></i><span class="t">' + App.esc(App.t(w.title)) + '</span><span class="s">' + App.esc(App.t(w.sub)) + "</span>" +
        (showYear ? '<span class="y">' + w.year + "</span>" : "") + "</button>";
    }

    var h = '<div class="rmap-grid" style="--cols:' + themes.length + '"><div class="rmap-th"></div>';
    themes.forEach(function (th) {
      var n = works.filter(function (w) { return w.theme === th.id; }).length;
      h += '<div class="rmap-th"><h3>' + App.esc(App.t(th.name)) + " <small>" + n + "</small></h3><p>" + App.esc(App.t(th.desc)) + "</p></div>";
    });
    years.forEach(function (yr, i) {
      var first = i === 0 ? " rmap-row-first" : "";
      h += '<div class="rmap-year' + first + '">' + yr + "</div>";
      themes.forEach(function (th) {
        var cell = works.filter(function (w) { return w.year === yr && w.theme === th.id; });
        cell.sort(function (a, b) { return (inLine(a) ? 1 : 0) - (inLine(b) ? 1 : 0); });
        h += '<div class="rmap-cell' + first + '">' + cell.map(function (w) { return item(w, "w-", false); }).join("") + "</div>";
      });
    });
    h += "</div>";

    // мобильный список
    h += '<div class="rmap-list">';
    themes.forEach(function (th) {
      var list = works.filter(function (w) { return w.theme === th.id; }).sort(function (a, b) { return b.year - a.year; });
      h += "<h3>" + App.esc(App.t(th.name)) + "</h3>" + list.map(function (w) { return item(w, "wl-", true); }).join("");
    });
    h += "</div>";

    h += '<svg class="lines" aria-hidden="true"></svg>';
    h += '<div class="legend"><span><i class="ld"></i>' + App.esc(App.u("legendOne")) + "</span>" +
      '<span><i class="ll"></i>' + App.esc(App.u("legendLine")) + "</span>" +
      '<span><i class="lh"></i>' + App.esc(App.u("legendHl")) + "</span>" +
      '<span class="hint">' + App.esc(App.u("legendHint")) + "</span></div>";
    h += '<div class="tip" id="rmapTip" role="tooltip"></div>';

    this.root.innerHTML = h;
    this.root.classList.remove("dim");
    this.tip = this.root.querySelector(".tip");
    this.svg = this.root.querySelector("svg.lines");

    this.root.querySelectorAll(".w").forEach(function (el) {
      el.addEventListener("mouseenter", function () { if (!self.pinned) self.focus(el, false); });
      el.addEventListener("mouseleave", function () { if (!self.pinned) self.scheduleHide(); });
      el.addEventListener("focus", function () { if (!self.pinned) self.focus(el, false); });
      el.addEventListener("blur", function () { if (!self.pinned) self.scheduleHide(); });
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        if (self.pinned === el) { self.hideTip(true); return; }
        self.focus(el, true);
      });
    });
    this.tip.addEventListener("mouseenter", function () { clearTimeout(self._hideT); });
    this.tip.addEventListener("mouseleave", function () { if (!self.pinned) self.scheduleHide(); });
    this.tip.addEventListener("click", function (e) {
      var a = e.target.closest("[data-goto]");
      if (a) { e.preventDefault(); self.hideTip(true); App.gotoCard && App.gotoCard(a.getAttribute("data-goto")); }
    });

    this.applyFilter(this.filter);
    var self2 = this;
    requestAnimationFrame(function () { self2.drawLines(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { self2.drawLines(); });
  };

  Rmap.prototype.drawLines = function () {
    if (!this.svg) return;
    var grid = this.root.querySelector(".rmap-grid");
    if (!grid || grid.offsetParent === null) { this.svg.innerHTML = ""; return; }
    var base = this.root.getBoundingClientRect();
    var groups = {};
    grid.querySelectorAll(".w[data-line]").forEach(function (el) {
      var l = el.getAttribute("data-line");
      if (!l) return;
      var d = el.querySelector(".dot").getBoundingClientRect();
      (groups[l] = groups[l] || []).push({ x: d.left + d.width / 2 - base.left, y: d.top + d.height / 2 - base.top });
    });
    var out = "";
    Object.keys(groups).forEach(function (l) {
      var pts = groups[l].sort(function (a, b) { return a.y - b.y; });
      if (pts.length < 2) return;
      var d = "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
      for (var i = 1; i < pts.length; i++) {
        var p = pts[i - 1], q = pts[i], my = (p.y + q.y) / 2;
        d += " C" + p.x.toFixed(1) + " " + my.toFixed(1) + " " + q.x.toFixed(1) + " " + my.toFixed(1) + " " + q.x.toFixed(1) + " " + q.y.toFixed(1);
      }
      out += '<path data-line="' + l + '" d="' + d + '"/>';
    });
    this.svg.innerHTML = out;
  };

  Rmap.prototype.focus = function (el, pin) {
    var App = window.App, S = App.S;
    clearTimeout(this._hideT);
    var id = el.getAttribute("data-id"), line = el.getAttribute("data-line");
    var w = S.works.filter(function (x) { return x.id === id; })[0];
    if (!w) return;
    this.root.querySelectorAll(".w").forEach(function (x) {
      var on = x.getAttribute("data-id") === id || (line && x.getAttribute("data-line") === line);
      x.classList.toggle("on", !!on);
      x.classList.toggle("focus", x === el);
    });
    this.svg.querySelectorAll("path").forEach(function (p) { p.classList.toggle("on", !!line && p.getAttribute("data-line") === line); });
    this.root.classList.add("dim");

    var th = S.themes.filter(function (t) { return t.id === w.theme; })[0];
    var links = (w.links || []).map(function (l) {
      return '<a href="' + App.esc(l.url) + '" target="_blank" rel="noopener">' + App.esc(App.u("linkLabels")[l.label] || l.label) + " ↗</a>";
    });
    if (w.featured) links.push('<a href="#p-' + w.id + '" data-goto="' + w.id + '">→ ' + App.esc(App.u("projects")) + "</a>");
    if (w.private) links.push('<span style="color:var(--faint)">' + App.icon("lock") + " " + App.esc(App.u("privateCode")) + "</span>");
    this.tip.innerHTML = "<h4>" + App.esc(App.t(w.title)) + "</h4>" +
      '<div class="meta">' + w.year + " · " + App.esc(App.u("types")[w.type]) + " · " + App.esc(App.t(th && th.name)) + "</div>" +
      "<p>" + App.t(w.summary) + "</p>" + (links.length ? '<div class="lnk">' + links.join("") + "</div>" : "");

    // позиция подсказки под элементом, в пределах карты
    var base = this.root.getBoundingClientRect(), r = el.getBoundingClientRect();
    this.tip.style.left = "0px"; this.tip.style.top = "0px";
    this.tip.classList.add("show");
    var tw = this.tip.offsetWidth, th2 = this.tip.offsetHeight;
    var left = r.left - base.left + 18;
    left = Math.max(0, Math.min(left, base.width - tw));
    var top = r.bottom - base.top + 6;
    if (r.bottom + th2 + 12 > window.innerHeight && r.top - th2 - 6 > 0) top = r.top - base.top - th2 - 6;
    this.tip.style.left = left + "px";
    this.tip.style.top = top + "px";
    this.pinned = pin ? el : null;
  };

  Rmap.prototype.scheduleHide = function () {
    var self = this;
    clearTimeout(this._hideT);
    this._hideT = setTimeout(function () { self.hideTip(false); }, 160);
  };

  Rmap.prototype.hideTip = function (force) {
    if (this.pinned && !force) return;
    this.pinned = null;
    if (!this.tip) return;
    this.tip.classList.remove("show");
    this.root.classList.remove("dim");
    this.root.querySelectorAll(".w.on, .w.focus").forEach(function (x) { x.classList.remove("on", "focus"); });
    this.svg && this.svg.querySelectorAll("path.on").forEach(function (p) { p.classList.remove("on"); });
  };

  Rmap.prototype.applyFilter = function (f) {
    this.filter = f;
    this.root.classList.toggle("filtered", f !== "all");
    this.root.querySelectorAll(".w").forEach(function (x) { x.classList.toggle("off", f !== "all" && x.getAttribute("data-type") !== f); });
  };

  /* показать работу по id: прокрутить, подсветить, открыть подсказку */
  Rmap.prototype.reveal = function (id) {
    var el = document.getElementById("w-" + id);
    if (!el || el.offsetParent === null) el = document.getElementById("wl-" + id);
    if (!el) return;
    var self = this;
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    setTimeout(function () { self.focus(el, true); }, 420);
  };

  window.Rmap = Rmap;
})();
