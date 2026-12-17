/* Shared story runner for the qualitative-analysis unit. */
(function () {
  "use strict";
  window.StudyStory = {
    boot: function (cfg) {
      if (!window.StoryStage || typeof THREE === "undefined" || !cfg) return;
      var aliases = { zainab: "cust2", eze: "amaka", audu: "cust1", ngozi: "ngozi" };
      var beats = (cfg.beats || []).map(function (b) {
        return {
          caption: b.caption,
          who: aliases[b.who] || b.who,
          text: b.text,
          hold: b.hold || 6,
          shot: b.shot || (b.set === "lab" ? [[39.8, 2.4, 8.0], [40.0, 1.2, 0]] : [[0, 2.4, 8.0], [0, 1.2, 0]]),
          run: function (w) {
            var set = b.set === "lab" ? "lab" : "market";
            var grp = set === "lab" ? w.props.lab : w.props.market;
            var positions = set === "lab"
              ? { zainab: [-1.0, 0, -1.3], eze: [-1.9, 0, -1.4], audu: [0.6, 0, -0.9], chidi: [1.2, 0, -0.8], ngozi: [2.0, 0, -1.2] }
              : { zainab: [-1.1, 0, 1.6], eze: [2.1, 0, 1.1], audu: [0.1, 0, -0.7], chidi: [0.9, 0, 1.7], ngozi: [1.7, 0, -0.8] };
            ["zainab", "eze", "audu", "chidi", "ngozi"].forEach(function (k) {
              var p = w.people[k];
              if (!p) return;
              if (p.parent !== grp) grp.add(p);
              p.position.set(positions[k][0], positions[k][1], positions[k][2]);
              p.rotation.y = k === "audu" ? 0 : Math.PI * 0.1;
              if (p.set) p.set(b.who === k ? "talk" : "idle");
            });
            if (set === "market") {
              var mSign = w.sign("MALLAM AUDU · SACHET WATER", "rgba(0,120,80,0.95)", "#fff", 0.5);
              mSign.position.set(0, 3.4, -1.6);
              if (w.props.mSign) w.props.market.remove(w.props.mSign);
              w.props.market.add(mSign); w.props.mSign = mSign;
            } else {
              var lSign = w.sign("SCHOOL CHEMISTRY LABORATORY", "rgba(30,90,160,0.95)", "#fff", 0.45);
              lSign.position.set(-1.5, 3.3, -3.05);
              if (w.props.lSign) w.props.lab.remove(w.props.lSign);
              w.props.lab.add(lSign); w.props.lSign = lSign;
            }
          }
        };
      });
      StoryStage.wire("story-stage", "story", beats, {
        names: { cust2: "Zainab", amaka: "Mr Eze", cust1: "Mallam Audu", ngozi: "Mama Ngozi", chidi: "Chidi" },
        setup: function (api) {
          if (window.SachetFactoryProps) {
            if (SachetFactoryProps.dressFactory) api.props.factoryWorld = SachetFactoryProps.dressFactory(api);
            if (SachetFactoryProps.dressLab) api.props.labWorld = SachetFactoryProps.dressLab(api);
          }
          var chidi = StoryStage.person({ skin: "#8d5524", outfit: "#2b6cb0", pants: "#1c2433", hair: "short" });
          chidi.position.set(0.9, 0, 1.7);
          api.props.market.add(chidi);
          api.people.chidi = chidi;
          api.people.zainab = api.people.cust2;
          api.people.eze = api.people.amaka;
          api.people.audu = api.people.cust1;
        }
      });
    }
  };
})();
