// Demo for kit "titration": exercises all 6 scenes, states, and camera close-ups for 3-screen QA.
// Build: node .agents/skills/explainer-video/scripts/build.cjs kits/video/titration/demo.plan.cjs
// QA:    node .agents/skills/explainer-video/scripts/qa.cjs kits/video/titration/demo.html
module.exports = {
  meta: {
    title: "Titration kit demo",
    subtitle: "Mole · Standard solution · Dilution · Titre · Ratio · Scale-up",
    subject: "Chemistry",
    level: "QA",
    theme: "classic",
  },
  roles: {
    m: "orange",
    n: "gold",
    V: "sky",
    C: "green",
    p: "purple",
    F: "red",
    acid: "red",
    base: "blue",
    ratio: "amber",
  },
  checks: [["demo has no numbers", 1, 1]],
  chapters: [
    {
      title: "Mole analogy",
      cues: [
        {
          say: "One crate holds thirty eggs, just as one mole counts particles.",
          ops: [
            { clear: "Scene 1 · mole" },
            {
              panel: "titration",
              s: {
                scene: "mole", solid: "naoh", labels: 1, eggs: 1, heap: 0.7,
                lcd: "4.00 g", zoomIn: 1, zoomLabel: "6.02 × 10²²",
                tagL: "1 mol = 6.02 × 10²³", tagR: "0.100 mol = 4.00 g", focus: null,
              },
              fresh: 1,
            },
            { write: "a", tex: "1\\text{ mol} = 6.02 \\times 10^{23}" },
          ],
        },
        {
          say: "Close up on the crate, the balance, and the particle bubble.",
          ops: [
            { camera: "kit", focus: "crate" },
            { panel: "titration", s: { focus: "bubble" } },
            { camera: "kit", focus: "bubble" },
            { camera: "kit", focus: "moleBalance" },
            { camera: "wide", focus: null },
          ],
        },
      ],
    },
    {
      title: "Standard solution",
      cues: [
        {
          say: "Weigh anhydrous sodium carbonate, dissolve, transfer, rinse, and make up to the mark.",
          ops: [
            { clear: "Scene 2 · volumetric" },
            {
              panel: "titration",
              s: {
                scene: "volumetric", solid: "na2co3", labels: 1, step: 2, mass: "5.30 g",
                rinse: 1, residue: 0, warm: 0, level: 0, tagFault: "", meniscus: 0, eye: 0,
                creep: 0, creepTo: "4.06 g", readout: 0, readoutN: "n = 0.0500 mol", readoutC: "C = 0.200 mol dm⁻³", focus: "boat",
              },
            },
            { camera: "kit", focus: "balance" },
            { panel: "titration", s: { step: 3, focus: "beaker" } },
            { camera: "kit", focus: "beaker" },
            { panel: "titration", s: { step: 5, focus: "funnel" } },
            { camera: "kit", focus: "funnel" },
          ],
        },
        {
          say: "Use a dropper to bring the bottom of the meniscus to the mark at eye level, then invert ten times.",
          ops: [
            { camera: "wide" },
            { panel: "titration", s: { step: 7, meniscus: 1, eye: 0, focus: "meniscus" } },
            { camera: "kit", focus: "meniscus" },
            { panel: "titration", s: { step: 8, meniscus: 0, readout: 1, focus: "flask" } },
            { camera: "kit", focus: "neck" },
            { camera: "kit", focus: "flask" },
            { camera: "wide", focus: null },
          ],
        },
      ],
    },
    {
      title: "Dilution",
      cues: [
        {
          say: "Twenty-five cubic centimetres diluted to two hundred and fifty spreads the same forty particles ten times sparser.",
          ops: [
            { clear: "Scene 3 · dilute" },
            {
              panel: "titration",
              s: {
                scene: "dilute", labels: 1, stage: 1, total: 1,
                perLeft: "10 per cm³", perRight: "1 per cm³",
                labelL: "0.400 mol dm⁻³", labelR: "0.0400 mol dm⁻³",
                vol: "25.0 cm³ → 250 cm³", focus: "pipette",
              },
            },
            { camera: "kit", focus: "pipette" },
            { panel: "titration", s: { stage: 3, focus: "windows" } },
            { camera: "kit", focus: "stock" },
            { camera: "kit", focus: "windows" },
            { camera: "wide", focus: null },
          ],
        },
      ],
    },
    {
      title: "Titre & indicator",
      cues: [
        {
          say: "The burette delivers twenty point zero zero cubic centimetres to reach the methyl orange end-point.",
          ops: [
            { clear: "Scene 4 · titre" },
            {
              panel: "titration",
              s: {
                scene: "titre", labels: 1, initial: 0, final: 20, flow: 1,
                indicator: "mo", endpoint: 1, overshoot: 0,
                acidConc: "0.100 mol dm⁻³", aliquot: "25.0 cm³", strength: "0.0800 mol dm⁻³",
                bracket: 1, titreLabel: "titre 20.00 cm³", focus: "burette",
              },
            },
            { camera: "kit", focus: "burette" },
            { camera: "kit", focus: "tap" },
            { camera: "wide", focus: null },
          ],
        },
      ],
    },
    {
      title: "Mole ratio",
      cues: [
        {
          say: "Sulphuric acid reacts in a one to two ratio with sodium hydroxide; excess acid is left over.",
          ops: [
            { clear: "Scene 5 · ratio" },
            {
              panel: "titration",
              s: {
                scene: "ratio", pair: "h2so4-naoh", base: 4, acid: 3, react: 1,
                eq: 1, chip: 1, wrongRatio: 1, counters: 1,
                nA: "nₐ = 0.00200 mol", nB: "n_b = 0.00400 mol", leftover: 1, focus: "particles",
              },
            },
            { camera: "kit", focus: "eq" },
            { camera: "kit", focus: "particles" },
            { camera: "kit", focus: "counters" },
            { camera: "kit", focus: "leftover" },
            { camera: "wide", focus: null },
          ],
        },
      ],
    },
    {
      title: "Scale-up & purity",
      cues: [
        {
          say: "Each twenty-five cubic centimetre portion has the same density as the flask, giving ninety percent purity.",
          ops: [
            { clear: "Scene 6 · scaleup" },
            {
              panel: "titration",
              s: {
                scene: "scaleup", labels: 1, sample: "sack", sackTag: 1, sackDoubt: 1, sampleTag: "",
                lcd: "2.00 g", flaskV: 250, step: 3, pct: 90, window: 1,
                perFlask: "9 per cm³", perPortion: "9 per cm³",
                titrant: "HCl 0.200 mol dm⁻³", titre: 22.5, reading: "22.50 cm³",
                ind: "mo", end: 1, portions: 10, factor: "× 10",
                bar: 1, barA: "NaOH 90.0 %", barB: "other 10.0 %",
                dilute: 0, dilTag: "10.0 cm³ → 100 cm³", dilFactor: "× 10.0", trap: 0, focus: "volFlask",
              },
            },
            { camera: "kit", focus: "sack" },
            { camera: "kit", focus: "volFlask" },
            { camera: "kit", focus: "bar" },
            { panel: "titration", s: { sample: "vinegar", sampleTag: "vinegar", dilute: 1, flaskV: 100, ind: "pp", end: 1 } },
            { camera: "kit", focus: "dilution" },
            { camera: "wide", focus: null },
          ],
        },
      ],
    },
  ],
};
