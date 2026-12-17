/* Lesson 04 · data: sort items, bench presets, ratio pins, bridge steps, and 12 WAEC/NECO/JAMB MCQs. */
window.L04 = {
  bins: {
    "1:1": "1 : 1 (acid : base)",
    "1:2": "1 : 2 (acid : base)",
    "2:1": "2 : 1 (acid : base)"
  },

  items: [
    { id: "hcl-naoh",   name: "HCl with NaOH",                          emo: "🧪", bin: "1:1", why: "HCl + NaOH → NaCl + H₂O: 1 mol acid neutralises 1 mol base." },
    { id: "hno3-koh",   name: "HNO₃ with KOH",                          emo: "🧪", bin: "1:1", why: "HNO₃ + KOH → KNO₃ + H₂O: 1 mol acid neutralises 1 mol base." },
    { id: "ch3-naoh",   name: "CH₃COOH with NaOH",                      emo: "🍋", bin: "1:1", why: "CH₃COOH + NaOH → CH₃COONa + H₂O: ethanoic acid has one replaceable H⁺." },
    { id: "h2so4-naoh", name: "H₂SO₄ with NaOH",                        emo: "⚗️", bin: "1:2", why: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O: 1 mol diprotic acid needs 2 mol NaOH." },
    { id: "h2so4-koh",  name: "H₂SO₄ with KOH",                         emo: "⚗️", bin: "1:2", why: "H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O: 1 mol H₂SO₄ neutralises 2 mol KOH." },
    { id: "h2so4-nh3",  name: "H₂SO₄ with NH₃ (to (NH₄)₂SO₄)",           emo: "⚗️", bin: "1:2", why: "H₂SO₄ + 2NH₃ → (NH₄)₂SO₄: 1 mol acid reacts with 2 mol NH₃." },
    { id: "hcl-na2co3", name: "HCl with Na₂CO₃ (to NaCl, H₂O, CO₂)",    emo: "🫧", bin: "2:1", why: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂: 2 mol HCl per 1 mol carbonate." },
    { id: "hno3-na2co3",name: "HNO₃ with Na₂CO₃",                       emo: "🫧", bin: "2:1", why: "2HNO₃ + Na₂CO₃ → 2NaNO₃ + H₂O + CO₂: 2 mol acid per 1 mol Na₂CO₃." },
    { id: "hcl-caoh2",  name: "HCl with Ca(OH)₂",                       emo: "⚖️", bin: "2:1", why: "2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O: 2 mol HCl needed for two OH⁻ ions." },
    { id: "hcl-koh",    name: "HCl with KOH",                           emo: "🧪", bin: "1:1", why: "HCl + KOH → KCl + H₂O: 1 mol acid neutralises 1 mol base." }
  ],

  presets: [
    {
      key: "hcl-naoh",
      label: "HCl / NaOH",
      eq: "HCl + NaOH → NaCl + H₂O",
      ratio: "1 : 1",
      na: 1,
      nb: 1,
      knownRole: "acid",
      knownName: "HCl",
      unknownRole: "base",
      unknownName: "NaOH (jerrycan)",
      C_known: 0.100,
      V_flask: 25.0,
      titreDefault: 20.00,
      M_unknown: 40
    },
    {
      key: "hcl-na2co3",
      label: "HCl / Na₂CO₃",
      eq: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂",
      ratio: "2 : 1",
      na: 2,
      nb: 1,
      knownRole: "acid",
      knownName: "HCl",
      unknownRole: "base",
      unknownName: "Na₂CO₃",
      C_known: 0.100,
      V_flask: 25.0,
      titreDefault: 22.50,
      M_unknown: 106
    },
    {
      key: "h2so4-naoh",
      label: "NaOH / H₂SO₄",
      eq: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
      ratio: "1 : 2",
      na: 1,
      nb: 2,
      knownRole: "base",
      knownName: "NaOH",
      unknownRole: "acid",
      unknownName: "H₂SO₄",
      C_known: 0.100,
      V_flask: 25.0,
      titreDefault: 30.00,
      M_unknown: 98
    }
  ],

  pins: [
    {
      key: "1:1",
      label: "1 : 1",
      pair: "HCl + NaOH → NaCl + H₂O",
      factor: "nₐ / n_b = 1 / 1",
      rearranged: "C_b = (Cₐ × Vₐ) ÷ V_b",
      particles: "One H⁺ ion from HCl pairs with one OH⁻ ion from NaOH to form one H₂O molecule.",
      note: "This is the only case where CₐVₐ = C_bV_b works as written.",
      barPct: 50
    },
    {
      key: "1:2",
      label: "1 : 2",
      pair: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
      factor: "nₐ / n_b = 1 / 2",
      rearranged: "Cₐ = (C_b × V_b) ÷ (2 × Vₐ)",
      particles: "One H₂SO₄ molecule supplies two H⁺ ions, so it neutralises two NaOH units.",
      note: "Forgetting the 2 in the denominator makes the calculated Cₐ twice too large.",
      barPct: 25
    },
    {
      key: "2:1",
      label: "2 : 1",
      pair: "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂",
      factor: "nₐ / n_b = 2 / 1",
      rearranged: "C_b = (Cₐ × Vₐ) ÷ (2 × V_b)",
      particles: "One CO₃²⁻ ion needs two H⁺ ions to form H₂O and CO₂, so two HCl react with one Na₂CO₃.",
      note: "Forgetting the 2 in the denominator makes the calculated C_b twice too large.",
      barPct: 100
    }
  ],

  bridge: [
    {
      q: "In HCl + NaOH → NaCl + H₂O, what is the mole ratio of acid to base (nₐ : n_b)?",
      o: ["1 : 1", "1 : 2", "2 : 1"],
      a: 0,
      why: "Both coefficients are 1, so one mole of HCl neutralises one mole of NaOH."
    },
    {
      q: "25.0 cm³ of Mama Sade's jerrycan NaOH needed 20.00 cm³ of 0.100 mol dm⁻³ HCl. What is C_b?",
      o: ["0.125 mol dm⁻³", "0.0800 mol dm⁻³", "0.0400 mol dm⁻³"],
      a: 1,
      why: "C_b = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³."
    },
    {
      q: "With M(NaOH) = 40 g mol⁻¹, what is the jerrycan's mass concentration ρ against Mama Sade's target of 16.0 g dm⁻³?",
      o: [
        "3.20 g dm⁻³ — five times weaker than she wanted",
        "16.0 g dm⁻³ — exact target strength",
        "0.32 g dm⁻³ — slightly diluted"
      ],
      a: 0,
      why: "ρ = 0.0800 × 40 = 3.20 g dm⁻³. That is 5 times weaker than 16.0 g dm⁻³ (0.400 mol dm⁻³), explaining the soft soap."
    }
  ]
};

window.LESSON_QUIZ = [
  {
    q: "In the equation HCl + NaOH → NaCl + H₂O, what is the mole ratio of acid to base?",
    o: ["1 : 2", "2 : 1", "1 : 1", "1 : 3"],
    a: 2,
    e: "The coefficients in front of HCl and NaOH are both 1, so one mole of acid neutralises one mole of alkali. 1 : 2 belongs to H₂SO₄ with NaOH, and 2 : 1 belongs to 2HCl with Na₂CO₃; the ratio must always be read from the balanced equation of the pair being used."
  },
  {
    q: "Hydrochloric acid reacts with sodium carbonate: 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂. What is the ratio of moles of acid to moles of carbonate?",
    o: ["2 : 1", "1 : 2", "1 : 1", "2 : 3"],
    a: 0,
    e: "Two moles of HCl react with one mole of Na₂CO₃, so nₐ : n_b = 2 : 1. Option 1 : 2 puts the numbers the wrong way round, and 1 : 1 ignores the coefficient 2 in front of HCl."
  },
  {
    q: "25.0 cm³ of Mama Sade's jerrycan sodium hydroxide solution needs 20.00 cm³ of 0.100 mol dm⁻³ hydrochloric acid for neutralisation. What is the concentration of the sodium hydroxide?",
    o: ["0.125 mol dm⁻³", "0.0400 mol dm⁻³", "2.00 mol dm⁻³", "0.0800 mol dm⁻³"],
    a: 3,
    e: "The ratio is 1 : 1, so C_b = (CₐVₐ) ÷ V_b = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³. Swapping the volumes gives 0.125 mol dm⁻³, dividing by 2 gives 0.0400 mol dm⁻³, and stopping at CₐVₐ gives 2.00."
  },
  {
    q: "25.0 cm³ of sodium hydroxide solution needs 18.50 cm³ of 0.0500 mol dm⁻³ hydrochloric acid. What is the concentration of the alkali?",
    o: ["0.0676 mol dm⁻³", "0.0370 mol dm⁻³", "0.0185 mol dm⁻³", "0.925 mol dm⁻³"],
    a: 1,
    e: "The ratio is 1 : 1, so C_b = (0.0500 × 18.50) ÷ 25.0 = 0.925 ÷ 25.0 = 0.0370 mol dm⁻³. Swapping the volumes gives 0.0676 mol dm⁻³, dividing by 2 gives 0.0185, and stopping before dividing by V_b gives 0.925."
  },
  {
    q: "25.0 cm³ of sodium carbonate solution needs 24.00 cm³ of 0.100 mol dm⁻³ hydrochloric acid (2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂). What is the concentration of the carbonate?",
    o: ["0.0480 mol dm⁻³", "0.0960 mol dm⁻³", "0.192 mol dm⁻³", "0.0240 mol dm⁻³"],
    a: 0,
    e: "The ratio of acid to carbonate is 2 : 1, so C_b = (CₐVₐ) ÷ (2 × V_b) = (0.100 × 24.00) ÷ (2 × 25.0) = 2.400 ÷ 50.0 = 0.0480 mol dm⁻³. Ignoring the ratio gives 0.0960, multiplying by 2 gives 0.192, and dividing by 2 twice gives 0.0240."
  },
  {
    q: "25.0 cm³ of sulfuric acid is neutralised by 18.00 cm³ of 0.200 mol dm⁻³ sodium hydroxide (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O). What is the concentration of the acid?",
    o: ["0.144 mol dm⁻³", "0.288 mol dm⁻³", "0.0720 mol dm⁻³", "0.0360 mol dm⁻³"],
    a: 2,
    e: "One mole of acid needs two moles of alkali, so nₐ/n_b = 1/2 and Cₐ = (C_bV_b) ÷ (2 × Vₐ) = (0.200 × 18.00) ÷ (2 × 25.0) = 3.600 ÷ 50.0 = 0.0720 mol dm⁻³. Using CₐVₐ = C_bV_b gives 0.144, putting 2 on top gives 0.288, and dividing by 2 twice gives 0.0360."
  },
  {
    q: "By the mole method, how many moles of HCl are in 22.00 cm³ of 0.100 mol dm⁻³ acid?",
    o: ["2.20 mol", "0.00220 mol", "0.0220 mol", "220 mol"],
    a: 1,
    e: "Moles = concentration × volume in dm³, so n = (0.100 × 22.00) ÷ 1000 = 2.200 ÷ 1000 = 0.00220 mol. Forgetting to divide by 1000 gives 2.20 mol, dividing by 100 gives 0.0220 mol, and dividing volume by concentration gives 220."
  },
  {
    q: "A sodium hydroxide solution has a concentration of 0.0370 mol dm⁻³. What is its concentration in g dm⁻³? (M = 40 g mol⁻¹)",
    o: ["0.000925 g dm⁻³", "1.35 g dm⁻³", "1.08 × 10³ g dm⁻³", "1.48 g dm⁻³"],
    a: 3,
    e: "Multiply by the molar mass of the substance in the solution: ρ = C × M = 0.0370 × 40 = 1.48 g dm⁻³. Dividing by 40 gives 0.000925, using M(HCl) = 36.5 gives 1.35, and inverting gives 1.08 × 10³."
  },
  {
    q: "What volume of 0.0500 mol dm⁻³ sulfuric acid neutralises 20.0 cm³ of 0.100 mol dm⁻³ sodium hydroxide? (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O)",
    o: ["40.0 cm³", "20.0 cm³", "80.0 cm³", "10.0 cm³"],
    a: 1,
    e: "With nₐ/n_b = 1/2, Vₐ = (C_bV_b) ÷ (2 × Cₐ) = (0.100 × 20.0) ÷ (2 × 0.0500) = 2.00 ÷ 0.100 = 20.0 cm³. By moles: 0.00200 mol of NaOH needs 0.00100 mol of acid, which is 20.0 cm³ of 0.0500 mol dm⁻³ acid."
  },
  {
    q: "A student titrates 25.0 cm³ of sulfuric acid with 20.00 cm³ of 0.100 mol dm⁻³ sodium hydroxide but wrongly uses CₐVₐ = C_bV_b. How does the calculated acid concentration compare with the correct one?",
    o: ["Half as large", "The same", "Four times as large", "Twice as large"],
    a: 3,
    e: "The wrong working gives Cₐ = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³. The correct working uses the ratio 1/2: Cₐ = (0.100 × 20.00) ÷ (2 × 25.0) = 2.00 ÷ 50.0 = 0.0400 mol dm⁻³. The wrong answer is twice as large."
  },
  {
    q: "Sodium hydroxide of concentration C_b is in the burette and 25.0 cm³ of hydrochloric acid of unknown concentration is in the flask (ratio 1 : 1). Which expression gives the acid concentration Cₐ? (Vₐ is the volume of acid and V_b the volume of alkali used)",
    o: ["Cₐ = (C_b × V_b) ÷ Vₐ", "Cₐ = (C_b × Vₐ) ÷ V_b", "Cₐ = (Vₐ × V_b) ÷ C_b", "Cₐ = C_b + (V_b ÷ Vₐ)"],
    a: 0,
    e: "In a 1 : 1 reaction the moles are equal, so CₐVₐ = C_bV_b, and dividing by Vₐ gives Cₐ = (C_b × V_b) ÷ Vₐ. The labels a and b follow the acid and the base, not the apparatus."
  },
  {
    q: "A sodium carbonate solution has a concentration of 0.0480 mol dm⁻³. What is its concentration in g dm⁻³? (M = 106 g mol⁻¹)",
    o: ["0.000453 g dm⁻³", "1.92 g dm⁻³", "5.09 g dm⁻³", "2.21 × 10³ g dm⁻³"],
    a: 2,
    e: "ρ = C × M = 0.0480 × 106 = 5.09 g dm⁻³. Dividing by 106 gives 0.000453, using M(NaOH) = 40 gives 1.92, and inverting gives 2.21 × 10³."
  }
];
