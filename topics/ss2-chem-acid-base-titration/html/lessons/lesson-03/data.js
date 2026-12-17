/* Lesson 03 · The Titration Practical — data, Sort game items, Position Explorer pins, Expected titres, and 12 WAEC/NECO/JAMB MCQs. */
window.L03 = {
  bins: {
    do: "Do",
    dont: "Don't",
    optional: "Optional (recommended)"
  },

  items: [
    { id: "rinse-bur", emo: "🧪", name: "Rinse the burette with the acid it will hold", bin: "do",
      why: "A water film would dilute the acid and raise the titre." },
    { id: "rinse-pip", emo: "💧", name: "Rinse the pipette with the alkali it will draw", bin: "do",
      why: "So the pipetted 25.0 cm³ is not diluted by leftover water." },
    { id: "rinse-flk-w", emo: "🫧", name: "Rinse the conical flask with distilled water", bin: "do",
      why: "A drop of pure water does not change the moles of alkali delivered by the pipette." },
    { id: "rinse-flk-a", emo: "⚠️", name: "Rinse the conical flask with the alkali", bin: "dont",
      why: "Extra alkali would cling to the glass and add unknown moles to the flask." },
    { id: "leave-funnel", emo: "🔻", name: "Leave the funnel in the burette during the titration", bin: "dont",
      why: "Drops clinging to the funnel can fall in after the initial reading and lower the titre." },
    { id: "clear-bubble", emo: "💨", name: "Remove the air bubble from the burette jet", bin: "do",
      why: "If the bubble escapes mid-run, the scale shows a larger volume than really entered the flask." },
    { id: "eye-level", emo: "👁️", name: "Read the bottom of the meniscus at eye level", bin: "do",
      why: "Reading from above or below introduces parallax error." },
    { id: "white-tile", emo: "⬜", name: "Place the flask on a white tile", bin: "do",
      why: "A white background makes the first faint permanent colour change easy to spot." },
    { id: "ind-bur", emo: "🎨", name: "Add the indicator to the burette", bin: "dont",
      why: "The indicator belongs in the conical flask (2–3 drops) so the whole reacting mixture changes colour." },
    { id: "rough-first", emo: "⚡", name: "Run a rough titration first", bin: "optional",
      why: "It is a recommended guide so later accurate runs can slow to drop-by-drop about 2 cm³ before the end-point." }
  ],

  pins: [
    { v: 0.00, label: "0.00 cm³", colour: "Yellow", ph: 12.9, stage: "Before start",
      note: "The flask holds 25.0 cm³ of 0.0800 mol dm⁻³ NaOH with methyl orange. No acid has been added yet, so the solution is strongly alkaline and bright yellow." },
    { v: 10.00, label: "10.00 cm³", colour: "Yellow", ph: 12.5, stage: "Half-way",
      note: "Half of the alkali has been neutralised (n(HCl) = 0.00100 mol). Excess OH⁻ still keeps the pH high, so methyl orange stays yellow." },
    { v: 19.50, label: "19.50 cm³", colour: "Yellow (streaks)", ph: 11.2, stage: "0.50 cm³ before",
      note: "Only 0.50 cm³ remains before the end-point! Each drop makes a brief orange streak that vanishes on swirling. Slow down to single drops now." },
    { v: 20.00, label: "20.00 cm³", colour: "Orange (permanent)", ph: 4.4, stage: "End-point!",
      note: "Exact neutralisation of 0.00200 mol NaOH by 0.00200 mol HCl. The first permanent orange colour stays for 30 s on swirling: stop and record!" },
    { v: 20.50, label: "20.50 cm³", colour: "Red (overshot)", ph: 3.0, stage: "Overshot (+0.50 cm³)",
      note: "Too much acid! Excess H⁺ pushes the pH below 3.1, turning methyl orange deep red. This titre is 2.5 % too high and must not be used if overshot." }
  ],

  expected: [
    { trial: "Rough", initial: "0.00", final: "20.80", titre: "20.80", colour: "Red (overshot)", use: false },
    { trial: "1", initial: "0.00", final: "20.10", titre: "20.10", colour: "Orange", use: true },
    { trial: "2", initial: "0.00", final: "20.00", titre: "20.00", colour: "Orange", use: true },
    { trial: "3", initial: "0.00", final: "20.10", titre: "20.10", colour: "Orange", use: true }
  ],
  classTitre: 20.00,
  tobiMean: 20.07,
  C_acid: 0.100,
  V_aliquot: 25.0
};

