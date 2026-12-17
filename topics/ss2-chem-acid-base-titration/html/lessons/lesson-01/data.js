/* Lesson 01 · Data & Quiz: Acids, Bases, Salts & Indicators
   Sources: 02-lesson.md (Lesson 01) & 03-questions.md (Lesson 01 Part 1).
   Calculation chains in explanations are plain text for StudyMath v3 (compile-math.mjs). */
window.L01 = {
  wonderSeeds: [
    "Use something that changes colour (Tobi)",
    "Does zobo change colour? (Kemi)",
    "Is a strong acid the same as a corrosive one? (Uche)",
    "Does neutral mean harmless? (Sade)"
  ],

  bins: {
    acid: "Acid",
    alkali: "Alkali",
    neutral: "Neutral"
  },

  items: [
    { id: "lime", name: "Lime juice", emo: "🍋", bin: "acid", why: "Contains citric acid; turns blue litmus red." },
    { id: "vinegar", name: "Vinegar-like sour water", emo: "🥣", bin: "acid", why: "Contains ethanoic acid (sour ogi water)." },
    { id: "hcl", name: "Dilute hydrochloric acid", emo: "🧪", bin: "acid", why: "Releases H⁺ (as H₃O⁺) in water." },
    { id: "zobo", name: "Zobo drink", emo: "🌺", bin: "acid", why: "Hibiscus extract is acidic; the red dye itself acts as an indicator." },
    { id: "caustic", name: "Caustic soda solution", emo: "🧼", bin: "alkali", why: "Sodium hydroxide (NaOH) dissolves in water to release OH⁻." },
    { id: "limewater", name: "Limewater", emo: "🥛", bin: "alkali", why: "Aqueous calcium hydroxide, Ca(OH)₂, is an alkali." },
    { id: "ash", name: "Wood-ash lye", emo: "🪵", bin: "alkali", why: "Contains potassium carbonate, the traditional Nigerian soap base." },
    { id: "water", name: "Distilled water", emo: "💧", bin: "neutral", why: "Pure water has pH 7; neither acid nor alkali." },
    { id: "sugar", name: "Sugar solution", emo: "🍬", bin: "neutral", why: "Dissolves without releasing H⁺ or OH⁻ ions." },
    { id: "nacl", name: "Sodium chloride solution", emo: "🧂", bin: "neutral", why: "A salt of a strong acid (HCl) and a strong base (NaOH)." }
  ],

  pins: [
    { pH: 1, kind: "Acidic", litmus: "Red", mo: "Red", mr: "Red", pp: "Colourless", note: "Strongly acidic (like dilute HCl). Plenty of H₃O⁺ ions." },
    { pH: 3, kind: "Acidic", litmus: "Red", mo: "Red", mr: "Red", pp: "Colourless", note: "Acidic (like lime juice or vinegar). Methyl orange is still red." },
    { pH: 5, kind: "Weakly acidic", litmus: "Red-purple", mo: "Yellow", mr: "Red-orange", pp: "Colourless", note: "Mildly acidic. Methyl orange has already turned yellow (above pH 4.4)." },
    { pH: 7, kind: "Neutral", litmus: "Purple (unchanged)", mo: "Yellow", mr: "Yellow", pp: "Colourless", note: "Neutral (pure water). Methyl orange is yellow here too, so it cannot separate water from alkali." },
    { pH: 9, kind: "Alkaline", litmus: "Blue", mo: "Yellow", mr: "Yellow", pp: "Faint pink", note: "Alkaline. Phenolphthalein starts turning pink above pH 8.3." },
    { pH: 11, kind: "Alkaline", litmus: "Blue", mo: "Yellow", mr: "Yellow", pp: "Bright pink", note: "Clearly alkaline (like soapy water). Phenolphthalein is bright pink." },
    { pH: 13, kind: "Strongly alkaline", litmus: "Blue", mo: "Yellow", mr: "Yellow", pp: "Bright pink", note: "Strongly alkaline (like concentrated NaOH). Never touch or taste." }
  ],

  indicators: [
    { name: "Litmus", acid: "Red", alkali: "Blue", range: "5.0 – 8.0", best: "Quick acid / alkali check (too wide for titration)" },
    { name: "Methyl orange", acid: "Red", alkali: "Yellow", range: "3.1 – 4.4", best: "Strong acid + strong or weak base (e.g. HCl + Na₂CO₃)" },
    { name: "Methyl red", acid: "Red", alkali: "Yellow", range: "4.4 – 6.2", best: "Strong acid + weak base" },
    { name: "Phenolphthalein", acid: "Colourless", alkali: "Pink", range: "8.3 – 10.0", best: "Weak acid + strong base (and strong/strong)" }
  ],

  bridge: {
    bottles: [
      { id: "jerrycan", label: "White jerrycan", clue: "Turns phenolphthalein bright pink; turns red litmus blue.", answer: "alkali" },
      { id: "kemi", label: "Mama Kemi's bottle", clue: "Turns methyl orange red; leaves phenolphthalein colourless.", answer: "acid" },
      { id: "plain", label: "Third clear bottle", clue: "Leaves both red and blue litmus unchanged; phenolphthalein stays colourless.", answer: "neutral" }
    ]
  }
};

