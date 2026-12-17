/* Lesson 02 · Data: Sort game items, stage position presets, bridge reasoning steps,
   and 12 WAEC/NECO/JAMB MCQs (window.LESSON_QUIZ) from 03-questions.md § Lesson 02. */
window.L02 = {
  bins: {
    "centre-twice": "Angle at Centre = 2 × Rim",
    "same-segment": "Angles in the Same Segment",
    "semicircle-90": "Angle in a Semicircle = 90°"
  },

  items: [
    {
      id: "c1", emo: "🎯",
      name: "∠AOB = 124° at O; find ∠ACB on major arc",
      bin: "centre-twice",
      why: "Both angles stand on minor arc AB, so halve the central angle: ∠ACB = 124° ÷ 2 = 62°."
    },
    {
      id: "c2", emo: "🔄",
      name: "C on minor arc AB with ∠ACB = 118°; find ∠AOB",
      bin: "centre-twice",
      why: "Doubling 118° gives the reflex central angle (236°), then 360° − 236° = 124°."
    },
    {
      id: "c3", emo: "📐",
      name: "∠OAB = 28° with centre O; find ∠ACB on major arc",
      bin: "centre-twice",
      why: "Radii OA = OB give ∠AOB = 180° − 56° = 124°, then Theorem 1 halves it to 62°."
    },
    {
      id: "s1", emo: "🎀",
      name: "Chords PR & QS cross; ∠QPR = 34° → find ∠QSR",
      bin: "same-segment",
      why: "∠QPR and ∠QSR both stand on chord QR from the same side, so ∠QSR = 34°."
    },
    {
      id: "s2", emo: "🦋",
      name: "Bow-tie on chord AB with C, D on major arc",
      bin: "same-segment",
      why: "Any two vertices on the same arc facing chord AB form equal angles (∠ACB = ∠ADB)."
    },
    {
      id: "s3", emo: "🏃",
      name: "Sliding rim point C along one side of chord AB",
      bin: "same-segment",
      why: "Without crossing A or B, C stays in the same segment so ∠ACB never changes."
    },
    {
      id: "d1", emo: "📏",
      name: "Chord PQ passes through O; find ∠PRQ at rim",
      bin: "semicircle-90",
      why: "PQ is a diameter (central angle 180°), locking ∠PRQ = 90° anywhere on the rim."
    },
    {
      id: "d2", emo: "🔦",
      name: "Diameter WX marked; find ∠WZX in △WZX",
      bin: "semicircle-90",
      why: "An angle subtended by a diameter at the circumference is always 90°."
    },
    {
      id: "d3", emo: "🧭",
      name: "Chord AB subtends 90° at C; prove AB hits O",
      bin: "semicircle-90",
      why: "By the semicircle converse, a chord subtending 90° at the rim must be a diameter."
    },
    {
      id: "d4", emo: "🔺",
      name: "Diameter DE with ∠FDE = 37°; find ∠DEF",
      bin: "semicircle-90",
      why: "First lock ∠DFE = 90° (angle in a semicircle), then subtract from 180° to get 53°."
    }
  ],

  refPin: 0,
  pins: [
    {
      label: "C = 90°",
      sub: "Major arc · centre",
      preset: "inside",
      caseName: "Arrowhead (O inside)",
      x: 27, y: 27, twoX: 54, twoY: 54, central: 108, acb: 54,
      formula: "∠AOB = 2x + 2y = 54° + 54° = 108°",
      note: "Dead centre on the back row: symmetric isosceles halves (x = y = 27°) give ∠ACB = 27° + 27° = 54°."
    },
    {
      label: "C = 140°",
      sub: "Major arc · left",
      preset: "bowtie",
      caseName: "Slanted (O inside)",
      x: 52, y: 2, twoX: 104, twoY: 4, central: 108, acb: 54,
      formula: "∠AOB = 2x + 2y = 104° + 4° = 108°",
      note: "Shifting left redistributes x and y (52° and 2°), yet their sum stays locked at 54°."
    },
    {
      label: "C = 20°",
      sub: "Major arc · flank",
      preset: "outside",
      caseName: "O outside △ACB",
      x: 8, y: 62, twoX: 16, twoY: 124, central: 108, acb: 54,
      formula: "∠AOB = 2y − 2x = 124° − 16° = 108°",
      note: "Even when O falls outside △ACB, subtracting 62° − 8° keeps ∠ACB = 54° — proving Bola wrong!"
    },
    {
      label: "C = 270°",
      sub: "Minor arc · apron",
      preset: "reflex",
      caseName: "Minor arc (Reflex)",
      x: 63, y: 63, twoX: 126, twoY: 126, central: 252, acb: 126,
      formula: "Reflex ∠AOB = 2x + 2y = 126° + 126° = 252°",
      note: "Crossing past A onto the front apron flips the subtended arc to the major arc (reflex 252°), so ∠AEB = 126°."
    },
    {
      label: "D = 50°",
      sub: "Bow-tie partner",
      preset: "bowtie",
      caseName: "Same segment",
      x: 7, y: 47, twoX: 14, twoY: 94, central: 108, acb: 54,
      formula: "∠ADB = x + y = 7° + 47° = 54° = ∠ACB",
      note: "Both C and D sit on the same side of chord AB, so both equal half of 108° (angles in the same segment)."
    },
    {
      label: "Diam 180°/0°",
      sub: "Spotlight rig PQ",
      preset: "diameter",
      caseName: "Semicircle (90°)",
      x: 60, y: 30, twoX: 120, twoY: 60, central: 180, acb: 90,
      formula: "∠POQ = 2x + 2y = 120° + 60° = 180°",
      note: "When the chord passes through O, the central angle is a straight line (180°), locking every rim camera at 90°."
    }
  ],

  bridge: [
    {
      q: "Front speakers A and B sit so ∠OAB = 36° at centre peg O (OA = OB). What viewing angle ∠ACB does a side seat C on the back major arc see?",
      o: [
        "35° — side seats always see a narrower stage",
        "54° — OA = OB gives ∠AOB = 108°, and every major-arc seat sees half of 108°",
        "72° — double the base angle 36°"
      ],
      a: 1,
      why: "Radii OA = OB give ∠AOB = 180° − 72° = 108°. By Theorem 1 and angles in the same segment, every back-row seat on the major arc sees 108° ÷ 2 = 54°."
    },
    {
      q: "Uncle Musa places a VIP bench E on the front apron (minor arc between A and B). What is ∠AEB?",
      o: [
        "54° — half of 108°",
        "126° — half of the reflex central angle 252°",
        "72° — 180° minus 108°"
      ],
      a: 1,
      why: "E sits on the minor arc AB, so ∠AEB faces the major arc whose central angle is reflex ∠AOB = 360° − 108° = 252°. Halving 252° gives 126°."
    },
    {
      q: "A spotlight camera R is mounted anywhere on the rim facing diameter rig PQ (passing through O). What is ∠PRQ?",
      o: [
        "90° — angle in a semicircle is always a right angle",
        "180° — equal to the straight line PQ",
        "It changes as R moves closer to P"
      ],
      a: 0,
      why: "A diameter subtends 180° at centre O, so by Theorem 1 (Corollary 2), ∠PRQ = 180° ÷ 2 = 90° everywhere on the rim."
    }
  ]
};

