/* Lesson 04 · 3D story (Set 2, school chemistry lab). Tobi, Uche and Mr Ayo discuss why a titre of
   20.00 cm³ is a volume, not a strength, and how the balanced equation links moles of acid and alkali. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var X = 40;
  var lab = null;
  var shots = {
    lab:     [[X + 0.5, 2.15, 4.3], [X + 0.1, 1.25, -1.6]],
    bench:   [[X + 0.9, 1.85, 2.7], [X + 0.3, 1.25, -1.7]],
    burette: [[X - 0.1, 1.75, 0.3], [X - 0.25, 1.45, -2.0]],
    board:   [[X - 0.2, 2.05, 1.4], [X - 0.3, 1.9, -2.8]]
  };

  function getShots() {
    return (lab && lab.shots) ? lab.shots : shots;
  }

  var beats = [
    {
      caption: "School chemistry lab. Tobi looks at her concordant titre table.",
      shot: shots.burette,
      instant: true,
      hold: 5.5,
      who: "tobi",
      text: "Twenty point zero zero. Is that the strength of the jerrycan?",
      run: function (w) {
        var s = getShots();
        if (w.shot && s.burette) w.shot.apply(null, s.burette);
        if (w.people.tobi) w.people.tobi.set("point");
        if (w.people.uche) w.people.uche.set("idle");
        if (w.people.ayo) w.people.ayo.set("idle");
        if (lab) {
          lab.setLevel(20.00);
          lab.setFlask("#f08a24", "#f08a24");
          lab.setBoard(["TITRATION RESULTS", "Mean titre = 20.00 cm³", "25.0 cm³ jerrycan NaOH"]);
        }
      }
    },
    {
      caption: "Uche jumps straight to a guess; Mr Ayo raises an eyebrow.",
      shot: shots.bench,
      hold: 5.5,
      who: "uche",
      text: "It is twenty, so the liquid must be twenty something strong.",
      run: function (w) {
        var s = getShots();
        if (w.shot && s.bench) w.shot.apply(null, s.bench);
        if (w.people.uche) w.people.uche.set("talk");
        if (w.people.ayo) w.people.ayo.set("think");
        if (w.people.tobi) w.people.tobi.set("idle");
      }
    },
    {
      caption: "Mr Ayo separates volume from concentration.",
      shot: shots.bench,
      hold: 6.5,
      who: "ayo",
      text: "Twenty cubic centimetres of acid. Of what strength, against how much alkali? One of those twenty is not a strength; it is a volume.",
      run: function (w) {
        var s = getShots();
        if (w.shot && s.bench) w.shot.apply(null, s.bench);
        if (w.people.ayo) w.people.ayo.set("talk");
        if (w.people.uche) w.people.uche.set("think");
        if (w.people.tobi) w.people.tobi.set("idle");
      }
    },
    {
      caption: "Mr Ayo writes the balanced equation on the chalkboard.",
      shot: shots.board,
      hold: 6.5,
      who: "ayo",
      text: "Count the particles. One acid cancels one alkali.",
      run: function (w) {
        var s = getShots();
        if (w.shot && s.board) w.shot.apply(null, s.board);
        if (w.people.ayo) w.people.ayo.set("point");
        if (lab) {
          lab.setBoard([
            "HCl + NaOH → NaCl + H₂O",
            "Mole ratio  nₐ : n_b = 1 : 1",
            "20.00 cm³ of 0.100 mol dm⁻³ HCl"
          ]);
        }
      }
    },
    {
      caption: "Tobi connects the burette reading to the moles in the flask.",
      shot: shots.burette,
      hold: 6.0,
      who: "tobi",
      text: "So the moles of acid I added equal the moles of alkali in the flask.",
      run: function (w) {
        var s = getShots();
        if (w.shot && s.burette) w.shot.apply(null, s.burette);
        if (w.people.tobi) w.people.tobi.set("talk");
        if (w.people.ayo) w.people.ayo.set("idle");
      }
    },
    {
      caption: "Mr Ayo sets the task for the bench: find the jerrycan's concentration.",
      shot: shots.lab,
      hold: 6.5,
      who: "ayo",
      text: "Yes. Now work out those moles from the acid, and divide by the 25.0 cm³ to get the jerrycan's strength.",
      run: function (w) {
        var s = getShots();
        if (w.shot && s.lab) w.shot.apply(null, s.lab);
        if (w.people.ayo) w.people.ayo.set("cheer");
        if (w.people.tobi) w.people.tobi.set("cheer");
        if (w.people.uche) w.people.uche.set("idle");
      }
    }
  ];

  window.StoryStage.wire("story-stage", "story", beats, {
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
      var S = window.StoryStage, P = api.props;
      if (window.SoapWorksProps) {
        lab = SoapWorksProps.dressLab(api, {
          reading: 20.00,
          flaskColour: "#f08a24",
          endColour: "#f08a24",
          boardLines: ["TITRATION RESULTS", "Mean titre = 20.00 cm³", "25.0 cm³ jerrycan NaOH"]
        });
        SoapWorksProps.cast(api, null, lab, { start: "lab" });
        if (api.people.ngozi) api.people.ngozi.visible = false;
        if (api.people.cust2) api.people.cust2.visible = false;
        P.tobi = api.people.tobi;
        P.uche = api.people.uche;
        P.ayo = api.people.ayo;
      } else {
        if (P.lSign) {
          var s = S.sign("SCHOOL CHEMISTRY LABORATORY", "rgba(31,53,80,0.95)", "#fff", 0.42);
          s.position.copy(P.lSign.position);
          P.lab.remove(P.lSign);
          P.lab.add(s);
          P.lSign = s;
        }
        api.people.ayo = api.people.amaka;
        if (api.people.cust1) api.people.cust1.visible = false;
        if (api.people.cust2) api.people.cust2.visible = false;
        if (api.people.ngozi) api.people.ngozi.visible = false;
      }
    },
    onTick: function (api, dt, t) {
      if (lab && lab.update) lab.update(dt, t);
    }
  });
})();
