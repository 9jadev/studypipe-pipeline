/* Lesson 06 · Intersecting Chords, Tangent–Secant & Arc–Chord Links (JAMB Focus)
   Data for Sort Game, Ratio Explorer, Bridge Challenge, and 12 WAEC/NECO/JAMB MCQs (window.LESSON_QUIZ). */
window.L06 = {
  bins: {
    "internal-chords": "Internal Chords (AX·XB = CX·XD)",
    "external-secant": "Tangent–Secant / Secant–Secant (whole length!)",
    "mensuration-chord": "Arc & Chord Mensuration Link"
  },
  items: [
    {
      id: "ic1", emo: "✕", bin: "internal-chords",
      name: "Two chords AB and CD cross at X inside the circle; find XD",
      why: "Internal junction X: multiply the two pieces of each chord from X (AX · XB = CX · XD)."
    },
    {
      id: "ic2", emo: "𝑥²", bin: "internal-chords",
      name: "Chords cross at X; total CD = 13 cm with PX = 3 cm, XQ = 12 cm",
      why: "Internal chord split: set RX = x and XS = 13 − x, so x(13 − x) = 3 × 12 = 36."
    },
    {
      id: "ic3", emo: "⊥", bin: "internal-chords",
      name: "Diameter AB cuts perpendicular chord CD at M; AM · MB = CM²",
      why: "Special case of internal intersecting chords where perpendicular diameter bisects CD (CM = MD)."
    },
    {
      id: "es1", emo: "↗", bin: "external-secant",
      name: "Tangent PT meets secant PEF outside at P; PE = 4 m, EF = 5 m",
      why: "External tangent–secant: always add outer + inner to get whole PF = 4 + 5 = 9 m, so PT² = 36."
    },
    {
      id: "es2", emo: "∠", bin: "external-secant",
      name: "Two secants PEF and PGH meet outside at P; find inner chord GH",
      why: "External secant–secant: outer × whole = outer × whole (PE · PF = PG · PH), then subtract PG."
    },
    {
      id: "es3", emo: "⚠", bin: "external-secant",
      name: "Why 4 × 5 = 20 is a fatal MCQ trap when PE = 4, EF = 5",
      why: "Multiplying outer segment PE by inner chord EF skips adding PE to form whole secant PF."
    },
    {
      id: "mc1", emo: "◠", bin: "mensuration-chord",
      name: "Given r = 21 cm and central angle 60°; find curved rim length",
      why: "Curved arc length uses the fraction of the full circumference: s = (θ ÷ 360°) × 2πr."
    },
    {
      id: "mc2", emo: "📐", bin: "mensuration-chord",
      name: "Given r = 10 m and central angle 108°; find straight chord length",
      why: "Halving isosceles △OAB gives straight chord length c = 2r sin(θ ÷ 2)."
    },
    {
      id: "mc3", emo: "🔄", bin: "mensuration-chord",
      name: "Given arc length s and radius r, find θ first, then straight chord c",
      why: "Mensuration two-step: recover θ from s = (θ ÷ 360°) × 2πr, then substitute θ/2 into c = 2r sin(θ/2)."
    },
    {
      id: "es4", emo: "◎", bin: "external-secant",
      name: "Secant from external P (distance d from O) passes through O: PT² = (d − r)(d + r)",
      why: "Outer PE = d − r and whole secant PF = d + r, giving PT² = (d − r)(d + r) = d² − r² (matches Pythagoras!)."
    }
  ],

  refPin: 0,
  pins: [
    {
      label: "AX = 6, XB = 4, CX = 3",
      short: "6·4 / 3·?",
      tag: "Internal Chords",
      sim: "△AXC ~ △DXB (AAA) → AX / DX = CX / BX",
      calc: "AX · XB = CX · XD → 6 × 4 = 3 × XD → XD = 24 ÷ 3 = 8 m (total CD = 11 m).",
      note: "Uncle Musa's buried stage conduits: both area rectangles lock to 24 m²."
    },
    {
      label: "PX = 3, XQ = 12, CD = 13",
      short: "3·12 / sum 13",
      tag: "Quadratic Split (JAMB)",
      sim: "△PXR ~ △SXQ (AAA) → x(13 − x) = 3 × 12 = 36",
      calc: "x² − 13x + 36 = 0 → (x − 4)(x − 9) = 0 → RX = 4 cm, XS = 9 cm.",
      note: "When total chord length is given, write the two pieces as x and (L − x), then check which root is shorter."
    },
    {
      label: "PE = 4, EF = 5 → PT",
      short: "PE=4, EF=5",
      tag: "Tangent–Secant",
      sim: "△PTE ~ △PFT (AAA) → PT / PF = PE / PT",
      calc: "Whole secant PF = 4 + 5 = 9 m → PT² = 4 × 9 = 36 → PT = 6 m.",
      note: "Never multiply 4 × 5 = 20! Always add outer + inner to reach the far rim F."
    },
    {
      label: "PT = 12, PB = 8 → BC",
      short: "PT=12, PB=8",
      tag: "Reverse Secant (Inner Chord)",
      sim: "△PTB ~ △PCT (AAA) → PT² = PB · PC",
      calc: "Whole secant PC = 12² ÷ 8 = 144 ÷ 8 = 18 cm → inner chord BC = 18 − 8 = 10 cm.",
      note: "Two-step UTME favourite: PT² ÷ PB gives the WHOLE secant PC, so subtract PB to get chord BC."
    },
    {
      label: "r = 21 cm, θ = 60°",
      short: "r=21, θ=60°",
      tag: "Arc & Chord Mensuration",
      sim: "Perpendicular OM splits △OAB into two 30°–60°–90° right triangles",
      calc: "Arc s = (60° ÷ 360°) × 2 × (22/7) × 21 = 22 cm; Chord c = 2 × 21 × sin(30°) = 21 cm.",
      note: "The curved arc (22 cm) is always slightly longer than the straight chord (21 cm) between the same two rim points."
    }
  ],

  bridge: [
    {
      q: "Inside the Oke-Ado stage, conduits AB and CD cross at X with AX = 6 m, XB = 4 m, and CX = 3 m. Bola adds 6 + 4 = 10 and writes XD = 7 m. What is the true length of XD?",
      o: ["7 m (because 6 + 4 = 3 + 7)", "8 m (because AX · XB = CX · XD → 24 ÷ 3 = 8 m)", "2 m (because 6 − 4 = 2 m)"],
      a: 1,
      why: "Intersecting chord segments multiply, never add: 6 × 4 = 24, so XD = 24 ÷ 3 = 8 m (total conduit CD = 11 m)."
    },
    {
      q: "Outside the rim, secant duct PEF enters at E (PE = 4 m) and runs 5 m inside to F. Bola computes PT² = 4 × 5 = 20. Which factor did Bola get wrong?",
      o: ["He used inner chord EF (5 m) instead of whole secant PF = 4 + 5 = 9 m", "He forgot to add 4 + 5 and divide by 2", "He should have used PT = PE + EF = 9 m"],
      a: 0,
      why: "Because △PTE ~ △PFT, the matching side is the WHOLE secant PF = PE + EF = 9 m, giving PT² = 4 × 9 = 36 and PT = 6 m."
    },
    {
      q: "Uncle Musa also checks a second external secant PGH from the same power box P with outer segment PG = 3 m. What is the inner chord length GH?",
      o: ["12 m (stopping at whole secant PH)", "9 m (whole PH = 36 ÷ 3 = 12 m, minus outer PG = 3 m)", "6 m (matching PT = 6 m)"],
      a: 1,
      why: "PG · PH = PT² = 36, so whole secant PH = 36 ÷ 3 = 12 m; subtracting outer PG = 3 m leaves inner chord GH = 9 m."
    }
  ]
};

