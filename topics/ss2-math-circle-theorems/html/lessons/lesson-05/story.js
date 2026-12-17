/* Lesson 05 · 3D story beats: Set 1 (Oke-Ado Stage Courtyard) → Set 2 (Technical Drawing Studio).
   Cast: Uncle Musa, Bola, Kemi, Engr. Olatunji — dressed by CircleStageProps. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var courtyard = null;
  var studio = null;
  var castObj = null;

  function placeInCourtyard() {
    if (!castObj) return;
    castObj.toCourtyard("musa");
    castObj.toCourtyard("bola");
    castObj.toCourtyard("kemi");
    castObj.toCourtyard("olatunji");
  }

  function placeInStudio() {
    if (!castObj) return;
    castObj.toStudio("kemi");
    castObj.toStudio("bola");
    castObj.toStudio("olatunji");
  }

  var beats = [
    {
      caption: "Oke-Ado Stage — Safety tangent TMU meets tie-chord MP at 64°.",
      shot: [[0, 2.5, 7.6], [0, 0.9, 0]],
      instant: true,
      hold: 6,
      who: "musa",
      text: "The safety-rail tangent meets tie-chord MP at 64°. We need the steel roof truss corner angle inside the circle standing on MP — one bracket at R on the far upper rim, one at S on the near lower rim.",
      run: function (w) {
        placeInCourtyard();
        if (castObj) castObj.setBeat(5, 0);
        if (w.people.musa) w.people.musa.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    },
    {
      caption: "Bola taps bracket S right next to tangent ray MU.",
      shot: [[0.6, 1.95, 6.6], [0.2, 0.55, 2.6]],
      hold: 5.5,
      who: "bola",
      text: "Easy! Bracket S sits right on the same side of chord MP as that 64° angle, so ∠MSP = 64° — and bracket R on the far side must be 116°!",
      run: function (w) {
        placeInCourtyard();
        if (castObj) castObj.setBeat(5, 1);
        if (w.people.bola) w.people.bola.set("point");
        if (w.people.musa) w.people.musa.set("think");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Kemi steps in before Bola marks the steel roof truss.",
      shot: [[-0.8, 2.1, 6.4], [0, 0.95, 0.4]],
      hold: 5.5,
      who: "kemi",
      text: "Stop! You've got them completely backwards, Bola! Bracket S on the near side is 116°, and bracket R across the chord is 64°!",
      run: function (w) {
        placeInCourtyard();
        if (castObj) castObj.setBeat(5, 2);
        if (w.people.kemi) w.people.kemi.set("talk");
        if (w.people.bola) w.people.bola.set("think");
        if (w.people.musa) w.people.musa.set("idle");
      }
    },
    {
      caption: "Engr. Olatunji highlights the classic WAEC alternate-segment trap.",
      shot: [[0.4, 2.4, 7.2], [0, 0.95, 0]],
      hold: 5.5,
      who: "olatunji",
      text: "Remember why WAEC examiners say candidates lose more marks on this theorem than any other: they pick the same side of the chord instead of crossing into the alternate segment.",
      run: function (w) {
        placeInCourtyard();
        if (castObj) castObj.setBeat(5, 3);
        if (w.people.olatunji) w.people.olatunji.set("talk");
        if (w.people.kemi) w.people.kemi.set("idle");
        if (w.people.bola) w.people.bola.set("sad");
      }
    },
    {
      caption: "Technical Drawing Studio — Kemi launches the 2D sweep & diameter proof.",
      shot: [[39.9, 2.15, 5.8], [39.9, 1.15, -1.4]],
      instant: true,
      hold: 6,
      who: "kemi",
      text: "Watch the 64° angle sweep across chord MP onto R — and let's prove why using one diameter!",
      run: function (w) {
        placeInStudio();
        if (castObj) castObj.setBeat(5, 4);
        if (w.people.kemi) w.people.kemi.set("point");
        if (w.people.bola) w.people.bola.set("think");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      musa: "Uncle Musa (Foreman)",
      bola: "Bola (Apprentice)",
      kemi: "Kemi (SS2 Student)",
      olatunji: "Engr. Olatunji"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 5, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 5, beat: 0 });
        castObj = CircleStageProps.cast(api, courtyard, studio, { start: "courtyard" });
        castObj.setBeat(5, 0);
      }
    },
    onTick: function (api, dt, t) {
      if (courtyard && courtyard.update) courtyard.update(dt, t);
      if (studio && studio.update) studio.update(dt, t);
    }
  });
})();
