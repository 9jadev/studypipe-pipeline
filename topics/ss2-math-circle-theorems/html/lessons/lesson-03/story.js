/* Lesson 03 · 3D Opening Story (StoryStage + CircleStageProps)
   Oke-Ado Circular Stage courtyard (Set 1) -> Technical Drawing Studio (Set 2).
   5 beats: 76°/104° canopy anchors P, Q, R, S vs Bola's non-cyclic centre-peg frame PXOY. */
(function () {
  "use strict";
  if (!window.StoryStage) return;

  var courtyard = null;
  var studio = null;
  var cast = null;

  function placeCast(where) {
    if (!cast) return;
    ["musa", "kemi", "bola", "olatunji"].forEach(function (name) {
      if (where === "studio") cast.toStudio(name);
      else cast.toCourtyard(name);
    });
  }

  function resetPoses(w) {
    ["musa", "kemi", "bola", "olatunji"].forEach(function (k) {
      if (w.people && w.people[k] && w.people[k].set) w.people[k].set("idle");
    });
  }

  var beats = [
    {
      caption: "Oke-Ado Canopy Plan — four rim anchors P, Q, R, S.",
      shot: [[0, 2.5, 7.6], [0, 0.9, 0]],
      instant: true,
      hold: 6,
      who: "musa",
      text: "Our welder cut corner plate P to 76°. He wants to know corner R directly opposite—plus the exterior brace angle where side QR extends past R to post T.",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(3, 0);
        resetPoses(w);
        if (w.people.musa) w.people.musa.set("point");
      }
    },
    {
      caption: "Kemi marks opposite corner R = 104° and exterior ∠SRT = 76°.",
      shot: [[-2.4, 2.3, 6.4], [0, 1.0, 0]],
      hold: 6,
      who: "kemi",
      text: "Because all four anchors lie on the circular rim, opposite corners must total 180°, and extending side QR copies corner P straight outside.",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(3, 1);
        resetPoses(w);
        if (w.people.kemi) w.people.kemi.set("talk");
      }
    },
    {
      caption: "Bola sketches inner bracing frame PXOY touching centre peg O.",
      shot: [[2.5, 2.3, 6.2], [0, 1.0, 0]],
      hold: 6,
      who: "bola",
      text: "Then my inner bracing frame PXOY works the same way! Corner P is 62°, so opposite corner O must be 118°!",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(3, 2);
        resetPoses(w);
        if (w.people.bola) w.people.bola.set("point");
      }
    },
    {
      caption: "Engr. Olatunji checks central angle ∠XOY with Theorem 1.",
      shot: [[0.8, 2.4, 5.8], [0, 1.0, 0]],
      hold: 6,
      who: "olatunji",
      text: "Measure ∠XOY properly, Bola! Since P, X, Y lie on the rim and O is the centre, Theorem 1 forces ∠XOY = 2 × 62° = 124°—not 118°!",
      run: function (w) {
        placeCast("courtyard");
        if (cast) cast.setBeat(3, 3);
        resetPoses(w);
        if (w.people.olatunji) w.people.olatunji.set("talk");
        if (w.people.bola) w.people.bola.set("think");
      }
    },
    {
      caption: "Technical Drawing Studio — 62° + 124° = 186° ≠ 180°.",
      shot: [[40, 2.1, 6.2], [40, 1.1, 0]],
      instant: true,
      hold: 6,
      who: "kemi",
      text: "That's 62° + 124° = 186° ≠ 180°! Only four-corner figures with every single vertex on the circle obey the 180° cyclic law.",
      run: function (w) {
        placeCast("studio");
        if (cast) cast.setBeat(3, 4);
        resetPoses(w);
        if (w.people.kemi) w.people.kemi.set("point");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    autoFit: false,
    zoomUi: false,
    portraitPitch: 0,
    names: {
      musa: "Uncle Musa (Foreman)",
      kemi: "Kemi (SS2 Tech Drawing)",
      bola: "Bola (Apprentice)",
      olatunji: "Engr. Olatunji (Surveyor)"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 3, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 3, beat: 0 });
        cast = CircleStageProps.cast(api, courtyard, studio, { start: "courtyard" });
        cast.setBeat(3, 0);
      }
    }
  });
})();
