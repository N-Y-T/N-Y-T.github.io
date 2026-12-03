/* Резюме для печати — из тех же данных, что и главная. */
(function () {
  "use strict";
  var App = window.App, S = App.S, t = App.t, u = App.u, esc = App.esc;

  var H = {
    en: { summary: "Summary", exp: "Experience", edu: "Education", research: "Research & projects", pubs: "Publications", certs: "Certificates", skills: "Skills", print: "Save as PDF" },
    ru: { summary: "О себе", exp: "Опыт работы", edu: "Образование", research: "Исследования и проекты", pubs: "Публикации", certs: "Сертификаты", skills: "Навыки", print: "Сохранить в PDF" },
    kk: { summary: "Өзім туралы", exp: "Жұмыс тәжірибесі", edu: "Білім", research: "Зерттеулер мен жобалар", pubs: "Жарияланымдар", certs: "Сертификаттар", skills: "Дағдылар", print: "PDF ретінде сақтау" }
  };
  function h(k) { return (H[App.lang] || H.en)[k]; }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }

  function render() {
    App.applyStatic();
    document.title = (App.lang === "en" ? "CV" : u("cv")) + " — " + t(S.name);
    document.getElementById("printBtn").innerHTML = App.icon("print") + esc(h("print"));
    document.getElementById("backLink").setAttribute("href", "./?lang=" + App.lang);

    var c = S.contacts[0];
    var gh = S.links.filter(function (l) { return l.id === "github"; })[0];
    var li = S.links.filter(function (l) { return l.id === "linkedin"; })[0];
    var site = S.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

    var out = '<header class="cv-head"><div><h1>' + esc(t(S.name)) + '</h1><div class="hl">' + esc(t(S.headline)) + "</div></div>" +
      '<div class="ct"><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a><br>" +
      '<a href="' + esc(S.url) + '">' + esc(site) + "</a><br>" +
      (gh ? '<a href="' + esc(gh.url) + '">' + esc(gh.url.replace(/^https?:\/\/(www\.)?/, "")) + "</a><br>" : "") +
      (li ? '<a href="' + esc(li.url) + '">' + esc(li.url.replace(/^https?:\/\/(www\.)?/, "")) + "</a><br>" : "") +
      esc(t(c.place).replace(/^\S+\s/, "")) + "</div></header>";

    // Summary — первый абзац био без эмодзи-приветствия
    var bio = strip(t(S.bio[0])).replace(/^[^.!]*👋\.\s*/, "");
    out += '<section class="cv-sec"><h2>' + h("summary") + "</h2><p>" + esc(bio) + "</p></section>";

    out += '<section class="cv-sec"><h2>' + h("exp") + "</h2>" + S.career.map(function (j) {
      return '<div class="entry"><div class="r">' + esc(t(j.role)) + " <span>· " + esc(t(j.org)) + ", " + esc(t(j.place)) + "</span></div>" +
        '<div class="d">' + esc(App.period(j.from, j.to)) + "</div>" +
        (j.bullets ? "<ul>" + j.bullets.map(function (b) { return "<li>" + esc(t(b)) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
    }).join("") + "</section>";

    out += '<section class="cv-sec"><h2>' + h("edu") + "</h2>" + S.education.map(function (e) {
      return '<div class="entry"><div class="r">' + esc(t(e.degree)) + " <span>· " + esc(t(e.org)) + ", " + esc(t(e.place)) + '</span></div><div class="d">' + esc(App.period(e.from, e.to)) + "</div></div>";
    }).join("") + "</section>";

    var proj = S.works.filter(function (w) { return w.type !== "work"; }).sort(function (a, b) { return b.year - a.year; });
    out += '<section class="cv-sec"><h2>' + h("research") + "</h2>" + proj.map(function (w) {
      var link = (w.links || [])[0];
      return '<div class="entry"><div class="r">' + esc(t(w.title)) + " <span>· " + esc(t(w.sub)) + '</span></div><div class="d">' + w.year + "</div>" +
        '<div class="note">' + esc(strip(t(w.summary))) + "</div>" +
        (link ? '<div class="lk"><a href="' + esc(link.url) + '">' + esc(link.url.replace(/^https?:\/\//, "")) + "</a></div>" : "") + "</div>";
    }).join("") + "</section>";

    out += '<section class="cv-sec"><h2>' + h("pubs") + '</h2><ol class="pubs">' + S.publications.map(function (p) {
      return "<li>" + esc(p.authors).replace("N. Yessenbek", "<b>N. Yessenbek</b>") + '. <span class="ttl">' + esc(t(p.title)) + "</span>" + (/[?!.]$/.test(t(p.title)) ? " " : ". ") + '<span class="v">' + esc(t(p.venue)) + "</span>, " + p.year + ".</li>";
    }).join("") + "</ol></section>";

    out += '<div class="two"><section class="cv-sec"><h2>' + h("certs") + "</h2>" + S.certs.map(function (x) {
      return '<div class="entry"><div>' + esc(t(x.name)) + '</div><div class="d">' + (x.year || "") + "</div></div>";
    }).join("") + "</section>";
    out += '<section class="cv-sec"><h2>' + h("skills") + '</h2><div class="sk">' + S.skills.map(function (g) {
      return "<b>" + esc(t(g.group)) + "</b><span>" + g.items.map(function (x) { return esc(t(x)); }).join(", ") + "</span>";
    }).join("") + "</div></section></div>";

    out += '<div class="foot">' + esc(u("lastUpdated")) + " " + esc(App.month(S.updated.slice(0, 7))) + " · " + esc(site) + "</div>";
    document.getElementById("cv").innerHTML = out;
  }

  function init() {
    render();
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { App.setLang(b.getAttribute("data-lang")); });
    });
    App.onLang(render);
    document.getElementById("printBtn").addEventListener("click", function () { window.print(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
