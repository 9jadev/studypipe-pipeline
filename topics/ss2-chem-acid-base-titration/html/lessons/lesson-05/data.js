/* Lesson 05 · Calculations II: Purity, Mixtures & Back-reasoning — data & quiz */
(function () {
  "use strict";

  window.L05 = {
    bins: {
      titration: "1 · Moles from titration",
      scale: "2 · Scale to whole flask / undo dilution",
      final: "3 · Mass, purity or difference"
    },
    items: [
      { id: "n-hcl", name: "n(HCl) = C × V for the titre", bin: "titration",
        why: "Finding the moles of acid used in the titration always comes first." },
      { id: "ratio", name: "Apply the mole ratio to find base moles in the aliquot", bin: "titration",
        why: "You convert acid moles to base moles inside the 25.0 cm³ portion first." },
      { id: "cb", name: "C_b = (CₐVₐ) ÷ V_b", bin: "titration",
        why: "The titration formula gives the concentration of the solution in the aliquot." },
      { id: "scale-n", name: "Multiply the aliquot moles by 250 ÷ 25.0", bin: "scale",
        why: "Once you have moles in 25.0 cm³, scale up to the whole volumetric flask." },
      { id: "scale-c", name: "Multiply C_b by the whole-flask volume in dm³", bin: "scale",
        why: "Concentration is the same in the aliquot and the flask, so C_b × V(flask) gives total moles." },
      { id: "dil-undo", name: "Multiply by the dilution factor to get the original strength", bin: "scale",
        why: "After finding the diluted concentration, undo the dilution to recover the bottle strength." },
      { id: "mass-m", name: "Multiply moles by M to get the mass", bin: "final",
        why: "Converting whole-flask moles to grams comes in the final stage." },
      { id: "div-weighed", name: "Divide the found mass by the weighed mass", bin: "final",
        why: "Compare the mass of pure compound found with the total mass weighed." },
      { id: "pct-100", name: "Multiply by 100 %", bin: "final",
        why: "Multiplying the mass fraction by 100 % gives percentage purity." },
      { id: "diff", name: "Subtract from the sample mass to get the other component", bin: "final",
        why: "In a two-component mixture, the unreactive component is found last by difference." }
    ],
    pins: [
      {
        id: "f250",
        label: "250 ÷ 25.0",
        factor: "×10.0",
        title: "25.0 cm³ aliquot from a 250 cm³ flask",
        body: "Scale factor = 250 ÷ 25.0 = 10.0. Multiply the moles in one 25.0 cm³ portion by 10.0 to get the moles in the whole 250 cm³ flask. The concentration (mol dm⁻³) is already the same in both."
      },
      {
        id: "f500",
        label: "500 ÷ 25.0",
        factor: "×20.0",
        title: "25.0 cm³ aliquot from a 500 cm³ flask",
        body: "Scale factor = 500 ÷ 25.0 = 20.0. Used for the 5.00 g NaOH + NaCl mixture in 500 cm³. A common exam trap is multiplying by 10 instead of 20!"
      },
      {
        id: "d100",
        label: "100 ÷ 10.0",
        factor: "×10.0",
        title: "10.0 cm³ vinegar diluted to 100 cm³",
        body: "Dilution factor = 100 ÷ 10.0 = 10.0. The diluted vinegar is ten times weaker than Mama Kemi's bottle, so after titrating a 25.0 cm³ portion, multiply the diluted concentration by 10.0."
      },
      {
        id: "d250",
        label: "250 ÷ 20.0",
        factor: "×12.5",
        title: "20.0 cm³ vinegar diluted to 250 cm³",
        body: "Dilution factor = 250 ÷ 20.0 = 12.5. Do not confuse this with the 250 ÷ 25.0 = 10.0 aliquot factor when you undo the dilution."
      }
    ],
    bridge: {
      q1: {
        prompt: "1. From 2.00 g of Mama Sade's pellets in 250 cm³, titration found 1.80 g of real NaOH. What is the percentage purity?",
        options: [
          { label: "90.0 %", ok: true },
          { label: "10.0 %", ok: false },
          { label: "18.0 %", ok: false }
        ]
      },
      q2: {
        prompt: "2. A 5.00 g mixture of NaOH and NaCl contains 1.60 g of NaOH. How do we find the mass of NaCl?",
        options: [
          { label: "Subtract: 5.00 − 1.60 = 3.40 g", ok: true },
          { label: "Titrate the NaCl with acid", ok: false },
          { label: "Multiply 1.60 g by 10", ok: false }
        ]
      },
      q3: {
        prompt: "3. Mama Kemi's vinegar was diluted 10.0 cm³ to 100 cm³, giving 0.0800 mol dm⁻³ diluted. What is the original strength?",
        options: [
          { label: "0.800 mol dm⁻³ (48.0 g dm⁻³)", ok: true },
          { label: "0.00800 mol dm⁻³", ok: false },
          { label: "0.0800 mol dm⁻³", ok: false }
        ]
      }
    }
  };

  window.LESSON_QUIZ = [
    {
      q: "Which expression gives the percentage purity of an impure sample?",
      o: [
        "(mass of the whole sample ÷ mass of the compound found) × 100 %",
        "(mass of the compound found ÷ mass of the sample weighed) × 100 %",
        "(mass of the impurity ÷ mass of the compound found) × 100 %",
        "(moles of the compound ÷ moles of the sample) × 100 %"
      ],
      a: 1,
      e: "Purity compares what is really there (found by titration) with what was weighed, so the compound is on top and the whole sample on the bottom. A turns the fraction upside down and would give a value above 100 %. C compares the impurity with the compound, which is not the purity. D is not meaningful because the sample is a mixture with no single molar mass."
    },
    {
      q: "A 25.0 cm³ portion of a solution made up to 500 cm³ contains 0.00300 mol of NaOH. How many moles of NaOH are in the whole 500 cm³?",
      o: [
        "0.000150 mol",
        "0.00300 mol",
        "0.0750 mol",
        "0.0600 mol"
      ],
      a: 3,
      e: "The flask holds 500 ÷ 25.0 = 20.0 times as much as the portion: n = 0.00300 × (500 ÷ 25.0) = 0.00300 × 20.0 = 0.0600 mol. A divided by the factor instead of multiplying. B forgot to scale up, a very common error. C multiplied by 25.0, the volume of the portion, instead of the scale factor."
    },
    {
      q: "The whole 250 cm³ flask holds 0.0125 mol of NaOH (M = 40 g mol⁻¹). What mass of NaOH is that?",
      o: [
        "0.500 g",
        "0.000313 g",
        "3200 g",
        "5.00 g"
      ],
      a: 0,
      e: "Mass = moles × molar mass: m = n × M = 0.0125 × 40 = 0.500 g. B divided by 40 (0.0125 ÷ 40), mixing up the roles of mass and moles. C turned the fraction upside down (40 ÷ 0.0125). D scaled by 10 a second time, although the moles were already for the whole flask."
    },
    {
      q: "2.50 g of impure sodium hydroxide was dissolved and made up to 250 cm³. 25.0 cm³ of this needed 23.50 cm³ of 0.200 mol dm⁻³ hydrochloric acid. What is the percentage purity? (Assume the other matter does not react with the acid.)",
      o: [
        "7.52 %",
        "1.88 %",
        "75.2 %",
        "24.8 %"
      ],
      a: 2,
      e: "The ratio is 1 : 1. C_b = (0.200 × 23.50) ÷ 25.0 = 4.700 ÷ 25.0 = 0.188 mol dm⁻³. The whole flask holds n = 0.188 × 0.250 = 0.0470 mol, so m = 0.0470 × 40 = 1.88 g and p = (1.88 ÷ 2.50) × 100 = 75.2 %. A forgot to scale up from the 25.0 cm³ (0.188 g ÷ 2.50 g). B treated the moles as grams: (0.0470 ÷ 2.50) × 100 = 1.88. D is the percentage of impurity, 100 − 75.2."
    },
    {
      q: "A 6.00 g mixture of sodium hydroxide and sodium chloride contains 2.40 g of sodium hydroxide. What is the percentage of sodium chloride in the mixture?",
      o: [
        "40.0 %",
        "60.0 %",
        "3.60 %",
        "0.600 %"
      ],
      a: 1,
      e: "Sodium chloride is found by difference: m = 6.00 − 2.40 = 3.60 g. Then p = (3.60 ÷ 6.00) × 100 = 60.0 %. A is the percentage of sodium hydroxide, the other component. C gave the mass as a percentage. D stopped at the fraction 3.60 ÷ 6.00 = 0.600 and did not multiply by 100."
    },
    {
      q: "4.00 g of a mixture of NaOH and NaCl was made up to 250 cm³. 25.0 cm³ of the solution needed 20.00 cm³ of 0.100 mol dm⁻³ HCl (only the NaOH reacts). What is the percentage of NaOH in the mixture?",
      o: [
        "80.0 %",
        "2.00 %",
        "0.500 %",
        "20.0 %"
      ],
      a: 3,
      e: "C_b = (0.100 × 20.00) ÷ 25.0 = 2.00 ÷ 25.0 = 0.0800 mol dm⁻³. The flask holds n = 0.0800 × 0.250 = 0.0200 mol, so m = 0.0200 × 40 = 0.800 g and p = (0.800 ÷ 4.00) × 100 = 20.0 %. A is the percentage of NaCl. B forgot to scale up: (0.0800 ÷ 4.00) × 100 = 2.00. C used the moles as the mass: (0.0200 ÷ 4.00) × 100 = 0.500."
    },
    {
      q: "20.0 cm³ of vinegar is diluted to 250 cm³ in a volumetric flask. What is the dilution factor?",
      o: [
        "0.0800",
        "230",
        "12.5",
        "5000"
      ],
      a: 2,
      e: "The dilution factor is the final volume divided by the volume taken: 250 ÷ 20.0 = 12.5. A is the factor upside down (20.0 ÷ 250). B subtracted the volumes, 250 − 20.0, but dilution is a ratio, not a difference. D multiplied them."
    },
    {
      q: "20.0 cm³ of vinegar was diluted to 250 cm³. 25.0 cm³ of the diluted liquid needed 15.00 cm³ of 0.100 mol dm⁻³ NaOH (CH₃COOH + NaOH → CH₃COONa + H₂O). What is the concentration of the original vinegar?",
      o: [
        "0.750 mol dm⁻³",
        "0.0600 mol dm⁻³",
        "0.00480 mol dm⁻³",
        "0.600 mol dm⁻³"
      ],
      a: 0,
      e: "The diluted liquid: C = (0.100 × 15.00) ÷ 25.0 = 1.500 ÷ 25.0 = 0.0600 mol dm⁻³. Undo the dilution with the factor 250 ÷ 20.0 = 12.5, so the original is C = 0.0600 × 12.5 = 0.750 mol dm⁻³. B stopped at the diluted value. C divided by 12.5 instead of multiplying. D used the aliquot factor 10.0 (0.0600 × 10.0) instead of the dilution factor."
    },
    {
      q: "Mama Kemi's vinegar was found to be 0.750 mol dm⁻³ ethanoic acid. What is this in g dm⁻³? (M = 60 g mol⁻¹)",
      o: [
        "3.60 g dm⁻³",
        "45.0 g dm⁻³",
        "0.0125 g dm⁻³",
        "80.0 g dm⁻³"
      ],
      a: 1,
      e: "ρ = C × M = 0.750 × 60 = 45.0 g dm⁻³. A multiplied the diluted concentration, 0.0600, by 60, so the dilution was not undone. C divided by 60. D turned the fraction upside down (60 ÷ 0.750)."
    },
    {
      q: "1.50 g of impure anhydrous sodium carbonate was dissolved and made up to 250 cm³. 25.0 cm³ needed 26.00 cm³ of 0.100 mol dm⁻³ HCl (2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂). What is the percentage of Na₂CO₃ (M = 106 g mol⁻¹)? (Assume the other matter does not react with the acid.)",
      o: [
        "184 %",
        "45.9 %",
        "9.19 %",
        "91.9 %"
      ],
      a: 3,
      e: "n(HCl) = (0.100 × 26.00) ÷ 1000 = 2.600 ÷ 1000 = 0.00260 mol. By the ratio 2 : 1, n(Na₂CO₃) = 0.00260 ÷ 2 = 0.00130 mol in the portion. Scale to 250 cm³: n = 0.00130 × (250 ÷ 25.0) = 0.00130 × 10.0 = 0.0130 mol. Then m = 0.0130 × 106 = 1.378 g and p = (1.378 ÷ 1.50) × 100 = 91.9 %. A ignored the ratio, which gives more carbonate than was weighed (impossible). B divided by 2 twice. C forgot to scale up from the 25.0 cm³ portion."
    },
    {
      q: "A student's calculator shows a purity of 83.3333 % from data given to three significant figures. Which is the best way to report it?",
      o: [
        "83.3 %",
        "83.33333 %",
        "83 %",
        "80 %"
      ],
      a: 0,
      e: "The answer should match the precision of the data, so three significant figures: p = (2.50 ÷ 3.00) × 100 = 83.3 %. B claims a precision the measurements do not have. C and D round away more figures than the data allow."
    },
    {
      q: "Mama Sade's sack of 'pure' pellets is found by titration to be 90.0 % sodium hydroxide. What does this mean?",
      o: [
        "10.0 % of the pellets will not dissolve in water, however long it is stirred",
        "Any solution made from the pellets is 90.0 % sodium hydroxide by mass, whatever volume is used",
        "Each 100 g of pellets holds 90.0 g of NaOH, 10.0 g of other matter",
        "The pellets have a concentration of 90.0 mol dm⁻³ when dissolved in water"
      ],
      a: 2,
      e: "Percentage purity is by mass: 90.0 g of real NaOH in each 100 g weighed, the rest being other matter that does not react with the acid, such as absorbed water or sodium chloride (sodium carbonate would react with the acid and be counted as alkali, which would make the purity look too high). A is not implied; the other matter may well dissolve. B and D confuse purity with concentration, which also depends on the volume of the solution."
    }
  ];
})();
