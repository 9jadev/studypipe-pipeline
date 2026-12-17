/* Lesson 04 · Data: Sort items (10), Angle Explorer pins (4), Bridge steps (3), and 12 WAEC/NECO/JAMB MCQs.
   Source of truth: 02-lesson.md § Lesson 04 & 03-questions.md § Lesson 04. */
window.L04 = {
  bins: {
    "tangent-radius": "Tangent ⊥ Radius Rule",
    "twin-tangents": "Equal Tangents & Kite Symmetry",
    "false-trap": "False Statement / Trap"
  },

  items: [
    {
      id: "t1", emo: "📐",
      name: "Angle between radius OM and tangent KM at contact point M equals 90°",
      bin: "tangent-radius",
      why: "Tangent ⊥ radius at the point of contact always locks ∠OMK = 90°."
    },
    {
      id: "t2", emo: "📏",
      name: "Right-angled △OMK lets you compute KM = √(OK² − r²)",
      bin: "tangent-radius",
      why: "Because ∠OMK = 90°, OK is the hypotenuse and Pythagoras gives KM = √(OK² − r²)."
    },
    {
      id: "t3", emo: "⭕",
      name: "Diameter drawn from contact point M is perpendicular to the tangent at M",
      bin: "tangent-radius",
      why: "A diameter passes through centre O, so it continues the radius OM and also meets the tangent at 90°."
    },
    {
      id: "t4", emo: "⚖️",
      name: "Two tangents from external point K satisfy KM = KN",
      bin: "twin-tangents",
      why: "Tangents drawn from the same external point to a circle always have equal length (proved by RHS)."
    },
    {
      id: "t5", emo: "🔺",
      name: "Joining K to M and N forms isosceles △KMN with ∠KMN = ∠KNM",
      bin: "twin-tangents",
      why: "Equal tangents KM = KN give two equal sides, making △KMN isosceles with equal base angles."
    },
    {
      id: "t6", emo: "✂️",
      name: "Line OK bisects both ∠MKN and ∠MON, and meets chord MN at 90°",
      bin: "twin-tangents",
      why: "Congruent triangles △OMK ≡ △ONK make OK the symmetry axis and perpendicular bisector of chord MN."
    },
    {
      id: "t7", emo: "🪁",
      name: "In kite OMKN, ∠MKN + ∠MON = 180°",
      bin: "twin-tangents",
      why: "Since ∠OMK = ∠ONK = 90°, the remaining two angles in quadrilateral OMKN sum to 360° − 180° = 180°."
    },
    {
      id: "t8", emo: "⚠️",
      name: "A tangent makes 90° with any chord drawn from the point of contact",
      bin: "false-trap",
      why: "Trap! A tangent makes 90° ONLY with the radius (or diameter) at M, never with an off-centre chord."
    },
    {
      id: "t9", emo: "⚠️",
      name: "If external point K sits lower than O, tangent KN is longer than KM",
      bin: "false-trap",
      why: "Trap! A circle is symmetric from every direction around O, so KM and KN are always equal."
    },
    {
      id: "t10", emo: "⚠️",
      name: "The hypotenuse of right-angled △OMK is tangent KM",
      bin: "false-trap",
      why: "Trap! Segment OK lies opposite the 90° angle at M, so OK is ALWAYS the hypotenuse, never KM."
    }
  ],

  refPin: 1,
  pins: [
    {
      label: "Narrow pole (40°)",
      ext: 40,
      central: 140,
      base: 70,
      radChord: 20,
      note: "A distant external pole makes a sharp 40° tangent angle. Central ∠MON = 180° − 40° = 140°, base angle ∠GMN = (180° − 40°) ÷ 2 = 70°, and ∠OMN = 90° − 70° = 20°."
    },
    {
      label: "Oke-Ado Pole G (52°)",
      ext: 52,
      central: 128,
      base: 64,
      radChord: 26,
      note: "Secondary spotlight pole G on the Oke-Ado blueprint: ∠MGN = 52° locks ∠MON = 128°, isosceles base angle ∠GMN = 64°, and ∠OMN = 90° − 64° = 26°."
    },
    {
      label: "Closer pole (68°)",
      ext: 68,
      central: 112,
      base: 56,
      radChord: 34,
      note: "Moving the pole closer widens ∠MGN to 68°. Central ∠MON shrinks to 112° (still summing to 180°), ∠GMN = 56°, and ∠OMN = 34°."
    },
    {
      label: "Square kite (90°)",
      ext: 90,
      central: 90,
      base: 45,
      radChord: 45,
      note: "When ∠MGN = 90°, all four corners of OMGN are 90° — the kite becomes a square of side r! Here ∠MON = 90°, ∠GMN = 45°, and ∠OMN = 45°."
    }
  ],

  bridge: [
    {
      q: "Tower K is 26 m from centre O of the r = 10 m stage. Which segment is the hypotenuse of right-angled △OMK, and what is duct length KM?",
      o: [
        "OK = 26 m is the hypotenuse; KM = √(26² − 10²) = 24 m",
        "KM is the hypotenuse; KM = √(26² + 10²) ≈ 27.9 m",
        "OM = 10 m is the hypotenuse; KM = 26 − 10 = 16 m"
      ],
      a: 0,
      why: "∠OMK = 90° (tangent ⊥ radius), so OK = 26 m opposite the right angle is the hypotenuse, giving KM = √(676 − 100) = √576 = 24 m."
    },
    {
      q: "Bola estimated KM = 22 m and KN = 25 m because tower K sits off to one side. What must KN actually equal?",
      o: [
        "KN = 25 m, because the tower leans towards the north fence",
        "KN = 24 m, equal to KM by RHS congruence on △OMK and △ONK",
        "KN = 26 m, matching distance OK"
      ],
      a: 1,
      why: "Two tangents from the same external point K are always equal (KM = KN = 24 m), regardless of which direction K sits from O."
    },
    {
      q: "At secondary spotlight pole G, the twin tangent rails meet at ∠MGN = 52°. What are central angle ∠MON and chord base angle ∠GMN?",
      o: [
        "∠MON = 52° and ∠GMN = 64°",
        "∠MON = 128° and ∠GMN = 26°",
        "∠MON = 128° and ∠GMN = 64°"
      ],
      a: 2,
      why: "In kite OMGN, ∠MON = 180° − 52° = 128°. In isosceles △GMN (GM = GN), base angle ∠GMN = (180° − 52°) ÷ 2 = 64°."
    }
  ]
};

