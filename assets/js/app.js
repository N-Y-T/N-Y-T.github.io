/* Главная страница: собирает разделы из data.js. */
(function () {
  "use strict";
  var App = window.App, S = App.S, t = App.t, u = App.u, esc = App.esc;
  var $ = function (id) { return document.getElementById(id); };
  var newsOpen = false;
  var NEWS_SHOWN = 4;
  var map = null;
  var reposCache = null;

  function primaryEmail() { return S.contacts[0] && S.contacts[0].email; }

  function linkLabel(l) { return esc(u("linkLabels")[l.label] || l.label); }

  /* ---------- About ---------- */
  function renderAbout() {
    $("photo").innerHTML = App.photoHTML();
    $("mobAv").innerHTML = App.photoHTML();
    $("headline").textContent = t(S.headline);

    $("contacts").innerHTML = S.contacts.map(function (c) {
      return '<div class="contact-item"><span class="badge">' + esc(t(c.tag)) + "</span>" +
        '<div class="email"><a href="mailto:' + esc(c.email) + '">' + esc(c.email).replace("@", "<wbr>@") + "</a>" +
        '<button class="copy" type="button" data-copy="' + esc(c.email) + '" aria-label="' + esc(u("copyEmail")) + '" title="' + esc(u("copyEmail")) + '">' + App.icon("copy") + "</button></div>" +
        '<div class="place">' + esc(t(c.place)) + "</div></div>";
    }).join("");

    $("careerShort").innerHTML = S.career.map(function (c) {
      return '<li><span class="when">' + App.years(c.from, c.to) + '</span><span class="what"><b>' + esc(t(c.role)) + "</b><span>" + esc(t(c.org)) + "</span></span></li>";
    }).join("");
    $("eduShort").innerHTML = S.education.map(function (e) {
      return '<li><span class="when">' + App.years(e.from, e.to) + '</span><span class="what"><b>' + esc(t(e.degree)) + "</b><span>" + esc(t(e.org)) + "</span></span></li>";
    }).join("");

    var bioEl = $("bio");
    bioEl.innerHTML = S.bio.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("");

    $("interests").innerHTML = S.interests.map(function (x) { return '<span class="chip">' + esc(t(x)) + "</span>"; }).join("");

    var pills = S.links.map(function (l) {
      var ext = /^https?:/.test(l.url);
      return '<a class="pill" href="' + esc(l.url) + '"' + (ext ? ' target="_blank" rel="noopener me"' : "") + ">" + App.icon(l.id) + esc(t(l.label)) + "</a>";
    });
    pills.unshift('<a class="pill" href="mailto:' + esc(primaryEmail()) + '">' + App.icon("mail") + "Email</a>");
    $("links").innerHTML = pills.join("");

    $("openBox").innerHTML = "<header><h3>" + esc(t(S.open.title)) + '</h3><a class="mail" href="mailto:' + esc(primaryEmail()) + '">' + App.icon("mail") + esc(u("emailMe")) + "</a></header>" +
      '<dl class="kv">' + S.open.rows.map(function (r) { return "<dt>" + esc(t(r.k)) + "</dt><dd>" + esc(t(r.v)) + "</dd>"; }).join("") + "</dl>";

    renderNews();
  }

  function renderNews() {
    var items = S.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    $("news").innerHTML = items.map(function (n, i) {
      return '<li class="' + (!newsOpen && i >= NEWS_SHOWN ? "hidden" : "") + '"><time datetime="' + esc(n.date) + '">' + esc(App.monthShort(n.date)) + "</time>" +
        '<div><span class="ico" aria-hidden="true">' + (n.icon || "") + "</span>" + t(n.text) + "</div></li>";
    }).join("");
    var btn = $("newsToggle");
    btn.hidden = items.length <= NEWS_SHOWN;
    btn.textContent = "(" + (newsOpen ? u("showLess") : u("showAll")) + ")";
  }

  /* ---------- Stats ---------- */
  function renderStats() {
    $("stats").innerHTML = S.stats.map(function (s) {
      var id = (s.href || "").replace("#w-", "");
      return '<a class="box stat" href="' + esc(s.href || "#research") + '" data-work="' + esc(id) + '"><span class="v">' + esc(t(s.value)) + '</span><span class="l">' + esc(t(s.label)) + "</span></a>";
    }).join("");
  }

  /* ---------- Projects ---------- */
  function renderCards() {
    var list = S.works.filter(function (w) { return w.featured; }).sort(function (a, b) { return b.year - a.year; });
    $("cards").innerHTML = list.map(function (w) {
      var links = (w.links || []).map(function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + linkLabel(l) + " ↗</a>";
      });
      if (w.private) links.push('<span class="muted">' + App.icon("lock") + esc(u("privateCode")) + "</span>");
      return '<article class="box card' + (w.highlight ? " hl" : "") + '" id="p-' + w.id + '">' +
        '<div class="row"><h3>' + esc(t(w.title)) + '</h3><span class="yr">' + w.year + "</span></div>" +
        '<div class="sub">' + esc(t(w.sub)) + "</div>" +
        "<p>" + t(w.summary) + "</p>" +
        (w.tags ? '<div class="tags">' + w.tags.map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</div>" : "") +
        (links.length ? '<div class="lnk">' + links.join("") + "</div>" : "") +
        "</article>";
    }).join("");
  }

  /* ---------- Publications ---------- */
  function renderPubs() {
    var me = "N. Yessenbek";
    $("pubs").innerHTML = S.publications.map(function (p, i) {
      var au = esc(p.authors).replace(me, "<b>" + me + "</b>");
      var links = (p.links || []).map(function (l) { return '<a class="mini" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + linkLabel(l) + "</a>"; });
      if (p.bibtex) links.push('<button class="mini" type="button" data-bib="' + i + '">' + esc(u("bibtex")) + "</button>");
      return '<li class="pub"><span class="yr">' + p.year + "</span><div>" +
        '<div class="ttl">' + esc(t(p.title)) + "</div>" +
        '<div class="au">' + au + "</div>" +
        '<div class="ven">' + esc(t(p.venue)) + "</div>" +
        (links.length ? '<div class="lnk">' + links.join("") + "</div>" : "") +
        (p.bibtex ? '<pre class="bib" id="bib-' + i + '">' + esc(p.bibtex) + "</pre>" : "") +
        "</div></li>";
    }).join("");
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    $("jobs").innerHTML = S.career.map(function (c) {
      return '<li class="job' + (c.to ? " past" : "") + '"><div class="hd"><h3>' + esc(t(c.role)) + " <span>· " + esc(t(c.org)) + ", " + esc(t(c.place)) + "</span></h3>" +
        '<span class="when">' + esc(App.period(c.from, c.to)) + "</span></div>" +
        (c.bullets && c.bullets.length ? "<ul>" + c.bullets.map(function (b) { return "<li>" + esc(t(b)) + "</li>"; }).join("") + "</ul>" : "") + "</li>";
    }).join("");
    $("edu").innerHTML = S.education.map(function (e) {
      return "<li><b>" + esc(t(e.degree)) + "</b><span>" + esc(t(e.org)) + " · " + esc(App.period(e.from, e.to)) + "</span></li>";
    }).join("");
    $("certs").innerHTML = S.certs.map(function (c) {
      var name = c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(t(c.name)) + "</a>" : esc(t(c.name));
      return "<li>" + name + (c.year ? " <span>· " + c.year + "</span>" : "") + "</li>";
    }).join("");
    $("skills").innerHTML = S.skills.map(function (g) {
      return "<div><b>" + esc(t(g.group)) + '</b><div class="chips" style="margin:0">' + g.items.map(function (x) { return '<span class="chip">' + esc(t(x)) + "</span>"; }).join("") + "</div></div>";
    }).join("");
  }

  /* ---------- GitHub ---------- */
  var LANG_COLORS = { Python: "#3572A5", JavaScript: "#f1e05a", TypeScript: "#3178c6", HTML: "#e34c26", CSS: "#563d7c", "Jupyter Notebook": "#DA5B0B", Shell: "#89e051", Vue: "#41b883", Go: "#00ADD8" };

  function ago(iso) {
    var diff = (Date.now() - new Date(iso).getTime()) / 1000;
    var units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    try {
      var rtf = new Intl.RelativeTimeFormat(App.lang, { numeric: "auto" });
      for (var i = 0; i < units.length; i++) if (diff >= units[i][1]) return rtf.format(-Math.floor(diff / units[i][1]), units[i][0]);
      return rtf.format(0, "minute");
    } catch (e) { return new Date(iso).toLocaleDateString(); }
  }

  function workFor(repoUrl) {
    var url = repoUrl.toLowerCase();
    return S.works.filter(function (w) { return (w.links || []).some(function (l) { return l.url.toLowerCase().replace(/\/(tree|blob)\/.*$/, "") === url; }); })[0];
  }

  function renderRepos(list) {
    var el = $("repoList");
    if (!list) {
      el.innerHTML = '<p style="color:var(--muted)">' + esc(u("reposErr")) + ' <a href="https://github.com/' + esc(S.github) + '">github.com/' + esc(S.github) + "</a></p>";
      return;
    }
    el.innerHTML = list.map(function (r) {
      var w = workFor(r.html_url);
      var desc = r.description || (w ? t(w.summary) : "");
      return '<a class="box repo" href="' + esc(r.html_url) + '" target="_blank" rel="noopener">' +
        '<span class="nm">' + App.icon("repo") + esc(r.name) + "</span>" +
        '<span class="ds">' + esc(desc) + "</span>" +
        '<span class="mt">' + (r.language ? '<span><i class="lang-dot" style="background:' + (LANG_COLORS[r.language] || "#999") + '"></i>' + esc(r.language) + "</span>" : "") +
        (r.stargazers_count ? "<span>" + App.icon("star") + " " + r.stargazers_count + "</span>" : "") +
        "<span>" + esc(u("updatedAgo")) + " " + esc(ago(r.pushed_at)) + "</span></span></a>";
    }).join("");
  }

  function loadRepos() {
    var el = $("repoList");
    if (reposCache) { renderRepos(reposCache); return; }
    var KEY = "gh-repos-v1", cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (cached && Date.now() - cached.at < 3600 * 1000) { reposCache = cached.list; renderRepos(reposCache); return; }
    el.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
    fetch("https://api.github.com/users/" + encodeURIComponent(S.github) + "/repos?sort=pushed&per_page=30", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        var self = (S.github + ".github.io").toLowerCase();
        var list = data.filter(function (r) { return !r.fork && !r.archived && !r.private && r.name.toLowerCase() !== self; })
          .sort(function (a, b) { return a.pushed_at < b.pushed_at ? 1 : -1; })
          .slice(0, 6)
          .map(function (r) { return { name: r.name, html_url: r.html_url, description: r.description, language: r.language, stargazers_count: r.stargazers_count, pushed_at: r.pushed_at }; });
        reposCache = list;
        try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), list: list })); } catch (e) {}
        renderRepos(list);
      })
      .catch(function () { if (cached) { reposCache = cached.list; renderRepos(reposCache); } else renderRepos(null); });
  }

  /* ---------- Navigation helpers ---------- */
  App.gotoCard = function (id) {
    var el = document.getElementById("p-" + id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  };

  function scrollSpy() {
    var links = document.querySelectorAll(".nav a[href^='#']");
    var ids = Array.prototype.map.call(links, function (a) { return a.getAttribute("href").slice(1); });
    if (!("IntersectionObserver" in window)) return;
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) current = e.target.id; });
      links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + current); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Command palette ---------- */
  var pal = { items: [], sel: 0 };

  function palItems() {
    var items = [];
    var G = function (g) { return u(g); };
    [["about", "about"], ["research", "research"], ["projects", "projects"], ["publications", "pubs"], ["experience", "experience"], ["repos", "repos"]].forEach(function (s) {
      items.push({ g: G("gSections"), label: u(s[1]), run: function () { location.hash = s[0]; } });
    });
    S.works.forEach(function (w) {
      items.push({ g: G("gWorks"), label: t(w.title), hint: t(w.sub) + " · " + w.year, run: function () { map.reveal(w.id); } });
    });
    S.links.forEach(function (l) {
      items.push({ g: G("gLinks"), label: t(l.label), hint: l.url.replace(/^https?:\/\//, ""), run: function () { if (/^https?:/.test(l.url)) window.open(l.url, "_blank", "noopener"); else location.href = l.url + "?lang=" + App.lang; } });
    });
    items.push({ g: G("gLinks"), label: "Email", hint: primaryEmail(), run: function () { location.href = "mailto:" + primaryEmail(); } });
    items.push({ g: G("gActions"), label: u("aTheme"), run: App.toggleTheme });
    items.push({ g: G("gActions"), label: u("aCopy"), hint: primaryEmail(), run: function () { App.copy(primaryEmail()); } });
    items.push({ g: G("gActions"), label: u("aCV"), run: function () { location.href = "cv.html?lang=" + App.lang; } });
    [["en", "English"], ["ru", "Русский"], ["kk", "Қазақша"]].forEach(function (l) {
      items.push({ g: G("gActions"), label: u("aLang") + ": " + l[1], run: function () { App.setLang(l[0]); } });
    });
    return items;
  }

  function palRender() {
    var q = $("palInput").value.trim().toLowerCase();
    var terms = q.split(/\s+/).filter(Boolean);
    pal.items = palItems().filter(function (it) {
      var hay = (it.label + " " + (it.hint || "") + " " + it.g).toLowerCase();
      return terms.every(function (x) { return hay.indexOf(x) >= 0; });
    });
    pal.sel = Math.min(pal.sel, Math.max(0, pal.items.length - 1));
    if (!pal.items.length) { $("palList").innerHTML = '<li class="empty">' + esc(u("noResults")) + "</li>"; return; }
    var h = "", lastG = null;
    pal.items.forEach(function (it, i) {
      if (it.g !== lastG) { h += '<li class="g">' + esc(it.g) + "</li>"; lastG = it.g; }
      h += '<li class="it' + (i === pal.sel ? " sel" : "") + '" role="option" data-i="' + i + '" aria-selected="' + (i === pal.sel) + '"><span>' + esc(it.label) + "</span>" + (it.hint ? "<small>" + esc(it.hint) + "</small>" : "") + "</li>";
    });
    $("palList").innerHTML = h;
    var s = $("palList").querySelector(".sel");
    if (s) s.scrollIntoView({ block: "nearest" });
  }

  function palOpen() {
    $("pal").classList.add("open"); $("palBack").classList.add("open");
    $("palInput").value = ""; $("palInput").placeholder = u("searchPh");
    pal.sel = 0; palRender();
    setTimeout(function () { $("palInput").focus(); }, 0);
  }
  function palClose() { $("pal").classList.remove("open"); $("palBack").classList.remove("open"); }
  function palRun(i) { var it = pal.items[i]; palClose(); if (it) it.run(); }

  function initPalette() {
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $("kbdHint").textContent = isMac ? "⌘K" : "Ctrl K";
    $("openPal").title = u("search") + " (" + (isMac ? "⌘K" : "Ctrl K") + ", /)";
    $("openPal").addEventListener("click", palOpen);
    $("palBack").addEventListener("click", palClose);
    $("palInput").addEventListener("input", function () { pal.sel = 0; palRender(); });
    $("palInput").addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); pal.sel = Math.min(pal.sel + 1, pal.items.length - 1); palRender(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); pal.sel = Math.max(pal.sel - 1, 0); palRender(); }
      else if (e.key === "Enter") { e.preventDefault(); palRun(pal.sel); }
      else if (e.key === "Escape") { palClose(); }
    });
    $("palList").addEventListener("click", function (e) { var li = e.target.closest(".it"); if (li) palRun(+li.getAttribute("data-i")); });
    document.addEventListener("keydown", function (e) {
      var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((e.key === "k" || e.key === "K" || e.key === "л" || e.key === "Л") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); $("pal").classList.contains("open") ? palClose() : palOpen(); }
      else if (e.key === "/" && !typing) { e.preventDefault(); palOpen(); }
      else if (e.key === "Escape" && $("pal").classList.contains("open")) palClose();
    });
  }

  /* ---------- Wiring ---------- */
  function updateThemeIcon() {
    $("themeBtn").innerHTML = App.theme() === "dark" ? App.icon("sun") : App.icon("moon");
  }

  function renderAll() {
    App.applyStatic();
    document.title = t(S.name) + " — " + t(S.headline).split(" · ").slice(0, 3).join(", ");
    document.querySelectorAll(".cv-link").forEach(function (a) { a.setAttribute("href", "cv.html?lang=" + App.lang); });
    renderAbout();
    renderStats();
    map.render();
    renderCards();
    renderPubs();
    renderExperience();
    loadRepos();
    $("updated").textContent = App.month(S.updated.slice(0, 7)) .replace(/^./, function (c) { return c.toUpperCase(); });
    $("updated").setAttribute("datetime", S.updated);
    $("year").textContent = new Date().getFullYear();
  }

  function init() {
    map = new window.Rmap($("rmap"));
    renderAll();
    updateThemeIcon();
    scrollSpy();
    initPalette();

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { App.setLang(b.getAttribute("data-lang")); });
    });
    App.onLang(renderAll);
    $("themeBtn").addEventListener("click", App.toggleTheme);
    document.addEventListener("themechange", updateThemeIcon);

    $("newsToggle").addEventListener("click", function () { newsOpen = !newsOpen; renderNews(); });

    $("filters").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-f]");
      if (!b) return;
      $("filters").querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      map.applyFilter(b.getAttribute("data-f"));
    });

    document.addEventListener("click", function (e) {
      var c = e.target.closest("[data-copy]");
      if (c) { e.preventDefault(); App.copy(c.getAttribute("data-copy")); return; }
      var bib = e.target.closest("[data-bib]");
      if (bib) { document.getElementById("bib-" + bib.getAttribute("data-bib")).classList.toggle("open"); return; }
      var st = e.target.closest("a.stat[data-work]");
      if (st && st.getAttribute("data-work")) { e.preventDefault(); map.reveal(st.getAttribute("data-work")); }
    });

    // если открыли ссылку вида #w-kazfin
    if (/^#w-/.test(location.hash)) setTimeout(function () { map.reveal(location.hash.slice(3)); }, 300);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
