/* ==========================================================
   StudyPipe — Welcome Hub UI interactions
   - Scroll-triggered reveal for .reveal blocks
   - Interactive Explorer tabs (window.WELCOME_COMBOS)
   - Myth-buster flip cards (.myth-card)
   ========================================================== */
(function () {
  "use strict";

  // 1. Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          if (e.target.id === "journey" || e.target.classList.contains("lessons") || e.target.classList.contains("section")) {
            e.target.querySelectorAll(".reveal").forEach(function (r) { r.classList.add("is-visible"); });
          }
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "800px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 2. Interactive Concept Explorer tabs
  var combos = window.WELCOME_COMBOS || {
    "flame": {
      title: "Flame & dry heat",
      example: "A clean nichrome wire in a non-luminous flame.",
      jump: "lessons/lesson-01/index.html",
      eq: "Na golden-yellow · K lilac · Ca brick-red · Cu blue-green · Ba apple-green.",
      ind: "A dirty wire can carry sodium and turn every flame yellow.",
      why: "A flame colour is a clue to the metal, never a confirmation on its own."
    }
  };

  var tabs = document.querySelectorAll(".combo-tab");
  var fields = {
    title: document.getElementById("combo-title"),
    example: document.getElementById("combo-example"),
    jump: document.getElementById("combo-jump"),
    eq: document.getElementById("combo-eq"),
    ind: document.getElementById("combo-ind"),
    why: document.getElementById("combo-why"),
    curve: document.getElementById("combo-curve"),
    marker: document.getElementById("combo-marker"),
    zone: document.getElementById("combo-zone")
  };

  function selectCombo(key) {
    var d = combos[key];
    if (!d) return;
    tabs.forEach(function (t) {
      var active = t.getAttribute("data-combo") === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (fields.title && d.title !== undefined) fields.title.textContent = d.title;
    if (fields.example && d.example !== undefined) fields.example.textContent = d.example;
    if (fields.jump && d.jump !== undefined) fields.jump.textContent = d.jump;
    if (fields.eq && d.eq !== undefined) fields.eq.textContent = d.eq;
    if (fields.ind && d.ind !== undefined) {
      fields.ind.textContent = d.ind;
      if (d.indClass) fields.ind.className = "combo-pill " + d.indClass;
    }
    if (fields.why && d.why !== undefined) fields.why.textContent = d.why;
    if (fields.curve && d.path) fields.curve.setAttribute("d", d.path);
    if (fields.marker) {
      if (d.markerX !== undefined) fields.marker.setAttribute("cx", d.markerX);
      if (d.markerY !== undefined) fields.marker.setAttribute("cy", d.markerY);
    }
    if (fields.zone && d.zoneY !== undefined) {
      fields.zone.setAttribute("y", d.zoneY);
      fields.zone.setAttribute("height", d.zoneH);
    }
    // Generic data-combo-field support
    document.querySelectorAll("[data-combo-field]").forEach(function (el) {
      var f = el.getAttribute("data-combo-field");
      if (d[f] !== undefined) el.textContent = d[f];
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      selectCombo(t.getAttribute("data-combo"));
    });
  });

  // 3. Myth flip cards
  var myths = document.querySelectorAll(".myth-card");
  myths.forEach(function (card) {
    card.addEventListener("click", function () {
      var open = card.classList.toggle("is-flipped");
      card.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // 4. Whole-card click for live lessons
  document.querySelectorAll(".lesson.is-live").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      var a = card.querySelector("h3 a, a");
      if (a && a.href) window.location.href = a.href;
    });
  });
})();
