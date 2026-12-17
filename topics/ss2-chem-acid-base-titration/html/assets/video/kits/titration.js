/* =========================================================
   StudyPipe explainer-video kit · titration
   Six scenes in one kit (state `scene`, cross-fades):
   - 'mole': egg-crate analogy (30 eggs) beside top-pan balance + weighing boat + zoom particle bubble
   - 'volumetric': 250 cm³ standard solution bench (steps 0–8), tare, dissolve, transfer, rinse, dropper to mark,
                   10× invert, warm/cooled, meniscus + parallax eye inset, NaOH creep, readout
   - 'dilute': 25.0 cm³ → 250 cm³ dilution (stages 0–3), 10:1 particle density in 1 cm³ windows, total particles pill
   - 'titre': WAEC 50 cm³ burette over conical flask on white tile, falling drops, MO/PP indicator, titre bracket
   - 'ratio': particle stoichiometry (1:1 HCl/NaOH, 1:2 H₂SO₄/NaOH, 2:1 HCl/Na₂CO₃), live counters, leftover glow
   - 'scaleup': purity/mixture/vinegar bench, volumetric flask with portions, same-density pipette, burette + conical
                flask, carbonate trap, purity bar
   Contract: .agents/skills/explainer-video/references/adding-a-kit.md · every frame is a pure function of (t, P).
   ========================================================= */
