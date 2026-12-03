/* Общие функции для index.html и cv.html: язык, тема, форматирование дат, иконки. */
(function () {
  "use strict";
  var S = window.SITE;
  var LANGS = ["en", "ru", "kk"];
  var NOW = { en: "now", ru: "н.в.", kk: "қазір" };

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) >= 0) return q;
    var s = store("lang");
    if (LANGS.indexOf(s) >= 0) return s;
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf("kk") === 0) return "kk";
      if (l.indexOf("ru") === 0) return "ru";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  var listeners = [];

  var App = window.App = {
    S: S,
    langs: LANGS,
    lang: detectLang(),

    /* текст на текущем языке */
    t: function (x) {
      if (x === null || x === undefined) return "";
      if (typeof x !== "object") return String(x);
      return x[App.lang] != null ? x[App.lang] : (x.en != null ? x.en : "");
    },
    /* подпись интерфейса */
    u: function (k) {
      var d = S.ui[App.lang] || S.ui.en;
      return d[k] != null ? d[k] : (S.ui.en[k] != null ? S.ui.en[k] : k);
    },
    fmt: function (str, vars) { return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars[k]; }); },
    esc: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
    },

    /* "2025-07" → "Jul 2025" */
    month: function (ym) {
      if (!ym) return App.u("present");
      var p = ym.split("-");
      return p[1] ? S.months[App.lang][+p[1] - 1] + " " + p[0] : p[0];
    },
    /* "2026-11" → "Nov ’26" */
    monthShort: function (ym) {
      var p = ym.split("-");
      return (p[1] ? S.months[App.lang][+p[1] - 1] + " " : "") + "’" + p[0].slice(2);
    },
    period: function (from, to) { return App.month(from) + " – " + (to ? App.month(to) : App.u("present")); },
    /* 2023-08 … 2025-07 → "2023–25", без конца → "2025–now" */
    years: function (from, to) {
      var a = from.slice(0, 4);
      if (!to) return a + "–" + NOW[App.lang];
      var b = to.slice(0, 4);
      return a === b ? a : a + "–" + b.slice(2);
    },

    setLang: function (l) {
      if (LANGS.indexOf(l) < 0 || l === App.lang) return;
      App.lang = l;
      store("lang", l);
      var url = new URL(location.href);
      url.searchParams.set("lang", l);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
      document.documentElement.lang = l;
      listeners.forEach(function (fn) { fn(l); });
    },
    onLang: function (fn) { listeners.push(fn); },

    theme: function () { return document.documentElement.getAttribute("data-theme") || "light"; },
    toggleTheme: function () {
      var n = App.theme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", n);
      store("theme", n);
      document.dispatchEvent(new CustomEvent("themechange", { detail: n }));
    },

    /* надписи в статичной разметке */
    applyStatic: function (root) {
      root = root || document;
      root.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = App.u(el.getAttribute("data-i18n")); });
      root.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", App.u(el.getAttribute("data-i18n-aria"))); });
      root.querySelectorAll("[data-t='name']").forEach(function (el) { el.textContent = App.t(S.name); });
      root.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === App.lang)); });
    },

    toast: function (msg) {
      var el = document.getElementById("toast");
      if (!el) return;
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(App._tt);
      App._tt = setTimeout(function () { el.classList.remove("show"); }, 1600);
    },
    copy: function (text) {
      var done = function () { App.toast(App.u("copied") + " ✓"); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        ta.remove();
      }
    },

    icon: function (name) {
      var I = {
        github: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
        cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
        copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
        lock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
        repo: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.06 1.06A2.49 2.49 0 0 1 2 11.5zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.49 2.49 0 0 1 4.5 9h8zM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.09a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2z"/></svg>',
        star: '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .67.42l1.88 3.8 4.2.61a.75.75 0 0 1 .41 1.28l-3.04 2.96.72 4.18a.75.75 0 0 1-1.09.79L8 12.31l-3.75 1.98a.75.75 0 0 1-1.09-.79l.72-4.18L.84 6.36a.75.75 0 0 1 .41-1.28l4.2-.61L7.33.67A.75.75 0 0 1 8 .25z"/></svg>',
        sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
        moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
        print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>'
      };
      return I[name] || "";
    },

    /* монограмма-заглушка, пока нет фото: узор-орнамент в духе казахского «қошқар мүйіз» */
    photoHTML: function () {
      if (S.photo) return '<img src="' + App.esc(S.photo) + '" alt="' + App.esc(App.t(S.name)) + '" width="600" height="650">';
      return '<svg class="orn" viewBox="0 0 100 108" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="1.6">' +
        '<path d="M50 96c0-14 0-22-10-30-8-6-18-4-20 4-2 6 3 11 8 9 4-2 3-7 0-7"/>' +
        '<path d="M50 96c0-14 0-22 10-30 8-6 18-4 20 4 2 6-3 11-8 9-4-2-3-7 0-7"/>' +
        '<path d="M50 12c0 14 0 22-10 30-8 6-18 4-20-4-2-6 3-11 8-9 4 2 3 7 0 7"/>' +
        '<path d="M50 12c0 14 0 22 10 30 8 6 18 4 20-4 2-6-3-11-8-9-4 2-3 7 0 7"/></g></svg>' +
        '<span class="mono">' + App.esc(S.initials) + "</span>";
    }
  };

  document.documentElement.lang = App.lang;
})();