/* 12 Original WAEC/NECO/JAMB MCQs — Lesson 04 (03-questions.md § Lesson 04) */
window.LESSON_QUIZ = [
  {
    q: "Straight line PQ touches a circle with centre O at a single point T. Which statement is always true?",
    o: [
      "Radius OT is perpendicular to tangent PQ at T (∠OTQ = 90°)",
      "Tangent PQ meets every chord through T at 90°",
      "Radius OT bisects the infinite line PQ",
      "Distance PT always equals radius OT"
    ],
    a: 0,
    e: "By tangent ⊥ radius at point of contact, the radius (or diameter) drawn to the point of contact meets the tangent at 90°. B is false for any chord that does not pass through O. C is impossible for an infinite straight line. D holds only at one specific position of P."
  },
  {
    q: "From external point P, tangent PT touches a circle of centre O and radius 9 cm at T. If OP = 41 cm, calculate the length of PT.",
    o: ["32 cm", "42.0 cm", "40 cm", "20 cm"],
    a: 2,
    e: "Because ∠OTP = 90° (tangent ⊥ radius at point of contact), OP = 41 cm is the hypotenuse of right-angled △OTP. By Pythagoras' theorem: t = √(41² − 9²) = √(1681 − 81) = √1600 = 40 cm. A simply subtracted 41 − 9. B mistakenly treated tangent PT as the hypotenuse. D halved the correct answer."
  },
  {
    q: "Tangent AB of length 21 cm touches a circle with centre O at B. If OA = 29 cm, what is the radius of the circle?",
    o: ["8 cm", "35.8 cm", "10 cm", "20 cm"],
    a: 3,
    e: "Radius OB is perpendicular to tangent AB at B (∠OBA = 90°), making OA = 29 cm the hypotenuse. Find radius OB: r = √(29² − 21²) = √(841 − 441) = √400 = 20 cm. A subtracts without squaring. B adds the squares instead of subtracting. C halves 20 cm."
  },
  {
    q: "Two tangents KM and KN are drawn from external point K to touch a circle with centre O at M and N. Which congruence rule proves KM = KN?",
    o: [
      "AAA, using equal angles at K",
      "RHS, using ∠OMK = ∠ONK = 90°, common hypotenuse OK, and radii OM = ON",
      "ASA, assuming ∠MKO = ∠NKO before proving congruence",
      "SSS, assuming KM = KN directly"
    ],
    a: 1,
    e: "Joining radii OM, ON and line OK forms △OMK and △ONK, which share hypotenuse OK, have equal radii OM = ON, and have ∠OMK = ∠ONK = 90° (tangent ⊥ radius), proving congruence by RHS and hence KM = KN. C and D assume what is to be proved; A shows only similarity."
  },
  {
    q: "Tangents PA and PB from external point P touch a circle with centre O at A and B. If ∠APB = 68°, calculate ∠AOB and ∠PAB.",
    o: [
      "∠AOB = 112° and ∠PAB = 56°",
      "∠AOB = 68° and ∠PAB = 56°",
      "∠AOB = 112° and ∠PAB = 34°",
      "∠AOB = 122° and ∠PAB = 61°"
    ],
    a: 0,
    e: "By tangent ⊥ radius, ∠OAP = ∠OBP = 90°. In quadrilateral OAPB (angle sum of quadrilateral = 360°): o = 360° − (180° + 68°) = 360° − 248° = 112° (giving ∠AOB). Since PA = PB (tangents from an external point are equal), △PAB is isosceles: a = (180° − 68°) ÷ 2 = 112° ÷ 2 = 56° (giving ∠PAB). B assumes ∠AOB = ∠APB. C halves 68° instead of subtracting from 180°."
  },
  {
    q: "Tangents TA and TB from external point T touch a circle with centre O at A and B, and point C lies on the major arc AB. If ∠ATB = 54°, calculate ∠ACB.",
    o: ["126°", "27°", "63°", "54°"],
    a: 2,
    e: "Since ∠OAT = ∠OBT = 90°, find central ∠AOB in quad OATB: a = 360° − (180° + 54°) = 360° − 234° = 126°. Because C lies on the major arc facing minor arc AB (angle at centre = 2 × angle at circumference): c = 126° ÷ 2 = 63°. A stops at central angle ∠AOB. B wrongly halves ∠ATB directly. D sets ∠ACB = ∠ATB."
  },
  {
    q: "A circle is inscribed inside △XYZ, touching sides XY, YZ, and ZX at P, Q, and R respectively. Given XY = 14 cm, YZ = 16 cm, and ZX = 12 cm, calculate XP.",
    o: ["7 cm", "5 cm", "9 cm", "6 cm"],
    a: 1,
    e: "By tangents from an external point are equal, XP = XR, YP = YQ, and ZQ = ZR. Each tangent length appears twice in the perimeter, so find the semiperimeter: s = (14 + 16 + 12) ÷ 2 = 42 ÷ 2 = 21 cm. Subtract side YZ = 16 cm to get XP: a = 21 cm − 16 cm = 5 cm. A wrongly assumes P is the midpoint of XY. C calculates YP instead of XP. D halves ZX."
  },
  {
    q: "In twin-tangent kite OMKN (centre O, tangent contacts M and N, external point K), which statement is false?",
    o: [
      "Symmetry line OK meets chord MN at 90°",
      "Points O, M, K, and N are concyclic on a circle with diameter OK",
      "∠MKN + ∠MON = 180°",
      "Diagonal MN is always equal in length to diagonal OK"
    ],
    a: 3,
    e: "Congruence △OMK ≡ △ONK ensures OK bisects ∠MKN and ∠MON and is the perpendicular bisector of MN (A). Also ∠OMK + ∠ONK = 180°, so OMKN is cyclic with diameter OK (B, C). However, as K moves farther away from O, OK grows without limit while chord MN cannot exceed 2r, so MN ≠ OK in general."
  },
  {
    q: "Tangents PQ and PR from external point P touch a circle with centre O at Q and R. If ∠OQR = 23°, calculate ∠QPR.",
    o: ["23°", "67°", "46°", "134°"],
    a: 2,
    e: "By tangent ⊥ radius, ∠OQP = 90°, so find base angle ∠PQR: b = 90° − 23° = 67°. Since PQ = PR (tangents from an external point are equal), △PQR is isosceles with ∠PRQ = 67°: p = 180° − (2 × 67°) = 180° − 134° = 46°. A copies 23°. B stops at the base angle. D gives central ∠QOR (180° − 46°)."
  },
  {
    q: "A circle with centre O has radius 12 cm. External point K lies 15 cm from O, and tangents KM and KN touch the circle at M and N. Calculate the perimeter of quadrilateral OMKN.",
    o: ["33 cm", "39 cm", "21 cm", "42 cm"],
    a: 3,
    e: "Since ∠OMK = 90° (tangent ⊥ radius), find tangent KM: k = √(15² − 12²) = √(225 − 144) = √81 = 9 cm. By tangents from an external point are equal, KN = 9 cm, while OM = ON = 12 cm. Perimeter of OMKN: P = (2 × 12 cm) + (2 × 9 cm) = 24 cm + 18 cm = 42 cm. A omits one radius or tangent. B adds diagonal OK instead of the two tangents. C gives only the semiperimeter."
  },
  {
    q: "Tangents KM and KN from external point K touch a circle with centre O and radius 15 cm at M and N, where OK = 25 cm. Line OK intersects chord MN at X. Calculate the length of chord MN.",
    o: ["12 cm", "24 cm", "20 cm", "30 cm"],
    a: 1,
    e: "First find tangent KM in right-angled △OMK: k = √(25² − 15²) = √(625 − 225) = √400 = 20 cm. By kite symmetry, OK ⊥ MN and bisects MN at X, so equating two area forms of △OMK gives half-chord MX: h = (15 × 20) ÷ 25 = 300 ÷ 25 = 12 cm. Full chord MN: c = 2 × 12 cm = 24 cm. A stops at half-chord MX. C gives tangent KM. D uses diameter 2r."
  },
  {
    q: "Tangents PA and PB from P touch a circle with centre O at A and B. If ∠APB = (2x + 12)° and ∠AOB = (3x + 38)°, calculate x and base angle ∠PAB.",
    o: [
      "x = 26 and ∠PAB = 58°",
      "x = 26 and ∠PAB = 64°",
      "x = 26 and ∠PAB = 32°",
      "x = 62 and ∠PAB = 22°"
    ],
    a: 0,
    e: "Since ∠OAP = ∠OBP = 90°, ∠APB + ∠AOB = 180°, so 5x + 50 = 180. Solve for x: x = (180 − 50) ÷ 5 = 130 ÷ 5 = 26. Find ∠APB: p = 2 × 26° + 12° = 52° + 12° = 64°. Since PA = PB, base angle ∠PAB in isosceles △PAB is: a = (180° − 64°) ÷ 2 = 116° ÷ 2 = 58°. B stops at ∠APB. C halves ∠APB instead of subtracting from 180°. D wrongly sums 5x + 50 to 360° instead of 180°."
  }
];
