/* Lesson 05 · Data: Sort game (10 items, 3 bins), Angle explorer pins (5 angles),
   Oke-Ado Roof Truss bridge steps, and 12 WAEC/NECO/JAMB MCQs (window.LESSON_QUIZ). */
(function () {
  "use strict";

  window.L05 = {
    bins: {
      "equals-64": "Equals 64° (Alternate Segment / Derived)",
      "equals-116": "Equals 116° (Supplement / Same-Side Arc)",
      "not-fixed": "Depends on R's Position / Not Fixed"
    },

    items: [
      {
        id: "mrp",
        emo: "📐",
        name: "∠MRP on the left major arc",
        bin: "equals-64",
        why: "R lies on the opposite side of chord MP from tangent ray MU, so ∠MRP = ∠UMP = 64° (angle in alternate segment)."
      },
      {
        id: "tmp",
        emo: "➖",
        name: "Obtuse ∠TMP on the left tangent ray",
        bin: "equals-116",
        why: "TMU is a straight line at M, so ∠TMP = 180° − 64° = 116° (angles on a straight line)."
      },
      {
        id: "msp",
        emo: "⚠️",
        name: "∠MSP on the right minor arc",
        bin: "equals-116",
        why: "S sits on the same side as ray MU, so ∠MSP is the cyclic supplement of ∠MRP: 180° − 64° = 116° (also equals obtuse ∠TMP)."
      },
      {
        id: "mkp",
        emo: "🔄",
        name: "∠MKP at another point K on the major arc",
        bin: "equals-64",
        why: "K lies in the same segment as R on chord MP, so ∠MKP = ∠MRP = 64° (angles in the same segment)."
      },
      {
        id: "mlp",
        emo: "🔁",
        name: "∠MLP at another point L on the minor arc",
        bin: "equals-116",
        why: "L lies in the same minor segment as S on chord MP, so ∠MLP = ∠MSP = 116°."
      },
      {
        id: "half-mop",
        emo: "🎯",
        name: "Half of central ∠MOP facing minor arc MP",
        bin: "equals-64",
        why: "By Theorem 1, half of central ∠MOP equals circumference angle ∠MRP = 64°."
      },
      {
        id: "half-reflex",
        emo: "🧭",
        name: "Half of reflex ∠MOP facing major arc MP",
        bin: "equals-116",
        why: "By Theorem 1, half of reflex ∠MOP equals minor-arc angle ∠MSP = 116°."
      },
      {
        id: "mpr",
        emo: "↔️",
        name: "Triangle corner ∠MPR inside △MRP",
        bin: "not-fixed",
        why: "As R slides along the major arc, ∠MPR grows or shrinks even though ∠MRP stays fixed at 64°."
      },
      {
        id: "rmp",
        emo: "↕️",
        name: "Triangle corner ∠RMP inside △MRP",
        bin: "not-fixed",
        why: "∠RMP changes as R slides along the major arc (only the sum ∠MPR + ∠RMP stays fixed at 116°)."
      },
      {
        id: "tan-p",
        emo: "📏",
        name: "Angle between chord PM and tangent at P meeting ray MU",
        bin: "equals-64",
        why: "By twin-tangent symmetry (KM = KP) and alternate segment on chord MP, both base tangent angles equal 64°."
      }
    ],

    refPin: 2,
    pins: [
      {
        theta: 25,
        label: "Shallow chord",
        note: "Chord MP leans low towards ray MU: ∠DMP = 65° inside right triangle △MPD, giving ∠MDP = ∠MRP = 25°, while same-side ∠MSP opens wide to 155°."
      },
      {
        theta: 48,
        label: "Steep chord",
        note: "Halfway tilt: ∠DMP = 42°, semicircle ∠MPD = 90° gives ∠MDP = 48°, and same-segment slide locks ∠MRP = 48° against same-side ∠MSP = 132°."
      },
      {
        theta: 64,
        label: "Oke-Ado truss",
        note: "Stage blueprint value: ∠UMD = 90° minus ∠DMP = 26° gives ∠UMP = 64°, matching ∠MDP = ∠MRP = 64° across chord MP while Bola's same-side corner ∠MSP = 116°."
      },
      {
        theta: 72,
        label: "High chord",
        note: "Chord MP stands steep near diameter MD: ∠DMP = 18°, semicircle △MPD gives ∠MDP = ∠MRP = 72°, and same-side ∠MSP narrows to 108°."
      },
      {
        theta: 90,
        label: "Diameter case",
        note: "When ∠UMP = 90°, chord MP passes through centre O as a diameter (∠DMP = 0°), so both ∠MRP = 90° and ∠MSP = 90° — agreeing with angle in a semicircle!"
      }
    ],

    bridge: [
      {
        q: "With safety-rail tangent TMU meeting tie-chord MP at ∠UMP = 64° on the right (U-side), which side of chord MP holds the equal 64° roof-truss corner?",
        o: [
          "Same side (U-side) at bracket S",
          "Opposite (alternate) side (T-side) at bracket R",
          "Both brackets R and S equal 64°"
        ],
        a: 1,
        why: "By the Alternate Segment Theorem, put your finger on ∠UMP and cross chord MP into the opposite segment: ∠MRP = 64°."
      },
      {
        q: "What is the true angle at Bola's near-side bracket S on the minor arc (U-side), and why?",
        o: [
          "64° — because S is closest to ray MU",
          "26° — because 90° − 64° = 26°",
          "116° — because MRPS is cyclic (180° − 64°) and S is in the alternate segment to obtuse ∠TMP"
        ],
        a: 2,
        why: "Opposite angles of cyclic quad MRPS sum to 180°, so ∠MSP = 180° − 64° = 116° (matching obtuse ∠TMP = 116°)."
      },
      {
        q: "Why did Bola assign 116° to roof-truss bracket R instead of 64°?",
        o: [
          "He stayed on the same side of chord MP instead of crossing into the alternate segment",
          "He forgot that tangents touch a circle at one point",
          "He doubled 64° instead of halving it"
        ],
        a: 0,
        why: "Bola equated ∠UMP to same-side ∠MSP = 64°, which forced opposite corner ∠MRP to 116° — the exact same-side error WAEC warns against."
      }
    ]
  };

  window.LESSON_QUIZ = [
    {
      q: "[WAEC-style] Line TA is a tangent at A to circle ABC, and point C lies in the alternate (opposite) segment to ∠TAB across chord AB. By the Alternate Segment Theorem, ∠TAB equals",
      o: ["∠ABC", "∠ACB", "180° − ∠ACB", "∠BAC"],
      a: 1,
      e: "The angle between a tangent and a chord through the point of contact equals the angle subtended by that chord in the alternate (opposite) segment, which is ∠ACB. C is the supplementary same-side angle; A and D sit at the chord's endpoints rather than opposite the chord."
    },
    {
      q: "[NECO-style] Tangent XMY touches circle MPR at M. Chord MP forms acute ∠YMP = 59° on the Y-side, with R on the opposite major arc (X-side) and S on the same-side minor arc (Y-side). Calculate ∠MRP and ∠MSP.",
      o: [
        "∠MRP = 121° and ∠MSP = 59°",
        "∠MRP = 59° and ∠MSP = 59°",
        "∠MRP = 59° and ∠MSP = 121°",
        "∠MRP = 31° and ∠MSP = 149°"
      ],
      a: 2,
      e: "Point R lies across chord MP in the opposite segment to ∠YMP, so ∠MRP = 59° (angle in alternate segment). Because MRPS is cyclic, opposite angle ∠MSP is: s = 180° − 59° = 121°. A makes Bola's classic same-side error. B equates both segments. D wrongly subtracts from 90°."
    },
    {
      q: "[WAEC-style] Line PQR is a tangent to circle QST at Q, with chord QS forming ∠RQS = 53° on the R-side and T lying in the alternate segment (P-side). If ∠QST = 68°, calculate ∠SQT.",
      o: ["59°", "53°", "68°", "61°"],
      a: 0,
      e: "By angle in alternate segment, ∠QTS = ∠RQS = 53°. In △QST (angle sum of triangle): q = 180° − (53° + 68°) = 180° − 121° = 59°. B stops at ∠QTS. C copies ∠QST. D makes an arithmetic error subtracting from 180°."
    },
    {
      q: "[JAMB-style] In proving the Alternate Segment Theorem for tangent TA and chord AB, a diameter AD is drawn and BD is joined. Which three theorems form the proof?",
      o: [
        "Tangent ⊥ radius; opposite angles of cyclic quad; vertically opposite angles",
        "Tangent ⊥ radius (90°); angle in a semicircle (90°); angles in the same segment",
        "Equal tangents; base angles of isosceles triangle; exterior angle of triangle",
        "Perpendicular from centre bisects chord; Pythagoras; angle at centre = 2 × rim"
      ],
      a: 1,
      e: "Diameter AD gives ∠DAT = 90° (tangent ⊥ radius), so ∠TAB = 90° − ∠DAB. Also ∠ABD = 90° (angle in a semicircle), leaving ∠ADB = 90° − ∠DAB = ∠TAB. Finally, ∠ADB = ∠ACB (angles in the same segment)."
    },
    {
      q: "[WAEC-style] KL is a diameter of circle KLM, and tangent PKQ touches the circle at K (with M on the Q-side of KL). If ∠MKL = 38°, calculate ∠QKM and ∠KLM.",
      o: [
        "∠QKM = 38° and ∠KLM = 52°",
        "∠QKM = 52° and ∠KLM = 38°",
        "∠QKM = 142° and ∠KLM = 38°",
        "∠QKM = 52° and ∠KLM = 52°"
      ],
      a: 3,
      e: "Since diameter KL meets tangent PKQ at 90° (tangent ⊥ radius): q = 90° − 38° = 52° (giving ∠QKM). Across chord KM, L sits in the alternate segment to ∠QKM, so ∠KLM = 52° (also confirmed by semicircle ∠KML = 90°). A copies 38° for ∠QKM; B swaps the two angles; C takes 180° − 38°."
    },
    {
      q: "[NECO-style] Tangents PA and PB from external point P touch a circle at A and B. Chord AC is drawn parallel to tangent PB, with C on the major arc AB. If ∠APB = 46°, calculate ∠ABC.",
      o: ["67°", "88°", "113°", "46°"],
      a: 3,
      e: "Since PA = PB (tangents from an external point are equal), △PAB is isosceles: a = (180° − 46°) ÷ 2 = 134° ÷ 2 = 67° (giving ∠PBA). Since AC ∥ PB, ∠BAC = 67° (alternate interior angles), and by angle in alternate segment, ∠ACB = ∠PBA = 67°. In △ABC: b = 180° − (67° + 67°) = 180° − 134° = 46°. A stops at ∠BAC or ∠ACB. B subtracts from 200°. C gives 180° − 67°."
    },
    {
      q: "[WAEC-style] Circle DEF has centre O and tangent GDT touching at D, with T on the minor-arc side of chord DE and F on the major arc DE. Given ∠ODE = 29°, calculate ∠TDE and ∠DFE.",
      o: [
        "∠TDE = 61° and ∠DFE = 61°",
        "∠TDE = 29° and ∠DFE = 61°",
        "∠TDE = 61° and ∠DFE = 119°",
        "∠TDE = 58° and ∠DFE = 29°"
      ],
      a: 0,
      e: "Radius OD is perpendicular to tangent GDT (tangent ⊥ radius): t = 90° − 29° = 61°. Since F lies in the opposite segment across chord DE from ray DT, angle in alternate segment gives ∠DFE = 61° (checking via isosceles radii: central ∠DOE = 122°, so 122° ÷ 2 = 61°). B confuses ∠ODE with ∠TDE; C takes the same-segment supplement."
    },
    {
      q: "[JAMB-style] Points A, C, B, and D lie in clockwise order on a circle, with A at the bottom. Tangent XAY touches the circle at A (X to the left, Y to the right), and chord AB slopes up-left so obtuse ∠YAB = 118°, leaving C on the minor arc AB (X-side) and D on the major arc AB (Y-side). Which circumference angle equals 118°?",
      o: ["∠ADB", "∠ABD", "∠ACB", "∠DAB"],
      a: 2,
      e: "First find adjacent acute angle ∠XAB: a = 180° − 118° = 62°. Point D sits on the Y-side (alternate to ∠XAB), so ∠ADB = 62°. Cyclic quad ACBD then gives minor-arc angle ∠ACB: c = 180° − 62° = 118° (so obtuse ∠YAB equals ∠ACB in its opposite segment on the X-side). A gives the 62° partner."
    },
    {
      q: "[WAEC-style] Tangent TMU touches circle MPR at M, and point P sits close to M on the U-side so that ∠UMP = 14°. Point R lies on the major arc (T-side) and S lies on the small minor arc between M and P (U-side). Why can ∠MSP not equal 14°?",
      o: [
        "Because S lies on the same side of chord MP as ray MU, forcing ∠MSP to open wide to 166° while the 14° angle sits across the chord at ∠MRP",
        "Because ∠MSP must always equal 90°",
        "Because chord MP is too short for the theorem to apply",
        "Because ∠MRP and ∠MSP are always equal"
      ],
      a: 0,
      e: "Moving P closer to M tilts chord MP towards tangent MU, shrinking ∠UMP to 14° while squeezing the minor arc into a nearly flat arc so ∠MSP opens to s = 180° − 14° = 166°. The equal 14° angle always sits across the chord in the opposite segment at R."
    },
    {
      q: "[NECO-style] Tangent EF touches circle FGH at F, with E and H on opposite sides of chord FG. If ∠EFG = 67° and ∠FGH = 55°, calculate ∠GFH.",
      o: ["67°", "55°", "122°", "58°"],
      a: 3,
      e: "Because E and H lie on opposite sides of chord FG, angle in alternate segment gives ∠FHG = ∠EFG = 67°. In △FGH (angle sum of triangle): f = 180° − (67° + 55°) = 180° − 122° = 58°. A stops at ∠FHG. B copies ∠FGH. C stops at 67° + 55°."
    },
    {
      q: "[JAMB-style] Line AT is a tangent at A to circle ABC, with C in the alternate segment to ∠TAB across chord AB. Given ∠TAB = (2x + 18)°, ∠ACB = (3x − 7)°, and ∠ABC = (x + 32)°, calculate ∠BAC.",
      o: ["68°", "57°", "55°", "25°"],
      a: 2,
      e: "By angle in alternate segment, ∠ACB = ∠TAB, so 3x − 7 = 2x + 18, giving x = 25. Find ∠ACB: c = 3 × 25° − 7° = 75° − 7° = 68°. Find ∠ABC: b = 25° + 32° = 57°. In △ABC (angle sum of triangle): a = 180° − (68° + 57°) = 180° − 125° = 55°. A stops at ∠ACB; B gives ∠ABC; D gives x."
    },
    {
      q: "[WAEC-style] In circle PQR with centre O, tangent SPT touches at P, with R on the opposite side of chord PQ from ray PT. Given ∠PRQ = 49° and ∠QPR = 74°, calculate ∠TPQ and non-reflex ∠POQ.",
      o: [
        "∠TPQ = 74° and ∠POQ = 98°",
        "∠TPQ = 49° and ∠POQ = 98°",
        "∠TPQ = 57° and ∠POQ = 114°",
        "∠TPQ = 49° and ∠POQ = 131°"
      ],
      a: 1,
      e: "Across chord PQ, R lies in the alternate segment to ∠TPQ, so ∠TPQ = ∠PRQ = 49° (angle in alternate segment). By angle at centre = 2 × angle at circumference: o = 2 × 49° = 98° (giving ∠POQ). A uses ∠QPR instead of ∠PRQ; C uses the third angle ∠PQR = 57°; D sets ∠POQ = 180° − 49°."
    }
  ];
})();
