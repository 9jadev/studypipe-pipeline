/* Lesson 04 · 3D StoryStage beats (Set 1: Oke-Ado Courtyard -> Set 2: Geometry Studio).
   Cast: Uncle Musa, Bola, Kemi, Engr. Olatunji — dressed by CircleStageProps. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var courtyard = null;
  var studio = null;
  var cast = null;

  function placeCourtyard() {
    if (!cast) return;
    cast.toCourtyard("musa", "tower");
    cast.toCourtyard("bola", "bola");
    cast.toCourtyard("kemi", "kemi");
    cast.toCourtyard("olatunji", "olatunji");
    cast.setBeat(4, 0);
  }

  function placeStudio() {
    if (!cast) return;
    cast.toStudio("kemi", "table");
    cast.toStudio("bola", "bola");
    cast.toStudio("olatunji", "board");
    cast.toStudio("musa", "musa");
    cast.setBeat(4, 4);
  }

  var beats = [
    {
      caption: "Oke-Ado Stage — Floodlight tower K, OK = 26 m.",
      shot: [[2.2, 2.55, 7.6], [2.2, 1.4, -1.0]],
      instant: true,
      hold: 6,
      who: "musa",
      text: "We have to bury two armoured floodlight ducts straight from tower K so each one just skims the circular rim — one at M on the left, one at N on the right.",
      run: function (w) {
        placeCourtyard();
        if (w.people.musa) w.people.musa.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    },
    {
      caption: "Bola checks his clipboard and guesses unequal duct lengths.",
      shot: [[0.4, 2.5, 7.4], [1.2, 1.1, 0.3]],
      hold: 5.5,
      who: "bola",
      text: "Tower K looks angled towards the north fence — maybe duct KM needs 22 m of steel conduit and KN needs 25 m?",
      run: function (w) {
        placeCourtyard();
        if (w.people.bola) w.people.bola.set("think");
        if (w.people.musa) w.people.musa.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Kemi holds her set-square against the tangent contact point M.",
      shot: [[1.6, 2.25, 6.2], [0.6, 1.05, 0.2]],
      hold: 6,
      who: "kemi",
      text: "Every tangent meets the radius to its contact point at 90°. Look at the two right triangles △OMK and △ONK — they share the exact same 26 m hypotenuse and 10 m radius!",
      run: function (w) {
        placeCourtyard();
        if (w.people.kemi) w.people.kemi.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.musa) w.people.musa.set("talk");
      }
    },
    {
      caption: "Engr. Olatunji points to secondary spotlight pole G (52°).",
      shot: [[0.4, 3.1, 9.6], [0.4, 0.9, -0.3]],
      hold: 6,
      who: "olatunji",
      text: "And check the secondary spotlight pole G where both tangent rails meet at 52°. Can you find the central angle ∠MON and chord angle ∠GMN without stepping off the drafting bench?",
      run: function (w) {
        placeCourtyard();
        if (w.people.olatunji) w.people.olatunji.set("talk");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Geometry Studio — inspecting the twin-tangent kite on the blueprint.",
      shot: [[39.9, 2.15, 5.8], [39.9, 1.15, -1.4]],
      instant: true,
      hold: 5.5,
      who: "kemi",
      text: "Once you see the twin-tangent kite, every side and angle falls straight out!",
      run: function (w) {
        placeStudio();
        if (w.people.kemi) w.people.kemi.set("cheer");
        if (w.people.bola) w.people.bola.set("talk");
        if (w.people.olatunji) w.people.olatunji.set("point");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      musa: "Uncle Musa (Site Foreman)",
      bola: "Bola (SS2 Apprentice)",
      kemi: "Kemi (Technical Drawing)",
      olatunji: "Engr. Olatunji (Surveyor)"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 4, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 4, beat: 0 });
        cast = CircleStageProps.cast(api, { start: "courtyard" });
        placeCourtyard();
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