(window.VIDEO_KITS = window.VIDEO_KITS || {})["titration"] = {
  title: "Titration and volumetric analysis: mole, standard solution, dilution, titre, mole ratio, scale-up",
  states: {
    scene: "'mole' | 'volumetric' | 'dilute' | 'titre' | 'ratio' | 'scaleup'",
    solid: "'na2co3' | 'naoh' (mole, volumetric)",
    labels: "0/1: apparatus labels in the active scene",
    focus: "part name for dashed pulsing ring, or null",
    // mole
    eggs: "mole, 0–1: fills the 30-egg crate egg by egg",
    heap: "mole, 0–1: size of solid heap in the weighing boat",
    lcd: "mole/scaleup: balance LCD string (e.g. '4.00 g')",
    zoomIn: "mole, 0/1: circular particle magnifier bubble over the heap",
    zoomLabel: "mole: caption under the particle bubble",
    tagL: "mole: top tag over the egg crate",
    tagR: "mole: top tag over the balance",
    // volumetric
    step: "volumetric 0–8 · scaleup 0–3: animated preparation step",
    mass: "volumetric: target balance LCD string (e.g. '5.30 g')",
    rinse: "volumetric, 0/1: rinse boat/beaker/rod/funnel into flask at step 5",
    residue: "volumetric, 0/1: grains left in unrinsed boat",
    warm: "volumetric, 0/1: warm glow and rising heat shimmer",
    level: "volumetric: cm³ relative to mark (0 = on mark, e.g. +2 or -10)",
    tagFault: "volumetric: fault tag string near neck ('' hides)",
    meniscus: "volumetric, 0/1: magnifier inset on flask neck",
    eye: "volumetric: -1 (below) | 0 (level, ✓) | +1 (above)",
    creep: "volumetric, 0/1: NaOH pellets absorb H₂O/CO₂ and LCD drifts",
    creepTo: "volumetric: drifted LCD string when creep is 1",
    readout: "volumetric, 0/1: show n and C pill under flask",
    readoutN: "volumetric: moles string (e.g. 'n = 0.0500 mol')",
    readoutC: "volumetric: concentration string (e.g. 'C = 0.200 mol dm⁻³')",
    // dilute
    stage: "dilute, 0–3: 0 both · 1 pipette 25 cm³ · 2 dilute to mark · 3 1 cm³ windows",
    total: "dilute, 0/1: show total-particles pills",
    perLeft: "dilute: left window count string (e.g. '10 per cm³')",
    perRight: "dilute: right window count string (e.g. '1 per cm³')",
    labelL: "dilute: left flask label",
    labelR: "dilute: right flask label",
    vol: "dilute: top volume-transfer tag (e.g. '25.0 cm³ → 250 cm³')",
    // titre
    initial: "titre: initial burette reading in cm³ (0–50)",
    final: "titre: final burette reading in cm³ (0–50)",
    flow: "titre, 0–1: progress of burette run from initial to final",
    indicator: "titre: 'mo' (methyl orange) | 'pp' (phenolphthalein)",
    endpoint: "titre, 0/1: end-point colour",
    overshoot: "titre, 0/1: overshot past end-point",
    acidConc: "titre: acid bottle concentration string",
    aliquot: "titre: flask aliquot string (e.g. '25.0 cm³')",
    strength: "titre: flask concentration string (e.g. '0.0800 mol dm⁻³')",
    bracket: "titre, 0/1: show titre bracket on burette",
    titreLabel: "titre: bracket label (e.g. 'titre 20.00 cm³')",
    // ratio
    pair: "ratio: 'hcl-naoh' | 'h2so4-naoh' | 'hcl-na2co3'",
    base: "ratio, 0–8: number of base particles in flask",
    acid: "ratio, 0–10: number of acid particles added",
    react: "ratio, 0–1: pairing and neutralisation progress",
    eq: "ratio, 0/1: equation banner",
    chip: "ratio, 0/1: ratio chip beside banner",
    wrongRatio: "ratio, 0/1: cross out CₐVₐ = C_bV_b when pair is not 1:1",
    counters: "ratio, 0/1: live computed counters under flask",
    nA: "ratio: optional acid moles string ('' hides)",
    nB: "ratio: optional base moles string ('' hides)",
    leftover: "ratio, 0/1: highlight unreacted acid particles",
    // scaleup
    sample: "scaleup: 'sack' | 'mixture' | 'vinegar'",
    sackTag: "scaleup, 0/1: PURE stamp on sack",
    sackDoubt: "scaleup, 0/1: '?' beside PURE stamp",
    sampleTag: "scaleup: bottle/sample tag string",
    flaskV: "scaleup: 250 | 500 | 100",
    pct: "scaleup, 0–100: active share of dots and purity-bar fill",
    window: "scaleup, 0/1: same-density windows on flask and pipette",
    perFlask: "scaleup: flask window count string",
    perPortion: "scaleup: pipette window count string",
    titrant: "scaleup: burette titrant string",
    titre: "scaleup, 0–50: burette reading in cm³",
    reading: "scaleup: burette reading pill string",
    ind: "scaleup: 'mo' | 'pp'",
    end: "scaleup, 0/1: end-point colour in conical flask",
    portions: "scaleup: 0 = off, N = ruled slices in volumetric flask",
    factor: "scaleup: factor pill string (e.g. '× 10')",
    bar: "scaleup, 0/1: purity bar under bench",
    barA: "scaleup: active bar label",
    barB: "scaleup: other/inert bar label",
    dilute: "scaleup, 0/1: vinegar 10.0 → 100 cm³ dilution",
    dilTag: "scaleup: dilution tag string",
    dilFactor: "scaleup: dilution factor string",
    trap: "scaleup, 0/1: carbonate impurity illustration",
  },
  focus: {
    // mole
    crate: [10, 40, 198, 326],
    moleBalance: [212, 60, 200, 310],
    bubble: [244, 52, 144, 152],
    // volumetric + shared
    balance: [4, 150, 140, 200],
    beaker: [132, 180, 96, 170],
    funnel: [232, 86, 88, 108],
    neck: [234, 114, 86, 118],
    meniscus: [256, 48, 154, 134],
    boat: [42, 224, 96, 76],
    dropper: [340, 92, 74, 232],
    flask: [210, 105, 180, 265],
    // dilute
    pipette: [136, 46, 154, 240],
    stock: [26, 98, 150, 272],
    windows: [36, 178, 348, 152],
    // titre
    burette: [155, 18, 235, 240],
    tap: [216, 208, 72, 92],
    // ratio
    eq: [8, 10, 404, 86],
    particles: [76, 88, 268, 244],
    counters: [18, 324, 384, 92],
    leftover: [96, 140, 228, 178],
    // scaleup
    sack: [4, 176, 114, 148],
    volFlask: [116, 102, 122, 228],
    bar: [10, 336, 400, 76],
    dilution: [120, 90, 168, 232],
  },
  create(svg, api) {
    const { el, tx, mixN, lerp, ease, seg, clamp, frac, PAL, C, COLOR } = api;

    const role = (k, fb) => { const c = COLOR(k); return !c || c === k ? fb : c; };
    const cM = role("m", PAL.orange);
    const cN = role("n", PAL.gold);
    const cV = role("V", PAL.sky);
    const cC = role("C", PAL.green);
    const cP = role("p", PAL.purple);
    const cF = role("F", PAL.red);
    const cAcid = role("acid", PAL.red);
    const cBase = role("base", "#3b82f6");
    const cRatio = role("ratio", PAL.amber);

    const INK = "#0e1319", HALO = "#141a22", CARD = "#1b222d", WALL = (C && C.wire) || "#c9d6cf", DIM = (C && C.dim) || "#8fa09a";
    const GLASS = "rgba(255,255,255,0.06)", GLASS_HI = "rgba(255,255,255,0.22)";
    const WATER_TINT = "rgba(126,200,255,0.16)";
    const n1 = v => Math.round(v * 10) / 10;
    const str = (S, k, d = "") => (S && S[k] != null ? String(S[k]) : d);
    const num = (S, k, d = 0) => (S && S[k] != null && S[k] !== "" && !isNaN(+S[k]) ? +S[k] : d);

    // Seeded PRNG (pure, deterministic)
    const makeRng = (seed) => {
      let a = seed;
      return () => { a = (a * 9301 + 49297) % 233280; return a / 233280; };
    };

    const lab = (s, x, y, size, fill, parent, anchor = "middle", w = 700) => {
      const e = tx(s, x, y, Math.max(12, size), fill, parent, anchor, w);
      e.setAttribute("stroke", HALO);
      e.setAttribute("stroke-width", 4);
      e.setAttribute("paint-order", "stroke");
      e.setAttribute("stroke-linejoin", "round");
      return e;
    };

    const pill = (x, y, w, h, fill, stroke, parent, rx = 8) =>
      el("rect", { x: n1(x - w / 2), y: n1(y - h / 2), width: w, height: h, rx, fill, stroke, "stroke-width": 1.6 }, parent);

    const hex = h => { const s = String(h).replace("#", ""); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) || 0); };
    const rgba = (h, a) => { const [r, g, b] = hex(h); return `rgba(${r},${g},${b},${a})`; };

    // Reusable top-pan balance builder
    function makeBalance(parent, x, y, w, h, lcdColor) {
      const g = el("g", {}, parent);
      const panW = w * 0.72, panX = x + (w - panW) / 2;
      el("rect", { x: n1(panX), y: n1(y - 6), width: n1(panW), height: 6, rx: 2, fill: "#b8c4cc" }, g);
      el("rect", { x: n1(x + w * 0.42), y: n1(y), width: n1(w * 0.16), height: 5, fill: "#7a8793" }, g);
      el("path", {
        d: `M${n1(x + 4)} ${n1(y + 5)} H${n1(x + w - 4)} L${n1(x + w)} ${n1(y + h)} H${n1(x)} Z`,
        fill: "#26303d", stroke: "#5c6675", "stroke-width": 2, "stroke-linejoin": "round",
      }, g);
      const sw = w * 0.72, sh = Math.max(18, h * 0.42);
      const sx = x + (w - sw) / 2, sy = y + h * 0.34;
      el("rect", { x: n1(sx), y: n1(sy), width: n1(sw), height: n1(sh), rx: 4, fill: "#0d141b", stroke: "#485463", "stroke-width": 1.4 }, g);
      const lcdText = tx("0.00 g", n1(x + w / 2), n1(sy + sh * 0.68), Math.max(12, Math.min(15, sh * 0.56)), lcdColor, g, "middle", 800);
      return { g, lcdText, panY: y - 6, cx: x + w / 2 };
    }

    // Reusable volumetric flask outline (returns group, clipId, and geometry)
    let clipCounter = 0;
    const defs = el("defs", {}, svg);
    function makeVolFlask(parent, cx, bulbY, bulbR, neckTopY, neckW, markY, labelStr) {
      const g = el("g", {}, parent);
      const nw = neckW / 2;
      const joinY = bulbY - Math.sqrt(Math.max(1, bulbR * bulbR - nw * nw));
      const d = `M${n1(cx - nw)} ${n1(neckTopY)} V${n1(joinY)} A${bulbR} ${bulbR} 0 1 0 ${n1(cx + nw)} ${n1(joinY)} V${n1(neckTopY)} Z`;
      const cid = `vf-clip-${++clipCounter}`;
      const cp = el("clipPath", { id: cid }, defs);
      el("path", { d }, cp);
      const liqG = el("g", { "clip-path": `url(#${cid})` }, g);
      const outline = el("path", { d, fill: GLASS, stroke: WALL, "stroke-width": 2.4, "stroke-linejoin": "round" }, g);
      // Lip
      el("line", { x1: n1(cx - nw - 3), y1: n1(neckTopY), x2: n1(cx + nw + 3), y2: n1(neckTopY), stroke: WALL, "stroke-width": 2.8, "stroke-linecap": "round" }, g);
      // Glass highlight
      el("path", { d: `M${n1(cx - bulbR * 0.66)} ${n1(bulbY - bulbR * 0.25)} A${n1(bulbR * 0.72)} ${n1(bulbR * 0.72)} 0 0 0 ${n1(cx - bulbR * 0.35)} ${n1(bulbY + bulbR * 0.58)}`, fill: "none", stroke: GLASS_HI, "stroke-width": 2.4, "stroke-linecap": "round" }, g);
      // Etched ring mark
      el("line", { x1: n1(cx - nw - 2), y1: n1(markY), x2: n1(cx + nw + 2), y2: n1(markY), stroke: cV, "stroke-width": 2.2 }, g);
      const volTxt = labelStr ? tx(labelStr, cx, bulbY + bulbR * 0.35, 12, DIM, g, "middle", 700) : null;
      return { g, liqG, outline, volTxt, cx, bulbY, bulbR, neckTopY, nw, markY, bottomY: bulbY + bulbR };
    }

    // Reusable conical flask + white tile
    function makeConicalFlask(parent, cx, topY, botY, topW, botW) {
      const g = el("g", {}, parent);
      const tw = topW / 2, bw = botW / 2;
      const neckH = (botY - topY) * 0.28;
      const shoulderY = topY + neckH;
      const d = `M${n1(cx - tw)} ${n1(topY)} V${n1(shoulderY)} L${n1(cx - bw)} ${n1(botY - 8)} Q${n1(cx - bw)} ${n1(botY)} ${n1(cx - bw + 8)} ${n1(botY)} H${n1(cx + bw - 8)} Q${n1(cx + bw)} ${n1(botY)} ${n1(cx + bw)} ${n1(botY - 8)} L${n1(cx + tw)} ${n1(shoulderY)} V${n1(topY)} Z`;
      const cid = `cf-clip-${++clipCounter}`;
      const cp = el("clipPath", { id: cid }, defs);
      el("path", { d }, cp);
      const liqG = el("g", { "clip-path": `url(#${cid})` }, g);
      const tile = el("rect", { x: n1(cx - bw - 12), y: n1(botY + 1), width: n1(botW + 24), height: 9, rx: 3, fill: "#e6ecf0", stroke: "#9aa8b2", "stroke-width": 1.2 }, g);
      const outline = el("path", { d, fill: GLASS, stroke: WALL, "stroke-width": 2.4, "stroke-linejoin": "round" }, g);
      el("line", { x1: n1(cx - tw - 3), y1: n1(topY), x2: n1(cx + tw + 3), y2: n1(topY), stroke: WALL, "stroke-width": 2.6, "stroke-linecap": "round" }, g);
      return { g, liqG, tile, outline, cx, topY, botY, tw, bw };
    }

    // Scene groups
    const scenes = {
      mole: el("g", {}, svg),
      volumetric: el("g", {}, svg),
      dilute: el("g", {}, svg),
      titre: el("g", {}, svg),
      ratio: el("g", {}, svg),
      scaleup: el("g", {}, svg),
    };

    // =========================================================================
    // SCENE 1: MOLE
    // =========================================================================
    const M = scenes.mole;
    el("rect", { x: 10, y: 18, width: 194, height: 372, rx: 14, fill: CARD, stroke: "#313c4b", "stroke-width": 1.8 }, M);
    el("rect", { x: 214, y: 18, width: 196, height: 372, rx: 14, fill: CARD, stroke: "#313c4b", "stroke-width": 1.8 }, M);
    const mTagL = lab("", 107, 44, 13, cN, M, "middle", 800);
    const mTagR = lab("", 312, 44, 13, cM, M, "middle", 800);

    // Crate of 30 eggs (5 cols × 6 rows)
    el("rect", { x: 26, y: 84, width: 162, height: 198, rx: 10, fill: "#363b42", stroke: "#687280", "stroke-width": 2 }, M);
    const eggItems = [];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 5; c++) {
        const ex = 44 + c * 31.5, ey = 104 + r * 31.5;
        el("circle", { cx: ex, cy: ey, r: 12, fill: "#232830" }, M);
        const eg = el("g", {}, M);
        el("ellipse", { cx: ex, cy: ey, rx: 9.5, ry: 11.5, fill: "#e8c89b", stroke: "#b8905c", "stroke-width": 1.2 }, eg);
        el("ellipse", { cx: ex - 3, cy: ey - 4, rx: 2.5, ry: 3.5, fill: "rgba(255,255,255,0.45)" }, eg);
        eggItems.push(eg);
      }
    }
    tx("1 crate = 30 eggs", 107, 308, 13, PAL.cream, M, "middle", 700);
    const mLabCrate = lab("egg crate", 107, 366, 13, DIM, M, "middle", 700);

    // Right: top-pan balance + boat + heap + zoom bubble
    const mBal = makeBalance(M, 238, 256, 148, 72, cM);
    // Boat
    el("path", { d: "M272 238 L280 250 H344 L352 238 Z", fill: "#d7e0e6", stroke: "#8d9aa4", "stroke-width": 1.5 }, M);
    const mHeapG = el("g", {}, M);
    const mPowder = el("path", { d: "M284 238 Q312 212 340 238 Z", fill: "#f2f5f7", stroke: "#cfd8dc", "stroke-width": 1.2 }, mHeapG);
    const mPellets = el("g", {}, mHeapG);
    const pelPos = [[296,236],[306,236],[316,236],[326,236],[301,229],[311,229],[321,229],[306,222],[316,222],[311,216]];
    pelPos.forEach(([px, py]) => el("circle", { cx: px, cy: py, r: 4.5, fill: "#f4f7f9", stroke: "#bcc6ce", "stroke-width": 1 }, mPellets));

    const mBubbleG = el("g", {}, M);
    el("path", { d: "M278 134 L302 224 L322 224 L346 134 Z", fill: "rgba(255,224,138,0.08)", stroke: rgba(cN, 0.45), "stroke-width": 1.2, "stroke-dasharray": "4 4" }, mBubbleG);
    el("circle", { cx: 312, cy: 122, r: 42, fill: "#121820", stroke: cN, "stroke-width": 2.4 }, mBubbleG);
    const mRng = makeRng(101);
    for (let i = 0; i < 36; i++) {
      const ang = mRng() * Math.PI * 2, rad = Math.sqrt(mRng()) * 34;
      el("circle", { cx: n1(312 + Math.cos(ang) * rad), cy: n1(122 + Math.sin(ang) * rad), r: 2.8, fill: cN }, mBubbleG);
    }
    tx("not to scale", 312, 72, 12, DIM, mBubbleG, "middle", 600);
    const mZoomLab = lab("", 312, 184, 12, cN, mBubbleG, "middle", 700);
    const mLabBal = lab("top-pan balance", 312, 366, 13, DIM, M, "middle", 700);

    // =========================================================================
    // SCENE 2: VOLUMETRIC
    // =========================================================================
    const V = scenes.volumetric;
    el("line", { x1: 8, y1: 326, x2: 412, y2: 326, stroke: "#485463", "stroke-width": 3 }, V);

    // Stock bottle (leftmost)
    const vStockJar = el("g", {}, V);
    el("rect", { x: 10, y: 244, width: 34, height: 80, rx: 5, fill: GLASS, stroke: WALL, "stroke-width": 1.8 }, vStockJar);
    el("rect", { x: 14, y: 274, width: 26, height: 46, rx: 2, fill: "#e8eef2" }, vStockJar);
    const vStopperStock = el("rect", { x: 18, y: 230, width: 18, height: 14, rx: 3, fill: "#7a8896" }, vStockJar);
    const vStockTxt = tx("Na₂CO₃", 27, 264, 12, PAL.cream, vStockJar, "middle", 700);

    // Balance
    const vBal = makeBalance(V, 48, 272, 86, 54, cM);
    // Boat on balance (or tipping at step 3)
    const vBoatG = el("g", {}, V);
    el("path", { d: "M-22 -8 L-16 0 H16 L22 -8 Z", fill: "#d7e0e6", stroke: "#8d9aa4", "stroke-width": 1.4 }, vBoatG);
    const vBoatSolid = el("path", { d: "M-13 -8 Q0 -20 13 -8 Z", fill: "#f2f5f7" }, vBoatG);
    const vResidueG = el("g", {}, vBoatG);
    [[-6,-8],[0,-9],[5,-8],[-2,-10]].forEach(([rx, ry]) => el("circle", { cx: rx, cy: ry, r: 1.8, fill: "#ffffff" }, vResidueG));
    // Creep wet sheen + H2O / CO2 arrows
    const vCreepG = el("g", {}, V);
    el("ellipse", { cx: 91, cy: 256, rx: 14, ry: 4, fill: "rgba(126,200,255,0.45)" }, vCreepG);
    tx("H₂O", 74, 214, 12, cV, vCreepG, "middle", 700);
    tx("CO₂", 108, 214, 12, PAL.orange, vCreepG, "middle", 700);
    el("path", { d: "M76 220 L84 244 M106 220 L98 244", stroke: cV, "stroke-width": 1.8, "stroke-linecap": "round" }, vCreepG);
    pill(68, 36, 108, 24, CARD, PAL.amber, vCreepG, 8);
    tx("illustration", 68, 41, 12, PAL.amber, vCreepG, "middle", 700);

    // Spatula
    const vSpatula = el("g", {}, V);
    el("line", { x1: 0, y1: 0, x2: 34, y2: -24, stroke: "#b8c4cc", "stroke-width": 3, "stroke-linecap": "round" }, vSpatula);
    el("ellipse", { cx: -2, cy: 1, rx: 5, ry: 2.5, fill: "#e8eef2" }, vSpatula);

    // 250 cm³ Beaker + stirring rod
    const vBeakerX = 148, vBeakerW = 60, vBeakerTop = 234, vBeakerBot = 324;
    const vBeakG = el("g", {}, V);
    const vBeakLiq = el("rect", { x: vBeakerX + 2, y: 288, width: vBeakerW - 4, height: 34, rx: 2, fill: WATER_TINT }, vBeakG);
    const vBeakSolid = el("g", {}, vBeakG);
    [[-12,318],[-4,316],[4,319],[12,317],[-7,313],[6,314]].forEach(([dx, dy]) =>
      el("circle", { cx: vBeakerX + 30 + dx, cy: dy, r: 2.8, fill: "#f2f5f7" }, vBeakSolid));
    el("path", { d: `M${vBeakerX} ${vBeakerTop} V${vBeakerBot - 6} Q${vBeakerX} ${vBeakerBot} ${vBeakerX + 6} ${vBeakerBot} H${vBeakerX + vBeakerW - 6} Q${vBeakerX + vBeakerW} ${vBeakerBot} ${vBeakerX + vBeakerW} ${vBeakerBot - 6} V${vBeakerTop}`, fill: GLASS, stroke: WALL, "stroke-width": 2.2 }, vBeakG);
    const vRod = el("line", { x1: vBeakerX + 28, y1: 212, x2: vBeakerX + 34, y2: 318, stroke: "#cfe4f2", "stroke-width": 3, "stroke-linecap": "round" }, vBeakG);

    // Pour stream (step 4)
    const vPourStream = el("path", { d: "M212 214 Q256 176 276 124", fill: "none", stroke: "rgba(126,200,255,0.55)", "stroke-width": 3.5, "stroke-linecap": "round" }, V);

    // Volumetric flask (250 cm³)
    const vFlask = makeVolFlask(V, 276, 280, 44, 128, 22, 174, "250 cm³");
    const vLiqRect = el("rect", { x: 226, y: 326, width: 100, height: 220, fill: WATER_TINT }, vFlask.liqG);
    const vMeniscusCurve = el("path", { d: "M265 174 Q276 178 287 174", fill: "none", stroke: "#cfeaff", "stroke-width": 2 }, vFlask.liqG);

    // Particles in volumetric flask (for step 8 mixing)
    const vDotsRng = makeRng(202);
    const vDots = Array.from({ length: 24 }, () => ({
      e: el("circle", { r: 2.8, fill: cN }, vFlask.liqG),
      fx: (vDotsRng() - 0.5) * 68,
      by: 295 + vDotsRng() * 24,
      uy: 245 + vDotsRng() * 72,
    }));

    // Filter funnel + glass stopper
    const vFunnel = el("path", { d: "M256 102 L272 126 V148 H280 V126 L296 102 Z", fill: "rgba(255,255,255,0.12)", stroke: WALL, "stroke-width": 1.8, "stroke-linejoin": "round" }, V);
    const vStopper = el("path", { d: "M268 112 H284 L281 132 H271 Z", fill: "rgba(210,230,245,0.45)", stroke: WALL, "stroke-width": 1.6 }, V);

    // Wash bottle + dropper
    const vWashG = el("g", {}, V);
    el("rect", { x: 336, y: 246, width: 38, height: 78, rx: 8, fill: "rgba(126,200,255,0.16)", stroke: WALL, "stroke-width": 1.8 }, vWashG);
    el("rect", { x: 346, y: 234, width: 18, height: 12, rx: 2, fill: cV }, vWashG);
    el("path", { d: "M355 234 V218 Q355 212 342 208", fill: "none", stroke: WALL, "stroke-width": 2.4, "stroke-linecap": "round" }, vWashG);
    const vSquirt = el("path", { d: "M340 208 Q305 168 278 124", fill: "none", stroke: cV, "stroke-width": 2, "stroke-dasharray": "4 4" }, V);

    const vDropperG = el("g", {}, V);
    el("rect", { x: -4, y: -26, width: 8, height: 14, rx: 4, fill: PAL.red }, vDropperG);
    el("path", { d: "M-3 -12 L-1 14 H1 L3 -12 Z", fill: GLASS, stroke: WALL, "stroke-width": 1.4 }, vDropperG);
    const vDrop = el("circle", { cx: 276, cy: 136, r: 2.8, fill: cV }, V);

    // Warm glow + heat shimmer
    const vWarmG = el("g", {}, V);
    el("circle", { cx: 276, cy: 280, r: 48, fill: rgba(PAL.orange, 0.22) }, vWarmG);
    for (let i = 0; i < 3; i++) {
      el("path", { d: `M${256 + i * 20} 230 Q${251 + i * 20} 218 ${256 + i * 20} 206`, fill: "none", stroke: PAL.orange, "stroke-width": 2, "stroke-linecap": "round" }, vWarmG);
    }

    // Invert counter pill (step 8)
    const vInvertG = el("g", {}, V);
    pill(276, 68, 78, 24, CARD, cN, vInvertG, 8);
    const vInvertTxt = tx("1 / 10", 276, 73, 13, cN, vInvertG, "middle", 800);

    // Fault tag
    const vFaultG = el("g", {}, V);
    pill(180, 152, 132, 24, CARD, PAL.red, vFaultG, 8);
    const vFaultTxt = tx("", 180, 157, 12, PAL.red, vFaultG, "middle", 700);

    // Meniscus magnifier inset
    const vMenG = el("g", {}, V);
    el("line", { x1: 287, y1: 174, x2: 318, y2: 112, stroke: cV, "stroke-width": 1.5, "stroke-dasharray": "4 4" }, vMenG);
    el("rect", { x: 268, y: 54, width: 140, height: 112, rx: 14, fill: "#121820", stroke: cV, "stroke-width": 2.2 }, vMenG);
    // Magnified neck walls + mark
    el("rect", { x: 288, y: 74, width: 46, height: 78, fill: "none", stroke: WALL, "stroke-width": 2 }, vMenG);
    el("line", { x1: 282, y1: 112, x2: 340, y2: 112, stroke: cV, "stroke-width": 2 }, vMenG);
    el("path", { d: "M289 102 Q311 118 333 102 V151 H289 Z", fill: "rgba(126,200,255,0.28)" }, vMenG);
    el("path", { d: "M289 102 Q311 118 333 102", fill: "none", stroke: "#cfeaff", "stroke-width": 2.4 }, vMenG);
    el("circle", { cx: 311, cy: 111, r: 3.5, fill: PAL.gold }, vMenG);
    // Eye + sight line
    const vSight = el("line", { x1: 311, y1: 112, x2: 378, y2: 112, stroke: PAL.gold, "stroke-width": 1.8, "stroke-dasharray": "4 3" }, vMenG);
    const vEyeG = el("g", {}, vMenG);
    el("path", { d: "M-12 0 Q0 -9 12 0 Q0 9 -12 0 Z", fill: "#e8eef2", stroke: "#5c6675", "stroke-width": 1.4 }, vEyeG);
    el("circle", { cx: 0, cy: 0, r: 4, fill: "#1b222d" }, vEyeG);
    const vEyeTick = tx("✓", 386, 94, 15, PAL.green, vMenG, "middle", 800);

    // Readout pill under flask
    const vReadG = el("g", {}, V);
    pill(276, 384, 210, 32, CARD, cC, vReadG, 10);
    const vReadTxt = tx("", 276, 389, 12, cC, vReadG, "middle", 700);

    // Apparatus labels
    const vLabs = el("g", {}, V);
    lab("balance", 91, 348, 12, DIM, vLabs);
    lab("beaker", 178, 348, 12, DIM, vLabs);
    lab("vol. flask", 276, 348, 12, DIM, vLabs);
    lab("mark", 240, 178, 12, cV, vLabs, "end");
    const vLabFunnel = lab("funnel", 276, 94, 12, DIM, vLabs);
    lab("wash bottle", 368, 348, 12, DIM, vLabs);
    lab("dropper", 394, 200, 12, DIM, vLabs);

    // =========================================================================
    // SCENE 3: DILUTE
    // =========================================================================
    const D = scenes.dilute;
    el("line", { x1: 16, y1: 326, x2: 404, y2: 326, stroke: "#485463", "stroke-width": 3 }, D);
    const dVolTag = lab("", 210, 36, 14, cV, D, "middle", 800);

    const dStock = makeVolFlask(D, 102, 272, 52, 114, 24, 160, "stock");
    el("rect", { x: 46, y: 160, width: 112, height: 170, fill: WATER_TINT }, dStock.liqG);
    el("path", { d: "M90 160 Q102 164 114 160", fill: "none", stroke: "#cfeaff", "stroke-width": 2 }, dStock.liqG);

    const dFlask = makeVolFlask(D, 316, 272, 52, 114, 24, 160, "250 cm³");
    const dFlaskLiq = el("rect", { x: 260, y: 326, width: 112, height: 170, fill: WATER_TINT }, dFlask.liqG);

    // Pre-computed dots for dilute:
    // Left window: [90..114, 260..284] (24x24) -> EXACTLY 10 dots inside! + 30 more dots in the rest of stock flask = 40 total.
    // Right window: [304..328, 260..284] (24x24) -> EXACTLY 1 dot inside! + 39 more dots in the rest of right flask = 40 total.
    const dRng = makeRng(303);
    // Stock dots
    const dStockWinPts = Array.from({ length: 10 }, () => [93 + dRng() * 18, 263 + dRng() * 18]);
    dStockWinPts.forEach(([x, y]) => el("circle", { cx: n1(x), cy: n1(y), r: 2.5, fill: cN }, dStock.liqG));
    for (let i = 0; i < 30; i++) {
      let x, y;
      do {
        const a = dRng() * Math.PI * 2, r = 10 + Math.sqrt(dRng()) * 38;
        x = 102 + Math.cos(a) * r; y = 272 + Math.sin(a) * r;
      } while (x >= 88 && x <= 116 && y >= 258 && y <= 286);
      el("circle", { cx: n1(x), cy: n1(y), r: 2.5, fill: cN }, dStock.liqG);
    }

    // Right flask dots (40 dots): start positions (clustered in lower 25 cm³) -> end positions (spread across whole flask, with 1 in window)
    const dRightDots = [];
    for (let i = 0; i < 40; i++) {
      const sx = 282 + dRng() * 68, sy = 302 + dRng() * 18;
      let ex, ey;
      if (i === 0) {
        ex = 316; ey = 272; // exactly 1 dot in the right 1 cm³ window!
      } else {
        do {
          const a = dRng() * Math.PI * 2, r = 8 + Math.sqrt(dRng()) * 40;
          ex = 316 + Math.cos(a) * r; ey = 272 + Math.sin(a) * r;
        } while (ex >= 302 && ex <= 330 && ey >= 258 && ey <= 286);
      }
      dRightDots.push({ e: el("circle", { r: 2.5, fill: cN }, dFlask.liqG), sx, sy, ex, ey });
    }

    // Bulb pipette (25.0 cm³)
    const dPipG = el("g", {}, D);
    el("path", { d: "M-3 -72 V-22 Q-12 -10 -12 0 Q-12 10 -3 22 V66 L-1 78 H1 L3 66 V22 Q12 10 12 0 Q12 -10 3 -22 V-72 Z", fill: "rgba(126,200,255,0.25)", stroke: WALL, "stroke-width": 1.8 }, dPipG);
    el("line", { x1: -5, y1: -50, x2: 5, y2: -50, stroke: cV, "stroke-width": 2 }, dPipG);
    const dPipDots = el("g", {}, dPipG);
    for (let i = 0; i < 10; i++) {
      el("circle", { cx: n1((dRng() - 0.5) * 14), cy: n1((dRng() - 0.5) * 24), r: 2.3, fill: cN }, dPipDots);
    }

    // 1 cm³ cube windows (stage 3)
    const dWinG = el("g", {}, D);
    el("rect", { x: 90, y: 260, width: 24, height: 24, fill: "none", stroke: PAL.gold, "stroke-width": 2.2 }, dWinG);
    el("rect", { x: 304, y: 260, width: 24, height: 24, fill: "none", stroke: PAL.gold, "stroke-width": 2.2 }, dWinG);
    pill(102, 232, 98, 22, CARD, PAL.gold, dWinG, 7);
    const dPerL = tx("", 102, 236, 12, PAL.gold, dWinG, "middle", 700);
    pill(316, 232, 98, 22, CARD, PAL.gold, dWinG, 7);
    const dPerR = tx("", 316, 236, 12, PAL.gold, dWinG, "middle", 700);

    // Labels & totals
    const dLabL = lab("", 102, 352, 13, cC, D, "middle", 700);
    const dLabR = lab("", 316, 352, 13, cC, D, "middle", 700);
    const dTotalG = el("g", {}, D);
    pill(210, 390, 290, 26, CARD, cN, dTotalG, 8);
    tx("total particles:  40  →  40", 210, 395, 13, cN, dTotalG, "middle", 700);

    const dAppLabs = el("g", {}, D);
    lab("stock flask", 102, 102, 12, DIM, dAppLabs);
    lab("250 cm³ flask", 316, 102, 12, DIM, dAppLabs);
    lab("25.0 cm³ pipette", 210, 62, 12, DIM, dAppLabs);

    // =========================================================================
    // SCENE 4: TITRE
    // =========================================================================
    const T = scenes.titre;
    // Retort stand
    el("rect", { x: 146, y: 344, width: 82, height: 10, rx: 3, fill: "#485463" }, T);
    el("rect", { x: 164, y: 26, width: 6, height: 320, rx: 2, fill: "#7a8793" }, T);
    el("rect", { x: 168, y: 120, width: 76, height: 6, rx: 2, fill: "#9aa8b2" }, T);

    // Acid bottle on left
    const tBotG = el("g", {}, T);
    el("rect", { x: 16, y: 170, width: 104, height: 112, rx: 10, fill: GLASS, stroke: WALL, "stroke-width": 2 }, tBotG);
    el("rect", { x: 50, y: 148, width: 36, height: 22, rx: 4, fill: GLASS, stroke: WALL, "stroke-width": 1.8 }, tBotG);
    el("rect", { x: 20, y: 204, width: 96, height: 74, rx: 6, fill: rgba(cAcid, 0.14) }, tBotG);
    el("rect", { x: 18, y: 214, width: 100, height: 42, rx: 6, fill: CARD, stroke: cAcid, "stroke-width": 1.4 }, tBotG);
    tx("acid", 68, 231, 12, cAcid, tBotG, "middle", 700);
    const tAcidConc = tx("", 68, 248, 12, PAL.cream, tBotG, "middle", 700);

    // 50 cm³ Burette (x = 246..264, y = 34..226; scale 0..50 -> y 48..208, 3.2 px per cm³)
    const tBurX = 255;
    const tBurCid = `bur-clip-${++clipCounter}`;
    const tBurCp = el("clipPath", { id: tBurCid }, defs);
    el("rect", { x: tBurX - 8, y: 34, width: 16, height: 192 }, tBurCp);
    const tBurLiqG = el("g", { "clip-path": `url(#${tBurCid})` }, T);
    const tBurLiq = el("rect", { x: tBurX - 8, y: 48, width: 16, height: 180, fill: rgba(cAcid, 0.22) }, tBurLiqG);
    const tBurMen = el("path", { d: "", fill: "none", stroke: "#cfeaff", "stroke-width": 2 }, tBurLiqG);
    el("rect", { x: tBurX - 8, y: 34, width: 16, height: 192, fill: GLASS, stroke: WALL, "stroke-width": 2 }, T);
    // Graduations 0..50
    for (let v = 0; v <= 50; v += 1) {
      const gy = 48 + v * 3.2;
      const maj = v % 10 === 0, med = v % 5 === 0;
      const len = maj ? 8 : med ? 6 : 3.5;
      el("line", { x1: tBurX - 8, y1: n1(gy), x2: tBurX - 8 + len, y2: n1(gy), stroke: maj ? PAL.cream : DIM, "stroke-width": maj ? 1.4 : 0.9 }, T);
    }
    // Tap + jet
    el("rect", { x: tBurX - 4, y: 226, width: 8, height: 14, fill: GLASS, stroke: WALL, "stroke-width": 1.6 }, T);
    el("rect", { x: tBurX - 11, y: 230, width: 22, height: 6, rx: 2, fill: "#e8eef2", stroke: "#7a8793", "stroke-width": 1.2 }, T);
    el("path", { d: `M${tBurX - 3} 240 L${tBurX - 1} 254 H${tBurX + 1} L${tBurX + 3} 240 Z`, fill: GLASS, stroke: WALL, "stroke-width": 1.4 }, T);

    // Falling drops
    const tDrops = [0, 0.5].map(() => el("circle", { cx: tBurX, cy: 260, r: 2.6, fill: cAcid }, T));

    // Titre bracket + reading pill
    const tBrackG = el("g", {}, T);
    const tBrackPath = el("path", { d: "", fill: "none", stroke: PAL.gold, "stroke-width": 2.2 }, tBrackG);
    const tBrackPill = pill(334, 100, 118, 26, CARD, PAL.gold, tBrackG, 8);
    const tBrackTxt = tx("", 334, 105, 12, PAL.gold, tBrackG, "middle", 700);
    const tReadPill = pill(212, 80, 74, 22, CARD, cAcid, T, 7);
    const tReadTxt = tx("0.00 cm³", 212, 84, 12, cAcid, T, "middle", 700);

    // Conical flask on white tile
    const tCon = makeConicalFlask(T, tBurX, 264, 344, 24, 92);
    const tConLiq = el("rect", { x: tBurX - 46, y: 308, width: 92, height: 38, fill: "#f4c542" }, tCon.liqG);
    const tFlaskTag = lab("", tBurX, 378, 13, cBase, T, "middle", 700);

    const tAppLabs = el("g", {}, T);
    lab("50 cm³ burette", 322, 46, 12, DIM, tAppLabs);
    lab("tap", 286, 236, 12, DIM, tAppLabs, "start");
    lab("conical flask", 342, 314, 12, DIM, tAppLabs);
    lab("white tile", 342, 356, 12, DIM, tAppLabs);

    // =========================================================================
    // SCENE 5: RATIO
    // =========================================================================
    const R = scenes.ratio;
    pill(384, 22, 54, 20, CARD, DIM, R, 7);
    tx("model", 384, 26, 12, DIM, R, "middle", 600);

    // Equation banner + ratio chip + CaVa=CbVb tag
    const rEqG = el("g", {}, R);
    pill(138, 34, 260, 34, CARD, WALL, rEqG, 10);
    const rEqTxt = tx("HCl + NaOH → NaCl + H₂O", 138, 39, 12, PAL.cream, rEqG, "middle", 700);

    const rChipG = el("g", {}, R);
    pill(310, 34, 72, 34, CARD, cRatio, rChipG, 10);
    const rChipTxt = tx("1 : 1", 310, 39, 15, cRatio, rChipG, "middle", 800);

    const rWrongG = el("g", {}, R);
    pill(310, 72, 118, 24, CARD, PAL.red, rWrongG, 7);
    tx("CₐVₐ = C_bV_b", 310, 77, 12, PAL.cream, rWrongG, "middle", 700);
    const rCrossLine = el("line", { x1: 258, y1: 72, x2: 362, y2: 72, stroke: PAL.red, "stroke-width": 2.8 }, rWrongG);
    const rTickTxt = tx("✓", 358, 77, 14, PAL.green, rWrongG, "middle", 800);

    // Jet at top of flask
    el("path", { d: "M204 72 H216 L212 92 H208 Z", fill: GLASS, stroke: WALL, "stroke-width": 1.6 }, R);
    // Large conical flask
    const rFlask = makeConicalFlask(R, 210, 96, 310, 56, 240);
    el("rect", { x: 86, y: 186, width: 248, height: 126, fill: "rgba(255,255,255,0.03)" }, rFlask.liqG);

    // Pre-create up to 8 base particles, 10 acid particles, 8 CO2 bubbles, 8 salt+water marks
    const rBaseSlots = [
      [136, 282], [176, 282], [244, 282], [284, 282],
      [156, 250], [210, 250], [264, 250], [210, 284],
    ];
    const rAcidSlots = [
      [136, 224], [176, 224], [244, 224], [284, 224],
      [156, 198], [210, 198], [264, 198], [210, 224],
      [176, 174], [244, 174],
    ];

    const rBaseNodes = rBaseSlots.map(() => {
      const g = el("g", {}, R);
      const body = el("circle", { cx: 0, cy: 0, r: 12, fill: cBase, stroke: "#cfe4ff", "stroke-width": 1.5 }, g);
      const k1 = el("circle", { cx: 12, cy: 0, r: 4.5, fill: "#93c5fd", stroke: INK, "stroke-width": 1 }, g);
      const k2 = el("circle", { cx: -12, cy: 0, r: 4.5, fill: "#93c5fd", stroke: INK, "stroke-width": 1 }, g);
      const lbl = tx("OH⁻", 0, 4, 12, "#ffffff", g, "middle", 700);
      return { g, body, k1, k2, lbl };
    });

    const rAcidNodes = rAcidSlots.map(() => {
      const g = el("g", {}, R);
      const glow = el("circle", { cx: 0, cy: 0, r: 17, fill: "none", stroke: PAL.gold, "stroke-width": 2.4, opacity: 0 }, g);
      const body = el("circle", { cx: 0, cy: 0, r: 11, fill: cAcid, stroke: "#fecaca", "stroke-width": 1.5 }, g);
      const k1 = el("circle", { cx: 0, cy: 11, r: 4.2, fill: "#fca5a5", stroke: INK, "stroke-width": 1 }, g);
      const k2 = el("circle", { cx: 8, cy: 9, r: 4.2, fill: "#fca5a5", stroke: INK, "stroke-width": 1 }, g);
      const lbl = tx("H⁺", 0, 4, 12, "#ffffff", g, "middle", 700);
      return { g, glow, body, k1, k2, lbl };
    });

    const rSaltMark = lab("salt + H₂O", 210, 268, 12, DIM, R, "middle", 700);
    const rCo2Bubbles = Array.from({ length: 4 }, () => {
      const g = el("g", {}, R);
      el("circle", { cx: 0, cy: 0, r: 8, fill: "rgba(255,255,255,0.16)", stroke: WALL, "stroke-width": 1.2 }, g);
      tx("CO₂", 0, 4, 12, PAL.cream, g, "middle", 700);
      return g;
    });
    const rLeftoverTag = lab("left over", 210, 148, 13, PAL.gold, R, "middle", 800);

    // Counters under flask
    const rCountG = el("g", {}, R);
    pill(78, 344, 122, 28, CARD, cAcid, rCountG, 8);
    const rAcidUsedTxt = tx("acid used: 0", 78, 349, 12, cAcid, rCountG, "middle", 700);
    pill(210, 344, 122, 28, CARD, cBase, rCountG, 8);
    const rBaseUsedTxt = tx("base used: 0", 210, 349, 12, cBase, rCountG, "middle", 700);
    pill(342, 344, 114, 28, CARD, cRatio, rCountG, 8);
    const rRatioUsedTxt = tx("ratio: 1 : 1", 342, 349, 12, cRatio, rCountG, "middle", 700);

    const rMolesG = el("g", {}, R);
    pill(130, 384, 160, 26, CARD, cAcid, rMolesG, 8);
    const rNaTxt = tx("", 130, 389, 12, cAcid, rMolesG, "middle", 700);
    pill(296, 384, 160, 26, CARD, cBase, rMolesG, 8);
    const rNbTxt = tx("", 296, 389, 12, cBase, rMolesG, "middle", 700);

    // =========================================================================
    // SCENE 6: SCALEUP
    // =========================================================================
    const S = scenes.scaleup;
    el("line", { x1: 8, y1: 304, x2: 412, y2: 304, stroke: "#485463", "stroke-width": 3 }, S);

    // Sample on left: sack | mixture | vinegar
    const sSackG = el("g", {}, S);
    el("path", { d: "M12 224 Q28 216 44 224 L48 296 Q28 304 8 296 Z", fill: "#b89c74", stroke: "#7a6345", "stroke-width": 1.8 }, sSackG);
    const sSackStampG = el("g", {}, sSackG);
    pill(28, 258, 38, 18, "#f2e6d0", "#7a6345", sSackStampG, 4);
    const sSackStamp = tx("PURE", 28, 262, 12, "#3b2f1e", sSackStampG, "middle", 800);
    const sSackDoubt = tx("?", 50, 246, 15, PAL.red, sSackG, "middle", 800);

    const sBal = makeBalance(S, 48, 256, 66, 46, cM);
    const sMixBoat = el("g", {}, S);
    el("path", { d: "M64 250 L69 256 H93 L98 250 Z", fill: "#d7e0e6" }, sMixBoat);
    el("path", { d: "M70 250 Q81 238 92 250 Z", fill: "#f2f5f7" }, sMixBoat);

    const sVinG = el("g", {}, S);
    el("rect", { x: 24, y: 214, width: 46, height: 88, rx: 7, fill: GLASS, stroke: WALL, "stroke-width": 1.8 }, sVinG);
    el("rect", { x: 38, y: 198, width: 18, height: 16, rx: 3, fill: GLASS, stroke: WALL, "stroke-width": 1.6 }, sVinG);
    el("rect", { x: 27, y: 236, width: 40, height: 63, rx: 4, fill: WATER_TINT }, sVinG);
    const sSampleTag = lab("vinegar", 47, 190, 12, PAL.cream, S, "middle", 700);

    // Volumetric flask (centre-left, cx = 172)
    const sFlask = makeVolFlask(S, 172, 262, 38, 128, 20, 168, "250 cm³");
    const sFlaskLiq = el("rect", { x: 130, y: 304, width: 84, height: 180, fill: WATER_TINT }, sFlask.liqG);
    const sSlicesG = el("g", {}, sFlask.liqG);
    const sSliceLines = Array.from({ length: 20 }, () => el("line", { x1: 132, x2: 212, stroke: rgba(PAL.cream, 0.35), "stroke-width": 1, "stroke-dasharray": "3 3" }, sSlicesG));

    // Seeded dots in volumetric flask (40 dots total; window at [162..182, 252..272] has 4 dots)
    const sRng = makeRng(505);
    const sFlaskDots = [];
    for (let i = 0; i < 40; i++) {
      let x, y;
      if (i < 4) {
        x = 165 + sRng() * 14; y = 255 + sRng() * 14;
      } else {
        do {
          const a = sRng() * Math.PI * 2, r = 6 + Math.sqrt(sRng()) * 30;
          x = 172 + Math.cos(a) * r; y = 262 + Math.sin(a) * r;
        } while (x >= 160 && x <= 184 && y >= 250 && y <= 274);
      }
      sFlaskDots.push({ e: el("circle", { cx: n1(x), cy: n1(y), r: 2.4, fill: cN }, sFlask.liqG), isTrap: i >= 36 });
    }

    // Factor pill above/beside volumetric flask
    const sFacG = el("g", {}, S);
    pill(172, 108, 66, 22, CARD, cF, sFacG, 7);
    const sFacTxt = tx("× 10", 172, 113, 12, cF, sFacG, "middle", 800);

    // Bulb pipette (x = 238)
    const sPipG = el("g", {}, S);
    el("path", { d: "M-3 -64 V-20 Q-11 -9 -11 0 Q-11 9 -3 20 V58 L-1 68 H1 L3 58 V20 Q11 9 11 0 Q11 -9 3 -20 V-64 Z", fill: "rgba(126,200,255,0.25)", stroke: WALL, "stroke-width": 1.8 }, sPipG);
    el("line", { x1: -5, y1: -44, x2: 5, y2: -44, stroke: cV, "stroke-width": 2 }, sPipG);
    const sPipDots = Array.from({ length: 8 }, () => el("circle", { cx: n1((sRng() - 0.5) * 14), cy: n1((sRng() - 0.5) * 20), r: 2.4, fill: cN }, sPipG));

    // Same-density windows (on volumetric flask and pipette)
    const sWinG = el("g", {}, S);
    el("rect", { x: 162, y: 252, width: 20, height: 20, fill: "none", stroke: PAL.gold, "stroke-width": 2 }, sWinG);
    el("rect", { x: 228, y: 174, width: 20, height: 20, fill: "none", stroke: PAL.gold, "stroke-width": 2 }, sWinG);
    pill(172, 226, 62, 20, CARD, PAL.gold, sWinG, 6);
    const sPerFlaskTxt = tx("", 172, 230, 12, PAL.gold, sWinG, "middle", 700);
    pill(242, 152, 62, 20, CARD, PAL.gold, sWinG, 6);
    const sPerPortionTxt = tx("", 242, 156, 12, PAL.gold, sWinG, "middle", 700);

    // Dilution tags (vinegar)
    const sDilG = el("g", {}, S);
    pill(144, 82, 138, 22, CARD, cV, sDilG, 7);
    const sDilTag = tx("", 144, 87, 12, cV, sDilG, "middle", 700);
    pill(252, 82, 58, 22, CARD, cF, sDilG, 7);
    const sDilFac = tx("", 252, 87, 12, cF, sDilG, "middle", 800);

    // Burette + conical flask on right (cx = 348)
    const sBurX = 348;
    const sBurCid = `sbur-clip-${++clipCounter}`;
    const sBurCp = el("clipPath", { id: sBurCid }, defs);
    el("rect", { x: sBurX - 7, y: 44, width: 14, height: 148 }, sBurCp);
    const sBurLiqG = el("g", { "clip-path": `url(#${sBurCid})` }, S);
    const sBurLiq = el("rect", { x: sBurX - 7, y: 54, width: 14, height: 140, fill: rgba(cAcid, 0.22) }, sBurLiqG);
    el("rect", { x: sBurX - 7, y: 44, width: 14, height: 148, fill: GLASS, stroke: WALL, "stroke-width": 1.8 }, S);
    el("rect", { x: sBurX - 9, y: 194, width: 18, height: 5, rx: 2, fill: "#e8eef2" }, S);
    el("path", { d: `M${sBurX - 2} 199 L${sBurX - 1} 210 H${sBurX + 1} L${sBurX + 2} 199 Z`, fill: GLASS, stroke: WALL, "stroke-width": 1.2 }, S);

    const sTitrantTxt = lab("", 348, 30, 12, cAcid, S, "middle", 700);
    pill(296, 122, 74, 22, CARD, cAcid, S, 7);
    const sReadTxt = tx("", 296, 126, 12, cAcid, S, "middle", 700);

    const sCon = makeConicalFlask(S, sBurX, 224, 296, 20, 76);
    const sConLiq = el("rect", { x: sBurX - 38, y: 266, width: 76, height: 32, fill: "#f4c542" }, sCon.liqG);
    const sConDots = Array.from({ length: 16 }, (_, i) => ({
      e: el("circle", { cx: n1(sBurX - 24 + (i % 6) * 9.5), cy: n1(272 + Math.floor(i / 6) * 8), r: 2.3, fill: cN }, sCon.liqG),
      idx: i,
    }));

    // Carbonate trap tag
    const sTrapTag = lab("counts as alkali!", 276, 326, 12, PAL.red, S, "middle", 800);

    // Purity bar under bench
    const sBarG = el("g", {}, S);
    el("rect", { x: 32, y: 348, width: 340, height: 22, rx: 6, fill: "#2e3744", stroke: "#5c6675", "stroke-width": 1.6 }, sBarG);
    const sBarFill = el("rect", { x: 32, y: 348, width: 0, height: 22, rx: 6, fill: cP }, sBarG);
    el("line", { x1: 372, y1: 342, x2: 372, y2: 376, stroke: PAL.cream, "stroke-width": 1.8 }, sBarG);
    tx("100 %", 388, 364, 12, DIM, sBarG, "middle", 700);
    const sBarA = tx("", 36, 392, 12, cP, sBarG, "start", 700);
    const sBarB = tx("", 368, 392, 12, DIM, sBarG, "end", 700);

    // Apparatus labels (scaleup)
    const sAppLabs = el("g", {}, S);
    lab("balance", 80, 322, 12, DIM, sAppLabs);
    lab("flask", 172, 322, 12, DIM, sAppLabs);
    lab("pipette", 238, 286, 12, DIM, sAppLabs);
    lab("burette", 386, 84, 12, DIM, sAppLabs);
    lab("conical", 386, 260, 12, DIM, sAppLabs);

    // =========================================================================
    // FOCUS RING (per-scene coordinates)
    // =========================================================================
    const ring = el("ellipse", { fill: "none", stroke: PAL.gold, "stroke-width": 3, "stroke-dasharray": "7 6", opacity: 0 }, svg);
    const SPOTS = {
      mole: { crate: [107, 184, 86, 110], moleBalance: [312, 260, 76, 68], balance: [312, 260, 76, 68], bubble: [312, 122, 48, 48] },
      volumetric: { balance: [91, 284, 50, 44], boat: [91, 258, 28, 16], beaker: [178, 278, 38, 52], funnel: [276, 120, 26, 28], mark: [276, 174, 24, 14], neck: [276, 174, 24, 48], meniscus: [338, 110, 68, 56], flask: [276, 250, 56, 78], dropper: [276, 118, 24, 24] },
      dilute: { stock: [102, 232, 62, 98], flask: [316, 232, 62, 98], pipette: [208, 142, 34, 72], windows: [208, 266, 128, 36] },
      titre: { burette: [255, 130, 34, 102], tap: [255, 233, 24, 20], flask: [255, 304, 52, 44] },
      ratio: { eq: [160, 34, 146, 24], particles: [210, 230, 110, 82], counters: [210, 346, 186, 26], leftover: [210, 206, 98, 52] },
      scaleup: { sack: [28, 260, 30, 46], balance: [80, 274, 40, 34], volFlask: [172, 224, 48, 96], pipette: [238, 184, 24, 68], windows: [204, 212, 54, 62], burette: [348, 118, 24, 80], flask: [348, 260, 44, 40], bar: [202, 360, 176, 24], dilution: [204, 172, 58, 86] },
    };

    const SCENES = ["mole", "volumetric", "dilute", "titre", "ratio", "scaleup"];

    // =========================================================================
    // DRAW EVERY FRAME (pure function of t, P)
    // =========================================================================
    return {
      draw(t, P) {
        const s = P.s, p = P.p, u = P.u;
        const activeScene = SCENES.includes(s.scene) ? s.scene : "mole";
        const prevScene = SCENES.includes(p.scene) ? p.scene : activeScene;
        const labsOp = mixN(p, s, "labels", u, 0);

        SCENES.forEach(sc => {
          const op = sc === activeScene && sc === prevScene ? 1 : sc === activeScene ? ease(u) : sc === prevScene ? 1 - ease(u) : 0;
          scenes[sc].setAttribute("opacity", op.toFixed(3));
          scenes[sc].style.display = op > 0.005 ? "" : "none";
        });

        // ---------------- MOLE ----------------
        if (activeScene === "mole" || prevScene === "mole") {
          const eggs = mixN(p, s, "eggs", u, 0);
          const nEggs = Math.round(clamp(eggs, 0, 1) * 30);
          eggItems.forEach((eg, i) => eg.setAttribute("opacity", i < nEggs ? 1 : 0));
          const hp = mixN(p, s, "heap", u, 0);
          mHeapG.setAttribute("opacity", hp > 0.01 ? 1 : 0);
          mHeapG.setAttribute("transform", `translate(312, 238) scale(${(0.35 + 0.65 * clamp(hp, 0, 1)).toFixed(3)}) translate(-312, -238)`);
          const isNaOH = s.solid === "naoh";
          mPowder.setAttribute("opacity", isNaOH ? 0 : 1);
          mPellets.setAttribute("opacity", isNaOH ? 1 : 0);
          mBal.lcdText.textContent = str(s, "lcd", "0.00 g");
          const zm = mixN(p, s, "zoomIn", u, 0);
          mBubbleG.setAttribute("opacity", zm.toFixed(3));
          mZoomLab.textContent = str(s, "zoomLabel", "");
          mTagL.textContent = str(s, "tagL", "");
          mTagR.textContent = str(s, "tagR", "");
          mLabCrate.setAttribute("opacity", labsOp.toFixed(3));
          mLabBal.setAttribute("opacity", labsOp.toFixed(3));
        }

        // ---------------- VOLUMETRIC ----------------
        if (activeScene === "volumetric" || prevScene === "volumetric") {
          const st = Math.round(num(s, "step", 0));
          const isNaOH = s.solid === "naoh";
          vStockTxt.textContent = isNaOH ? "NaOH" : "Na₂CO₃";
          vStopperStock.setAttribute("opacity", isNaOH ? 0 : 1);

          // Balance LCD & boat
          const isCreep = mixN(p, s, "creep", u, 0);
          if (st === 0) vBal.lcdText.textContent = "0.00 g";
          else if (st === 1) vBal.lcdText.textContent = u < 0.45 ? "1.24 g" : "0.00 g";
          else if (st === 2) vBal.lcdText.textContent = str(s, "mass", "5.30 g");
          else if (isCreep > 0.5) vBal.lcdText.textContent = str(s, "creepTo", str(s, "mass", "4.00 g"));
          else vBal.lcdText.textContent = "0.00 g";

          // Boat position: on balance (st 1, 2, or creep/residue) vs tipping to beaker (st 3)
          const boatVisible = st >= 1 || isCreep > 0.1;
          vBoatG.setAttribute("opacity", boatVisible ? 1 : 0);
          const tip = st === 3 ? ease(clamp(u * 1.4, 0, 1)) : 0;
          const bx = lerp(91, 168, tip), by = lerp(266, 224, tip), bang = lerp(0, 42, tip);
          vBoatG.setAttribute("transform", `translate(${n1(bx)}, ${n1(by)}) rotate(${n1(bang)})`);
          const hasSolid = st === 2 || isCreep > 0.1;
          vBoatSolid.setAttribute("opacity", hasSolid ? 1 : 0);
          const showRes = (num(s, "residue", 0) > 0.5) || (st >= 5 && num(s, "rinse", 1) < 0.5);
          vResidueG.setAttribute("opacity", showRes ? 1 : 0);
          vCreepG.setAttribute("opacity", isCreep.toFixed(3));

          // Spatula (step 2)
          vSpatula.setAttribute("opacity", st === 2 ? 1 : 0);
          const spOsc = Math.sin(t * 5) * 8;
          vSpatula.setAttribute("transform", `translate(${n1(82 + spOsc)}, ${n1(236 - Math.abs(spOsc) * 0.5)})`);

          // Beaker & stirring rod (step 3)
          const beakLiqOp = st === 3 ? 1 : st === 4 ? 1 - ease(u) : 0;
          vBeakLiq.setAttribute("opacity", beakLiqOp.toFixed(3));
          vBeakSolid.setAttribute("opacity", st === 3 ? Math.max(0, 1 - u * 1.3).toFixed(3) : 0);
          const stir = st === 3 ? Math.sin(t * 9) * 7 : 0;
          vRod.setAttribute("transform", `translate(${n1(stir)}, 0)`);
          vPourStream.setAttribute("opacity", st === 4 && u < 0.85 ? 0.9 : 0);

          // Funnel (steps 0–5), Stopper (step 8)
          vFunnel.setAttribute("opacity", st <= 5 ? 1 : 0);
          vLabFunnel.setAttribute("opacity", st <= 5 ? 1 : 0);
          vStopper.setAttribute("opacity", st >= 8 ? 1 : 0);

          // Wash bottle squirt (step 5 rinse or step 6)
          vSquirt.setAttribute("opacity", (st === 5 && num(s, "rinse", 1) > 0.5) || st === 6 ? (0.5 + 0.5 * Math.sin(t * 10)).toFixed(2) : 0);

          // Dropper (step 7)
          const dropOn = st === 7;
          vDropperG.setAttribute("opacity", dropOn ? 1 : 0);
          vDropperG.setAttribute("transform", dropOn ? "translate(276, 110)" : "translate(394, 240)");
          vDrop.setAttribute("opacity", dropOn ? 1 : 0);
          vDrop.setAttribute("cy", n1(126 + frac(t * 1.4) * 44));

          // Volumetric flask liquid level
          const lvlOffset = mixN(p, s, "level", u, 0); // cm³ from mark
          let liqY = 326;
          if (st === 4) liqY = lerp(326, 272, ease(u));
          else if (st === 5) liqY = lerp(272, 256, ease(u));
          else if (st === 6) liqY = lerp(256, 188, ease(u));
          else if (st === 7) liqY = lerp(188, 174 - lvlOffset * 3.5, ease(u));
          else if (st >= 8) liqY = 174 - lvlOffset * 3.5;
          vLiqRect.setAttribute("y", n1(liqY));
          vMeniscusCurve.setAttribute("opacity", st >= 6 ? 1 : 0);
          vMeniscusCurve.setAttribute("d", `M265 ${n1(liqY - 2)} Q276 ${n1(liqY + 2)} 287 ${n1(liqY - 2)}`);

          // Invert animation & particle spreading (step 8)
          let invAng = 0;
          if (st >= 8) {
            const cyc = clamp(u * 3, 0, 1);
            invAng = cyc < 0.85 ? Math.sin(cyc * Math.PI * 6) * 28 : 0;
          }
          vFlask.g.setAttribute("transform", `rotate(${n1(invAng)}, 276, 240)`);
          const spreadU = st >= 8 ? ease(clamp(u * 1.2, 0, 1)) : 0;
          vDots.forEach(d => {
            d.e.setAttribute("opacity", st >= 4 ? 0.9 : 0);
            d.e.setAttribute("cx", n1(276 + d.fx));
            d.e.setAttribute("cy", n1(lerp(d.by, d.uy, spreadU)));
          });
          vInvertG.setAttribute("opacity", st >= 8 ? 1 : 0);
          vInvertTxt.textContent = `${Math.min(10, Math.max(1, Math.round(1 + u * 9)))} / 10`;

          // Warm glow
          vWarmG.setAttribute("opacity", mixN(p, s, "warm", u, 0).toFixed(3));

          // Fault tag
          const ft = str(s, "tagFault", "");
          vFaultG.setAttribute("opacity", ft ? 1 : 0);
          vFaultTxt.textContent = ft;

          // Meniscus inset
          const menOp = mixN(p, s, "meniscus", u, 0);
          vMenG.setAttribute("opacity", menOp.toFixed(3));
          const eyeVal = clamp(mixN(p, s, "eye", u, 0), -1, 1);
          const ey = 112 - eyeVal * 22;
          vEyeG.setAttribute("transform", `translate(382, ${n1(ey)})`);
          vSight.setAttribute("y2", n1(ey));
          vEyeTick.setAttribute("opacity", Math.abs(eyeVal) < 0.15 ? 1 : 0);

          // Readout pill
          const roOp = mixN(p, s, "readout", u, 0);
          vReadG.setAttribute("opacity", roOp.toFixed(3));
          vReadTxt.textContent = `${str(s, "readoutN", "")}  ·  ${str(s, "readoutC", "")}`;

          vLabs.setAttribute("opacity", labsOp.toFixed(3));
        }

        // ---------------- DILUTE ----------------
        if (activeScene === "dilute" || prevScene === "dilute") {
          const stg = mixN(p, s, "stage", u, 0);
          dVolTag.textContent = str(s, "vol", "25.0 cm³ → 250 cm³");
          dLabL.textContent = str(s, "labelL", "");
          dLabR.textContent = str(s, "labelR", "");

          // Pipette (stage 1)
          const pipOp = stg >= 0.3 && stg < 1.8 ? 1 : 0;
          dPipG.setAttribute("opacity", pipOp);
          const pipX = lerp(102, 316, clamp(stg, 0, 1));
          dPipG.setAttribute("transform", `translate(${n1(pipX)}, 112)`);

          // Right flask liquid level
          const liqY = stg < 0.5 ? 326 : stg < 1.5 ? lerp(326, 296, clamp((stg - 0.5) * 1.5, 0, 1)) : lerp(296, 160, clamp(stg - 1.5, 0, 1));
          dFlaskLiq.setAttribute("y", n1(liqY));

          // Right flask dots: appear at stage >= 1, spread at stage >= 2
          const spread = clamp(stg - 1.5, 0, 1);
          dRightDots.forEach(d => {
            d.e.setAttribute("opacity", stg >= 0.8 ? 1 : 0);
            d.e.setAttribute("cx", n1(lerp(d.sx, d.ex, ease(spread))));
            d.e.setAttribute("cy", n1(lerp(d.sy, d.ey, ease(spread))));
          });

          // 1 cm³ windows (stage 3)
          const winOp = clamp((stg - 2.4) * 2, 0, 1);
          dWinG.setAttribute("opacity", winOp.toFixed(3));
          dPerL.textContent = str(s, "perLeft", "");
          dPerR.textContent = str(s, "perRight", "");

          dTotalG.setAttribute("opacity", mixN(p, s, "total", u, 0).toFixed(3));
          dAppLabs.setAttribute("opacity", labsOp.toFixed(3));
        }

        // ---------------- TITRE ----------------
        if (activeScene === "titre" || prevScene === "titre") {
          const initV = clamp(num(s, "initial", 0), 0, 50);
          const finV = clamp(num(s, "final", 20), 0, 50);
          const fl = mixN(p, s, "flow", u, 0);
          const currV = lerp(initV, finV, fl);
          const menY = 48 + currV * 3.2;

          tBurLiq.setAttribute("y", n1(menY));
          tBurLiq.setAttribute("height", n1(Math.max(0, 226 - menY)));
          tBurMen.setAttribute("d", `M${tBurX - 8} ${n1(menY)} Q${tBurX} ${n1(menY + 3)} ${tBurX + 8} ${n1(menY)}`);
          tReadTxt.textContent = `${currV.toFixed(2)} cm³`;
          tReadPill.setAttribute("y", n1(menY - 11));
          tReadTxt.setAttribute("y", n1(menY + 4));

          // Drops only while flowing
          const isFlowing = fl > 0.02 && fl < 0.98 && Math.abs(finV - initV) > 0.05;
          tDrops.forEach((dr, i) => {
            dr.setAttribute("opacity", isFlowing ? 0.95 : 0);
            dr.setAttribute("cy", n1(256 + frac(t * 2.2 + i * 0.5) * 48));
          });

          // Bracket
          const brOp = mixN(p, s, "bracket", u, 0);
          tBrackG.setAttribute("opacity", brOp.toFixed(3));
          const y0 = 48 + initV * 3.2, y1 = 48 + finV * 3.2;
          tBrackPath.setAttribute("d", `M268 ${n1(y0)} H276 V${n1(y1)} H268`);
          const ym = (y0 + y1) / 2;
          tBrackPill.setAttribute("y", n1(ym - 13));
          tBrackTxt.setAttribute("y", n1(ym + 5));
          tBrackTxt.textContent = str(s, "titreLabel", "");

          // Indicator colour
          const ind = s.indicator === "pp" ? "pp" : "mo";
          const ep = num(s, "endpoint", 0) > 0.5;
          const ov = num(s, "overshoot", 0) > 0.5;
          let fCol = "#f4c542";
          if (ind === "mo") fCol = ov ? "#e03e3e" : ep ? "#f07b22" : "#f4c542";
          else fCol = (ep || ov) ? "rgba(200,225,240,0.16)" : "#e85da8";
          tConLiq.setAttribute("fill", fCol);

          tAcidConc.textContent = str(s, "acidConc", "");
          const ali = str(s, "aliquot", ""), strg = str(s, "strength", "");
          tFlaskTag.textContent = ali && strg ? `${ali} · ${strg}` : ali || strg;
          tAppLabs.setAttribute("opacity", labsOp.toFixed(3));
        }

        // ---------------- RATIO ----------------
        if (activeScene === "ratio" || prevScene === "ratio") {
          const pair = s.pair === "h2so4-naoh" || s.pair === "hcl-na2co3" ? s.pair : "hcl-naoh";
          const eqStr = pair === "h2so4-naoh" ? "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O"
            : pair === "hcl-na2co3" ? "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂"
            : "HCl + NaOH → NaCl + H₂O";
          const chipStr = pair === "h2so4-naoh" ? "1 : 2" : pair === "hcl-na2co3" ? "2 : 1" : "1 : 1";
          rEqTxt.textContent = eqStr;
          rChipTxt.textContent = chipStr;
          rEqG.setAttribute("opacity", mixN(p, s, "eq", u, 0).toFixed(3));
          const chOp = mixN(p, s, "chip", u, 0);
          rChipG.setAttribute("opacity", chOp.toFixed(3));

          const wr = num(s, "wrongRatio", 0) > 0.5;
          const showTag = chOp > 0.1 && (pair === "hcl-naoh" || wr);
          rWrongG.setAttribute("opacity", showTag ? chOp.toFixed(3) : 0);
          rCrossLine.setAttribute("opacity", pair !== "hcl-naoh" && wr ? 1 : 0);
          rTickTxt.setAttribute("opacity", pair === "hcl-naoh" ? 1 : 0);

          const nBase = clamp(Math.round(num(s, "base", 0)), 0, 8);
          const nAcid = clamp(Math.round(mixN(p, s, "acid", u, 0)), 0, 10);
          const rct = mixN(p, s, "react", u, 0);
          const leftOn = mixN(p, s, "leftover", u, 0);

          // Stoichiometric pairing
          const aPerGrp = pair === "hcl-na2co3" ? 2 : 1;
          const bPerGrp = pair === "h2so4-naoh" ? 2 : 1;
          const nGrp = Math.min(Math.floor(nAcid / aPerGrp), Math.floor(nBase / bPerGrp));
          const acidUsed = nGrp * aPerGrp;
          const baseUsed = nGrp * bPerGrp;

          // Position base particles
          rBaseNodes.forEach((bn, i) => {
            if (i >= nBase) { bn.g.setAttribute("opacity", 0); return; }
            const [bx, by] = rBaseSlots[i];
            const reacted = i < baseUsed;
            const op = reacted ? 1 - rct * 0.85 : 1;
            bn.g.setAttribute("opacity", op.toFixed(3));
            bn.g.setAttribute("transform", `translate(${bx}, ${by})`);
            const isCarb = pair === "hcl-na2co3";
            bn.body.setAttribute("r", isCarb ? 15 : 12);
            bn.k2.setAttribute("opacity", isCarb ? 1 : 0);
            bn.lbl.textContent = isCarb ? "CO₃" : "OH⁻";
          });

          // Position acid particles
          rAcidNodes.forEach((an, i) => {
            if (i >= nAcid) { an.g.setAttribute("opacity", 0); return; }
            const [ax, ay] = rAcidSlots[i];
            const reacted = i < acidUsed;
            const op = reacted ? 1 - rct * 0.85 : 1;
            an.g.setAttribute("opacity", op.toFixed(3));
            // If reacted, slide down slightly toward base row
            const yPos = reacted ? lerp(ay, ay + 24, rct) : ay;
            an.g.setAttribute("transform", `translate(${ax}, ${n1(yPos)})`);
            const isDiprotic = pair === "h2so4-naoh";
            an.body.setAttribute("r", isDiprotic ? 14 : 11);
            an.k2.setAttribute("opacity", isDiprotic ? 1 : 0);
            an.lbl.textContent = isDiprotic ? "2H⁺" : "H⁺";
            const isLeft = !reacted && leftOn > 0.2;
            an.glow.setAttribute("opacity", isLeft ? (0.5 + 0.5 * Math.sin(t * 5)).toFixed(2) : 0);
          });

          rLeftoverTag.setAttribute("opacity", leftOn > 0.2 && nAcid > acidUsed ? leftOn.toFixed(3) : 0);

          // Salt + water mark & CO2 bubbles
          rSaltMark.setAttribute("opacity", nGrp > 0 && rct > 0.4 ? Math.min(1, (rct - 0.4) * 1.6).toFixed(3) : 0);
          rCo2Bubbles.forEach((cb, i) => {
            const showCo2 = pair === "hcl-na2co3" && i < nGrp && rct > 0.2;
            cb.setAttribute("opacity", showCo2 ? (1 - Math.max(0, rct - 0.7) * 2).toFixed(3) : 0);
            cb.setAttribute("transform", `translate(${185 + i * 32}, ${n1(lerp(240, 82, rct))})`);
          });

          // Computed counters
          rCountG.setAttribute("opacity", mixN(p, s, "counters", u, 0).toFixed(3));
          rAcidUsedTxt.textContent = `acid used: ${acidUsed}`;
          rBaseUsedTxt.textContent = `base used: ${baseUsed}`;
          rRatioUsedTxt.textContent = `ratio: ${chipStr}`;
          const naS = str(s, "nA", ""), nbS = str(s, "nB", "");
          rMolesG.setAttribute("opacity", naS || nbS ? 1 : 0);
          rNaTxt.textContent = naS;
          rNbTxt.textContent = nbS;
        }

        // ---------------- SCALEUP ----------------
        if (activeScene === "scaleup" || prevScene === "scaleup") {
          const samp = s.sample === "mixture" ? "mixture" : s.sample === "vinegar" ? "vinegar" : "sack";
          sSackG.setAttribute("opacity", samp === "sack" ? 1 : 0);
          sSackStampG.setAttribute("opacity", mixN(p, s, "sackTag", u, 0).toFixed(3));
          sSackDoubt.setAttribute("opacity", mixN(p, s, "sackDoubt", u, 0).toFixed(3));
          sBal.g.setAttribute("opacity", samp === "vinegar" ? 0 : 1);
          sBal.lcdText.textContent = str(s, "lcd", "2.00 g");
          sMixBoat.setAttribute("opacity", samp === "mixture" ? 1 : 0);
          sVinG.setAttribute("opacity", samp === "vinegar" ? 1 : 0);
          sSampleTag.textContent = samp === "mixture" ? "NaOH + NaCl" : samp === "vinegar" ? str(s, "sampleTag", "vinegar") : "";

          const st = Math.round(num(s, "step", 0));
          const fv = num(s, "flaskV", 250);
          if (sFlask.volTxt) sFlask.volTxt.textContent = `${fv} cm³`;
          sFlaskLiq.setAttribute("y", st >= 1 ? 168 : 304);

          const pctVal = clamp(mixN(p, s, "pct", u, 90), 0, 100);
          const trapOn = num(s, "trap", 0) > 0.5;
          const activeCount = Math.round((pctVal / 100) * 40);
          sFlaskDots.forEach((d, i) => {
            d.e.setAttribute("opacity", st >= 1 ? 1 : 0);
            if (trapOn && d.isTrap) {
              d.e.setAttribute("fill", PAL.red);
              d.e.setAttribute("stroke", "none");
            } else if (i < activeCount) {
              d.e.setAttribute("fill", cN);
              d.e.setAttribute("stroke", "none");
            } else {
              d.e.setAttribute("fill", "none");
              d.e.setAttribute("stroke", DIM);
              d.e.setAttribute("stroke-width", 1.2);
            }
          });
          sTrapTag.setAttribute("opacity", trapOn ? 1 : 0);

          // Portions slices
          const nPort = Math.max(0, Math.round(num(s, "portions", 0)));
          sSlicesG.setAttribute("opacity", nPort > 0 && st >= 1 ? 1 : 0);
          sSliceLines.forEach((ln, i) => {
            if (i < nPort - 1 && nPort > 1) {
              const sy = 224 + ((i + 1) / nPort) * 76;
              ln.setAttribute("y1", n1(sy)); ln.setAttribute("y2", n1(sy));
              ln.setAttribute("opacity", 1);
            } else ln.setAttribute("opacity", 0);
          });
          const facStr = str(s, "factor", "");
          sFacG.setAttribute("opacity", facStr ? 1 : 0);
          sFacTxt.textContent = facStr;

          // Pipette (step 2 or dilute)
          const dilOn = num(s, "dilute", 0) > 0.5;
          sPipG.setAttribute("opacity", st >= 2 || dilOn ? 1 : 0);
          sPipG.setAttribute("transform", st === 2 ? "translate(238, 184)" : "translate(238, 148)");
          sDilG.setAttribute("opacity", dilOn ? 1 : 0);
          sDilTag.textContent = str(s, "dilTag", "");
          sDilFac.textContent = str(s, "dilFactor", "");

          // Same-density windows
          sWinG.setAttribute("opacity", mixN(p, s, "window", u, 0).toFixed(3));
          sPerFlaskTxt.textContent = str(s, "perFlask", "");
          sPerPortionTxt.textContent = str(s, "perPortion", "");

          // Burette + conical flask
          const tVal = clamp(mixN(p, s, "titre", u, 0), 0, 50);
          const bTop = 54 + (tVal / 50) * 130;
          sBurLiq.setAttribute("y", n1(bTop));
          sBurLiq.setAttribute("height", n1(Math.max(0, 192 - bTop)));
          sTitrantTxt.textContent = str(s, "titrant", "");
          sReadTxt.textContent = str(s, "reading", `${tVal.toFixed(2)} cm³`);

          const ind = s.ind === "pp" ? "pp" : "mo";
          const endOn = num(s, "end", 0) > 0.5;
          let cCol = ind === "mo" ? (endOn ? "#f07b22" : "#f4c542") : (endOn ? "#f5a3c7" : WATER_TINT);
          sConLiq.setAttribute("fill", cCol);
          sConLiq.setAttribute("opacity", st >= 2 ? 1 : 0.2);
          sConDots.forEach(d => {
            const faded = st >= 3 && d.idx < 12;
            const isInert = d.idx >= 14;
            d.e.setAttribute("opacity", st < 2 ? 0 : isInert ? 1 : faded ? 0.15 : 1);
            d.e.setAttribute("fill", trapOn && d.idx >= 12 && d.idx < 14 ? PAL.red : isInert ? DIM : cN);
          });

          // Purity bar
          sBarG.setAttribute("opacity", mixN(p, s, "bar", u, 0).toFixed(3));
          sBarFill.setAttribute("width", n1((340 * pctVal) / 100));
          sBarA.textContent = str(s, "barA", "");
          sBarB.textContent = str(s, "barB", "");

          sAppLabs.setAttribute("opacity", labsOp.toFixed(3));
        }

        // ---------------- FOCUS RING ----------------
        const spot = SPOTS[activeScene] && SPOTS[activeScene][s.focus];
        ring.setAttribute("opacity", spot ? (0.6 + 0.4 * Math.sin(t * 5)).toFixed(2) : 0);
        if (spot) {
          ring.setAttribute("cx", spot[0]);
          ring.setAttribute("cy", spot[1]);
          ring.setAttribute("rx", spot[2]);
          ring.setAttribute("ry", spot[3]);
        }
      },
    };
  },
};
