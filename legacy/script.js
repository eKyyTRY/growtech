/* GrowTech — script.js
   Tema terang/gelap, mega menu, menu mobile, pencarian (Ctrl/⌘+K),
   reveal saat scroll, FAQ accordion, salin email. */
(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Tema (tema awal sudah diset di <head>) ---------- */
  var themeBtn = $("#themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark";
    if (dark) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "dark");
    try { localStorage.setItem("gt-theme", dark ? "light" : "dark"); } catch (e) { /* abaikan */ }
  });

  /* ---------- Mega menu ---------- */
  var menuBtns = $$(".menu-btn"), megas = $$(".mega"), nav = $(".nav"), hoverTimer = null;
  function closeMega() {
    megas.forEach(function (m) { m.hidden = true; });
    menuBtns.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }
  function openMega(name) {
    closeMega();
    var panel = document.getElementById("mega-" + name);
    var btn = $('.menu-btn[data-menu="' + name + '"]');
    if (!panel || !btn) return;
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  }
  menuBtns.forEach(function (btn) {
    var name = btn.getAttribute("data-menu");
    btn.addEventListener("click", function () {
      if (btn.getAttribute("aria-expanded") === "true") closeMega(); else openMega(name);
    });
    btn.addEventListener("mouseenter", function () {
      if (window.innerWidth < 900) return;
      clearTimeout(hoverTimer);
      openMega(name);
    });
  });
  if (nav) {
    nav.addEventListener("mouseleave", function () { hoverTimer = setTimeout(closeMega, 160); });
    nav.addEventListener("mouseenter", function () { clearTimeout(hoverTimer); });
  }
  document.addEventListener("click", function (e) { if (nav && !nav.contains(e.target)) closeMega(); });
  megas.forEach(function (m) {
    m.addEventListener("click", function (e) { if (e.target.closest("a")) closeMega(); });
  });

  /* ---------- Menu mobile ---------- */
  var burger = $("#burger"), mobile = $("#mobileMenu");
  function setMobile(open) {
    if (!burger || !mobile) return;
    mobile.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
    burger.innerHTML = '<svg class="ic"><use href="#' + (open ? "i-x" : "i-menu") + '"/></svg>';
  }
  if (burger && mobile) {
    burger.addEventListener("click", function () { setMobile(mobile.hidden); });
    mobile.addEventListener("click", function (e) { if (e.target.closest("a")) setMobile(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 900) setMobile(false); });
  }

  /* ---------- Pencarian di halaman ---------- */
  var form = $("#searchForm"), input = $("#searchInput"), kbd = $("#kbd");
  if (kbd && /Win|Linux/i.test(navigator.platform || "")) kbd.textContent = "Ctrl K";

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (input) input.focus();
    }
    if (e.key === "Escape") {
      closeMega();
      if (input && document.activeElement === input) input.blur();
    }
  });

  function clearMarks() {
    $$("mark.hit").forEach(function (m) {
      var p = m.parentNode;
      p.replaceChild(document.createTextNode(m.textContent), m);
      p.normalize();
    });
  }
  function findFirst(term) {
    var walker = document.createTreeWalker($("main"), NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var tag = n.parentNode.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "svg") return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var low = term.toLowerCase(), node;
    while ((node = walker.nextNode())) {
      var idx = node.nodeValue.toLowerCase().indexOf(low);
      if (idx > -1) return { node: node, idx: idx };
    }
    return null;
  }
  if (form && input) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearMarks();
      var term = input.value.trim();
      if (term.length < 2) return;
      var hit = findFirst(term);
      if (!hit) { input.setCustomValidity("Tidak ditemukan"); input.reportValidity(); input.setCustomValidity(""); return; }
      var range = document.createRange();
      range.setStart(hit.node, hit.idx);
      range.setEnd(hit.node, hit.idx + term.length);
      var mark = document.createElement("mark");
      mark.className = "hit";
      mark.style.background = "#0a0a0a"; mark.style.color = "#fff"; mark.style.borderRadius = "3px"; mark.style.padding = "0 2px";
      range.surroundContents(mark);
      mark.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(clearMarks, 4000);
    });
  }

  /* ---------- Reveal saat scroll ---------- */
  $$("[data-reveal]").forEach(function (el) { el.style.setProperty("--d", el.getAttribute("data-delay") || 0); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    $$("[data-reveal]").forEach(function (el) { io.observe(el); });
  } else {
    $$("[data-reveal]").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- FAQ accordion ---------- */
  var faq = $("#faq-list");
  if (faq) faq.addEventListener("click", function (e) {
    var btn = e.target.closest(".q");
    if (!btn) return;
    var item = btn.parentElement, willOpen = !item.classList.contains("open");
    $$(".qa", faq).forEach(function (q) { q.classList.remove("open"); $(".q", q).setAttribute("aria-expanded", "false"); });
    if (willOpen) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  });

  /* ---------- Salin email ---------- */
  var copyBtn = $("#copyMail"), copyLabel = $("#copyLabel");
  if (copyBtn && copyLabel) copyBtn.addEventListener("click", function () {
    var mail = copyBtn.getAttribute("data-mail");
    var done = function () { copyLabel.textContent = "Tersalin ✓"; setTimeout(function () { copyLabel.textContent = mail; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(done, done); else done();
  });
})();
