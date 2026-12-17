/* Lesson 06 · 3D StoryStage beats (Set 1: Oke-Ado Youth Centre courtyard -> Set 2: Geometry & Technical Drawing Studio).
   Cast: Uncle Musa (foreman), Bola (apprentice), Kemi (SS2 student), Engr. Olatunji (surveyor/teacher).
   Dressed by CircleStageProps (guarded so it never throws if absent). */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var courtyard = null, studio = null, cast = null;

  function toAllCourtyard() {
    if (!cast) return;
    ["musa", "bola", "kemi", "olatunji"].forEach(function (n) { cast.toCourtyard(n); });
  }
  function toAllStudio() {
    if (!cast) return;
    ["musa", "bola", "kemi", "olatunji"].forEach(function (n) { cast.toStudio(n); });
  }

  var beats = [
    {
      caption: "Oke-Ado Stage — Buried conduits crossing at X.",
      shot: [[0, 2.7, 7.6], [0, 0.8, 0]], instant: true, hold: 6,
      who: "musa",
      text: "We know AX = 6 m, XB = 4 m, and CX = 3 m. My crew refuses to jackhammer the whole floor just to find XD.",
      run: function (w) {
        toAllCourtyard();
        if (cast) cast.setBeat(6, 0);
        if (w.people.musa) w.people.musa.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Outside the rim — External power box P and secant duct PEF.",
      shot: [[-2.4, 2.5, 6.2], [-1.8, 0.8, 1.4]], hold: 6,
      who: "musa",
      text: "And outside the stage, secant duct PEF enters the rim at E (PE = 4 m) and runs 5 m inside to F. How long is a straight tangent pipe PT from P?",
      run: function (w) {
        toAllCourtyard();
        if (cast) {
          cast.setBeat(6, 1);
          cast.move("musa", "courtyard", "powerBox");
        }
        if (w.people.musa) w.people.musa.set("talk");
        if (w.people.bola) w.people.bola.set("think");
      }
    },
    {
      caption: "Bola scribbles two quick answers on his clipboard.",
      shot: [[1.6, 2.1, 4.9], [0.5, 1.1, 1.1]], hold: 6,
      who: "bola",
      text: "Easy! 6 + 4 = 10, so 3 + XD = 10 gives XD = 7 m! And for the outside pipe, PT² = 4 × 5 = 20, so PT is about 4.47 m!",
      run: function (w) {
        toAllCourtyard();
        if (cast) cast.setBeat(6, 2);
        if (w.people.bola) w.people.bola.set("talk");
        if (w.people.kemi) w.people.kemi.set("think");
      }
    },
    {
      caption: "Kemi spots both classic traps immediately.",
      shot: [[-1.5, 2.0, 4.6], [-0.4, 1.2, 1.1]], hold: 6.5,
      who: "kemi",
      text: "Two classic traps in ten seconds, Bola! Inside a circle, chord pieces multiply—they don't add! And outside, PT² uses the whole distance PF = 4 + 5 = 9 m, not just the 5 m inside!",
      run: function (w) {
        toAllCourtyard();
        if (cast) cast.setBeat(6, 3);
        if (w.people.kemi) w.people.kemi.set("point");
        if (w.people.bola) w.people.bola.set("sad");
      }
    },
    {
      caption: "Geometry Studio — Launching the 2D Area-Product Lab.",
      shot: [[40, 2.1, 6.2], [40, 1.1, -1.2]], hold: 6,
      who: "olatunji",
      text: "Wait till you see the two shaded rectangles lock to the exact same area—every time X moves!",
      run: function (w) {
        toAllStudio();
        if (cast) {
          cast.setBeat(6, 4);
          if (cast.shots && cast.shots.studio) {
            w.shot(cast.shots.studio[0], cast.shots.studio[1], true);
          }
        }
        if (w.people.olatunji) w.people.olatunji.set("talk");
        if (w.people.kemi) w.people.kemi.set("cheer");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      musa: "Uncle Musa",
      bola: "Bola",
      kemi: "Kemi",
      olatunji: "Engr. Olatunji"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 6, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 6, beat: 0 });
        cast = CircleStageProps.cast(api, courtyard, studio, { start: "courtyard" });
      }
    },
    onTick: function (api, dt, t) {
      if (courtyard && courtyard.update) courtyard.update(dt, t);
      if (studio && studio.update) studio.update(dt, t);
    }
  });
})();
