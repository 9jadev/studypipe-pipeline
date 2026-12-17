/* ==========================================================
   Lesson 01 · 3D Story Beats (StoryStage + CircleStageProps)
   Set 1: Oke-Ado Youth Centre Circular Stage Courtyard (Ibadan)
   Set 2: School Geometry & Technical Drawing Studio
   Cast: Uncle Musa, Bola, Kemi, Engr. Olatunji
   ========================================================== */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var courtyard = null;
  var studio = null;
  var cast = null;

  function placeCast(where) {
    if (!cast) return;
    ["musa", "bola", "kemi", "olatunji"].forEach(function (k) {
      if (where === "studio") cast.toStudio(k);
      else cast.toCourtyard(k);
    });
  }

  var beats = [
    {
      caption: "Oke-Ado Youth Centre, Ibadan — r = 10 m circular concrete stage.",
      shot: [[0, 2.5, 7.5], [0, 0.9, 0]],
      instant: true,
      hold: 6.0,
      who: "musa",
      text: "The plasterers buried our brass centre peg before we chalked the stage layout. All we know is the rim radius is 10 metres and this front timber baffle chord AB measures 16 metres.",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(1, 0);
        if (courtyard && courtyard.centrePeg && courtyard.centrePeg.setBuried) courtyard.centrePeg.setBuried(true);
        if (courtyard && courtyard.timberBaffle && courtyard.timberBaffle.setShowPerp) courtyard.timberBaffle.setShowPerp(false);
        if (w.people.musa) w.people.musa.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    },
    {
      caption: "Bola taps the 16 m timber baffle plank with a chalk stick.",
      shot: [[3.2, 1.8, 5.2], [0, 0.5, 0]],
      hold: 5.5,
      who: "bola",
      text: "Easy! A radius is 10 metres, half the plank is 8 metres, and any line from the rim to the plank cuts it in two — so it sits about 4 metres from the middle.",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(1, 1);
        if (w.people.bola) w.people.bola.set("talk");
        if (w.people.musa) w.people.musa.set("think");
        if (w.people.kemi) w.people.kemi.set("think");
      }
    },
    {
      caption: "Kemi holds up her set-square to check the angle at the chord.",
      shot: [[-2.4, 2.0, 5.4], [0, 0.9, 0]],
      hold: 5.5,
      who: "kemi",
      text: "Only a line drawn perpendicular from the centre cuts a chord cleanly in half! A slanted line cuts it unevenly — and you did not form a right-angled triangle.",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(1, 2);
        if (courtyard && courtyard.timberBaffle && courtyard.timberBaffle.setShowPerp) courtyard.timberBaffle.setShowPerp(true);
        if (w.people.kemi) w.people.kemi.set("point");
        if (w.people.bola) w.people.bola.set("idle");
      }
    },
    {
      caption: "Engr. Olatunji steps onto the concrete rim with two measuring tapes.",
      shot: [[1.8, 2.5, 6.6], [0, 0.9, 0]],
      hold: 5.8,
      who: "olatunji",
      text: "Before we break any fresh concrete looking for peg O, prove how far the baffle really sits from the centre — and show Uncle Musa how two chords on the rim pinpoint a lost centre.",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(1, 3);
        if (w.people.olatunji) w.people.olatunji.set("talk");
        if (w.people.musa) w.people.musa.set("idle");
      }
    },
    {
      caption: "Geometry & Technical Drawing Studio — projecting the 2D circle blueprint.",
      shot: [[40, 2.1, 4.4], [40, 1.25, -1.6]],
      instant: true,
      hold: 5.5,
      who: "kemi",
      text: "First let us lock down the exact names — chord, arc, sector, segment, secant, tangent — so nobody mixes them up.",
      run: function (w) {
        placeCast("studio");
        if (cast) cast.setBeat(1, 4);
        if (w.people.kemi) w.people.kemi.set("point");
        if (w.people.olatunji) w.people.olatunji.set("idle");
        if (w.people.bola) w.people.bola.set("idle");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      musa: "Uncle Musa (Site Foreman)",
      bola: "Bola (Apprentice)",
      kemi: "Kemi (SS2 Tech Drawing)",
      olatunji: "Engr. Olatunji (Surveyor)"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 1, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 1, beat: 0 });
        cast = CircleStageProps.cast(api, courtyard, studio, { start: "courtyard" });
      } else {
        // Safe fallback aliases if CircleStageProps is unavailable
        api.people.musa = api.people.ngozi;
        api.people.bola = api.people.cust1;
        api.people.kemi = api.people.cust2;
        api.people.olatunji = api.people.amaka;
      }
    },
    onTick: function (api, dt, t) {
      if (courtyard && courtyard.update) courtyard.update(dt, t);
      if (studio && studio.update) studio.update(dt, t);
    }
  });
})();