window.LESSON_QUIZ = [
  {
    q: "Which apparatus is used to measure exactly 25.0 cm³ of the alkali into the conical flask?",
    o: [
      "A bulb pipette with a ring mark on its neck",
      "A 250 cm³ measuring cylinder",
      "A beaker marked at 25 cm³",
      "A teat dropper squeezed until about 25 cm³ is in the flask"
    ],
    a: 0,
    e: "A bulb pipette delivers one fixed volume very accurately, which is what an aliquot needs. A measuring cylinder, a marked beaker and a dropper are far less accurate, so the moles in the flask would not be known well. The burette is kept for the solution that is added slowly to the flask."
  },
  {
    q: "With what should the conical flask be rinsed before the alkali is pipetted into it?",
    o: [
      "The acid that will be in the burette",
      "Distilled water only",
      "The alkali that is being pipetted",
      "A few drops of the indicator"
    ],
    a: 1,
    e: "The moles in the flask come from the pipette, and a film of distilled water does not change that number. A rinse with the alkali (C) would leave extra moles behind, and a rinse with the acid (A) would react before the titration starts. The burette and the pipette are the pieces that are rinsed with the solution they will hold; the flask is not."
  },
  {
    q: "Why is the filter funnel removed from the top of the burette before the initial reading is taken?",
    o: [
      "It would make the indicator change colour too early, before the end-point is reached",
      "It would dilute the acid in the burette as the titration went on, so more acid was needed",
      "It would warm the acid in the burette and speed up the reaction a great deal",
      "Drops left in it can fall in after the first reading, spoiling the readings"
    ],
    a: 3,
    e: "The readings are only trustworthy if the only change in the burette is the liquid that runs out of the tap. Drops creeping down from the funnel add liquid to the burette after the initial reading and spoil the difference between the two readings: the recorded titre comes out too low."
  },
  {
    q: "A small air bubble sits in the burette jet at the start but is washed out during the titration. What is the effect on the titre?",
    o: [
      "The titre is too low",
      "There is no effect, because air is not a liquid",
      "The titre is too high",
      "The end-point colour appears sooner"
    ],
    a: 2,
    e: "When the bubble leaves, the liquid in the burette falls to fill the jet, so the scale shows a volume delivered that is larger than the volume that really reached the flask. The recorded titre is therefore too high."
  },
  {
    q: "The initial burette reading was 1.15 cm³ and the final reading was 21.35 cm³. What is the titre?",
    o: [
      "22.50 cm³",
      "20.20 cm³",
      "−20.20 cm³",
      "21.35 cm³"
    ],
    a: 1,
    e: "The titre is the volume delivered, which is final minus initial: V = 21.35 − 1.15 = 20.20 cm³."
  },
  {
    q: "Hydrochloric acid from a burette is run into 25.0 cm³ of sodium hydroxide solution containing methyl orange. What colour change marks the end-point?",
    o: [
      "Yellow to orange",
      "Orange to yellow",
      "Colourless to pink",
      "Pink to colourless"
    ],
    a: 0,
    e: "Methyl orange is yellow in alkali and red in acid. As the acid cancels the alkali the colour moves from yellow to orange, and the first permanent orange is the end-point."
  },
  {
    q: "Sodium hydroxide solution from a burette is run into hydrochloric acid containing phenolphthalein. What colour change marks the end-point?",
    o: [
      "Pink to colourless",
      "Yellow to orange",
      "Colourless to faint pink",
      "Red to orange"
    ],
    a: 2,
    e: "Phenolphthalein is colourless in acid and pink in alkali. With the alkali in the burette the flask starts colourless and the first permanent faint pink shows the end-point."
  },
  {
    q: "A student records the titres 21.40 (rough), 20.15, 20.20 and 20.25 cm³. What is the mean titre?",
    o: [
      "20.50 cm³",
      "60.60 cm³",
      "20.25 cm³",
      "20.20 cm³"
    ],
    a: 3,
    e: "The rough titre is left out because it was overshot. The three accurate titres agree within 0.10 cm³, so they are averaged: mean = (20.15 + 20.20 + 20.25) ÷ 3 = 60.60 ÷ 3 = 20.20 cm³."
  },
  {
    q: "Five titrations gave: 1 (rough) 23.10; 2: 22.45; 3: 22.20; 4: 22.25; 5: 22.30 cm³. Titres are concordant when they agree within 0.10 cm³. Which should be averaged?",
    o: [
      "All five titres",
      "Titres 2, 3, 4 and 5",
      "Titres 3, 4 and 5",
      "Titres 2, 3 and 4"
    ],
    a: 2,
    e: "Titres 3, 4 and 5 differ by at most 0.10 cm³, so they are concordant: mean = (22.20 + 22.25 + 22.30) ÷ 3 = 66.75 ÷ 3 = 22.25 cm³. Titre 2 (22.45 cm³) is 0.25 cm³ above titre 3, outside the limit."
  },
  {
    q: "Why is a white tile placed under the conical flask during a titration?",
    o: [
      "It keeps the flask warm so that the reaction is faster",
      "It catches drops that fall from the burette",
      "It makes the acid and the alkali react completely",
      "It makes the first permanent colour change easy to see"
    ],
    a: 3,
    e: "The indicator colour is only a faint change near the end-point. A white background shows a small change in colour sharply, so the drop that brings the end-point is easier to judge."
  },
  {
    q: "The burette can be read to the nearest 0.05 cm³, so one drop is about 0.05 cm³. What percentage error does one extra drop add to a titre of 25.00 cm³?",
    o: [
      "0.20 %",
      "0.0020 %",
      "0.40 %",
      "500 %"
    ],
    a: 0,
    e: "One drop is 0.05 cm³, so the percentage error is p = (0.05 ÷ 25.00) × 100 % = 0.0020 × 100 % = 0.20 %."
  },
  {
    q: "What is the purpose of the first, rough titration?",
    o: [
      "To find the final concentration of the alkali for the written report",
      "To find the rough titre, so later runs can slow down near it",
      "To rinse the burette with the acid before the real titrations begin",
      "To check that the indicator has not gone bad before the real runs start"
    ],
    a: 1,
    e: "The rough titre is run quickly to find about where the colour changes. In the accurate titrations the acid is run in quickly up to about 2 cm³ before that volume and then drop by drop. A rough titre is never used in the mean."
  }
];
