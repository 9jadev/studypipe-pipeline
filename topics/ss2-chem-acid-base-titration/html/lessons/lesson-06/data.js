/* Lesson 06 · Errors, Precautions & the Practical Clinic — data, sort items, fault explorer, bridge, and 12 MCQs. */
window.LESSON_QUIZ = [
  {
    q: "Each burette reading carries an uncertainty of ±0.05 cm³. What is the uncertainty in a titre found from an initial and a final reading?",
    o: ["±0.05 cm³", "±0.025 cm³", "±0.50 cm³", "±0.10 cm³"],
    a: 3,
    e: "A titre is a difference of two readings, and each reading may be out by 0.05 cm³, so the two uncertainties add: 0.05 + 0.05 = 0.10 cm³. A counts only one reading. B halves the uncertainty instead of adding. C has a decimal-place slip."
  },
  {
    q: "A burette rinsed with water and not with acid was filled with 0.100 mol dm⁻³ HCl, which the water left on the wall diluted to 0.0900 mol dm⁻³. It was used on 25.0 cm³ of NaOH of true concentration 0.0800 mol dm⁻³. The student still believed the acid was 0.100 mol dm⁻³. (The dilution is exaggerated on purpose; a real wet burette is only slightly diluted. The burette is read to the nearest 0.05 cm³ but keep the unrounded titre in your working.) What concentration of NaOH did the student calculate?",
    o: ["0.0720 mol dm⁻³", "0.0889 mol dm⁻³", "0.0800 mol dm⁻³", "0.0900 mol dm⁻³"],
    a: 1,
    e: "The weaker acid needs a bigger volume: Vₐ = (0.0800 × 25.0) ÷ 0.0900 = 2.00 ÷ 0.0900 = 22.222 cm³. The student then used 0.100: C_b = (0.100 × 22.222) ÷ 25.0 = 2.2222 ÷ 25.0 = 0.0889 mol dm⁻³, which is 11.1 % too high. A has the direction reversed: (0.0800 × 0.0900) ÷ 0.100 = 0.0720. C assumes the wet burette does no harm. D is the real concentration of the diluted acid, not the answer asked for."
  },
  {
    q: "Hydrochloric acid is run from a burette into 25.0 cm³ of sodium hydroxide solution in a conical flask. Which fault makes the titre too low?",
    o: [
      "The conical flask was wet with distilled water",
      "The burette was wet with distilled water",
      "The pipette was wet with distilled water, not rinsed with the alkali",
      "An air bubble in the burette jet escaped during the titration"
    ],
    a: 2,
    e: "A wet pipette dilutes the alkali, so the 25.0 cm³ delivered holds fewer moles and less acid is needed: the titre is too low. A wet flask changes nothing because the moles of alkali were fixed by the pipette (A). A wet burette dilutes the acid, so more is needed and the titre is too high (B). A bubble that escapes makes the volume read larger than the volume delivered, so the titre is also too high (D)."
  },
  {
    q: "The true titre of an experiment is 20.00 cm³. A student overshoots the end-point and records 20.80 cm³. By what percentage is the calculated concentration of the alkali in error?",
    o: ["4.00 % too high", "4.00 % too low", "3.85 % too high", "0.0400 % too high"],
    a: 0,
    e: "The calculated concentration is proportional to the titre, so the error is p = ((20.80 − 20.00) ÷ 20.00) × 100 = (0.80 ÷ 20.00) × 100 = 4.00 %. Too much acid was added, so the answer is too high. B has the direction wrong. C divided by the wrong titre (0.80 ÷ 20.80). D forgot to multiply by 100."
  },
  {
    q: "A student titrates sodium carbonate with hydrochloric acid using phenolphthalein and stops at the first change (pink to colourless). What is the result?",
    o: [
      "The titre is about double the true value",
      "The titre is correct, because phenolphthalein suits every acid and alkali",
      "The titre is about half the true value, so the concentration found is too low",
      "The titre is too high by one drop"
    ],
    a: 2,
    e: "Phenolphthalein changes colour when only the first stage of the reaction (carbonate to hydrogencarbonate) is complete so only about half the acid needed is added, and the concentration found is too low. Methyl orange, which changes later, is the correct choice for HCl with Na₂CO₃. B is the myth that any indicator works for any pair. A has the direction reversed."
  },
  {
    q: "To read the volume in a burette that contains a colourless solution, the student should:",
    o: [
      "keep the eye level with the bottom of the meniscus and read its lowest point",
      "look down from above and read the top edge of the curve",
      "look up from below and read the middle of the curve",
      "read from any position, then round to 0.05 cm³"
    ],
    a: 0,
    e: "The reading is taken at the lowest point of the meniscus with the eye at the same level, so the line of sight meets the scale squarely. From above or below the scale seems to shift (parallax), so the reading is wrong in a direction that depends on where the eye is. Rounding afterwards cannot repair a misplaced eye (D)."
  },
  {
    q: "Which indicator is suitable for titrating ethanoic acid with sodium hydroxide solution, and why?",
    o: [
      "Methyl red, because it is red in acid and so shows the acid",
      "Methyl orange, because it turns in the acid range",
      "No indicator can be used, because ethanoic acid is weak",
      "Phenolphthalein, because the solution at the equivalence point is slightly alkaline"
    ],
    a: 3,
    e: "The salt sodium ethanoate makes the solution slightly alkaline when the acid has just been neutralised (about pH 8.7), so an indicator that changes in the alkaline range, phenolphthalein, fits the sharp change. A and B change colour in acid conditions, before the acid is completely neutralised, so they stop the titration too early. C is false: a weak acid with a strong base can be titrated with the right indicator."
  },
  {
    q: "A titre of 12.50 cm³ was found from two burette readings, each with an uncertainty of ±0.05 cm³. What is the percentage uncertainty in the titre?",
    o: ["0.40 %", "0.80 %", "0.0080 %", "8.0 %"],
    a: 1,
    e: "The uncertainty in the titre is 0.05 + 0.05 = 0.10 cm³, so p = (0.10 ÷ 12.50) × 100 = 0.0080 × 100 = 0.80 %. A used only one reading (0.05 cm³). C forgot to multiply by 100. D slipped a decimal place. A larger titre gives a smaller percentage uncertainty, which is why the titre is kept near 20 cm³."
  },
  {
    q: "25.0 cm³ of sodium hydroxide was titrated with 0.100 mol dm⁻³ hydrochloric acid. The titres were: rough 18.90; then 18.35, 18.40 and 18.45 cm³. What is the concentration of the sodium hydroxide?",
    o: ["0.0736 mol dm⁻³", "0.0741 mol dm⁻³", "0.136 mol dm⁻³", "0.0368 mol dm⁻³"],
    a: 0,
    e: "The rough titre is left out; the three accurate titres agree within 0.10 cm³: mean = (18.35 + 18.40 + 18.45) ÷ 3 = 55.20 ÷ 3 = 18.40 cm³. The ratio is 1 : 1, so C_b = (0.100 × 18.40) ÷ 25.0 = 1.840 ÷ 25.0 = 0.0736 mol dm⁻³. B includes the rough titre: (18.90 + 18.35 + 18.40 + 18.45) ÷ 4 = 74.10 ÷ 4 = 18.525 cm³, and then C = (0.100 × 18.525) ÷ 25.0 = 1.8525 ÷ 25.0 = 0.0741. C swapped the volumes: (0.100 × 25.0) ÷ 18.40 = 0.136. D divided by 2 for no reason."
  },
  {
    q: "Which sentence is a correctly written precaution?",
    o: [
      "Rinse the burette with the acid so that water does not dilute it",
      "The burette was rinsed with the acid so water did not dilute it",
      "I will avoid mistakes by being careful and checking my work",
      "The burette was wet, and the water diluted the acid in it"
    ],
    a: 1,
    e: "A precaution is something that was done to prevent an error. It is written in the past tense and gives the reason. A is a command, not a past-tense statement. C is in the future tense and says nothing specific. D describes an error (something that went wrong), not a precaution."
  },
  {
    q: "Mama Sade needs 4.00 g of real sodium hydroxide for a batch of soap. Her pellets are 90.0 % pure. What mass of pellets must she weigh?",
    o: ["3.60 g", "4.00 g", "4.40 g", "4.44 g"],
    a: 3,
    e: "Only 0.900 of what is weighed is NaOH, so m = 4.00 ÷ 0.900 = 4.44 g. A multiplied instead of dividing (4.00 × 0.900 = 3.60), which gives too little. B treats the pellets as pure. C adds 10 % of 4.00 g (4.00 × 1.10 = 4.40), which is close but is not the correct way to undo the purity."
  },
  {
    q: "Titration shows that Mama Sade's pellets are 90.0 % sodium hydroxide. Which recommendation is the best?",
    o: [
      "Use them as if they were pure, because 10 % cannot make any difference",
      "Throw the whole sack away, because pellets that are below 100 % pure are useless",
      "Weigh about 11 % more pellets and check the strength by titration",
      "Add one tenth less water to the jerrycan to make up for the impurity in the pellets"
    ],
    a: 2,
    e: "The pellets still contain 90.0 % NaOH, so the fix is to weigh more of them: (0.444 ÷ 4.00) × 100 = 11.1 % more for each 4.00 g needed (4.00 ÷ 0.900 = 4.444 g). A ignores the shortage that made the soap soft and greasy. B wastes useful material. D changes the volume, not the moles of NaOH, so the strength is still unknown."
  }
];

