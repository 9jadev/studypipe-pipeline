/* Lesson 05 · 3D Story (Set 1 -> Set 2): Mama Sade's "pure" sack & Mama Kemi's vinegar.
   Uses SoapWorksProps.dressYard / dressLab / cast when available; falls back safely to stock StoryStage. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var X = 40;
  var yard = null, lab = null, cast = null;
  var FALLBACK = {
    sack: [[-0.6, 1.9, 4.8], [-0.4, 0.9, 0.2]],
    yard: [[0, 2.4, 7.2], [0, 1.2, 0]],
    bench: [[X - 1.2, 2.3, 4.4], [X, 1.15, -0.5]],
    burette: [[X + 0.6, 2.1, 3.2], [X + 0.1, 1.35, -0.6]],
    board: [[X, 2.3, 4.8], [X, 1.75, -2.1]]
  };
  function shotOf(name) {
    if (window.SoapWorksProps && SoapWorksProps.shots && SoapWorksProps.shots[name]) {
      return SoapWorksProps.shots[name];
    }
    return FALLBACK[name] || FALLBACK.bench;
  }
  function go(w, name, instant) {
    var s = shotOf(name);
    if (s && w && w.shot) w.shot(s[0], s[1], !!instant);
  }
  function putSet1(w) {
    if (!cast) return;
    cast.toYard("sade"); cast.toYard("kemi"); cast.toYard("tobi"); cast.toYard("uche");
  }
  function putSet2(w, withKemi) {
    if (!cast) return;
    cast.toLab("tobi"); cast.toLab("uche"); cast.toLab("ayo");
    if (withKemi) cast.toLab("kemi"); else cast.toYard("kemi");
  }

  var beats = [
    {
      caption: "Bodija Soap Works, Ibadan. Mama Sade lifts her sack stamped 'PURE'.",
      shot: FALLBACK.sack, instant: true, hold: 6, who: "sade",
      text: "If the bag says pure, why is my soap so soft?",
      run: function (w) {
        putSet1(w);
        go(w, "sack", true);
        if (w.people.sade) w.people.sade.set("think");
        if (yard && yard.liftSack && w.people.sade) yard.liftSack(w.people.sade);
      }
    },
    {
      caption: "School chemistry laboratory. Mr Ayo weighs 2.00 g of pellets and makes up 250 cm³.",
      shot: FALLBACK.bench, hold: 6.5, who: "ayo",
      text: "We will measure how much of this is really caustic soda.",
      run: function (w) {
        if (yard && yard.putSack) yard.putSack();
        putSet2(w, false);
        go(w, "bench");
        if (w.people.ayo) w.people.ayo.set("talk");
        if (w.people.tobi) w.people.tobi.set("idle");
        if (w.people.uche) w.people.uche.set("idle");
        if (lab && lab.setBalance) lab.setBalance("2.00 g");
        if (lab && lab.fillVflask) lab.fillVflask(1);
      }
    },
    {
      caption: "Tobi pipettes 25.0 cm³ into a flask and titrates with 0.200 mol dm⁻³ HCl.",
      shot: FALLBACK.burette, hold: 6, who: "tobi",
      text: "It took twenty-two point five.",
      run: function (w) {
        putSet2(w, false);
        go(w, "burette");
        if (w.people.tobi) w.people.tobi.set("point");
        if (w.people.ayo) w.people.ayo.set("idle");
        if (lab && lab.runTitre) lab.runTitre(22.50);
      }
    },
    {
      caption: "Uche sees 22.50 cm³ and thinks the sack is full of strong caustic soda.",
      shot: FALLBACK.board, hold: 6.5, who: "uche",
      text: "Twenty-two point five of acid! So the sack is full of strong caustic soda! — Mr Ayo: Do not stop at the titre. The titre is a volume. Turn it into grams.",
      run: function (w) {
        putSet2(w, false);
        go(w, "board");
        if (w.people.uche) w.people.uche.set("cheer");
        if (w.people.ayo) w.people.ayo.set("point");
        if (lab && lab.setBoard) lab.setBoard(["2.00 g -> 250 cm3", "Titre = 22.50 cm3", "Turn volume into grams"]);
      }
    },
    {
      caption: "Mama Kemi walks into the lab carrying her vinegar bottle.",
      shot: FALLBACK.bench, hold: 6.5, who: "kemi",
      text: "Mine is sour water for my ogi. Can you tell how strong mine is? — Mr Ayo: Yes. But first dilute it tenfold, because it is too strong to titrate as it is.",
      run: function (w) {
        putSet2(w, true);
        go(w, "bench");
        if (w.people.kemi) w.people.kemi.set("talk");
        if (w.people.ayo) w.people.ayo.set("talk");
      }
    },
    {
      caption: "Mr Ayo explains how to undo the tenfold dilution.",
      shot: FALLBACK.board, hold: 6.5, who: "ayo",
      text: "Your vinegar was diluted from 10.0 cm³ to 100 cm³, so the liquid we titrate is ten times weaker than the bottle. Multiply back by ten.",
      run: function (w) {
        putSet2(w, true);
        go(w, "board");
        if (w.people.ayo) w.people.ayo.set("point");
        if (w.people.kemi) w.people.kemi.set("think");
        if (lab && lab.setBoard) lab.setBoard(["10.0 -> 100 cm3 (x10)", "Diluted: 0.0800 mol dm-3", "Original: 0.800 mol dm-3"]);
      }
    }
  ];

  window.StoryStage.wire("story-stage", "story", beats, {
    names: {
      sade: "Mama Sade", ngozi: "Mama Sade",
      kemi: "Mama Kemi", cust2: "Mama Kemi",
      tobi: "Tobi", uche: "Uche",
      ayo: "Mr Ayo", amaka: "Mr Ayo"
    },
    setup: function (api) {
      var S = window.StoryStage, P = api.props;
      if (window.SoapWorksProps) {
        try {
          yard = SoapWorksProps.dressYard(api);
          lab = SoapWorksProps.dressLab(api);
          cast = SoapWorksProps.cast(api, yard, lab, { start: "yard" });
        } catch (e) { yard = null; lab = null; cast = null; }
      }
      if (!yard && P.mSign) {
        var ms = S.sign("MAMA SADE · BODIJA SOAP WORKS", "rgba(180,83,9,0.95)", "#fff", 0.5);
        ms.position.copy(P.mSign.position); P.market.remove(P.mSign); P.market.add(ms); P.mSign = ms;
      }
      if (!lab && P.lSign) {
        var ls = S.sign("SCHOOL CHEMISTRY LABORATORY", "rgba(31,53,80,0.95)", "#fff", 0.42);
        ls.position.copy(P.lSign.position); P.lab.remove(P.lSign); P.lab.add(ls); P.lSign = ls;
      }
    },
    onTick: function (api, dt, t) {
      if (yard && yard.update) yard.update(dt, t);
      if (lab && lab.update) lab.update(dt, t);
    }
  });
})();
