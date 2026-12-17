/* Lesson 02 · The Mole and Concentration — Making a Standard Solution.
   Sort cards (mass / volume / neither), concentration explorer pins (#ph-explorer),
   bridge answers (#bridge), and the 12 quiz questions (03-questions.md § Lesson 02 Part 1 →
   window.LESSON_QUIZ, order and keys unchanged).
   No bench numbers live here: every bench reading comes from TitrationBench.model. */
(function () {
  "use strict";

  window.L02 = {
    // ---- 2A sort: Which step protects the mass, which the volume, and which neither? (3 bins, 10 cards) ----
    bins: {
      mass: "Protects the mass",
      volume: "Protects the volume",
      neither: "Neither"
    },
    items: [
      { id: "tare", name: "Weighed the boat first and tared the balance", bin: "mass", emo: "⚖️", why: "Taring subtracts the boat's mass so the reading is only the solid." },
      { id: "quick", name: "Transferred the pellets quickly to the beaker", bin: "mass", emo: "⏱️", why: "NaOH pellets absorb water vapour from the air, which adds fake mass." },
      { id: "rinse-boat", name: "Rinsed the weighing boat into the beaker", bin: "mass", emo: "💦", why: "Grains left on the boat would lower the true mass reaching the flask." },
      { id: "cool", name: "Let the hot solution cool before filling", bin: "volume", emo: "🌡️", why: "Warm liquid expands and then contracts on cooling, changing the final volume." },
      { id: "rinse-funnel", name: "Rinsed the beaker and funnel into the flask", bin: "mass", emo: "🧪", why: "Any solute clinging to the beaker or funnel must be washed into the flask." },
      { id: "dropper", name: "Filled to the line with a dropper for the last few drops", bin: "volume", emo: "💧", why: "Single drops prevent overshooting the 250 cm³ ring mark." },
      { id: "meniscus", name: "Read the bottom of the meniscus at the mark at eye level", bin: "volume", emo: "👁️", why: "Eye-level reading avoids parallax error and fixes the exact 250 cm³ volume." },
      { id: "invert", name: "Stoppered and inverted the flask to mix", bin: "neither", emo: "🔄", why: "Inverting mixes the solution evenly; the mass and total volume are already fixed." },
      { id: "label", name: "Wrote the date on the flask label", bin: "neither", emo: "🏷️", why: "Labelling is good lab record-keeping, but it does not alter mass or volume." },
      { id: "rod", name: "Washed the stirring rod into the beaker", bin: "mass", emo: "🥢", why: "Drops on the rod carry dissolved solute that belongs in the flask." }
    ],

    // ---- Concentration Explorer (#ph-explorer): pins for NaOH and Na2CO3 in 250 cm³ ----
    pins: [
      { key: "naoh-01", label: "NaOH 0.100", solute: "NaOH", M: 40, C: 0.100, V_dm3: 0.250 },
      { key: "naoh-02", label: "NaOH 0.200", solute: "NaOH", M: 40, C: 0.200, V_dm3: 0.250 },
      { key: "naoh-04", label: "NaOH 0.400", solute: "NaOH", M: 40, C: 0.400, V_dm3: 0.250 },
      { key: "na2co3-005", label: "Na₂CO₃ 0.0500", solute: "Na₂CO₃", M: 106, C: 0.0500, V_dm3: 0.250 },
      { key: "na2co3-020", label: "Na₂CO₃ 0.200", solute: "Na₂CO₃", M: 106, C: 0.200, V_dm3: 0.250 }
    ],

    // ---- Bridge (#bridge): mass of real NaOH for 250 cm³ of 0.400 mol dm⁻³ and why a primary standard comes first ----
    bridge: {
      answers: { mass: "4.00", why: "hygroscopic", first: "na2co3" }
    }
  };

  window.LESSON_QUIZ = [
    {
      q: "One mole of a substance contains:",
      o: [
        "1 g of the substance",
        "6.02 × 10²² particles",
        "1 dm³ of its solution",
        "6.02 × 10²³ particles"
      ],
      a: 3,
      e: "A mole is a counting unit, like a dozen: one mole is 6.02 × 10²³ particles (atoms, molecules or ions) of anything. Its mass in grams is the molar mass, which is different for each substance, so A cannot be right for every substance. C mixes up the mole with concentration, which depends on both the moles and the volume of solution. B has the wrong power of ten."
    },
    {
      q: "How many moles are there in 10.6 g of anhydrous sodium carbonate, Na₂CO₃ (M = 106 g mol⁻¹)?",
      o: [
        "10.0 mol",
        "1.12 × 10³ mol",
        "0.100 mol",
        "0.0100 mol"
      ],
      a: 2,
      e: "Amount of substance is mass divided by molar mass: n = m ÷ M = 10.6 ÷ 106 = 0.100 mol. A turned the fraction upside down (106 ÷ 10.6). B multiplied the mass by the molar mass (10.6 × 106). D has a decimal-place slip."
    },
    {
      q: "What mass of sodium hydroxide (M = 40 g mol⁻¹) contains 0.250 mol?",
      o: [
        "0.00625 g",
        "10.0 g",
        "160 g",
        "1.00 g"
      ],
      a: 1,
      e: "Mass = moles × molar mass: m = n × M = 0.250 × 40 = 10.0 g. A divided the moles by the molar mass (0.250 ÷ 40), which mixes up mass and moles. C divided the molar mass by the moles (40 ÷ 0.250). D slipped a decimal place."
    },
    {
      q: "A burette delivers 40.0 cm³. What is this volume in dm³?",
      o: [
        "0.0400 dm³",
        "40 000 dm³",
        "4.00 dm³",
        "0.400 dm³"
      ],
      a: 0,
      e: "1 dm³ is 1000 cm³, so divide by 1000: 40.0 cm³ = (40.0 ÷ 1000) dm³ = 0.0400 dm³. B multiplied by 1000 instead, which is the wrong direction. C and D divide by 10 and by 100, which are not the conversion factor."
    },
    {
      q: "Mallam Dayo dissolves 4.00 g of pure sodium hydroxide (M = 40 g mol⁻¹) and makes the solution up to 500 cm³. What is its concentration?",
      o: [
        "0.000200 mol dm⁻³",
        "0.100 mol dm⁻³",
        "0.200 mol dm⁻³",
        "8.00 mol dm⁻³"
      ],
      a: 2,
      e: "First the moles: n = m ÷ M = 4.00 ÷ 40 = 0.100 mol. Then the volume in dm³: 500 cm³ = (500 ÷ 1000) dm³ = 0.500 dm³. Then C = n ÷ V = 0.100 ÷ 0.500 = 0.200 mol dm⁻³. A divided by 500 cm³ without converting. B stopped at the number of moles. D is 4.00 ÷ 0.500, a concentration in g dm⁻³ wrongly given the unit mol dm⁻³."
    },
    {
      q: "A solution of sulfuric acid has a concentration of 4.90 g dm⁻³. What is its concentration in mol dm⁻³? (M = 98 g mol⁻¹)",
      o: [
        "480 mol dm⁻³",
        "0.500 mol dm⁻³",
        "20.0 mol dm⁻³",
        "0.0500 mol dm⁻³"
      ],
      a: 3,
      e: "Divide the mass concentration by the molar mass: C = ρ ÷ M = 4.90 ÷ 98 = 0.0500 mol dm⁻³. A multiplied by 98, which is the step used for the opposite conversion. C turned the fraction upside down (98 ÷ 4.90). B has a decimal-place slip."
    },
    {
      q: "A solution of sodium carbonate is 0.0250 mol dm⁻³. What is its concentration in g dm⁻³? (M = 106 g mol⁻¹)",
      o: [
        "2.65 g dm⁻³",
        "0.000236 g dm⁻³",
        "4240 g dm⁻³",
        "0.265 g dm⁻³"
      ],
      a: 0,
      e: "Multiply the amount concentration by the molar mass: ρ = C × M = 0.0250 × 106 = 2.65 g dm⁻³. B divided by 106 (0.0250 ÷ 106), the step for the opposite conversion. C turned the fraction upside down (106 ÷ 0.0250). D slipped a decimal place."
    },
    {
      q: "What mass of anhydrous sodium carbonate (M = 106 g mol⁻¹) is needed to make 100 cm³ of 0.0500 mol dm⁻³ solution?",
      o: [
        "530 g",
        "0.530 g",
        "0.00500 g",
        "4.72 × 10⁻⁵ g"
      ],
      a: 1,
      e: "Convert the volume: 100 cm³ = (100 ÷ 1000) dm³ = 0.100 dm³. Then n = C × V = 0.0500 × 0.100 = 0.00500 mol, and m = n × M = 0.00500 × 106 = 0.530 g. A used 100 cm³ without converting it. C stopped at the moles and called them grams. D divided the moles by the molar mass (0.00500 ÷ 106)."
    },
    {
      q: "Why is anhydrous sodium carbonate a better first standard than sodium hydroxide pellets?",
      o: [
        "It dissolves faster in water than the pellets do, so the solution is ready much sooner",
        "It is stable and takes up almost no water, so the mass weighed is its true mass",
        "Its molar mass is smaller, so a smaller mass is needed for the same number of moles",
        "It is a stronger alkali than sodium hydroxide, so it neutralises more of the acid"
      ],
      a: 1,
      e: "A primary standard must be pure and unchanging on the balance. Anhydrous sodium carbonate, dried and kept in a stoppered bottle, is stable and takes up very little water. Pellets of sodium hydroxide absorb water vapour and carbon dioxide quickly, so the mass on the balance is more than the mass of real NaOH. A and D are not reasons for choosing a standard, and D is false: sodium hydroxide is the stronger alkali. C is wrong because the molar mass of Na₂CO₃ (106 g mol⁻¹) is larger, not smaller."
    },
    {
      q: "25.0 cm³ of 0.400 mol dm⁻³ solution is diluted with water to 100 cm³. What is the new concentration?",
      o: [
        "0.100 mol dm⁻³",
        "1.60 mol dm⁻³",
        "10.0 mol dm⁻³",
        "0.0100 mol dm⁻³"
      ],
      a: 0,
      e: "The moles do not change on dilution, so C₁V₁ = C₂V₂ and C₂ = (C₁V₁) ÷ V₂ = (0.400 × 25.0) ÷ 100 = 10.0 ÷ 100 = 0.100 mol dm⁻³. B turned the volumes upside down: (0.400 × 100) ÷ 25.0. C stopped at the product C₁V₁ and gave it a concentration unit. D used 25.0 cm³ in dm³ and gave the moles as a concentration."
    },
    {
      q: "Which step in making a standard solution makes sure that all the weighed solid reaches the volumetric flask?",
      o: [
        "Using a larger beaker for dissolving",
        "Stoppering the flask and inverting it ten times",
        "Reading the meniscus at eye level at the mark",
        "Rinsing the weighing boat, beaker and funnel into the flask"
      ],
      a: 3,
      e: "Some solid always sticks to the boat, the beaker and the funnel. Rinsing each into the flask with distilled water carries it all in, so the concentration matches the mass weighed. B only mixes the solution evenly. C fixes the volume, not the mass. A has no effect on how much solid arrives in the flask."
    },
    {
      q: "A student dissolves 5.30 g of anhydrous Na₂CO₃ (M = 106 g mol⁻¹) but fills the flask to 260 cm³ instead of 250 cm³. What concentration does the solution really have?",
      o: [
        "0.200 mol dm⁻³",
        "0.208 mol dm⁻³",
        "0.192 mol dm⁻³",
        "0.0192 mol dm⁻³"
      ],
      a: 2,
      e: "The moles are fixed by the mass: n = m ÷ M = 5.30 ÷ 106 = 0.0500 mol. The volume is 260 cm³ = (260 ÷ 1000) dm³ = 0.260 dm³, so C = n ÷ V = 0.0500 ÷ 0.260 = 0.192 mol dm⁻³. This is lower than the planned 0.200 mol dm⁻³ because the same moles are spread through more water. A ignores the overshoot. B is 0.200 × 260 ÷ 250, which wrongly makes the solution stronger. D has a decimal-place slip."
    }
  ];
})();
