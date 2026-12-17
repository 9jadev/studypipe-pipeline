/* ==========================================================
   Lesson 01 · Data: Circle Parts Sort, Distance Explorer Pins,
   Oke-Ado Bridge Steps & 12 WAEC/NECO/JAMB Quiz Questions
   Classic offline script (no ES modules).
   ========================================================== */
window.L01 = {
  bins: {
    lines: "Straight Lines & Line Segments",
    regions: "2D Regions Inside the Circle",
    curves: "Curved Boundary Parts"
  },
  items: [
    { id: "radius", name: "Radius", emo: "📏", bin: "lines", why: "Straight segment joining centre O to any point on the rim; all radii in one circle are equal." },
    { id: "diameter", name: "Diameter", emo: "↔️", bin: "lines", why: "Longest chord, passing straight through centre O (diameter = 2r)." },
    { id: "chord", name: "Chord", emo: "➖", bin: "lines", why: "Straight line segment joining any two points on the circumference." },
    { id: "tangent", name: "Tangent", emo: "📐", bin: "lines", why: "Straight line outside the circle that touches the circumference at one point only." },
    { id: "secant", name: "Secant", emo: "✂️", bin: "lines", why: "Straight line that cuts right through the circle at two distinct points." },
    { id: "minor-sector", name: "Minor Sector", emo: "🍕", bin: "regions", why: "Wedge-shaped region bounded by two radii and a minor arc (pizza slice)." },
    { id: "major-sector", name: "Major Sector", emo: "🥧", bin: "regions", why: "Larger wedge-shaped region bounded by two radii and the major arc." },
    { id: "minor-segment", name: "Minor Segment", emo: "🌙", bin: "regions", why: "Smaller region cut off between a chord and its minor arc." },
    { id: "major-segment", name: "Major Segment", emo: "🌗", bin: "regions", why: "Larger region bounded by a chord and its major arc." },
    { id: "semicircle", name: "Semicircle", emo: "🌓", bin: "regions", why: "Half-circle bounded by a diameter and its arc (both a 180° sector and a segment)." },
    { id: "minor-arc", name: "Minor Arc", emo: "⌒", bin: "curves", why: "Shorter curved piece of the circumference connecting two points (less than half the rim)." },
    { id: "major-arc", name: "Major Arc", emo: "⭕", bin: "curves", why: "Longer curved path around the circumference between two points (more than half the rim)." }
  ],
  refPin: 2,
  pins: [
    { d: 0.0, half: 10.0, chord: 20.0, status: "Diameter (maximum chord = 2r)", note: "At d = 0 m the chord passes straight through peg O. No chord can be longer than 20.0 m." },
    { d: 2.8, half: 9.6, chord: 19.2, status: "Near-diameter chord", note: "Very close to O, so the chord is nearly as wide as the stage (2.8² + 9.6² = 7.84 + 92.16 = 100 m²)." },
    { d: 6.0, half: 8.0, chord: 16.0, status: "Oke-Ado timber baffle AB", note: "Exact 6–8–10 right triangle: OM = 6.0 m and AM = MB = 8.0 m, giving c = 16.0 m." },
    { d: 8.0, half: 6.0, chord: 12.0, status: "Shorter chord farther from O", note: "Moving 2 m farther from O shrinks the chord from 16.0 m down to 12.0 m (8² + 6² = 100 m²)." },
    { d: 10.0, half: 0.0, chord: 0.0, status: "Tangent limit (touches rim at 1 point)", note: "At d = r = 10.0 m the chord collapses to a single contact point — the line becomes a tangent." }
  ],
  bridge: [
    {
      q: "To recover the buried brass peg O beneath the fresh mortar without digging up the whole slab, what must Kemi construct?",
      o: [
        "Perpendicular bisectors of any two non-parallel chords on the circular rim",
        "Perpendicular bisectors of two parallel chords across the stage",
        "A single line drawn 10 m inward from one point on the rim"
      ],
      a: 0,
      why: "Every chord's perpendicular bisector passes through centre O. Two non-parallel chords give bisectors that intersect cleanly at one unique point O."
    },
    {
      q: "Uncle Musa's timber baffle chord AB is 16 m long on the r = 10 m stage. Dropping OM perpendicular to AB splits AB into what half-length AM?",
      o: ["4 m", "8 m", "10 m"],
      a: 1,
      why: "By 'perpendicular from centre bisects chord', AM = MB = 16 ÷ 2 = 8 m."
    },
    {
      q: "In right-angled △OMA (hypotenuse OA = 10 m, leg AM = 8 m), what is the exact distance OM — and how far off was Bola's 4 m guess?",
      o: [
        "OM = 6 m (Bola was 2 m too low)",
        "OM = 4 m (Bola was right)",
        "OM = 12.8 m (Bola was 8.8 m too low)"
      ],
      a: 0,
      why: "By Pythagoras' theorem, d = √(10² − 8²) = √(100 − 64) = √36 = 6 m, so Bola's 4 m estimate was 2 m too low."
    }
  ]
};

