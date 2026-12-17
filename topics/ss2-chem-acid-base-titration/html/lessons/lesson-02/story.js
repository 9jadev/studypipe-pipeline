/* Lesson 02 · 3D story: a handful of pellets at Mama Sade's soap yard (Set 1) →
   weighing 4.00 g on the balance and filling to the ring mark on a volumetric flask (Set 2).
   Cast: SoapWorksProps.cast(api, yard, lab); guarded so the stock sets still work if the kit is absent. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var yard = null, lab = null, cast = null;
  var WIDE1 = [[0.2, 2.2, 6.2], [0, 1.0, -0.4]];
  var WIDE2 = [[39.6, 2.1, 4.4], [39.6, 1.2, -2.0]];

  function shot(set, key, fallback) {
    return set && set.shots && set.shots[key] ? set.shots[key] : fallback;
  }

  var beats = [
    {
      caption: "Bodija Soap Works. Mama Sade pours caustic soda pellets from a sack into the jerrycan.",
      shot: WIDE1, instant: true, hold: 6,
      who: "sade",
      text: "A handful for a small bucket, two handfuls for a big one. That is how my mother did it.",
      run: function (w) {
        if (cast) { cast.toYard("sade"); cast.toYard("tobi"); cast.toYard("uche"); }
        if (yard) { yard.pour(true); w.shot.apply(null, shot(yard, "jerrycan", WIDE1)); }
        if (w.people.sade) w.people.sade.set("talk");
      }
    },
    {
      caption: "Tobi watches the soap tray and shakes his head.",
      shot: WIDE1, hold: 5,
      who: "tobi",
      text: "Mama, but how strong is a handful? Your soap is different every week.",
      run: function (w) {
        if (cast) { cast.toYard("sade"); cast.toYard("tobi"); }
        if (yard) { yard.pour(false); w.shot.apply(null, shot(yard, "yard", WIDE1)); }
        if (w.people.tobi) w.people.tobi.set("point");
      }
    },
    {
      caption: "School chemistry lab. Mr Ayo places a weighing boat on the balance and tares it to zero.",
      shot: WIDE2, instant: true, hold: 6,
      who: "ayo",
      text: "To a chemist 'strong' is a number: how many moles in each cubic decimetre.",
      run: function (w) {
        if (cast) { cast.toLab("ayo", "ayoBalance"); cast.toLab("tobi"); cast.toLab("uche"); }
        if (lab) {
          lab.showBoat(true, false);
          lab.setBalance("0.00 g");
          lab.fillVflask(0);
          w.shot.apply(null, shot(lab, "bench", WIDE2));
        }
        if (w.people.ayo) w.people.ayo.set("point");
      }
    },
    {
      caption: "He adds NaOH pellets until the balance display reads 4.00 g.",
      shot: WIDE2, hold: 6,
      who: "ayo",
      text: "This much NaOH is 0.100 mol. Dissolve it and make the volume exactly 250 cm³, and the strength is fixed.",
      run: function (w) {
        if (cast) cast.toLab("ayo", "ayoBalance");
        if (lab) {
          lab.showBoat(true, true);
          lab.setBalance("4.00 g");
          w.shot.apply(null, shot(lab, "bench", WIDE2));
        }
        if (w.people.ayo) w.people.ayo.set("talk");
      }
    },
    {
      caption: "Uche points back toward the yard's jerrycan, and Mr Ayo shakes his head.",
      shot: WIDE2, hold: 6,
      who: "uche",
      text: "Then just pour the pellets into the jerrycan until the line! Wait — the jerrycan has no line, and water added later dilutes it.",
      run: function (w) {
        if (cast) { cast.toLab("uche"); cast.toLab("ayo"); }
        if (lab) w.shot.apply(null, shot(lab, "bench", WIDE2));
        if (w.people.uche) w.people.uche.set("point");
        if (w.people.ayo) w.people.ayo.set("think");
      }
    },
    {
      caption: "Mr Ayo fills the 250 cm³ volumetric flask right up to the ring mark on its thin neck.",
      shot: WIDE2, hold: 6,
      who: "ayo",
      text: "A volumetric flask has one line on a thin neck. That is how we get an exact volume.",
      run: function (w) {
        if (cast) cast.toLab("ayo");
        if (lab) {
          lab.fillVflask(1);
          w.shot.apply(null, shot(lab, "bench", WIDE2));
        }
        if (w.people.ayo) w.people.ayo.set("talk");
        if (w.people.tobi) w.people.tobi.set("think");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      sade: "Mama Sade", ngozi: "Mama Sade",
      kemi: "Mama Kemi", cust2: "Mama Kemi",
      tobi: "Tobi", uche: "Uche",
      ayo: "Mr Ayo", amaka: "Mr Ayo"
    },
    setup: function (api) {
      if (window.SoapWorksProps) {
        try {
          yard = SoapWorksProps.dressYard(api, { start: "yard" });
          lab = SoapWorksProps.dressLab(api, {
            balanceText: "0.00 g",
            vfill: 0,
            boardLines: ["C = n / V", "n = m / M", "250 cm³ = 0.250 dm³"]
          });
          cast = SoapWorksProps.cast(api, yard, lab, { start: "yard" });
        } catch (e) { yard = null; lab = null; cast = null; }
      }
    },
    onTick: function (api, dt, t) {
      if (yard && yard.update) yard.update(dt, t);
      if (lab && lab.update) lab.update(dt, t);
    }
  });
})();
