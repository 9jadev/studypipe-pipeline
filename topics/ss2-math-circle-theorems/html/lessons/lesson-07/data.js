/* Lesson 07 · The "Which-Theorem-Applies" Solver & Multi-Step Exam Clinic
   Data for Sort Game, Solver Presets & Reasons, Auxiliary-Line Explorer,
   Bridge Audit, and 12-question WAEC/NECO/JAMB Quiz (window.LESSON_QUIZ). */
(function () {
  "use strict";

  window.L07 = {
    bins: {
      "shape-match": "Visual Shape Trigger (Match)",
      "aux-move": "Auxiliary Line Move",
      "waec-reason": "Examiner Reason (Valid vs Invalid)"
    },

    items: [
      {
        id: "i1", emo: "🏹", bin: "shape-match",
        name: "Centre O + two points A, B + rim point C facing the same arc (arrowhead)",
        why: "Theorem 1 visual cue: angle at centre = 2 × angle at circumference."
      },
      {
        id: "i2", emo: "🎀", bin: "shape-match",
        name: "Two vertices C, D on the same side of chord AB (bow-tie)",
        why: "Corollary 1 visual cue: angles in the same segment are equal."
      },
      {
        id: "i3", emo: "🔷", bin: "shape-match",
        name: "All four corners P, Q, R, S sitting on the circle boundary",
        why: "Theorem 2 visual cue: opposite angles of a cyclic quadrilateral add to 180°."
      },
      {
        id: "i4", emo: "📐", bin: "shape-match",
        name: "Line touches the rim at A and meets chord AB heading to △ABC",
        why: "Theorem 3 visual cue: angle in alternate segment (cross the chord!)."
      },
      {
        id: "i5", emo: "✏️", bin: "aux-move",
        name: "Centre O is shown with no lines joining it to two rim points M, N",
        why: "Join radii OM and ON to unlock isosceles △OMN and central ∠MON."
      },
      {
        id: "i6", emo: "⭕", bin: "aux-move",
        name: "Two circles intersect at X, Y and centre O of one lies on the other",
        why: "Join OX and OY to link a cyclic quad on Circle 1 with central ∠XOY in Circle 2."
      },
      {
        id: "i7", emo: "📏", bin: "aux-move",
        name: "Tangent meets chord AB at A, and you must prove ∠TAB = ∠ACB",
        why: "Draw diameter AD from contact point A to unlock two 90° angles."
      },
      {
        id: "i8", emo: "✅", bin: "waec-reason",
        name: "\"∠ABC = 90° (angle in a semicircle)\"",
        why: "Valid WAEC bracketed reason — crisp, complete, and scores the full reason mark."
      },
      {
        id: "i9", emo: "⚠️", bin: "waec-reason",
        name: "\"∠O = 2 × ∠C (circle rule)\"",
        why: "Too vague for WAEC — must state: angle at centre = 2 × angle at circumference."
      },
      {
        id: "i10", emo: "❌", bin: "waec-reason",
        name: "\"∠MKN = ∠MON because they face each other\"",
        why: "Invalid! Twin tangents satisfy ∠MKN + ∠MON = 180°, not equality."
      }
    ],

    presets: [
      { id: "oke-ado", short: "1. Oke-Ado", title: "1. Oke-Ado Final Audit" },
      { id: "centre-cyclic", short: "2. Bow-Tie", title: "2. Centre + Cyclic Bow-Tie" },
      { id: "reflex-tangent", short: "3. Reflex", title: "3. Reflex + Tangent" },
      { id: "twin-tangents", short: "4. Twin Tan", title: "4. Twin Tangents + Parallel" },
      { id: "intersecting-circles", short: "5. 2-Circles", title: "5. Intersecting Circles" },
      { id: "diameter-cyclic", short: "6. Diameter", title: "6. Diameter + Cyclic" }
    ],

    reasons: [
      { key: "iso-radii", label: "Base angles of isosceles △ (equal radii)" },
      { key: "centre-2x", label: "Angle at centre = 2 × angle at circumference" },
      { key: "semicircle", label: "Angle in a semicircle = 90°" },
      { key: "cyclic-opp", label: "Opposite angles of a cyclic quadrilateral = 180°" },
      { key: "alt-seg", label: "Angle in alternate segment" },
      { key: "same-seg", label: "Angles in the same segment" },
      { key: "tan-rad", label: "Tangent ⊥ radius at point of contact" },
      { key: "eq-tan", label: "Tangents from an external point are equal" },
      { key: "alt-int", label: "Alternate interior angles (parallel lines)" },
      { key: "tri-sum", label: "Angle sum of triangle = 180°" }
    ],

    auxPins: [
      {
        short: "Empty centre O",
        title: "No lines drawn to centre O",
        move: "Join radii OA and OB (and any tangent contact radius OT).",
        unlocks: "Creates isosceles △OAB (OA = OB), reveals central ∠AOB for Theorem 1, and gives 90° at any tangent point.",
        trap: "Leaving O floating isolates the central angle and hides equal-radii base angles."
      },
      {
        short: "2 circles (O on rim)",
        title: "Two intersecting circles with O on Circle 1",
        move: "Join radii OM and ON to the two intersection points M and N.",
        unlocks: "Forms true cyclic quadrilateral MPNO on Circle 1 (∠MPN + ∠MON = 180°) and central ∠MON = 2∠MQN in Circle 2.",
        trap: "Never treat MQNO as cyclic — O is the centre of Circle 2, not a rim point on Circle 2."
      },
      {
        short: "Tangent proof",
        title: "Diameter + tangent proof (Alternate Segment)",
        move: "Draw diameter MD straight from contact point M and join DP.",
        unlocks: "Gives two 90° corners at once: ∠UMD = 90° (tangent ⊥ radius) and ∠MPD = 90° (angle in a semicircle).",
        trap: "Trying to prove ∠UMP = ∠MRP without a diameter leaves no right-angled bridge."
      },
      {
        short: "Chord ∥ tangent",
        title: "Chord parallel to a tangent",
        move: "Mark parallel arrows and trace the Z-angle across the connecting chord.",
        unlocks: "Links alternate interior angles directly to the alternate segment angle, often proving an isosceles triangle.",
        trap: "Forgetting to pair the parallel Z-angle with the alternate segment step stops one line short."
      },
      {
        short: "Minor-arc vertex",
        title: "Vertex sits on the minor arc (Reflex O)",
        move: "Mark the reflex angle 360° − ∠AOB facing the major arc.",
        unlocks: "Halving the reflex central angle gives the obtuse angle on the minor arc (or use 180° − acute rim angle).",
        trap: "Halving the acute central angle instead of the reflex angle is a top WAEC error."
      }
    ],

    reasonPairs: [
      { bad: "\"circle rule\" / \"circle theorem\"", good: "angle at centre = 2 × angle at circumference" },
      { bad: "\"opposite angles = 180°\"", good: "opposite angles of a cyclic quadrilateral" },
      { bad: "\"tangent and chord rule\"", good: "angle in alternate segment" },
      { bad: "\"radius meets tangent\"", good: "tangent ⊥ radius at point of contact" }
    ],

    bridge: [
      {
        q: "Step 1 · MARK & MATCH at centre O: Given ∠OAB = 30° on diameter AC, what are ∠AOB and ∠ACB?",
        o: [
          "∠AOB = 120° (isosceles radii OA = OB, △ sum) and ∠ACB = 60° (angle at centre = 2 × rim)",
          "∠AOB = 60° and ∠ACB = 30°",
          "∠AOB = 150° and ∠ACB = 75°"
        ],
        a: 0,
        why: "Marking OA = OB makes △OAB isosceles (∠OBA = 30°), so ∠AOB = 180° − 60° = 120°, and ∠ACB = 120° ÷ 2 = 60°."
      },
      {
        q: "Step 2 · DIAMETER & CYCLIC QUAD: Diameter AC gives ∠ABC = ∠ADC = 90°. With ∠ACD = 45°, what are ∠DAB and ∠BCD?",
        o: [
          "∠DAB = 45° and ∠BCD = 135°",
          "∠DAB = 75° (45° + 30°) and ∠BCD = 105° (opposite angles of cyclic quad ABCD)",
          "∠DAB = 90° and ∠BCD = 90°"
        ],
        a: 1,
        why: "In right △ADC, ∠DAC = 90° − 45° = 45°. Adding ∠CAB = 30° gives whole corner ∠DAB = 75°, so opposite ∠BCD = 180° − 75° = 105°."
      },
      {
        q: "Step 3 · SAFETY TANGENT AT: Which value and twin verification lock ∠TAB for the City Inspector?",
        o: [
          "∠TAB = 30° (equal to ∠OAB)",
          "∠TAB = 120° (same-side supplement)",
          "∠TAB = 60° (tangent ⊥ radius: 90° − 30°, independently verified by angle in alternate segment = ∠ACB = 60°)"
        ],
        a: 2,
        why: "Radius OA ⊥ tangent AT gives ∠TAB = 90° − 30° = 60°, and the Alternate Segment Theorem confirms ∠TAB = ∠ACB = 60°."
      }
    ]
  };

  window.LESSON_QUIZ = [
    {
      tag: "WAEC · Remember",
      q: "In the three-step \"Mark, Match, Move\" strategy on a crowded circle diagram, what do you do during the initial 10-second Mark step?",
      o: [
        "Guess the closest angle by eye and check backwards",
        "Tick equal radii from O, equal tangents from any external point, 90° corners (semicircle / tangent ⊥ radius), and parallel arrows",
        "Label only the unknown angle x and start computing immediately",
        "Draw a reflex arc even when no centre O is marked"
      ],
      a: 1,
      e: "Marking equal radii, equal tangents, 90° right angles, and parallel lines immediately reveals hidden isosceles and right-angled triangles before any theorem matching begins."
    },
    {
      tag: "WAEC · Understand",
      q: "Which bracketed reason would a WAEC examiner accept as complete and accurate?",
      o: [
        "\"Circle theorem law\"",
        "\"Angles add up to 180°\"",
        "\"Angle at centre = 2 × angle at circumference\"",
        "\"Tangent equals chord\""
      ],
      a: 2,
      e: "WAEC requires the full geometric rule name (angle at centre = 2 × angle at circumference). Vague phrases like \"circle theorem law\", omitting \"cyclic quadrilateral\" or \"straight line\" from a 180° step, or misstating the alternate segment rule lose method/reason marks."
    },
    {
      tag: "NECO · Analyse",
      q: "Points A, B, C, and D lie in clockwise order on a circle with centre O. Given non-reflex ∠AOB = 114°, ∠BDC = 39°, and ∠DBC = 52°, calculate ∠ACB and ∠DAB.",
      o: [
        "∠ACB = 57° and ∠DAB = 91°",
        "∠ACB = 57° and ∠DAB = 89°",
        "∠ACB = 114° and ∠DAB = 91°",
        "∠ACB = 57° and ∠DAB = 123°"
      ],
      a: 0,
      e: "C lies on the major arc facing minor arc AB (angle at centre = 2 × angle at circumference): c = 114° ÷ 2 = 57° (giving ∠ACB). In △BCD (angle sum of triangle): b = 180° − (39° + 52°) = 180° − 91° = 89° (giving ∠BCD). In cyclic quad ABCD (opposite angles of a cyclic quadrilateral): a = 180° − 89° = 91°. Option B gives ∠BCD instead of ∠DAB; C forgets to halve 114°."
    },
    {
      tag: "WAEC · Apply",
      q: "Points K, L, M, and N lie in clockwise order on a circle with centre O, with N on the minor arc KM and L on the major arc KM. Tangent SMT touches the circle at M, with T on the N-side of chord KM. Given reflex ∠KOM = 236° and ∠KMN = 34°, calculate ∠KLM and ∠TMN.",
      o: [
        "∠KLM = 118° and ∠TMN = 84°",
        "∠KLM = 62° and ∠TMN = 62°",
        "∠KLM = 62° and ∠TMN = 34°",
        "∠KLM = 62° and ∠TMN = 28°"
      ],
      a: 3,
      e: "First find non-reflex ∠KOM (angles at a point): o = 360° − 236° = 124°. Then ∠KLM is l = 124° ÷ 2 = 62° (angle at centre = 2 × angle at circumference). By angle in alternate segment, ∠TMK = ∠KLM = 62°. Subtract ∠KMN to obtain ∠TMN: t = 62° − 34° = 28°. Option A halves the reflex angle for ∠KLM; B stops at ∠TMK; C assumes ∠TMN = ∠KMN."
    },
    {
      tag: "JAMB · Apply",
      q: "Two circles intersect at E and F, and the centre O of one circle lies on the circumference of the other circle. Point G sits on the major arc EF of the other circle (passing through O), and point H sits on the major arc EF of the circle with centre O. Given ∠EHF = 56°, calculate ∠EGF.",
      o: [
        "112°",
        "124°",
        "68°",
        "28°"
      ],
      a: 2,
      e: "Auxiliary move: join radii OE and OF. In the circle with centre O, angle at centre = 2 × angle at circumference gives ∠EOF: o = 2 × 56° = 112°. Because E, G, F, and O all lie on the other circle, EGFO is cyclic (opposite angles of a cyclic quadrilateral): g = 180° − 112° = 68°. Option A stops at ∠EOF; B wrongly treats EHFG as cyclic (180° − 56°)."
    },
    {
      tag: "WAEC · Apply",
      q: "PRQS is a cyclic quadrilateral (vertices in order) in which PQ is a diameter, and tangent TPU touches the circle at P (T on the R-side, U on the S-side). Given ∠PQR = 54° and ∠RPS = 65°, calculate ∠TPR and ∠PQS.",
      o: [
        "∠TPR = 54° and ∠PQS = 61°",
        "∠TPR = 36° and ∠PQS = 61°",
        "∠TPR = 54° and ∠PQS = 29°",
        "∠TPR = 36° and ∠PQS = 54°"
      ],
      a: 0,
      e: "By angle in alternate segment across chord PR, ∠TPR = ∠PQR = 54° (also checked from semicircle ∠PRQ = 90° and ∠QPR = 36°, then 90° − 36° = 54°). In cyclic quad PRQS (opposite angles of a cyclic quadrilateral): r = 180° − 65° = 115° (giving ∠RQS). Subtract ∠PQR to obtain ∠PQS: q = 115° − 54° = 61°. Option B reverses ∠TPR and ∠QPR; C gives ∠SPQ instead of ∠PQS."
    },
    {
      tag: "NECO · Apply",
      q: "Tangents KA and KB from external point K touch circle ABC at A and B, with C on the major arc AB. If ∠AKB = 50° and ∠BAC = 57°, calculate ∠ACB and ∠ABC.",
      o: [
        "∠ACB = 50° and ∠ABC = 73°",
        "∠ACB = 65° and ∠ABC = 58°",
        "∠ACB = 65° and ∠ABC = 65°",
        "∠ACB = 58° and ∠ABC = 65°"
      ],
      a: 1,
      e: "By tangents from an external point are equal, KA = KB, so △KAB is isosceles: a = (180° − 50°) ÷ 2 = 130° ÷ 2 = 65° (giving ∠KAB). By angle in alternate segment, ∠ACB = 65°. In △ABC (angle sum of triangle): b = 180° − (65° + 57°) = 180° − 122° = 58°. Option A uses ∠AKB directly instead of base angle ∠KAB; C assumes △ABC is isosceles."
    },
    {
      tag: "WAEC · Analyse",
      q: "On a circle diagram with centre O, chords AC and BD intersect internally at X. Bola writes: \"Quadrilateral OXAB is cyclic, so ∠AOB + ∠AXB = 180°.\" Why is Bola's equation invalid?",
      o: [
        "Because neither O nor X lies on the circumference; a cyclic quadrilateral must have all four vertices on the circle",
        "Because ∠AOB always equals ∠AXB",
        "Because OXAB is always a rectangle",
        "Because O and X must coincide"
      ],
      a: 0,
      e: "A cyclic quadrilateral requires all four vertices to sit on the circumference. Here O (centre) and X (chord intersection) both lie inside the circle, so the 180° cyclic-quadrilateral law cannot be used on OXAB."
    },
    {
      tag: "JAMB · Apply",
      q: "From external point P, tangent PT touches circle TEF at T and secant PEF cuts the circle at E and F (with E between P and F). If ∠TPE = 26° and ∠PTE = 38°, calculate ∠PFT and ∠TEF.",
      o: [
        "∠PFT = 38° and ∠TEF = 52°",
        "∠PFT = 26° and ∠TEF = 64°",
        "∠PFT = 38° and ∠TEF = 64°",
        "∠PFT = 38° and ∠TEF = 116°"
      ],
      a: 2,
      e: "Across chord TE, F sits in the alternate segment to ∠PTE, so ∠PFT = 38° (angle in alternate segment). In △PTE, ∠TEF is the exterior angle (exterior angle of triangle = sum of interior opposite angles): e = 26° + 38° = 64°. Option D gives interior ∠PET (180° − 64° = 116°) instead of ∠TEF."
    },
    {
      tag: "WAEC · Apply",
      q: "Points A, B, C, and D lie in clockwise order on a circle with centre O and diameter AC. Tangent AT touches the circle at A on the B-side of AC. Given ∠OAB = 32° and ∠ACD = 41°, calculate ∠TAB and ∠BCD.",
      o: [
        "∠TAB = 32° and ∠BCD = 81°",
        "∠TAB = 58° and ∠BCD = 81°",
        "∠TAB = 58° and ∠BCD = 109°",
        "∠TAB = 58° and ∠BCD = 99°"
      ],
      a: 3,
      e: "Since diameter AC meets tangent AT at 90° (tangent ⊥ radius): t = 90° − 32° = 58° (giving ∠TAB). In semicircle ABC (angle in a semicircle), ∠ABC = 90°, so ∠BCA = 90° − 32° = 58° (also from angle in alternate segment = ∠TAB). Add ∠ACD to get whole corner ∠BCD: c = 58° + 41° = 99°. Option B finds ∠DAB = 81° instead of opposite corner ∠BCD."
    },
    {
      tag: "NECO · Analyse",
      q: "On a circle diagram containing chord NP and tangent TNS touching at N, centre O is marked inside the circle with no lines drawn to it yet. Which single auxiliary move immediately unlocks central angles, isosceles triangles, and the 90° tangent corner?",
      o: [
        "Draw the perpendicular bisector of NP",
        "Extend tangent TNS beyond S",
        "Join N to an external point outside the circle",
        "Join radii ON and OP"
      ],
      a: 3,
      e: "Joining radii ON and OP immediately creates isosceles △ONP (ON = OP), reveals central ∠NOP facing NP for Theorem 1, and gives ∠ONT = 90° (tangent ⊥ radius)."
    },
    {
      tag: "JAMB · Analyse",
      q: "On a circular park floorplan of radius 10 m and centre O, two walkways form chords AB and CD crossing internally at X (AX = 5 m, XB = 8 m, CX = 4 m), while a straight fence forms chord PQ = 12 m. Calculate the total length of walkway CD and the perpendicular distance d from O to fence PQ.",
      o: [
        "CD = 10 m and d = 8 m",
        "CD = 14 m and d = 8 m",
        "CD = 14 m and d = 6 m",
        "CD = 9 m and d = 8 m"
      ],
      a: 1,
      e: "By intersecting chords (AX · XB = CX · XD), find XD: x = (5 × 8) ÷ 4 = 40 ÷ 4 = 10 m. Add CX + XD for total walkway CD: c = 4 m + 10 m = 14 m. For fence PQ = 12 m, half-chord is h = 12 ÷ 2 = 6 m, so distance from O is: d = √(10² − 6²) = √(100 − 36) = √64 = 8 m. Option A forgets to add CX = 4 m to XD; C stops at half-chord 6 m."
    }
  ];
})();