window.LESSON_QUIZ = [
  {
    q: "In water, every acid releases which ion?",
    o: ["OH⁻", "H⁺ (present as H₃O⁺)", "Na⁺", "Cl⁻"],
    a: 1,
    e: "What makes a substance an acid is the hydrogen ion it releases in water, written H⁺ or H₃O⁺. A is the ion released by an alkali, the opposite behaviour. D is wrong because only some acids (hydrochloric acid, for one) contain chloride; sulfuric acid and ethanoic acid contain none, yet they are acids."
  },
  {
    q: "Tobi touches a strip of blue litmus paper to a drop of lime juice. What does the paper do?",
    o: ["It turns purple", "It stays blue", "It turns yellow", "It turns red"],
    a: 3,
    e: "Lime juice contains citric acid, and an acid turns blue litmus red. A purple strip is what litmus looks like in a neutral liquid, so A would suit distilled water. B is what happens in an alkali. C is never a litmus colour (yellow is the colour of methyl orange in alkali)."
  },
  {
    q: "Which statement correctly describes a salt?",
    o: [
      "It is a compound whose positive ion came from a base (a metal or NH₄⁺) and whose negative ion came from an acid",
      "It is the substance that makes an indicator change colour",
      "It is the liquid left after an acid has been diluted to pH 7",
      "It is any compound that dissolves in water"
    ],
    a: 0,
    e: "In sodium chloride the Na⁺ ion comes from sodium hydroxide and the Cl⁻ ion from hydrochloric acid. B describes an indicator, not a salt. C confuses a salt with a neutral solution. D is too wide: sugar dissolves in water but is not a salt."
  },
  {
    q: "A clear liquid from an unlabelled jerrycan turns methyl orange yellow and phenolphthalein pink. What is the liquid?",
    o: ["An acid", "Neutral", "An alkali", "Impossible to say without a pH meter"],
    a: 2,
    e: "Phenolphthalein turns pink only above about pH 8.3, so a pink result means the liquid is alkaline. Yellow methyl orange agrees with this but cannot decide the matter alone, because methyl orange is also yellow in neutral water. B tempts students who read only the methyl orange result. D is wrong: two indicators together are enough to classify the liquid."
  },
  {
    q: "Distilled water and sodium hydroxide solution both give a yellow colour with methyl orange. Which test separates them safely?",
    o: [
      "Add phenolphthalein: pink in sodium hydroxide, colourless in water",
      "Add blue litmus paper: it turns red in sodium hydroxide",
      "Add one more drop of methyl orange: it turns red in water",
      "Taste a drop of each and compare"
    ],
    a: 0,
    e: "Methyl orange has no way to tell neutral from alkaline, since it is yellow in both. Phenolphthalein is colourless in water and pink in alkali, so it separates them. B has the litmus colour wrong: an alkali leaves blue litmus blue (it would turn red litmus blue). C is false because more indicator does not change its colour. D is never allowed: chemicals are not tasted, and alkalis burn."
  },
  {
    q: "Mr Ayo adds dilute hydrochloric acid to sodium carbonate solution and fizzing starts. Which products form?",
    o: [
      "Sodium chloride and hydrogen",
      "Sodium chloride, water and carbon dioxide",
      "Sodium hydroxide, water and carbon dioxide",
      "Sodium chloride and water only"
    ],
    a: 1,
    e: "An acid with a carbonate gives a salt, water and carbon dioxide: 2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂. The gas is the fizz, and it turns limewater milky. A is what an acid does with a reactive metal, not with a carbonate. D leaves out the gas, so it cannot explain the fizzing."
  },
  {
    q: "Which is the balanced equation for sulfuric acid reacting with sodium hydroxide?",
    o: [
      "H₂SO₄ + NaOH → Na₂SO₄ + H₂O",
      "H₂SO₄ + 2NaOH → NaSO₄ + 2H₂O",
      "H₂SO₄ + 2NaOH → Na₂SO₄ + H₂",
      "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O"
    ],
    a: 3,
    e: "Two sodium ions are needed to balance the sulfate ion (SO₄²⁻), so two NaOH are used and two H₂O form. The acid and the alkali are in the ratio 1 : 2. A has two Na on the right but only one on the left. B writes the salt as NaSO₄, which does not balance the charges. C gives hydrogen gas instead of water, which is wrong for neutralisation."
  },
  {
    q: "Dilute HCl neutralises NaOH solution. Which ionic equation is correct, and which ions are spectators?",
    o: [
      "Na⁺ + Cl⁻ → NaCl, with H⁺ and OH⁻ as spectators",
      "H⁺ + Cl⁻ → HCl, with Na⁺ and OH⁻ as spectators",
      "H⁺ + OH⁻ → H₂O, with Na⁺ and Cl⁻ as spectators",
      "H⁺ + OH⁻ → H₂O, with H⁺ and Cl⁻ as spectators"
    ],
    a: 2,
    e: "Neutralisation is the joining of H⁺ from the acid with OH⁻ from the alkali to make water. Na⁺ and Cl⁻ are unchanged and stay dissolved, so they are the spectators (they form solid NaCl only if the water is evaporated). A reverses the roles, which is the main trap. D names H⁺ as a spectator although it is one of the ions that react."
  },
  {
    q: "What is the molar mass of sodium carbonate, Na₂CO₃? (H = 1, C = 12, O = 16, Na = 23)",
    o: ["83 g mol⁻¹", "74 g mol⁻¹", "51 g mol⁻¹", "106 g mol⁻¹"],
    a: 3,
    e: "Count every atom: 2 × 23 = 46 g mol⁻¹ for sodium, and 3 × 16 = 48 g mol⁻¹ for oxygen. Then M = 46 + 12 + 48 = 106 g mol⁻¹. A counts only one sodium (23 + 12 + 48). B counts only one oxygen (46 + 12 + 16). C ignores every subscript (23 + 12 + 16)."
  },
  {
    q: "The formula of ethanoic acid is CH₃COOH. What is its molar mass? (H = 1, C = 12, O = 16)",
    o: ["60 g mol⁻¹", "59 g mol⁻¹", "44 g mol⁻¹", "29 g mol⁻¹"],
    a: 0,
    e: "CH₃COOH is C₂H₄O₂: 2 × 12 = 24 g mol⁻¹, 4 × 1 = 4 g mol⁻¹ and 2 × 16 = 32 g mol⁻¹. Then M = 24 + 4 + 32 = 60 g mol⁻¹. B forgets the acid hydrogen at the end (24 + 3 + 32). C counts only one oxygen (24 + 4 + 16). D counts one C, one H and one O only (12 + 1 + 16)."
  },
  {
    q: "Mama Sade's jerrycan liquid turns phenolphthalein a bright pink. Which statement is correct?",
    o: [
      "It contains exactly 0.400 mol dm⁻³ of sodium hydroxide",
      "It is a strong alkali because the pink is bright",
      "It is alkaline, but the colour does not show how much alkali it holds",
      "It is neutral because the pink is faint"
    ],
    a: 2,
    e: "An indicator shows which side of neutral a liquid is on. It is a clue, not a measurement. The depth of the pink depends on how many drops were added and on the light, not on the strength. A and B read a number or a strength into a colour. D is wrong because any pink with phenolphthalein means alkaline, never neutral."
  },
  {
    q: "Mama Kemi's sour liquid turns methyl orange red. Uche says: \"So it is a strong acid.\" Which reply is correct?",
    o: [
      "Correct: red methyl orange always means that the liquid contains a strong acid",
      "Partly: it shows acid, not how much, so a titration is needed",
      "Wrong: red methyl orange shows that the liquid is an alkali, not an acid",
      "Wrong: methyl orange cannot detect acids at all, only alkalis"
    ],
    a: 1,
    e: "Methyl orange is red in acid, but a weak acid such as dilute vinegar and a strong acid can give the same red. The colour sorts the liquid into acid or alkali; to find how much acid is present we must measure, which is what the unit does next. C reverses the colours, and D is false because acid is exactly what the red shows."
  }
];
