/* Lesson 03 · Cyclic Quadrilaterals & Concyclic Points
   Sort items, radial concyclic explorer pins, Oke-Ado bridge steps, and 12 WAEC/NECO/JAMB MCQs.
   Classic script (offline, no ES modules). */
window.L03 = {
  bins: {
    "cyclic-true": "True Cyclic Quad Property",
    "trap-false": "Non-Cyclic / False Trap",
    "concyclic-proof": "Valid Test Proving Points Are Concyclic"
  },

  items: [
    {
      id: "c1",
      emo: "⭕",
      name: "Four vertices P, Q, R, S all touch the circumference ⇒ ∠P + ∠R = 180°",
      bin: "cyclic-true",
      why: "When all four corners lie on one circle, opposite angles are supplementary (180°)."
    },
    {
      id: "c2",
      emo: "📐",
      name: "Extending side QR to T creates exterior ∠SRT = ∠SPQ",
      bin: "cyclic-true",
      why: "The exterior angle of a cyclic quadrilateral equals the interior opposite angle."
    },
    {
      id: "c3",
      emo: "▭",
      name: "A rectangle inscribed in a circle has opposite corners 90° + 90° = 180°",
      bin: "cyclic-true",
      why: "Every rectangle is cyclic because both pairs of opposite corners sum to 180°."
    },
    {
      id: "c4",
      emo: "⚠️",
      name: "In cyclic quad WXYZ, adjacent corners ∠W + ∠X = 180°",
      bin: "trap-false",
      why: "Opposite corners—not adjacent ones—sum to 180° (adjacent pairs only sum to 180° if the sides are parallel)."
    },
    {
      id: "c5",
      emo: "🎯",
      name: "Shape PXOY has P, X, Y on the rim and O at the centre, so ∠P + ∠O = 180°",
      bin: "trap-false",
      why: "Vertex O sits at the centre, not on the circumference, so PXOY is NOT cyclic (Theorem 1 applies instead)."
    },
    {
      id: "c6",
      emo: "🚫",
      name: "Any four-sided polygon drawn strictly inside a circle obeys opposite angles = 180°",
      bin: "trap-false",
      why: "Being inside the circle is not enough: all four vertices must sit directly ON the circumference."
    },
    {
      id: "c7",
      emo: "✓",
      name: "In quad ABCD, ∠A + ∠C = 180°; therefore A, B, C, D lie on one circle",
      bin: "concyclic-proof",
      why: "Converse of Theorem 2: supplementary opposite angles prove the four vertices are concyclic."
    },
    {
      id: "c8",
      emo: "🎀",
      name: "In quad ABCD, diagonals AC, BD give ∠ABD = ∠ACD; hence A, B, C, D are concyclic",
      bin: "concyclic-proof",
      why: "Converse of angles in the same segment: equal angles on the same side of AD prove concyclicity."
    },
    {
      id: "c9",
      emo: "↗️",
      name: "An exterior angle of quad KLMN equals the interior opposite angle; hence KLMN is cyclic",
      bin: "concyclic-proof",
      why: "If an exterior angle matches the interior opposite angle, opposite interior angles must sum to 180°."
    },
    {
      id: "c10",
      emo: "📏",
      name: "In cyclic quad PQRS, if side PQ is a diameter, ∠PSQ = 90° unlocks the first corner",
      bin: "cyclic-true",
      why: "Angle in a semicircle gives 90° first; then triangle angle sum and cyclic opposite angles finish the chain."
    }
  ],

  refPin: 2,
  pins: [
    {
      d: 0,
      ratio: 0.0,
      label: "d = 0 m (at centre O)",
      angP: 76,
      angV4: 152,
      sum: 228,
      status: "INSIDE (> 180°) · NOT concyclic",
      note: "When V₄ sits at centre O, Theorem 1 forces ∠QOS = 2 × 76° = 152°. The sum 76° + 152° = 228° breaks the 180° cyclic lock."
    },
    {
      d: 5,
      ratio: 0.5,
      label: "d = 5 m (inside circle)",
      angP: 76,
      angV4: 151,
      sum: 227,
      status: "INSIDE (> 180°) · NOT concyclic",
      note: "Halfway from O to the rim, V₄ still lies inside the circle, so ∠QV₄S stays wider than 104° and ∠P + ∠V₄ stays above 180°."
    },
    {
      d: 10,
      ratio: 1.0,
      label: "d = 10 m (on the rim)",
      angP: 76,
      angV4: 104,
      sum: 180,
      status: "ON RIM (= 180°) · CONCYCLIC ✓",
      note: "The exact moment V₄ touches the r = 10 m circumference, ∠QV₄S locks to 104° and 76° + 104° = 180°. All four points are concyclic."
    },
    {
      d: 14,
      ratio: 1.4,
      label: "d = 14 m (outside circle)",
      angP: 76,
      angV4: 79,
      sum: 155,
      status: "OUTSIDE (< 180°) · NOT concyclic",
      note: "Pulling V₄ beyond the rim narrows ∠QV₄S below 104°, dropping ∠P + ∠V₄ to 155° (< 180°). Only d = r hits 180°."
    }
  ],

  bridge: [
    {
      q: "On the Oke-Ado canopy, anchors P, Q, R, S all lie on the circular rim and ∠SPQ = 76°. What is the opposite corner plate ∠QRS?",
      o: ["76° (opposite corners are equal)", "104° (180° − 76°, opposite angles of a cyclic quad)", "152° (double 76° by Theorem 1)"],
      a: 1,
      why: "All four anchors touch the rim, so PQRS is cyclic: ∠QRS = 180° − 76° = 104° (opposite angles of a cyclic quadrilateral)."
    },
    {
      q: "Side QR is extended straight past R to brace post T. What is the exterior brace angle ∠SRT?",
      o: ["104° (same as adjacent corner ∠QRS)", "76° (exterior angle = interior opposite angle ∠SPQ)", "90° (every stage brace is a right angle)"],
      a: 1,
      why: "On straight line QRT, ∠SRT = 180° − 104° = 76°, directly matching opposite interior corner ∠SPQ."
    },
    {
      q: "Bola draws inner frame PXOY with P, X, Y on the rim, O at the centre, and ∠XPY = 62°. He claims facing corner ∠XOY = 118°. Why does his calculation fail?",
      o: ["He added 62° + 118° incorrectly", "O sits at the centre (not the rim), so PXOY is NOT cyclic; Theorem 1 gives ∠XOY = 2 × 62° = 124° and 62° + 124° = 186° ≠ 180°", "A four-sided shape cannot have an obtuse angle"],
      a: 1,
      why: "PXOY fails the 4-vertices-on-rim requirement. Theorem 1 controls the central angle (124°), not the cyclic-quad 180° rule."
    }
  ]
};