window.L06 = {
  bins: {
    high: "Titre too high",
    low: "Titre too low",
    none: "No effect"
  },
  items: [
    {
      id: "bubble", emo: "🫧", name: "Air bubble in jet escapes during run", bin: "high",
      why: "Some of the drop in level goes to fill the jet instead of entering the flask, so the volume read is larger than the acid delivered."
    },
    {
      id: "wetBurette", emo: "💧", name: "Burette rinsed with water, not acid", bin: "high",
      why: "Water on the burette wall dilutes the acid, so a larger volume is needed to neutralise the same alkali."
    },
    {
      id: "wetFlask", emo: "🧪", name: "Conical flask rinsed with distilled water", bin: "none",
      why: "The moles of alkali were already fixed by the pipette; extra water in the flask does not change them."
    },
    {
      id: "wetPipette", emo: "🧫", name: "Pipette rinsed with water, not alkali", bin: "low",
      why: "Water left in the pipette dilutes the alkali, so the 25.0 cm³ delivered holds fewer moles and needs less acid."
    },
    {
      id: "overshoot", emo: "🎯", name: "Overshoot past the end-point", bin: "high",
      why: "Adding acid past the first permanent colour change makes the recorded titre larger than the true value."
    },
    {
      id: "wrongInd", emo: "🎨", name: "Phenolphthalein for HCl with Na₂CO₃", bin: "low",
      why: "Phenolphthalein changes at the hydrogencarbonate stage, stopping the titration at about half the true titre."
    },
    {
      id: "funnelLeft", emo: "⏬", name: "Funnel left in the burette", bin: "low",
      why: "Drops fall from the funnel after the initial reading, so the scale drops less than the volume delivered; both titre and calculated C are too low."
    },
    {
      id: "extraInd", emo: "🌈", name: "A few drops of extra indicator", bin: "none",
      why: "Negligible effect on the moles, though too much indicator makes the colour change harder to judge."
    },
    {
      id: "washFlask", emo: "🚿", name: "Distilled water added to flask mid-run", bin: "none",
      why: "Washing down the sides with distilled water changes the volume in the flask, not the moles of alkali."
    },
    {
      id: "deepColour", emo: "🔴", name: "Acid added until a deeper pink or red", bin: "high",
      why: "Waiting for a strong colour means going past the first permanent change, which increases the titre."
    }
  ],
  pins: [
    {
      key: "bubble", label: "Air bubble",
      titre: "20.20 cm³", C: "0.0808 mol dm⁻³", err: "+1.0 %", dir: "Too high",
      why: "The 0.20 cm³ pocket in the jet escaped during the run, so the scale fell by 20.20 cm³ while only 20.00 cm³ reached the flask.",
      precaution: "The jet was filled and the air bubble removed before taking the initial reading."
    },
    {
      key: "wetBurette", label: "Wet burette",
      titre: "22.20 cm³", C: "0.0889 mol dm⁻³", err: "+11.1 %", dir: "Too high",
      why: "Water on the wall diluted the HCl (modelled here as 0.0900 mol dm⁻³), so more acid was needed and the student's calculation assumed 0.100 mol dm⁻³.",
      precaution: "The burette was rinsed with a little of the acid before filling."
    },
    {
      key: "wetPipette", label: "Wet pipette",
      titre: "18.00 cm³", C: "0.0720 mol dm⁻³", err: "−10.0 %", dir: "Too low",
      why: "Water in the pipette diluted the NaOH aliquot, so fewer moles entered the flask and less acid was needed.",
      precaution: "The pipette was rinsed with a little of the alkali before measuring 25.0 cm³."
    },
    {
      key: "funnelLeft", label: "Funnel left in",
      titre: "19.60 cm³", C: "0.0784 mol dm⁻³", err: "−2.0 %", dir: "Too low",
      why: "Acid clinging to the funnel dripped in after the zero reading, so 20.00 cm³ reached the flask while the burette scale only fell by 19.60 cm³. Titre too low, calculated C of the alkali too low.",
      precaution: "The funnel was removed from the top of the burette before taking the initial reading."
    },
    {
      key: "overshoot", label: "Overshoot",
      titre: "20.25 cm³", C: "0.0810 mol dm⁻³", err: "+1.3 %", dir: "Too high",
      why: "Extra drops were added past the first permanent colour change, inflating the recorded titre and calculated C.",
      precaution: "Acid was added drop by drop near the end-point while swirling over a white tile."
    },
    {
      key: "wrongIndicator", label: "Wrong indicator",
      titre: "12.50 cm³", C: "0.0500 mol dm⁻³", err: "About half", dir: "Too low",
      why: "Using phenolphthalein for HCl with Na₂CO₃ stops at the hydrogencarbonate stage (about half-neutralisation) instead of the full carbonate end-point.",
      precaution: "Methyl orange was chosen for HCl with Na₂CO₃ because the equivalence point is slightly acidic."
    },
    {
      key: "parallax", label: "Parallax (above)",
      titre: "19.90 cm³", C: "0.0796 mol dm⁻³", err: "−0.5 %", dir: "Too low (or high if below)",
      why: "Looking down from above projects the meniscus onto a higher mark (smaller volume number); looking up from below reads too high.",
      precaution: "The meniscus was read at eye level from the lowest point of the curve."
    }
  ],
  bridge: [
    {
      q: "1. Mama Sade's pellets are 90.0 % pure. To get 4.00 g of real NaOH per batch, what should she do?",
      opts: [
        "Weigh 4.44 g of pellets (about 11 % more) on a scale and check by titration",
        "Weigh 3.60 g of pellets so she does not waste caustic soda",
        "Keep scooping by hand until the soap looks thick"
      ],
      a: 0,
      why: "m = 4.00 ÷ 0.900 = 4.44 g, which is 11.1 % more than 4.00 g. Weighing removes guesswork and restores the NaOH-to-oil ratio."
    },
    {
      q: "2. Which indicator fits titrating hydrochloric acid with sodium carbonate (Na₂CO₃)?",
      opts: [
        "Phenolphthalein, because it turns pink in alkali",
        "Methyl orange, because its range fits the acidic equivalence point",
        "Litmus, because it turns purple at neutral"
      ],
      a: 1,
      why: "Phenolphthalein stops halfway at the hydrogencarbonate stage; methyl orange changes inside the steep drop at full neutralisation."
    },
    {
      q: "3. Which indicator fits titrating ethanoic acid (CH₃COOH) with sodium hydroxide?",
      opts: [
        "Methyl orange, because ethanoic acid is an acid",
        "Phenolphthalein, because the salt makes the equivalence point slightly alkaline (pH ~ 8.7)",
        "Any indicator gives the exact same titre"
      ],
      a: 1,
      why: "Sodium ethanoate is slightly alkaline at equivalence, so phenolphthalein (8.3–10.0) changes inside the steep part of the curve."
    },
    {
      q: "4. In a timed practical, which sentence earns the precaution mark?",
      opts: [
        "Always rinse the burette with acid before filling.",
        "I will be careful not to leave air bubbles in the jet.",
        "The funnel was removed from the burette so no extra drops fell in during the run."
      ],
      a: 2,
      why: "WAEC practical precautions must be written in the past tense and state the reason."
    }
  ]
};
