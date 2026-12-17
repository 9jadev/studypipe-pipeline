/* Lesson 01 · 3D story beats (window.StudyScenes.story).
   Set 1 = Mama Sade's soap yard at Bodija, Ibadan (+ Mama Kemi's stall)
   Set 2 = School chemistry laboratory
   Uses SoapWorksProps.dressYard, dressLab, and cast(api, yard, lab) when available. */
(function () {
  "use strict";
  if (!window.StoryStage || typeof THREE === "undefined") return;

  var yard = null, lab = null, cast = null;

  function toSet(where, w) {
    if (cast) {
      if (where === "lab") {
        cast.toLab("tobi");
        cast.toLab("uche");
      } else {
        cast.toYard("tobi");
        cast.toYard("uche");
      }
      return;
    }
    var grp = where === "lab" ? w.props.lab : w.props.market;
    if (w.people.tobi && grp) grp.add(w.people.tobi);
    if (w.people.uche && grp) grp.add(w.people.uche);
  }

  function shot(w, key, fallback) {
    var s = (yard && yard.shots && yard.shots[key]) || (lab && lab.shots && lab.shots[key]) || fallback;
    w.shot(s[0], s[1], true);
  }

  var beats = [
    {
      caption: "Mama Sade's soap yard, Bodija, Ibadan.",
      hold: 6, who: "sade",
      text: "Look at this, Tobi. Greasy, no foam. The caustic soda must be lying to me.",
      run: function (w) {
        toSet("yard", w);
        shot(w, "yard", [[0, 2.4, 8.0], [0, 1.0, 0]]);
        if (yard && yard.setSoap) yard.setSoap("soft");
        if (w.people.sade) w.people.sade.set("sad");
        if (w.people.tobi) w.people.tobi.set("think");
      }
    },
    {
      caption: "Three unlabelled bottles stand on the bench.",
      hold: 6, who: "tobi",
      text: "Which of these is which? Nobody wrote anything on them.",
      run: function (w) {
        toSet("yard", w);
        shot(w, "jerrycan", [[0.6, 1.7, 3.6], [0, 1.0, 0]]);
        if (w.people.tobi) w.people.tobi.set("point");
        if (w.people.sade) w.people.sade.set("idle");
      }
    },
    {
      caption: "Next door at Mama Kemi's ogi stall.",
      hold: 5.5, who: "kemi",
      text: "Mine is only sour water, for my ogi. It is strong enough.",
      run: function (w) {
        toSet("yard", w);
        shot(w, "stall", [[3.2, 1.9, 4.4], [2.4, 1.1, 0]]);
        if (w.people.kemi) w.people.kemi.set("talk");
      }
    },
    {
      caption: "Uche reaches for a bottle, but Mr Ayo steps in.",
      hold: 6.5, who: "uche",
      text: "Easy. Taste a drop on your tongue — Wait! Mr Ayo: Never taste a chemical. We let colour talk for us.",
      run: function (w) {
        toSet("yard", w);
        shot(w, "yardWide", [[1.4, 2.4, 8.2], [0.6, 1.1, 0]]);
        if (w.people.uche) w.people.uche.set("point");
        if (w.people.tobi) w.people.tobi.set("think");
      }
    },
    {
      caption: "In the school chemistry laboratory.",
      hold: 6.5, who: "ayo",
      text: "An indicator is a dye that wears a different coat in acid and in alkali.",
      run: function (w) {
        toSet("lab", w);
        shot(w, "tubes", [[39.8, 1.7, 1.8], [40.0, 1.1, -1.5]]);
        if (lab && lab.setTubes) lab.setTubes("tested");
        if (w.people.ayo) w.people.ayo.set("point");
        if (w.people.tobi) w.people.tobi.set("think");
        if (w.people.uche) w.people.uche.set("idle");
      }
    },
    {
      caption: "Mr Ayo points to the bench.",
      hold: 6.5, who: "ayo",
      text: "Today we sort the bottles by what the dyes say. But remember: a colour tells us acid or alkali, not how strong. That comes later.",
      run: function (w) {
        toSet("lab", w);
        shot(w, "bench", [[40.2, 2.0, 3.6], [40.0, 1.1, -1.4]]);
        if (w.people.ayo) w.people.ayo.set("talk");
        if (w.people.tobi) w.people.tobi.set("idle");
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
      if (api.props.market && StoryStage.sign) {
        var mSign = StoryStage.sign("MAMA SADE · BODIJA SOAP WORKS", "rgba(181,101,29,0.95)", "#fff", 0.45);
        if (api.props.mSign) { mSign.position.copy(api.props.mSign.position); api.props.market.remove(api.props.mSign); }
        api.props.market.add(mSign);
      }
      if (api.props.lab && StoryStage.sign) {
        var lSign = StoryStage.sign("SCHOOL CHEMISTRY LABORATORY", "rgba(59,108,246,0.95)", "#fff", 0.42);
        if (api.props.lSign) { lSign.position.copy(api.props.lSign.position); api.props.lab.remove(api.props.lSign); }
        api.props.lab.add(lSign);
      }
      if (window.SoapWorksProps) {
        yard = SoapWorksProps.dressYard(api, {});
        lab = SoapWorksProps.dressLab(api, {});
        cast = SoapWorksProps.cast(api, yard, lab);
      }
    },
    onTick: function (api, dt, t) {
      if (yard && yard.update) yard.update(dt, t);
      if (lab && lab.update) lab.update(dt, t);
    }
  });
})();