window.LESSON_QUIZ = [
  {
    q: "Which definition correctly describes concyclic points and a cyclic quadrilateral?",
    o: [
      "Four points forming a square; opposite sides are equal",
      "Points that all lie on the same circumference; a quadrilateral whose four vertices all lie on one circle",
      "Three points on a circle joined to a fourth point at the centre O",
      "Any four-sided figure drawn completely inside a circle"
    ],
    a: 1,
    e: "Points lying on a single circle are concyclic, and a cyclic quadrilateral has all four vertices on the circumference. C and D describe shapes like PXOY whose fourth vertex sits inside the circle rather than on the rim."
  },
  {
    q: "PQRS is a cyclic quadrilateral with ∠PQR = 113°, and side PS is extended past S to T. Calculate ∠PSR and exterior angle ∠RST.",
    o: [
      "∠PSR = 67° and ∠RST = 113°",
      "∠PSR = 113° and ∠RST = 67°",
      "∠PSR = 67° and ∠RST = 67°",
      "∠PSR = 77° and ∠RST = 103°"
    ],
    a: 0,
    e: "Opposite angles of a cyclic quadrilateral sum to 180°, so ∠PSR is s = 180° − 113° = 67°. Because PST is a straight line (angles on a straight line), ∠RST is t = 180° − 67° = 113° (which equals interior opposite ∠PQR). B swaps the two answers; C makes the exterior angle equal its adjacent interior angle; D makes an arithmetic error from 180°."
  },
  {
    q: "In cyclic quadrilateral ABCD, ∠A = (4y − 12)° and opposite angle ∠C = (2y + 30)°. Calculate y and ∠A.",
    o: [
      "y = 21 and ∠A = 72°",
      "y = 33 and ∠A = 120°",
      "y = 27 and ∠A = 96°",
      "y = 27 and ∠A = 84°"
    ],
    a: 2,
    e: "By opposite angles of a cyclic quadrilateral, (4y − 12) + (2y + 30) = 180, giving 6y + 18 = 180. Solve for y: y = (180 − 18) ÷ 6 = 162 ÷ 6 = 27. Substitute to find ∠A: a = 4 × 27° − 12° = 108° − 12° = 96° (check: ∠C = 84° and 96° + 84° = 180°). A sets ∠A = ∠C. B makes a sign slip (6y − 18 = 180). D finds ∠C instead of ∠A."
  },
  {
    q: "Points P, X, and Y lie on a circle with centre O (P on the major arc XY), and lines OX and OY complete quadrilateral PXOY. If ∠XPY = 58°, what is the facing non-reflex ∠XOY, and why does PXOY fail the cyclic quadrilateral rule?",
    o: [
      "122°; because only O lies on the circle",
      "116°; because vertex O sits at the centre rather than on the circumference",
      "58°; because opposite angles of any dart inside a circle are equal",
      "29°; because the central angle halves the circumference angle"
    ],
    a: 1,
    e: "Since P, X, and Y lie on the circle and O is the centre, Theorem 1 gives ∠XOY: o = 2 × 58° = 116°. The cyclic-quadrilateral 180° law fails because O is not on the circumference (58° + 116° = 174°). A wrongly applies 180° − 58° as if PXOY were cyclic."
  },
  {
    q: "WXYZ is a cyclic quadrilateral in which WX is a diameter and ∠WXZ = 27°. Calculate ∠ZYX.",
    o: [
      "63°",
      "117°",
      "153°",
      "90°"
    ],
    a: 1,
    e: "Since WX is a diameter, ∠WZX = 90° (angle in a semicircle). In △WZX, find ∠ZWX: w = 180° − (90° + 27°) = 180° − 117° = 63°. In cyclic quadrilateral WXYZ, ∠ZYX is opposite ∠ZWX (opposite angles of a cyclic quadrilateral): y = 180° − 63° = 117°. A (63°) is the halfway trap—stopping at ∠ZWX without taking its supplement. C took 180° − 27°. D assumed ∠ZYX is also in a semicircle."
  },
  {
    q: "Which condition alone guarantees that four vertices A, B, C, and D of a convex quadrilateral ABCD are concyclic?",
    o: [
      "The two diagonals AC and BD have equal length",
      "Adjacent angles ∠ABC + ∠BCD = 180°",
      "Opposite angles ∠BAD + ∠BCD = 180°",
      "Opposite sides AB = CD and BC = DA"
    ],
    a: 2,
    e: "By the converse of Theorem 2, if a pair of opposite angles of a quadrilateral adds to 180°, the quadrilateral is cyclic and its four vertices are concyclic. A holds for some non-cyclic quadrilaterals with equal diagonals. B and D hold for every parallelogram—yet a non-rectangular parallelogram has opposite angles unequal to 90° and is not cyclic."
  },
  {
    q: "Points E, F, G, and H lie in clockwise order on a circle with centre O, with F on the minor arc EG and H on the major arc EG. If non-reflex ∠EOG = 152°, calculate ∠EHG and ∠EFG.",
    o: [
      "∠EHG = 76° and ∠EFG = 104°",
      "∠EHG = 104° and ∠EFG = 76°",
      "∠EHG = 76° and ∠EFG = 76°",
      "∠EHG = 152° and ∠EFG = 28°"
    ],
    a: 0,
    e: "Vertex H sits on the major arc facing minor arc EG (angle at centre = 2 × angle at circumference): h = 152° ÷ 2 = 76°. Because EFGH is cyclic, opposite angle ∠EFG satisfies opposite angles of a cyclic quadrilateral: f = 180° − 76° = 104°. B reverses major and minor arcs. C equates opposite angles. D forgets to halve the central angle."
  },
  {
    q: "A parallelogram PQRS has all four vertices lying on a circle. Which special figure must PQRS be?",
    o: [
      "A rhombus with 60° and 120° corners",
      "A trapezium with non-parallel sides",
      "A kite with only one pair of equal opposite angles",
      "A rectangle"
    ],
    a: 3,
    e: "In any parallelogram, opposite angles are equal (∠P = ∠R and ∠Q = ∠S). Because it is cyclic, opposite angles also sum to 180° (∠P + ∠R = 180°), forcing 2∠P = 180° and every corner to equal 90°, which defines a rectangle."
  },
  {
    q: "In cyclic quadrilateral ABCD (points in clockwise order), side AB is extended past B to E. Given exterior angle ∠CBE = 82° and ∠BDC = 35°, calculate ∠ADC and ∠ACB.",
    o: [
      "∠ADC = 98° and ∠ACB = 35°",
      "∠ADC = 82° and ∠ACB = 35°",
      "∠ADC = 82° and ∠ACB = 47°",
      "∠ADC = 82° and ∠ACB = 63°"
    ],
    a: 2,
    e: "By exterior angle of a cyclic quadrilateral = interior opposite angle, ∠ADC = ∠CBE = 82°. Subtract ∠BDC to find ∠ADB: d = 82° − 35° = 47°. Because ∠ACB and ∠ADB both stand on chord AB in the same segment (angles in the same segment), ∠ACB = 47°. A confuses interior ∠ABC (98°) with opposite ∠ADC. B pairs ∠ACB with ∠BDC on the wrong chord."
  },
  {
    q: "In cyclic quadrilateral KLMN (points in clockwise order), side MN is extended past N to P, giving exterior ∠KNP = 74°. If KL = LM, calculate ∠KLM and ∠KML.",
    o: [
      "∠KLM = 106° and ∠KML = 37°",
      "∠KLM = 74° and ∠KML = 37°",
      "∠KLM = 106° and ∠KML = 74°",
      "∠KLM = 74° and ∠KML = 53°"
    ],
    a: 3,
    e: "By exterior angle of a cyclic quadrilateral = interior opposite angle, ∠KLM = ∠KNP = 74°. Because KL = LM, △KLM is isosceles with ∠KML = ∠MKL: m = (180° − 74°) ÷ 2 = 106° ÷ 2 = 53°. A took 180° − 74° for ∠KLM. B divided 74° by 2 directly."
  },
  {
    q: "In quadrilateral PQRS, ∠P = 78° and opposite ∠R = 104°. A single circle passes through P, Q, and S. Where must vertex R lie relative to this circle?",
    o: [
      "Inside the circle, because ∠P + ∠R = 182° is greater than 180°",
      "Exactly on the circle, because 78° and 104° are close enough to 180°",
      "Outside the circle, because 104° exceeds 102°",
      "Inside the circle, because ∠P is less than 90°"
    ],
    a: 0,
    e: "If R sat on the circle through P, Q, and S, opposite angles would give ∠R = 180° − 78° = 102°. Moving R inward towards chord QS makes ∠R wider (104° > 102°), pushing ∠P + ∠R above 180°, whereas moving R outside the circle shrinks ∠R below 102°."
  },
  {
    q: "Points A, B, C, and D lie in clockwise order around a circle, and side AB is extended past B to E. Given ∠EBC = (3x + 10)° and ∠ADC = (2x + 30)°, calculate ∠ABC.",
    o: [
      "70°",
      "94°",
      "20°",
      "110°"
    ],
    a: 3,
    e: "By exterior angle of a cyclic quadrilateral = interior opposite angle, ∠EBC = ∠ADC, so 3x + 10 = 2x + 30 and x = 20. Substitute x = 20 to find ∠EBC: e = 3 × 20° + 10° = 60° + 10° = 70°. On straight line ABE (angles on a straight line): b = 180° − 70° = 110°. A stops at exterior ∠EBC. B wrongly adds the two equal angles to 180° (5x + 40 = 180). C gives x instead of ∠ABC."
  }
];