window.LESSON_QUIZ = [
  {
    src: "WAEC-style · Remember",
    q: "Points A, B, and C lie on a circle with centre O, with C on the major arc AB. Which relation always holds?",
    o: ["∠ACB = 2∠AOB", "∠AOB + ∠ACB = 180°", "∠AOB = 2∠ACB", "∠AOB = ∠ACB"],
    a: 2,
    e: "Theorem 1 states that the angle an arc subtends at the centre is twice the angle it subtends at any point on the remaining circumference (angle at centre = 2 × angle at circumference). A reverses the factor of 2. B wrongly treats O as a rim vertex. D omits the 2 : 1 ratio."
  },
  {
    src: "NECO-style · Apply",
    q: "Points P, Q, and R lie on a circle with centre O, with R on the major arc PQ. If non-reflex ∠POQ = 146°, calculate ∠PRQ.",
    o: ["73°", "292°", "34°", "107°"],
    a: 0,
    e: "Because R sits on the major arc facing minor arc PQ, use angle at centre = 2 × angle at circumference: r = 146° ÷ 2 = 73°. B (292°) doubled 146° instead of halving. C subtracted from 180°. D (107°) is the angle on the minor arc (180° − 73°)."
  },
  {
    src: "WAEC-style · Apply",
    q: "Points A, B, and E lie on a circle with centre O, with E on the <strong>minor</strong> arc AB. If non-reflex ∠AOB = 116°, calculate ∠AEB.",
    o: ["58°", "122°", "64°", "232°"],
    a: 1,
    e: "Since E sits on the minor arc AB, ∠AEB stands on the major arc AB, so first find the reflex central angle: f = 360° − 116° = 244°. By angle at centre = 2 × angle at circumference: e = 244° ÷ 2 = 122°. A halved the non-reflex 116° (the classic minor-arc trap). C took 180° − 116°. D doubled 116°."
  },
  {
    src: "JAMB-style · Apply",
    q: "In a circle with centre O, chord MN meets radius OM at ∠OMN = 31°, and K lies on the major arc MN. Calculate ∠MKN.",
    o: ["31°", "118°", "62°", "59°"],
    a: 3,
    e: "Equal radii OM = ON make △OMN isosceles, so ∠ONM = 31°. Find central ∠MON: m = 180° − (2 × 31°) = 180° − 62° = 118°. Now apply angle at centre = 2 × angle at circumference: k = 118° ÷ 2 = 59°. A copied 31°. B stopped at the central angle. C doubled 31° instead of finding 180° − 62° first."
  },
  {
    src: "WAEC-style · Understand",
    q: "On a circular theatre plan, spotlight C sits on the back major arc AB facing front chord AB, and spotlight D is moved along the same major arc closer to A. How does ∠ADB compare with ∠ACB?",
    o: [
      "∠ADB = ∠ACB",
      "∠ADB is smaller than ∠ACB because D is nearer to A",
      "∠ADB is larger than ∠ACB because chord DB is longer",
      "∠ADB + ∠ACB = 180°"
    ],
    a: 0,
    e: "Both ∠ACB and ∠ADB stand on chord AB from the same side, so they stay strictly equal (angles in the same segment). B repeats Bola's misconception that side seats shrink. D applies only when C and D sit on opposite sides of chord AB."
  },
  {
    src: "NECO-style · Apply",
    q: "Points P, Q, R, and S lie in clockwise order on a circle. Chords PR and QS intersect inside the circle at X. Given ∠QPR = 29° and ∠PQS = 47°, calculate ∠QSR and ∠PXQ.",
    o: [
      "∠QSR = 47° and ∠PXQ = 104°",
      "∠QSR = 29° and ∠PXQ = 76°",
      "∠QSR = 29° and ∠PXQ = 104°",
      "∠QSR = 61° and ∠PXQ = 104°"
    ],
    a: 2,
    e: "Angles ∠QSR and ∠QPR both stand on chord QR on the same side (angles in the same segment), so ∠QSR = 29°. In △PXQ, by angle sum of triangle: x = 180° − (29° + 47°) = 180° − 76° = 104°. A swapped 47° and 29°. B stopped at 29° + 47°. D took 90° − 29° without any diameter."
  },
  {
    src: "WAEC-style · Apply",
    q: "EF is a diameter of circle EFGH (points in clockwise order). If ∠GFE = 54°, calculate ∠GEF.",
    o: ["54°", "36°", "126°", "90°"],
    a: 1,
    e: "Since EF is a diameter, ∠EGF = 90° (angle in a semicircle). In △EFG, by angle sum of triangle: e = 180° − (90° + 54°) = 180° − 144° = 36°. A assumed △EFG is isosceles. C took 180° − 54°. D gave ∠EGF rather than ∠GEF."
  },
  {
    src: "JAMB-style · Understand",
    q: "On a blueprint whose centre is unmarked, Kemi picks three points A, B, and C on the circumference and measures ∠ACB = 90°. What can she conclude with certainty?",
    o: [
      "AB is a tangent to the circle",
      "AB is a diameter passing through the centre O",
      "AB equals the radius of the circle",
      "AC and BC must have equal length"
    ],
    a: 1,
    e: "By the converse of the angle-in-a-semicircle rule, if chord AB subtends 90° at the circumference, its central angle is 180°, so AB is a straight diameter through O. A is false because both A and B lie on the rim. C mistakes diameter (2r) for radius (r). D holds only at the midpoint of the semicircle."
  },
  {
    src: "WAEC-style · Analyse",
    q: "In the O-outside case of Theorem 1 on a circle with centre O, diameter COD is drawn so that both A and B lie on the same side of COD, with ∠OCA = 50° and ∠OCB = 30°. What is ∠AOB?",
    o: ["160°", "80°", "20°", "40°"],
    a: 3,
    e: "Because A and B lie on the same side of ray COD, subtract to get ∠ACB: c = 50° − 30° = 20°. Then double it for ∠AOB: a = 2 × 20° = 40°. A added 100° + 60° instead of subtracting. C found ∠ACB and forgot to double it."
  },
  {
    src: "NECO-style · Apply",
    q: "Points P, Q, and R lie on a circle with centre O, with R on the <strong>minor</strong> arc PQ. If ∠PRQ = 134°, calculate the non-reflex central angle ∠POQ.",
    o: ["46°", "67°", "92°", "268°"],
    a: 2,
    e: "Since R sits on the minor arc PQ, doubling ∠PRQ gives the reflex angle at O: r = 2 × 134° = 268°. Subtract from 360° (angles at a point) for non-reflex ∠POQ: p = 360° − 268° = 92°. A wrongly assumed P, Q, R, O form a cyclic quadrilateral (180° − 134°). B halved instead of doubling. D stopped at the reflex angle."
  },
  {
    src: "WAEC-style · Analyse",
    q: "Points W, X, Y, and Z lie in clockwise order on a circle, where WY is a diameter. Given ∠XWY = 26° and ∠WYZ = 41°, calculate ∠XYW and ∠WXZ.",
    o: [
      "∠XYW = 64° and ∠WXZ = 41°",
      "∠XYW = 64° and ∠WXZ = 26°",
      "∠XYW = 49° and ∠WXZ = 41°",
      "∠XYW = 52° and ∠WXZ = 49°"
    ],
    a: 0,
    e: "Since WY is a diameter, ∠WXY = 90° (angle in a semicircle). In △WXY: y = 180° − (90° + 26°) = 180° − 116° = 64°. On chord WZ, both X and Y lie on the same arc WXYZ, so ∠WXZ = ∠WYZ = 41° (angles in the same segment). B picked the wrong same-segment pair. C gave ∠ZWY (90° − 41°) for ∠XYW."
  },
  {
    src: "JAMB-style · Apply",
    q: "Points A, B, and C lie on a circle with centre O, with C on the major arc AB. If ∠ACB = (x + 26)° and non-reflex ∠AOB = (3x + 14)°, calculate x and ∠AOB.",
    o: [
      "x = 6 and ∠AOB = 32°",
      "x = 35 and ∠AOB = 119°",
      "x = 38 and ∠AOB = 64°",
      "x = 38 and ∠AOB = 128°"
    ],
    a: 3,
    e: "By angle at centre = 2 × angle at circumference, 3x + 14 = 2(x + 26) = 2x + 52, giving x = 38. Substitute x = 38 into ∠AOB: a = 3 × 38° + 14° = 114° + 14° = 128°. A wrongly set the two angles equal. B wrongly set their sum equal to 180°. C found ∠ACB instead of ∠AOB."
  }
];
