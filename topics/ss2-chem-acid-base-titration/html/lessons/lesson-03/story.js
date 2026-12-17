/* Lesson 03 · 3D Story (Set 2: school chemistry lab · tobi, uche, ayo · SoapWorksProps.dressLab + cast). */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var lab = null, people = null;
  var WIDE_LAB = [[40.2, 2.25, 5.9], [40.0, 1.15, -1.2]];
  var BENCH_CLOSE = [[40.1, 1.75, 2.75], [39.9, 1.25, -1.55]];

  function shotOf(name, fallback) {
    return lab && lab.shots && lab.shots[name] ? lab.shots[name] : fallback;
  }

  function toLab(w) {
    if (!people || !people.toLab) return;
    people.toLab("ayo");
    people.toLab("tobi");
    people.toLab("uche");
    if (lab && lab.spots) {
      if (w.people.ayo) w.people.ayo.position.set(lab.spots.ayo[0], 0, lab.spots.ayo[2]);
      if (w.people.tobi) w.people.tobi.position.set(lab.spots.tobi[0], 0, lab.spots.tobi[2]);
      if (w.people.uche) w.people.uche.position.set(lab.spots.uche[0], 0, lab.spots.uche[2]);
    }
  }

  var beats = [
    {
      caption: "School chemistry lab. Tobi holds a sample from Mama Sade's jerrycan beside the titration bench.",
      shot: WIDE_LAB, instant: true, hold: 6,
      who: "tobi",
      text: "The jerrycan is an alkali. Now how do I measure how strong?",
      run: function (w) {
        toLab(w);
        if (lab) {
          lab.resetTitration(0.00);
          lab.setFlask("#eef2f6", false);
          w.shot.apply(null, shotOf("bench", WIDE_LAB));
        }
        if (w.people.tobi) w.people.tobi.set("think");
        if (w.people.ayo) w.people.ayo.set("idle");
        if (w.people.uche) w.people.uche.set("idle");
      }
    },
    {
      caption: "Mr Ayo points to the burette and the 25.0 cm³ bulb pipette on the bench.",
      shot: BENCH_CLOSE, hold: 6,
      who: "ayo",
      text: "We use something we know, the standard 0.100 mol dm⁻³ HCl, and we count how much of it just cancels a known volume of the unknown.",
      run: function (w) {
        toLab(w);
        if (lab) w.shot.apply(null, shotOf("burette", BENCH_CLOSE));
        if (w.people.ayo) w.people.ayo.set("point");
        if (w.people.tobi) w.people.tobi.set("idle");
      }
    },
    {
      caption: "Uche suggests pouring the acid straight in. Mr Ayo shakes his head with a smile.",
      shot: WIDE_LAB, hold: 6,
      who: "uche",
      text: "So pour acid in until it changes colour and then we stop.",
      run: function (w) {
        toLab(w);
        if (lab) w.shot.apply(null, shotOf("bench", WIDE_LAB));
        if (w.people.uche) w.people.uche.set("talk");
        if (w.people.ayo) w.people.ayo.set("talk");
      }
    },
    {
      caption: "Mr Ayo pipettes 25.0 cm³ of the jerrycan liquid onto a white tile and adds two drops of methyl orange.",
      shot: BENCH_CLOSE, hold: 6,
      who: "ayo",
      text: "Too fast and you fly past the point. Watch the yellow methyl orange as the acid lands.",
      run: function (w) {
        toLab(w);
        if (lab) {
          lab.setFlask("#f2c938", false);
          lab.setLevel(0.00);
          w.shot.apply(null, shotOf("burette", BENCH_CLOSE));
        }
        if (w.people.ayo) w.people.ayo.set("point");
      }
    },
    {
      caption: "Tobi swirls the flask and opens the tap slowly. Each drop makes a brief orange streak that vanishes.",
      shot: BENCH_CLOSE, hold: 6,
      who: "tobi",
      text: "Each orange streak disappears when I swirl, then lingers near twenty. It is nearly there!",
      run: function (w) {
        toLab(w);
        if (lab) {
          lab.runTitre(19.90, { speed: 8 });
          lab.drip(true);
          w.shot.apply(null, shotOf("burette", BENCH_CLOSE));
        }
        if (w.people.tobi) w.people.tobi.set("talk");
      }
    },
    {
      caption: "One last drop turns the whole flask a permanent pale orange at 20.00 cm³.",
      shot: BENCH_CLOSE, hold: 7,
      who: "ayo",
      text: "The first colour that stays for half a minute: that is the end-point. Read the burette and write it down.",
      run: function (w) {
        toLab(w);
        if (lab) {
          lab.drip(false);
          lab.runTitre(20.00, { speed: 4 });
          lab.setFlask("#ea8c2a", true);
          w.shot.apply(null, shotOf("burette", BENCH_CLOSE));
        }
        if (w.people.ayo) w.people.ayo.set("cheer");
        if (w.people.tobi) w.people.tobi.set("cheer");
      }
    }
  ];

  StoryStage.wire("story-stage", "story", beats, {
    names: {
      tobi: "Tobi",
      uche: "Uche",
      ayo: "Mr Ayo",
      amaka: "Mr Ayo",
      sade: "Mama Sade",
      ngozi: "Mama Sade",
      kemi: "Mama Kemi",
      cust2: "Mama Kemi"
    },
    setup: function (api) {
      if (!window.SoapWorksProps) return;
      lab = SoapWorksProps.dressLab(api, { burette: true, tubes: false });
      people = SoapWorksProps.cast(api, null, lab);
      if (lab && lab.setBoard) {
        lab.setBoard(["HCl + NaOH → NaCl + H₂O", "25.0 cm³ + 0.100 M HCl", "End-point ≈ 20.00 cm³"]);
      }
      if (api.props.lSign) {
        var lSign = StoryStage.sign("SCHOOL CHEMISTRY LABORATORY", "rgba(13,156,126,0.95)", "#fff", 0.44);
        lSign.position.copy(api.props.lSign.position);
        api.props.lab.remove(api.props.lSign);
        api.props.lab.add(lSign);
      }
    },
    onTick: function (api, dt, t) {
      if (lab && lab.update) lab.update(dt, t);
    }
  });
})();
