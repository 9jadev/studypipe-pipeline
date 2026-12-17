/* Lesson 06 · 3D story: School chemistry lab (Set 2) -> Mama Sade's soap yard (Set 1).
   Tobi and Uche compare 20.00 cm³ and 22.20 cm³, Mr Ayo explains why a wet burette inflates the titre,
   and they bring the final verdict back to Mama Sade in Bodija. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var yard = null, lab = null, cast = null;
  var LAB_SHOT = [[40.2, 2.1, 4.8], [40.0, 1.25, -0.5]];
  var YARD_SHOT = [[0, 2.4, 8.0], [0, 1.0, 0]];

  function placeSet2(w) {
    if (!cast) return;
    cast.toLab("tobi"); cast.toLab("uche"); cast.toLab("ayo");
    if (w.people.sade) w.people.sade.visible = true;
    if (w.people.kemi) w.people.kemi.visible = false;
  }

  function placeSet1(w) {
    if (!cast) return;
    cast.toYard("sade"); cast.toYard("tobi"); cast.toYard("ayo");
    if (w.people.uche) w.people.uche.visible = true;
    cast.toYard("uche");
  }

  var beats = [
    {
      caption: "School chemistry lab. Tobi compares her titre sheet with Uche's.",
      shot: LAB_SHOT, instant: true, hold: 6.5, who: "tobi",
      text: "Uche's titre is 22.20 cm³ (read to the nearest 0.05). Mine is 20.00. We used the same solutions.",
      run: function (w) {
        placeSet2(w);
        if (lab) {
          w.shot.apply(null, lab.shots.bench || LAB_SHOT);
          lab.setBoard(["Uche: 22.20 cm³", "Tobi: 20.00 cm³", "Same HCl & NaOH!"]);
          lab.setLevel(22.20);
        }
        w.people.tobi.set("point"); w.people.uche.set("think"); w.people.ayo.set("idle");
      }
    },
    {
      caption: "Uche admits how he prepared his burette.",
      shot: LAB_SHOT, hold: 5.5, who: "uche",
      text: "My burette was wet. I rinsed it with water to be clean.",
      run: function (w) {
        placeSet2(w);
        if (lab) w.shot.apply(null, lab.shots.burette || lab.shots.bench || LAB_SHOT);
        w.people.uche.set("talk"); w.people.tobi.set("idle"); w.people.ayo.set("think");
      }
    },
    {
      caption: "Mr Ayo nods slowly and writes the effect on the board.",
      shot: LAB_SHOT, hold: 7, who: "ayo",
      text: "A wet burette waters down the acid, so more is needed to do the same job. The titre comes out too big and your answer too high.",
      run: function (w) {
        placeSet2(w);
        if (lab) {
          w.shot.apply(null, lab.shots.board || lab.shots.bench || LAB_SHOT);
          lab.setBoard(["Wet burette:", "Acid diluted ->", "Titre too HIGH", "C_calc too HIGH"]);
        }
        w.people.ayo.set("talk"); w.people.uche.set("sad"); w.people.tobi.set("idle");
      }
    },
    {
      caption: "Tobi asks what other practical faults can skew a result.",
      shot: LAB_SHOT, hold: 7, who: "tobi",
      text: "What other things can go wrong? A bubble in the jet, a wet pipette, reading from above, or going past the colour.",
      run: function (w) {
        placeSet2(w);
        if (lab) w.shot.apply(null, lab.shots.bench || LAB_SHOT);
        w.people.tobi.set("talk"); w.people.ayo.set("point"); w.people.uche.set("idle");
      }
    },
    {
      caption: "Back at Mama Sade's soap yard in Bodija with the final verdict.",
      shot: YARD_SHOT, hold: 6.5, who: "sade",
      text: "So the pellets are ninety per cent pure. What do I do? Weigh a little more?",
      run: function (w) {
        placeSet1(w);
        if (yard) {
          w.shot.apply(null, yard.shots.yard || YARD_SHOT);
          yard.setSoap("firm");
        }
        w.people.sade.set("talk"); w.people.tobi.set("point"); w.people.ayo.set("idle");
      }
    },
    {
      caption: "Mr Ayo gives the closing rule for both the soap yard and the exam hall.",
      shot: YARD_SHOT, hold: 7, who: "ayo",
      text: "Yes — weigh 4.44 g for every 4.00 g needed, do not guess. And in your paper, show your working so the examiner follows every line.",
      run: function (w) {
        placeSet1(w);
        if (yard) w.shot.apply(null, yard.shots.yardWide || yard.shots.yard || YARD_SHOT);
        w.people.ayo.set("talk"); w.people.sade.set("cheer"); w.people.tobi.set("wave");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      sade: "Mama Sade",
      ngozi: "Mama Sade",
      kemi: "Mama Kemi",
      cust2: "Mama Kemi",
      tobi: "Tobi",
      uche: "Uche",
      ayo: "Mr Ayo",
      amaka: "Mr Ayo"
    },
    setup: function (api) {
      if (window.StoryStage && StoryStage.sign) {
        var mSign = StoryStage.sign("MAMA SADE · BODIJA SOAP WORKS", "rgba(181,46,60,0.95)", "#fff", 0.46);
        mSign.position.copy(api.props.mSign.position);
        api.props.market.remove(api.props.mSign);
        api.props.market.add(mSign);

        var lSign = StoryStage.sign("SCHOOL CHEMISTRY LABORATORY", "rgba(13,156,126,0.95)", "#fff", 0.42);
        lSign.position.copy(api.props.lSign.position);
        api.props.lab.remove(api.props.lSign);
        api.props.lab.add(lSign);
      }
      if (window.SoapWorksProps) {
        yard = SoapWorksProps.dressYard(api, { quality: "auto" });
        lab = SoapWorksProps.dressLab(api, { quality: "auto" });
        cast = SoapWorksProps.cast(api, yard, lab, { start: "lab" });
      }
    },
    onTick: function (api, dt, t) {
      if (yard && yard.update) yard.update(dt, t);
      if (lab && lab.update) lab.update(dt, t);
    }
  });
})();
