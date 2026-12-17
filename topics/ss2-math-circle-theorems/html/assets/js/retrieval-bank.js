/* ==========================================================
   StudyPipe — Spaced Retrieval Bank · Circle Theorems (L1–L7)
   Read by LessonKit in lessons/lesson-01 .. lesson-07 (classic script, offline).
   donow  : 4 Do Now cards per lesson from 02-lesson.md Part II § 0
            (from: 0 = prerequisite, from: N = Lesson N; sec = concepts | practical | examples)
   quiz   : 2 spaced-retrieval MCQs from EARLIER lessons (l02..l07), taken unchanged
            from 03-questions.md Part 1 (markdown stripped):
            l02 <- L1 Q4, Q5 · l03 <- L2 Q2, Q3 · l04 <- L3 Q2, Q4 ·
            l05 <- L4 Q2, Q5 · l06 <- L5 Q1, Q2 · l07 <- L6 Q1, Q4
   recall : blank-page recall prompt + checklist points from 02-lesson.md § 5
   Calculation chains are plain text, verified and typeset by `node scripts/apply-math.mjs topics/ss2-math-circle-theorems`.
   ========================================================== */
window.RETRIEVAL_BANK = {
  "l01": {
    "title": "Parts of a Circle, Subtended Angles & Chord–Centre Symmetry",
    "donow": [
      {
        "from": 0,
        "sec": "concepts",
        "where": "Straight line & triangle",
        "q": "What is the sum of angles on a straight line, and the sum of interior angles in any triangle?",
        "a": "Angles on a straight line sum to <strong>180°</strong>; interior angles of a triangle sum to <strong>180°</strong>."
      },
      {
        "from": 0,
        "sec": "concepts",
        "where": "Isosceles triangle",
        "q": "In triangle OAB, if OA = OB and ∠AOB = 100°, find ∠OAB.",
        "a": "Equal sides make an <strong>isosceles triangle</strong> with equal base angles: a = (180° − 100°) ÷ 2 = 80° ÷ 2 = 40°."
      },
      {
        "from": 0,
        "sec": "examples",
        "where": "Pythagoras' theorem",
        "q": "A right-angled triangle has hypotenuse 10 m and one shorter side 8 m. Calculate the third side.",
        "a": "By Pythagoras' theorem: d = √(10² − 8²) = √(100 − 64) = √36 = 6 m."
      },
      {
        "from": 0,
        "sec": "concepts",
        "where": "Triangle congruence",
        "q": "Name the four conditions that prove two triangles are congruent.",
        "a": "<strong>SSS</strong> (three sides), <strong>SAS</strong> (two sides and included angle), <strong>ASA/AAS</strong> (two angles and corresponding side), and <strong>RHS</strong> (right angle, hypotenuse, one other side)."
      }
    ],
    "quiz": [],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from Lesson 1, then tick each point below that you wrote, even in your own words:",
      "points": [
        "A sector is bounded by two radii and an arc; a segment is bounded by a chord and an arc.",
        "A chord stops on the circumference, a secant cuts through at two points, and a tangent touches at one point only.",
        "Subtend means lines from endpoints A and B meet at C to form ∠ACB; concyclic points all lie on one circumference.",
        "The perpendicular from the centre bisects a chord (proved by RHS congruence), and the line to the midpoint is perpendicular (SSS converse).",
        "Equal chords of a circle are equidistant from the centre, and two non-parallel chord bisectors intersect at the centre O.",
        "Chord–Pythagoras link: r² = d² + (c ÷ 2)²."
      ]
    }
  },
  "l02": {
    "title": "Angle at the Centre, Angles in the Same Segment & Angle in a Semicircle",
    "donow": [
      {
        "from": 1,
        "sec": "concepts",
        "where": "Equal radii",
        "q": "Why do two radii OA and OB meeting chord AB always create an isosceles triangle?",
        "a": "All radii of a circle are equal (<strong>OA = OB</strong>), so △OAB has two equal sides and equal base angles (<strong>∠OAB = ∠OBA</strong>)."
      },
      {
        "from": 1,
        "sec": "concepts",
        "where": "Subtended angle",
        "q": "Explain what \"arc AB subtends ∠ACB at C\" means.",
        "a": "Straight lines drawn from endpoints A and B of arc AB meet at point C on the circumference to form <strong>∠ACB</strong>."
      },
      {
        "from": 1,
        "sec": "examples",
        "where": "Chord–Pythagoras",
        "q": "On the r = 10 m stage, chord PQ sits 6 m from O. Find its length.",
        "a": "Half-chord h = √(10² − 6²) = √(100 − 36) = √64 = 8 m; full chord c = 2 × 8 m = 16 m."
      },
      {
        "from": 0,
        "sec": "concepts",
        "where": "Exterior angle of triangle",
        "q": "In △XYZ, the exterior angle at Z is adjacent to ∠XZY. How does it relate to ∠X and ∠Y?",
        "a": "The exterior angle of a triangle equals the <strong>sum of the two interior opposite angles</strong> (∠X + ∠Y)."
      }
    ],
    "quiz": [
      {
        "from": 1,
        "q": "Straight line OK joins the centre O of a circle to point K on chord AB (not a diameter) so that AK = KB. What must be true about ∠OKA?",
        "o": [
          "∠OKA = 45°",
          "OK equals half the radius",
          "AK equals the radius OA",
          "∠OKA = 90°"
        ],
        "a": 3,
        "e": "By the converse of the chord-bisector theorem, the straight line joining the centre O to the midpoint K of a chord is perpendicular to that chord (proved by SSS congruence on △OAK and △OBK). A and C occur only for special chord lengths, and B has no general basis."
      },
      {
        "from": 1,
        "q": "A circular roundabout in Enugu has radius 15 m and centre O. A straight safety barrier forms chord PQ of length 18 m. Calculate the perpendicular distance from O to the barrier.",
        "o": [
          "9 m",
          "12 m",
          "6 m",
          "17.5 m"
        ],
        "a": 1,
        "e": "The perpendicular from the centre bisects the chord, giving half-chord: h = 18 ÷ 2 = 9 m. Applying Pythagoras' theorem with radius 15 m as hypotenuse gives the distance: d = √(15² − 9²) = √(225 − 81) = √144 = 12 m. A (9 m) stops at half the chord. C subtracts 15 − 9 without squaring. D adds the squares."
      }
    ],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from Lesson 2, then tick each point below that you wrote, even in your own words:",
      "points": [
        "Theorem 1: the angle an arc subtends at the centre is twice the angle it subtends at the remaining circumference (∠AOB = 2∠ACB).",
        "Formal proof steps: draw ray COD through O, mark isosceles radii x and y, use exterior angles 2x and 2y to get 2(x + y).",
        "When C sits on the minor arc, match it to the reflex central angle (360° − non-reflex ∠AOB).",
        "Corollary 1: angles subtended by the same arc/chord in the same segment are equal (∠ACB = ∠ADB).",
        "Corollary 2: the angle in a semicircle is 90° (and conversely, a chord subtending 90° at the rim is a diameter).",
        "Always mark equal radii (OA = OB) first and write full bracketed WAEC reasons."
      ]
    }
  },
  "l03": {
    "title": "Cyclic Quadrilaterals & Concyclic Points",
    "donow": [
      {
        "from": 2,
        "sec": "concepts",
        "where": "Theorem 1 & reflex",
        "q": "State Theorem 1 and its reflex rule.",
        "a": "The angle at the centre is twice the angle at the circumference on the <strong>same arc</strong>; if the circumference vertex sits on the minor arc, use the <strong>reflex</strong> central angle."
      },
      {
        "from": 1,
        "sec": "concepts",
        "where": "Full turn & quad sum",
        "q": "What is the sum of angles around a single point, and in any four-sided polygon?",
        "a": "Around a point: <strong>360°</strong>; interior angles of any quadrilateral: <strong>360°</strong>."
      },
      {
        "from": 2,
        "sec": "examples",
        "where": "Angle in a semicircle",
        "q": "Diameter PQ meets rim point R with ∠RPQ = 32°. Find ∠RQP.",
        "a": "∠PRQ = 90° (angle in a semicircle), so q = 180° − (90° + 32°) = 180° − 122° = 58°."
      },
      {
        "from": 1,
        "sec": "concepts",
        "where": "Concyclic points",
        "q": "What does \"concyclic points\" mean?",
        "a": "Points through which a single circle can pass (all lying on the <strong>same circumference</strong>)."
      }
    ],
    "quiz": [
      {
        "from": 2,
        "q": "Points P, Q, and R lie on a circle with centre O, with R on the major arc PQ. If non-reflex ∠POQ = 146°, calculate ∠PRQ.",
        "o": [
          "73°",
          "292°",
          "34°",
          "107°"
        ],
        "a": 0,
        "e": "Because R sits on the major arc facing minor arc PQ, use angle at centre = 2 × angle at circumference: r = 146° ÷ 2 = 73°. B (292°) doubled 146° instead of halving. C subtracted from 180°. D (107°) is the angle on the minor arc (180° − 73°)."
      },
      {
        "from": 2,
        "q": "Points A, B, and E lie on a circle with centre O, with E on the minor arc AB. If non-reflex ∠AOB = 116°, calculate ∠AEB.",
        "o": [
          "58°",
          "122°",
          "64°",
          "232°"
        ],
        "a": 1,
        "e": "Since E sits on the minor arc AB, ∠AEB stands on the major arc AB, so first find the reflex central angle: f = 360° − 116° = 244°. By angle at centre = 2 × angle at circumference: e = 244° ÷ 2 = 122°. A halved the non-reflex 116° (the classic minor-arc trap). C took 180° − 116°. D doubled 116°."
      }
    ],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from Lesson 3, then tick each point below that you wrote, even in your own words:",
      "points": [
        "A cyclic quadrilateral has all four vertices on the circumference of one circle.",
        "Opposite angles of a cyclic quadrilateral sum to 180° (proved from Theorem 1: 2∠P + 2∠R = 360°).",
        "Extending one side produces an exterior angle equal to the interior opposite angle (∠SRT = ∠SPQ).",
        "Concyclic tests: opposite angles sum to 180°, exterior equals interior opposite, or same-segment angles on one side are equal.",
        "Centre-vertex trap: a quadrilateral touching centre O (like PXOY) is NOT cyclic and does not obey opposite angles = 180°."
      ]
    }
  },
  "l04": {
    "title": "Tangents to a Circle — Radius Perpendicularity & Equal Tangents",
    "donow": [
      {
        "from": 1,
        "sec": "examples",
        "where": "Pythagoras",
        "q": "In right-angled △OMK (∠OMK = 90°), hypotenuse OK = 26 m and OM = 10 m. Find KM.",
        "a": "By Pythagoras' theorem: k = √(26² − 10²) = √(676 − 100) = √576 = 24 m."
      },
      {
        "from": 1,
        "sec": "concepts",
        "where": "RHS congruence",
        "q": "State what RHS congruence requires for two triangles.",
        "a": "A <strong>90° right angle</strong>, equal <strong>hypotenuses</strong>, and one pair of equal <strong>corresponding sides</strong>."
      },
      {
        "from": 3,
        "sec": "concepts",
        "where": "Quad angle sum",
        "q": "In quadrilateral OMGN, ∠OMG = 90°, ∠ONG = 90°, and ∠MGN = 52°. Find ∠MON.",
        "a": "Interior angles of a quad sum to 360°, leaving m = 180° − 52° = 128° (notice OMGN is also cyclic)."
      },
      {
        "from": 1,
        "sec": "concepts",
        "where": "Tangent vs secant",
        "q": "What distinguishes a tangent from a secant?",
        "a": "A tangent touches the circle at <strong>one</strong> point only; a secant cuts across the circle at <strong>two</strong> points."
      }
    ],
    "quiz": [
      {
        "from": 3,
        "q": "PQRS is a cyclic quadrilateral with ∠PQR = 113°, and side PS is extended past S to T. Calculate ∠PSR and exterior angle ∠RST.",
        "o": [
          "∠PSR = 67° and ∠RST = 113°",
          "∠PSR = 113° and ∠RST = 67°",
          "∠PSR = 67° and ∠RST = 67°",
          "∠PSR = 77° and ∠RST = 103°"
        ],
        "a": 0,
        "e": "Opposite angles of a cyclic quadrilateral sum to 180°, so ∠PSR is s = 180° − 113° = 67°. Because PST is a straight line (angles on a straight line), ∠RST is t = 180° − 67° = 113° (which equals interior opposite ∠PQR). B swaps the two answers; C makes the exterior angle equal its adjacent interior angle; D makes an arithmetic error from 180°."
      },
      {
        "from": 3,
        "q": "Points P, X, and Y lie on a circle with centre O (P on the major arc XY), and lines OX and OY complete quadrilateral PXOY. If ∠XPY = 58°, what is the facing non-reflex ∠XOY, and why does PXOY fail the cyclic quadrilateral rule?",
        "o": [
          "122°; because only O lies on the circle",
          "116°; because vertex O sits at the centre rather than on the circumference",
          "58°; because opposite angles of any dart inside a circle are equal",
          "29°; because the central angle halves the circumference angle"
        ],
        "a": 1,
        "e": "Since P, X, and Y lie on the circle and O is the centre, Theorem 1 gives ∠XOY: o = 2 × 58° = 116°. The cyclic-quadrilateral 180° law fails because O is not on the circumference (58° + 116° = 174°). A wrongly applies 180° − 58° as if PXOY were cyclic."
      }
    ],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from Lesson 4, then tick each point below that you wrote, even in your own words:",
      "points": [
        "A tangent meets the radius at the point of contact at 90° (making OK the hypotenuse of right-angled △OMK).",
        "Two tangents drawn from an external point K have equal lengths (KM = KN), proved by RHS congruence on △OMK and △ONK.",
        "Twin tangents form an isosceles triangle △KMN with equal base angles (180° − ∠MKN) ÷ 2.",
        "In kite OMKN, ∠MKN + ∠MON = 180° (making OMKN cyclic with diameter OK).",
        "Symmetry axis OK bisects ∠MKN and ∠MON and is the perpendicular bisector of chord MN.",
        "Inscribed-circle perimeter problems pair equal tangents from each vertex."
      ]
    }
  },
  "l05": {
    "title": "The Alternate Segment Theorem & Tangent–Chord Riders",
    "donow": [
      {
        "from": 4,
        "sec": "concepts",
        "where": "Tangent ⊥ diameter",
        "q": "What angle does a tangent TMU make with diameter MD drawn from point of contact M?",
        "a": "<strong>90°</strong> (tangent ⊥ radius/diameter at point of contact)."
      },
      {
        "from": 2,
        "sec": "concepts",
        "where": "Angle in semicircle",
        "q": "If diameter MD subtends ∠DRP at rim point R, what is ∠DRP?",
        "a": "<strong>90°</strong> (angle in a semicircle)."
      },
      {
        "from": 3,
        "sec": "examples",
        "where": "Cyclic supplement",
        "q": "In cyclic quad MRPS, ∠MRP = 64°. Find opposite corner ∠MSP.",
        "a": "By opposite angles of a cyclic quadrilateral: s = 180° − 64° = 116°."
      },
      {
        "from": 0,
        "sec": "concepts",
        "where": "Parallel lines",
        "q": "If FK ∥ HG, name the angle relationship between ∠HGF and ∠GFK on opposite sides of transversal FG.",
        "a": "<strong>Alternate interior angles</strong>, so they are <strong>equal</strong> (∠GFK = ∠HGF)."
      }
    ],
    "quiz": [
      {
        "from": 4,
        "q": "From external point P, tangent PT touches a circle of centre O and radius 9 cm at T. If OP = 41 cm, calculate the length of PT.",
        "o": [
          "32 cm",
          "42.0 cm",
          "40 cm",
          "20 cm"
        ],
        "a": 2,
        "e": "Because ∠OTP = 90° (tangent ⊥ radius at point of contact), OP = 41 cm is the hypotenuse of right-angled △OTP. By Pythagoras' theorem: t = √(41² − 9²) = √(1681 − 81) = √1600 = 40 cm. A simply subtracted 41 − 9. B mistakenly treated tangent PT as the hypotenuse. D halved the correct answer."
      },
      {
        "from": 4,
        "q": "Tangents PA and PB from external point P touch a circle with centre O at A and B. If ∠APB = 68°, calculate ∠AOB and ∠PAB.",
        "o": [
          "∠AOB = 112° and ∠PAB = 56°",
          "∠AOB = 68° and ∠PAB = 56°",
          "∠AOB = 112° and ∠PAB = 34°",
          "∠AOB = 122° and ∠PAB = 61°"
        ],
        "a": 0,
        "e": "By tangent ⊥ radius, ∠OAP = ∠OBP = 90°. In quadrilateral OAPB (angle sum of quadrilateral = 360°): o = 360° − (180° + 68°) = 360° − 248° = 112° (giving ∠AOB). Since PA = PB (tangents from an external point are equal), △PAB is isosceles: a = (180° − 68°) ÷ 2 = 112° ÷ 2 = 56° (giving ∠PAB). B assumes ∠AOB = ∠APB. C halves 68° instead of subtracting from 180°."
      }
    ],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from Lesson 5, then tick each point below that you wrote, even in your own words:",
      "points": [
        "Alternate Segment Theorem: the angle between a tangent and a chord at contact equals the angle subtended by that chord in the opposite segment.",
        "Finger check: put your finger on the tangent–chord angle, cross the chord into the opposite segment, and land on the equal angle (never stay on the same side).",
        "Formal proof via diameter MD: ∠UMD = 90° (tangent ⊥ radius), ∠MPD = 90° (semicircle), both angles equal 90° − ∠DMP, then same segment ∠MDP = ∠MRP.",
        "Obtuse tangent angle ∠TMP sweeps onto minor-arc angle ∠MSP = 180° − ∠MRP.",
        "Twin tangents + parallel chord combine alternate interior angles and alternate segment to prove an isosceles triangle."
      ]
    }
  },
  "l06": {
    "title": "Intersecting Chords, Tangent–Secant & Arc–Chord Links (JAMB Focus)",
    "donow": [
      {
        "from": 0,
        "sec": "concepts",
        "where": "Similar triangles",
        "q": "State the condition that makes two triangles similar (equiangular), and what follows for their sides.",
        "a": "If two triangles have two pairs of equal angles (<strong>AAA</strong>), they are similar, and the <strong>ratios of corresponding sides are equal</strong>."
      },
      {
        "from": 2,
        "sec": "concepts",
        "where": "Same segment & vert. opp.",
        "q": "If chords AC and BD appear in a circle with chords AB and CD meeting at X, which angles equal ∠CAX and ∠AXC?",
        "a": "<strong>∠CAX = ∠BDX</strong> (angles in the same segment, standing on BC), and <strong>∠AXC = ∠DXB</strong> (vertically opposite angles)."
      },
      {
        "from": 5,
        "sec": "concepts",
        "where": "Alternate segment",
        "q": "In △PTE, PT is tangent at T and PEF is a secant. Which circumference angle equals ∠PTE?",
        "a": "<strong>∠PTE = ∠PFT</strong> (angle in alternate segment, standing on chord TE)."
      },
      {
        "from": 1,
        "sec": "examples",
        "where": "Chord–Pythagoras",
        "q": "A chord of length 24 cm sits 5 cm from centre O. Find the radius.",
        "a": "Half-chord h = 24 ÷ 2 = 12 cm; radius r = √(12² + 5²) = √(144 + 25) = √169 = 13 cm."
      }
    ],
    "quiz": [
      {
        "from": 5,
        "q": "Line TA is a tangent at A to circle ABC, and point C lies in the alternate (opposite) segment to ∠TAB across chord AB. By the Alternate Segment Theorem, ∠TAB equals",
        "o": [
          "∠ABC",
          "∠ACB",
          "180° − ∠ACB",
          "∠BAC"
        ],
        "a": 1,
        "e": "The angle between a tangent and a chord through the point of contact equals the angle subtended by that chord in the alternate (opposite) segment, which is ∠ACB. C is the supplementary same-side angle; A and D sit at the chord's endpoints rather than opposite the chord."
      },
      {
        "from": 5,
        "q": "Tangent XMY touches circle MPR at M. Chord MP forms acute ∠YMP = 59° on the Y-side, with R on the opposite major arc (X-side) and S on the same-side minor arc (Y-side). Calculate ∠MRP and ∠MSP.",
        "o": [
          "∠MRP = 121° and ∠MSP = 59°",
          "∠MRP = 59° and ∠MSP = 59°",
          "∠MRP = 59° and ∠MSP = 121°",
          "∠MRP = 31° and ∠MSP = 149°"
        ],
        "a": 2,
        "e": "Point R lies across chord MP in the opposite segment to ∠YMP, so ∠MRP = 59° (angle in alternate segment). Because MRPS is cyclic, opposite angle ∠MSP is: s = 180° − 59° = 121°. A makes Bola's classic same-side error. B equates both segments. D wrongly subtracts from 90°."
      }
    ],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from Lesson 6, then tick each point below that you wrote, even in your own words:",
      "points": [
        "Internal intersecting chords: AX × XB = CX × XD (proved by AAA similarity on △AXC ~ △DXB).",
        "External tangent–secant: PT² = PE × PF, where PF = PE + EF is the WHOLE secant to the far rim (never just PE × EF).",
        "External secant–secant: PE × PF = PG × PH (outer × whole = outer × whole).",
        "Quadratic chord splits when total chord length is given: set segments to x and (L − x).",
        "Mensuration links: arc length s = (θ ÷ 360°) × 2πr and chord length c = 2r sin(θ ÷ 2)."
      ]
    }
  },
  "l07": {
    "title": "The \"Which-Theorem-Applies\" Solver & Multi-Step Exam Clinic",
    "donow": [
      {
        "from": 4,
        "sec": "concepts",
        "where": "Mark first (L1, L2, L4)",
        "q": "Centre O or an external tangent point P is marked on a circle diagram alongside chord AB (or tangents PA, PB). What equalities and right angles should you mark before calculating anything?",
        "a": "Tick <strong>OA = OB</strong> (equal radii → isosceles triangle), check for any <strong>diameter</strong> through O (90° semicircle), and mark <strong>PA = PB</strong> plus <strong>∠OAP = ∠OBP = 90°</strong> (tangent ⊥ radius)."
      },
      {
        "from": 5,
        "sec": "concepts",
        "where": "WAEC reasons (L2, L3, L5)",
        "q": "Give the exact WAEC-acceptable bracketed reasons for: (i) ∠AOB = 2∠ACB; (ii) ∠P + ∠R = 180°; (iii) ∠TAB = ∠ACB.",
        "a": "(i) <em>angle at centre = 2 × angle at circumference</em>; (ii) <em>opposite angles of a cyclic quadrilateral</em>; (iii) <em>angle in alternate segment</em>."
      },
      {
        "from": 3,
        "sec": "practical",
        "where": "Intersecting circles trap",
        "q": "In an intersecting-circles diagram, centre O of one circle lies on the circumference of the first circle, crossing at M and N. With P on the first circle and Q on the circle with centre O, which four-sided figure is cyclic—and which is NOT?",
        "a": "<strong>MPNO</strong> (all four vertices on the first circle) is cyclic; <strong>MQNO</strong> (O is the centre of that circle, not on its rim) is <strong>not</strong> cyclic."
      },
      {
        "from": 6,
        "sec": "concepts",
        "where": "Intersecting chords & secant",
        "q": "Two chords AB and CD meet internally at X, while outside the circle tangent PT meets secant PEF at P. Write the two segment-product laws and explain what PF stands for.",
        "a": "Internally <strong>AX · XB = CX · XD</strong>; externally <strong>PT² = PE · PF</strong>, where PF = PE + EF is the <strong>whole</strong> secant from P to the far circumference point F (never just inner chord EF)."
      }
    ],
    "quiz": [
      {
        "from": 6,
        "q": "Two chords AB and CD intersect internally at point X inside a circle. Which equation is always true?",
        "o": [
          "AX + XB = CX + XD",
          "AX · XC = BX · XD",
          "AX · XB = CX · XD",
          "AB² = CX · XD"
        ],
        "a": 2,
        "e": "By similar triangles △AXC ~ △DXB, the products of the two parts of each chord measured from the junction X are equal: AX · XB = CX · XD. A repeats Bola's addition mistake; B mixes segments from two different chords; D applies to an external tangent squared rather than an internal chord."
      },
      {
        "from": 6,
        "q": "From external point P, tangent PT touches a circle at T and secant PAB cuts the circle at A and B (with A between P and B). Given PA = 3 cm and AB = 9 cm, calculate PT.",
        "o": [
          "6 cm",
          "5.2 cm",
          "18 cm",
          "3 cm"
        ],
        "a": 0,
        "e": "First add the outer segment and inner chord to get the whole secant PB: b = 3 cm + 9 cm = 12 cm. Apply PT² = PA · PB: t = √(3 × 12) = √36 = 6 cm. B (√27 ≈ 5.2 cm) is the classic outer-times-inner trap (3 × 9 instead of 3 × 12). C forgets the square root and halves 36."
      }
    ],
    "recall": {
      "prompt": "Close your notes. Write down everything you remember from the Mark, Match, Move Exam Clinic, then tick each point below that you wrote, even in your own words:",
      "points": [
        "MARK first: equal radii (OA = OB), diameters (90°), equal tangents (PA = PB), tangent ⊥ radius (90°), parallel arrows.",
        "MATCH the shape around the unknown: arrowhead, bow-tie, cyclic 4-gon, 90° semicircle, alternate-segment wedge, twin-tangent kite, crossing chords.",
        "MOVE one justified line at a time, pairing every degree value with a complete bracketed WAEC reason.",
        "Three auxiliary-line triggers: join radii to an isolated centre O; join OM, ON in intersecting circles; draw a diameter from a tangent contact point.",
        "Five Chief Examiner traps avoided: reflex central angle, O-vertex non-cyclic quad, same-side alternate segment, PE·EF outer×inner error, and missing reasons."
      ]
    }
  }
};
