/* Lesson 07 · 3D StoryStage beats: Oke-Ado Stage Courtyard (Set 1) -> Studio (Set 2).
   Cast: Engr. Olatunji, Bola, Kemi, Uncle Musa (via CircleStageProps). */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var castApi = null;
  var courtyard = null;
  var studio = null;

  function placeAll(where) {
    if (!castApi) return;
    ["olatunji", "bola", "kemi", "musa"].forEach(function (who) {
      castApi.move(who, where, who);
    });
  }

  var beats = [
    {
      caption: "Oke-Ado Stage — Final Composite Blueprint Audit.",
      shot: [[0, 2.8, 8.0], [0, 0.9, 0]],
      instant: true,
      hold: 6,
      who: "olatunji",
      text: "The City Structural Inspector arrives at noon. He needs five locked blueprint angles verified — with written geometric reasons — before signing off the Oke-Ado stage.",
      run: function (w) {
        placeAll("courtyard");
        if (castApi) castApi.setBeat(7, 0);
        if (w.people.olatunji) w.people.olatunji.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
        if (w.people.musa) w.people.musa.set("idle");
      }
    },
    {
      caption: "Bola stares at the crisscrossing lines on the composite plan.",
      shot: [[-1.6, 2.1, 5.4], [-0.4, 1.2, 0.4]],
      hold: 5.5,
      who: "bola",
      text: "Sir, there are triangles inside circles, a tangent on the corner, and a diameter across the middle! How do you even know which theorem to try first?",
      run: function (w) {
        placeAll("courtyard");
        if (castApi) castApi.setBeat(7, 1);
        if (w.people.bola) w.people.bola.set("sad");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    },
    {
      caption: "Kemi holds up her three-colour highlighter set.",
      shot: [[1.6, 2.1, 5.4], [0.5, 1.2, 0.3]],
      hold: 6,
      who: "kemi",
      text: "That is why Engineer Olatunji taught us Mark, Match, Move! Mark equal radii and right angles first, Match one shape around the unknown angle, and Move one justified line at a time!",
      run: function (w) {
        placeAll("courtyard");
        if (castApi) castApi.setBeat(7, 2);
        if (w.people.kemi) w.people.kemi.set("talk");
        if (w.people.bola) w.people.bola.set("think");
      }
    },
    {
      caption: "Uncle Musa points to the twin-circle fountain annex sheet.",
      shot: [[-0.8, 2.3, 6.2], [0.0, 1.1, -0.4]],
      hold: 5.5,
      who: "musa",
      text: "And what about that twin-circle fountain annex where there are not enough lines drawn yet?",
      run: function (w) {
        placeAll("courtyard");
        if (castApi) castApi.setBeat(7, 3);
        if (w.people.musa) w.people.musa.set("point");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Geometry Studio — Launching the 2D Theorem Solver.",
      shot: [[40, 2.1, 6.2], [40, 1.1, 0]],
      instant: true,
      hold: 6,
      who: "olatunji",
      text: "If centre O sits empty, join radii to O! Let us train your eyes to unlock any WAEC diagram in seconds.",
      run: function (w) {
        placeAll("studio");
        if (castApi) {
          castApi.setBeat(7, 4);
          if (castApi.shots && castApi.shots.studio) {
            w.shot(castApi.shots.studio[0], castApi.shots.studio[1], true);
          }
        }
        if (w.people.olatunji) w.people.olatunji.set("talk");
        if (w.people.kemi) w.people.kemi.set("cheer");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      olatunji: "Engr. Olatunji",
      bola: "Bola (Apprentice)",
      kemi: "Kemi (SS2 TD)",
      musa: "Uncle Musa (Foreman)"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 7, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 7, beat: 4 });
        castApi = CircleStageProps.cast(api, courtyard, studio, { start: "courtyard" });
        castApi.setBeat(7, 0);
      } else {
        api.people.olatunji = api.people.amaka || api.people.ngozi;
        api.people.bola = api.people.cust1;
        api.people.kemi = api.people.cust2;
        api.people.musa = api.people.ngozi;
      }
    },
    onTick: function (api, dt, t) {
      if (courtyard && courtyard.update) courtyard.update(dt, t);
      if (studio && studio.update) studio.update(dt, t);
    }
  });
})();
