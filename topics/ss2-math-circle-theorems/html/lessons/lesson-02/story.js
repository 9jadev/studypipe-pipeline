/* Lesson 02 · 3D StoryStage beats (Set 1 Oke-Ado Courtyard → Set 2 Drafting Studio).
   Cast: Uncle Musa, Bola, Kemi, Engr. Olatunji — dressed by window.CircleStageProps. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var courtyard = null;
  var studio = null;
  var cast = null;

  function placeCourtyard() {
    if (!cast) return;
    cast.toCourtyard("musa");
    cast.toCourtyard("bola");
    cast.toCourtyard("kemi");
    cast.toCourtyard("olatunji");
  }

  function placeStudio() {
    if (!cast) return;
    cast.toStudio("olatunji", "board");
    cast.toStudio("kemi", "kemi");
    cast.toStudio("bola", "bola");
    cast.toStudio("musa", "musa");
  }

  var beats = [
    {
      caption: "Oke-Ado Stage — front speaker arc AOB = 108°.",
      shot: [[0, 2.6, 8.0], [0, 0.85, 0]],
      instant: true,
      hold: 5.5,
      who: "musa",
      text: "Our sound engineer wants the audience viewing angle between speakers A and B to stay fair across the back row.",
      run: function (w) {
        placeCourtyard();
        if (cast) cast.setBeat(2, 0);
        if (w.people.musa) w.people.musa.set("point");
        if (w.people.bola) w.people.bola.set("idle");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Bola waves towards the far left corner of the curved back rim.",
      shot: [[1.6, 2.2, 6.2], [0.4, 1.0, 0.3]],
      hold: 5.5,
      who: "bola",
      text: "A seat dead centre at the back gets the wide 54° view, obviously — but anyone sitting off to the side gets squeezed down to 30° or 35°!",
      run: function (w) {
        placeCourtyard();
        if (cast) cast.setBeat(2, 1);
        if (w.people.bola) w.people.bola.set("point");
        if (w.people.musa) w.people.musa.set("think");
        if (w.people.kemi) w.people.kemi.set("idle");
      }
    },
    {
      caption: "Kemi checks the back rim with her sighting frame.",
      shot: [[-1.6, 2.3, 6.4], [-0.5, 1.0, 0.4]],
      hold: 5.5,
      who: "kemi",
      text: "Wait until we measure it, Bola. Moving along this back arc does not shrink the angle by a single degree!",
      run: function (w) {
        placeCourtyard();
        if (cast) cast.setBeat(2, 2);
        if (w.people.kemi) w.people.kemi.set("talk");
        if (w.people.bola) w.people.bola.set("think");
      }
    },
    {
      caption: "Uncle Musa points to the front apron and the diameter spotlight poles P and Q.",
      shot: [[-0.5, 2.5, 7.4], [0, 0.85, 0.2]],
      hold: 5.5,
      who: "musa",
      text: "What about a VIP bench on the front apron — or a spotlight camera mounted anywhere on the rim facing diameter PQ?",
      run: function (w) {
        placeCourtyard();
        if (cast) cast.setBeat(2, 3);
        if (w.people.musa) w.people.musa.set("talk");
        if (w.people.olatunji) w.people.olatunji.set("idle");
      }
    },
    {
      caption: "Drafting Studio — Engr. Olatunji opens the 2D circle prover.",
      shot: [[39.9, 2.15, 5.8], [39.9, 1.15, -1.4]],
      instant: true,
      hold: 6.0,
      who: "olatunji",
      text: "One central-angle law explains all three — the back row, the front apron, and the 90° diameter camera — as soon as you draw a line through centre O and use equal radii.",
      run: function (w) {
        placeStudio();
        if (cast) cast.setBeat(2, 4);
        if (w.people.olatunji) w.people.olatunji.set("point");
        if (w.people.kemi) w.people.kemi.set("idle");
        if (w.people.bola) w.people.bola.set("think");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      musa: "Uncle Musa (Foreman)",
      bola: "Bola (Apprentice)",
      kemi: "Kemi (SS2 Tech Drawing)",
      olatunji: "Engr. Olatunji (Surveyor)"
    },
    setup: function (api) {
      if (window.CircleStageProps) {
        courtyard = CircleStageProps.dressCourtyard(api, { lesson: 2, beat: 0 });
        studio = CircleStageProps.dressStudio(api, { lesson: 2, beat: 0 });
        cast = CircleStageProps.cast(api, courtyard, studio, { start: "courtyard" });
        if (cast && cast.shots) {
          beats[0].shot = cast.shots.courtyard;
          beats[4].shot = cast.shots.studio;
        }
      } else {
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