window.LESSON_QUIZ = [
  {
    q: "Two chords AB and CD intersect internally at point X inside a circle. Which equation is always true?",
    o: ["AX + XB = CX + XD", "AX · XC = BX · XD", "AX · XB = CX · XD", "AB² = CX · XD"],
    a: 2,
    e: "By similar triangles △AXC ~ △DXB, the products of the two parts of each chord measured from the junction X are equal: AX · XB = CX · XD. A repeats Bola's addition mistake; B mixes segments from two different chords; D applies to an external tangent squared rather than an internal chord."
  },
  {
    q: "Chords PQ and RS intersect inside a circle at X. Given PX = 9 cm, XQ = 4 cm, and RX = 6 cm, calculate the total length of chord RS.",
    o: ["6 cm", "13 cm", "7 cm", "12 cm"],
    a: 3,
    e: "Use intersecting chords (PX · XQ = RX · XS) to find XS: s = (9 × 4) ÷ 6 = 36 ÷ 6 = 6 cm. Add RX + XS for the total length of RS: c = 6 cm + 6 cm = 12 cm. A stops at XS without adding RX. B adds 9 + 4 = 13 directly. C takes 13 − 6."
  },
  {
    q: "Chords AB and CD cross internally at X. Given AX = 4 cm, XB = 10 cm, total chord CD = 13 cm, and CX < XD, calculate CX.",
    o: ["8 cm", "5 cm", "6.5 cm", "4 cm"],
    a: 1,
    e: "Let CX = x and XD = 13 − x. By intersecting chords, x(13 − x) = 4 × 10 = 40, giving x² − 13x + 40 = 0 and (x − 5)(x − 8) = 0. Since CX is the shorter segment: c = 13 cm − 8 cm = 5 cm. A picks the larger root XD instead of CX. C halves CD. D assumes CX = AX."
  },
  {
    q: "From external point P, tangent PT touches a circle at T and secant PAB cuts the circle at A and B (with A between P and B). Given PA = 3 cm and AB = 9 cm, calculate PT.",
    o: ["6 cm", "5.2 cm", "18 cm", "3 cm"],
    a: 0,
    e: "First add the outer segment and inner chord to get the whole secant PB: b = 3 cm + 9 cm = 12 cm. Apply PT² = PA · PB: t = √(3 × 12) = √36 = 6 cm. B (√27 ≈ 5.2 cm) is the classic outer-times-inner trap (3 × 9 instead of 3 × 12). C forgets the square root and halves 36."
  },
  {
    q: "From external point P, tangent PT = 10 cm touches a circle at T, and secant PQR cuts the circle at Q and R with outer segment PQ = 5 cm. Calculate the length of chord QR.",
    o: ["20 cm", "25 cm", "15 cm", "2 cm"],
    a: 2,
    e: "Using PT² = PQ · PR, find the whole secant PR: w = 10² ÷ 5 = 100 ÷ 5 = 20 cm. Subtract outer segment PQ to obtain chord QR: c = 20 cm − 5 cm = 15 cm. A stops at whole secant PR. B adds PQ instead of subtracting it. D divides 10 by 5 without squaring PT."
  },
  {
    q: "Two secants PAB and PCD meet outside a circle at P. Given PA = 4 cm, chord AB = 11 cm, and PC = 5 cm, calculate the inner chord CD.",
    o: ["12 cm", "8.8 cm", "3.8 cm", "7 cm"],
    a: 3,
    e: "Find whole secant PB: b = 4 cm + 11 cm = 15 cm. Use PA · PB = PC · PD for whole secant PD: d = (4 × 15) ÷ 5 = 60 ÷ 5 = 12 cm. Subtract outer segment PC for chord CD: c = 12 cm − 5 cm = 7 cm. A stops at whole secant PD. B and C multiply PA by inner chord AB (4 × 11) instead of whole secant PB."
  },
  {
    q: "To prove AX · XB = CX · XD for chords AB and CD crossing inside a circle at X, chords AC and BD are drawn. Why is △AXC similar to △DXB?",
    o: [
      "By AAA: ∠CAX = ∠BDX (angles in the same segment) and ∠AXC = ∠DXB (vertically opposite)",
      "By RHS: both triangles are right-angled at X",
      "By SSS: the chords are always bisected at X",
      "Because AB and CD are always equal in length"
    ],
    a: 0,
    e: "Joining AC and BD shows ∠CAX = ∠BDX (angles in the same segment standing on chord BC) and ∠AXC = ∠DXB (vertically opposite angles), so the third angles match too, proving △AXC ~ △DXB (AAA) and giving AX/DX = CX/BX."
  },
  {
    q: "Why does the tangent–secant theorem use the whole distance PF rather than the inner chord EF in PT² = PE · PF?",
    o: [
      "Because ∠PTF is always 90°",
      "Because △PTE is similar to the whole triangle △PFT, whose side facing ∠PTE is PF",
      "Because EF is curved rather than straight",
      "Because PE and EF always have equal lengths"
    ],
    a: 1,
    e: "By angle in alternate segment, ∠PTE = ∠PFT, and ∠P is shared by △PTE and △PFT. Thus △PTE ~ △PFT (AAA), giving PT/PF = PE/PT and hence PT² = PE · PF."
  },
  {
    q: "Two points on the rim of a circular brass tray of radius 14 cm subtend a central angle of 90°. Taking π = 22/7, calculate the minor arc length and the straight chord length (to 1 d.p. for the chord).",
    o: [
      "Arc = 22 cm and chord = 14.0 cm",
      "Arc = 44 cm and chord = 19.8 cm",
      "Arc = 22 cm and chord = 19.8 cm",
      "Arc = 22 cm and chord = 28.0 cm"
    ],
    a: 2,
    e: "First find full circumference: C = 2 × ((22 ÷ 7) × 14 cm) = 2 × 44 cm = 88 cm. Minor arc length: s = (90° ÷ 360°) × 88 cm = 0.25 × 88 cm = 22 cm. Half-angle is 45°, so chord length: c = (2 × 14 cm) × sin(45°) = 28 cm × sin(45°) = 28 cm × 0.7071 = 19.8 cm. A uses radius 14 cm for the chord. B uses 180° for the arc. D uses diameter 28 cm for the chord."
  },
  {
    q: "Diameter AB of a circle cuts a perpendicular chord CD at M. If AM = 4 cm and MB = 16 cm, calculate the full length of chord CD.",
    o: ["8 cm", "10 cm", "20 cm", "16 cm"],
    a: 3,
    e: "Because diameter AB is perpendicular to CD, it bisects CD so CM = MD. By intersecting chords, CM² = AM · MB, so half-chord CM is: h = √(4 × 16) = √64 = 8 cm. Full chord CD: c = 2 × 8 cm = 16 cm. A stops at half-chord CM. B gives the radius (20 ÷ 2). C gives the diameter (4 + 16)."
  },
  {
    q: "From external point P at distance d from centre O of a circle of radius r, a secant passes straight through O, cutting the near rim at E and the far rim at F. Which expression equals PT² for a tangent PT from P?",
    o: ["d² + r²", "d² − r²", "2dr − 2r²", "(d + r)²"],
    a: 1,
    e: "The outer segment is PE = d − r and the whole secant is PF = d + r. Thus PT² = PE · PF = (d − r)(d + r) = d² − r², which agrees directly with Pythagoras' theorem in right-angled △OTP (Lesson 04). C is the outer-times-inner trap (d − r)(2r)."
  },
  {
    q: "An arc of a circle of radius 12 cm has length 8π cm. Calculate the central angle θ subtended by the arc and the straight chord length (to 1 d.p.).",
    o: [
      "θ = 120° and chord = 20.8 cm",
      "θ = 120° and chord = 24.0 cm",
      "θ = 60° and chord = 12.0 cm",
      "θ = 240° and chord = 20.8 cm"
    ],
    a: 0,
    e: "Full circumference is 2π × 12 = 24π cm, so central angle θ is: a = (8 ÷ 24) × 360° = (1 ÷ 3) × 360° = 120°. Half-angle is 60°, giving chord length: c = (2 × 12 cm) × sin(60°) = 24 cm × sin(60°) = 24 cm × 0.8660 = 20.8 cm. B uses the diameter instead of multiplying by sin 60°. C divides 8π by 48π or confuses chord with radius."
  }
];