window.LESSON_QUIZ = [
  {
    src: "WAEC-style · Remember",
    q: "Which region of a circle is enclosed by two radii and an arc?",
    o: ["Minor segment", "Chord", "Sector", "Secant"],
    a: 2,
    e: "A sector is the wedge-shaped region bounded by two radii and the arc joining their endpoints. A segment is bounded by a chord and an arc; a chord is a straight line segment joining two points on the circumference; a secant is a straight line cutting the circle at two points and extending outside."
  },
  {
    src: "NECO-style · Remember",
    q: "A straight line cuts across a circular fishpond at two distinct points and continues past the bank on both sides. What is this line called?",
    o: ["A tangent", "A secant", "A chord", "A radius"],
    a: 1,
    e: "A secant is a straight line that passes right through a circle, cutting the circumference at two distinct points. A tangent touches the circle at one point only; a chord stops at its two endpoints on the circumference; a radius joins the centre to one point on the circumference."
  },
  {
    src: "JAMB-style · Understand",
    q: "Kemi writes: \"Points P, Q, R, and S are concyclic, and chord PR subtends ∠PQR at Q.\" Which statement is true?",
    o: [
      "All four points lie on the same circumference, and straight lines from P and R meet at Q to form ∠PQR",
      "Chord PR must pass through the centre of the circle, while Q lies outside",
      "P, Q, R, and S all lie on a single straight line",
      "Angle ∠PQR must equal 90° because Q lies on the circle"
    ],
    a: 0,
    e: "Concyclic points lie on the same circumference, and a chord PR subtends an angle at Q when segments QP and QR connect its endpoints to Q. B is false because any chord can subtend an angle at a rim point. C confuses concyclic with collinear. D holds only when PR is a diameter."
  },
  {
    src: "WAEC-style · Understand",
    q: "Straight line OK joins the centre O of a circle to point K on chord AB (not a diameter) so that AK = KB. What must be true about ∠OKA?",
    o: ["∠OKA = 45°", "OK equals half the radius", "AK equals the radius OA", "∠OKA = 90°"],
    a: 3,
    e: "By the converse of the chord-bisector theorem, the straight line joining the centre O to the midpoint K of a chord is perpendicular to that chord (proved by SSS congruence on △OAK and △OBK). A and C occur only for special chord lengths, and B has no general basis."
  },
  {
    src: "WAEC-style · Apply",
    q: "A circular roundabout in Enugu has radius 15 m and centre O. A straight safety barrier forms chord PQ of length 18 m. Calculate the perpendicular distance from O to the barrier.",
    o: ["9 m", "12 m", "6 m", "17.5 m"],
    a: 1,
    e: "The perpendicular from the centre bisects the chord, giving half-chord: h = 18 ÷ 2 = 9 m. Applying Pythagoras' theorem with radius 15 m as hypotenuse gives the distance: d = √(15² − 9²) = √(225 − 81) = √144 = 12 m. A (9 m) stops at half the chord. C subtracts 15 − 9 without squaring. D adds the squares."
  },
  {
    src: "NECO-style · Apply",
    q: "A chord of length 48 cm sits at a perpendicular distance of 7 cm from the centre O of a circle. Calculate the radius of the circle.",
    o: ["48.5 cm", "23.0 cm", "31 cm", "25 cm"],
    a: 3,
    e: "Since the perpendicular from the centre bisects the chord, find the half-chord: h = 48 ÷ 2 = 24 cm. The radius is the hypotenuse of the right-angled triangle: r = √(24² + 7²) = √(576 + 49) = √625 = 25 cm. A forgot to halve the chord before squaring. B subtracted 7² instead of adding. C added 24 + 7 without squaring."
  },
  {
    src: "JAMB-style · Apply",
    q: "A circular brass tray has diameter 34 cm. A straight scratch across the tray forms a chord 8 cm from the centre O. What is the length of the chord?",
    o: ["15 cm", "30 cm", "66.1 cm", "18 cm"],
    a: 1,
    e: "First halve the diameter to find the radius: r = 34 ÷ 2 = 17 cm. Next use Pythagoras' theorem for the half-chord: h = √(17² − 8²) = √(289 − 64) = √225 = 15 cm. Because the perpendicular from O bisects the chord, double h for the full chord: c = 2 × 15 cm = 30 cm. A stops at the half-chord. C uses the diameter in place of the radius. D uses 2 × (17 − 8) without squaring."
  },
  {
    src: "WAEC-style · Analyse",
    q: "Two parallel chords AB = 24 cm and CD = 10 cm lie on the <strong>same side</strong> of the centre O in a circle of radius 13 cm. What is the perpendicular distance between AB and CD?",
    o: ["17 cm", "14 cm", "7 cm", "3.5 cm"],
    a: 2,
    e: "Half-chords are 12 cm and 5 cm. Distance from O to AB: a = √(13² − 12²) = √(169 − 144) = √25 = 5 cm. Distance from O to CD: b = √(13² − 5²) = √(169 − 25) = √144 = 12 cm. Because both chords lie on the same side of O, subtract their distances: d = 12 cm − 5 cm = 7 cm. A (17 cm) adds 12 + 5, which is right only on opposite sides of O. B subtracts 24 − 10. D halves the correct distance."
  },
  {
    src: "WAEC-style · Analyse",
    q: "A surveyor tries to recover the hidden centre O of a circular ring by drawing the perpendicular bisectors of two chords PQ and RS, but the bisectors fail to cross at a single point. Why?",
    o: [
      "PQ and RS are parallel to each other",
      "The two chords are too short to reach the centre",
      "Perpendicular bisectors of chords do not pass through the centre",
      "Only chords of equal length have bisectors that meet at O"
    ],
    a: 0,
    e: "Every perpendicular bisector of a chord passes through O. If PQ and RS are parallel, their perpendicular bisectors are parallel or lie along the exact same line (a single diameter), so they cannot intersect at one unique point. Any two non-parallel chords—even of unequal lengths—produce bisectors that meet cleanly at O."
  },
  {
    src: "NECO-style · Apply",
    q: "In a circle of centre O, chords EF and GH each have length 14 cm. Perpendicular OM from O to EF has length 6 cm, and ON is drawn perpendicular to GH. What are ON and GN?",
    o: [
      "ON = 7 cm and GN = 6 cm",
      "ON = 6 cm and GN = 14 cm",
      "ON = 6 cm and GN = 7 cm",
      "ON = 3 cm and GN = 7 cm"
    ],
    a: 2,
    e: "Equal chords of a circle are equidistant from the centre, so ON = OM = 6 cm. Also, the perpendicular from O to GH bisects GH: g = 14 cm ÷ 2 = 7 cm (which gives GN). A swaps the two values. B forgets to halve GH. D wrongly halves OM."
  },
  {
    src: "WAEC-style · Understand",
    q: "Bola draws a line from centre O to point K on chord AB meeting AB at 70°, and claims AK = KB. Why is Bola wrong?",
    o: [
      "Only a line drawn perpendicular (90°) from O to AB creates two congruent triangles (RHS) and bisects the chord",
      "Only a tangent line through O can bisect a chord",
      "A line from O bisects a chord only when the chord passes through O",
      "The angle at K must be 60° so that △OAK becomes equilateral"
    ],
    a: 0,
    e: "Radii OA and OB are equal, making △OAB isosceles. A segment from O splits AB into equal halves AK = KB only when it meets AB at 90°, giving △OAK ≡ △OBK by RHS congruence. A slanted line at 70° leaves one segment shorter than the other."
  },
  {
    src: "JAMB-style · Apply",
    q: "Chord XY is bisected at M by line OM from the centre O of a circle of radius 20 cm. If OM = 12 cm, calculate the area of △OXY.",
    o: ["96 cm²", "384 cm²", "120 cm²", "192 cm²"],
    a: 3,
    e: "Since M is the midpoint of XY, OM ⊥ XY. Find half-chord XM: h = √(20² − 12²) = √(400 − 144) = √256 = 16 cm. Double h for base XY: b = 2 × 16 cm = 32 cm. Area of △OXY with height 12 cm: A = (0.5 × 32 cm) × 12 cm = 16 cm × 12 cm = 192 cm². A uses half-chord 16 cm as the base. B omits the 0.5 factor. C uses radius 20 cm as the base."
  }
];
