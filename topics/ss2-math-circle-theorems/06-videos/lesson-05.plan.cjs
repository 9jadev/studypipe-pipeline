// Lesson 05 explainer plan (director output, schema v1).
// Build: node scripts/apply-video.mjs topics/ss2-math-circle-theorems --lesson lesson-05
// Check: node scripts/apply-video.mjs topics/ss2-math-circle-theorems --lesson lesson-05 --check-only
const k = (r, s) => `\\htmlClass{role-${r}}{${s}}`;
const tan = s => k('tan', s);
const alt = s => k('alt', s);
const same = s => k('same', s);
const aux = s => k('aux', s);
const DEG = '^\\circ';

const pt = deg => [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)];
const ang3 = (P, V, Q) => {
  const ax = P[0] - V[0], ay = P[1] - V[1], bx = Q[0] - V[0], by = Q[1] - V[1];
  const dot = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by));
  return Math.acos(Math.max(-1, Math.min(1, dot))) * 180 / Math.PI;
};

module.exports = {
  meta: {
    title: 'The Alternate Segment Theorem',
    subtitle: 'Lesson 05 · Cross the chord, not the same side',
    eq: '∠UMP = ∠MRP  (angle in alternate segment)',
    subject: 'Mathematics',
    level: 'SS2 · WAEC / NECO / JAMB',
    next: '#apply',
    nextLabel: 'Continue to Apply →',
    roles: {
      tan: { color: 'gold', name: 'tangent–chord angle' },
      alt: { color: 'sky', name: 'alternate segment angle' },
      same: { color: 'red', name: 'same-side supplement' },
      aux: { color: 'green', name: 'construction & equal marks' },
    },
    captionFixes: {
      'W A E C': 'WAEC',
      'N E C O': 'NECO',
      'M R P S': 'MRPS',
      'T M U': 'TMU', 'U M P': 'UMP', 'M R P': 'MRP', 'M S P': 'MSP', 'T M P': 'TMP',
      'R M P': 'RMP', 'M P R': 'MPR', 'M P D': 'MPD', 'U M D': 'UMD', 'D M P': 'DMP',
      'M D P': 'MDP', 'A P B': 'APB', 'P A B': 'PAB', 'P B A': 'PBA', 'B A C': 'BAC',
      'A C B': 'ACB', 'A B C': 'ABC', 'S R T': 'SRT', 'O P R': 'OPR', 'O R P': 'ORP',
      'T R P': 'TRP', 'P Q R': 'PQR', 'P O R': 'POR', 'X A Y': 'XAY', 'X A B': 'XAB',
      'M P': 'MP', 'M D': 'MD', 'D P': 'DP', 'M U': 'MU', 'P A': 'PA', 'P B': 'PB',
      'B P': 'BP', 'A C': 'AC', 'A B': 'AB', 'B C': 'BC', 'B A': 'BA', 'P R': 'PR',
      'O P': 'OP', 'O R': 'OR', 'R T': 'RT',
    },
  },
  checks: [
    ['Stage radius r = 10 m', 10, 10],
    ['Oke-Ado central arc MP', (38 - 270 + 360) % 360, 128],
    ['Oke-Ado acute ∠UMP', ((38 - 270 + 360) % 360) / 2, 64],
    {
      name: 'Oke-Ado coordinates M(270°), P(38°), R(174°) give exact 64°, 48°, 68°',
      test: () => {
        const M = pt(270), P = pt(38), R = pt(174), U = [1, -1];
        return Math.abs(ang3(U, M, P) - 64) < 1e-6 && Math.abs(ang3(M, R, P) - 64) < 1e-6
          && Math.abs(ang3(M, P, R) - 48) < 1e-6 && Math.abs(ang3(R, M, P) - 68) < 1e-6;
      },
    },
    ['Oke-Ado same-side / obtuse 180 - 64', 180 - 64, 116],
    ['Extreme tilt chord (300 - 270)/2', (300 - 270) / 2, 15],
    ['Extreme tilt same-side 180 - 15', 180 - 15, 165],
    ['Proof right angle & triangle sum', 180 - 90, 90],
    { name: 'Diameter proof identity 90 - x = 180 - 90 - x', same: [x => 90 - x, x => 180 - 90 - x], range: [5, 85] },
    { name: 'Obtuse cyclic identity 180 - (90 - x) = 90 + x', same: [x => 180 - (90 - x), x => 90 + x], range: [5, 85] },
    ['Ex 1 partial sum 64 + 48', 64 + 48, 112],
    ['Ex 1 third angle ∠RMP', 180 - (64 + 48), 68],
    ['Ex 1 triangle sum check', 64 + 48 + 68, 180],
    ['Ex 2 base sum 180 - 56', 180 - 56, 124],
    ['Ex 2 isosceles base ∠PBA', (180 - 56) / 2, 62],
    ['Ex 2 two equal angles 62 + 62', 62 + 62, 124],
    ['Ex 2 vertex angle ∠ABC', 180 - (62 + 62), 56],
    ['Ex 2 triangle sum check', 62 + 62 + 56, 180],
    {
      name: 'Ex 2 parallel chord AC ∥ PB at A=146°, C=34°',
      test: () => Math.abs(Math.sin(146 * Math.PI / 180) - Math.sin(34 * Math.PI / 180)) < 1e-9,
    },
    ['Ex 3 tangent-chord ∠TRP', 90 - 23, 67],
    ['Ex 3 base sum 23 + 23', 23 + 23, 46],
    ['Ex 3 central angle ∠POR', 180 - (23 + 23), 134],
    ['Ex 3 Theorem 1 half-check', 134 / 2, 67],
    ['Your Turn alternate ∠ACB = (270 - 166)/2', (270 - 166) / 2, 52],
    ['Your Turn given ∠ABC = (360 - 270 + 52)/2', (360 - 270 + 52) / 2, 71],
    ['Your Turn partial sum 52 + 71', 52 + 71, 123],
    ['Your Turn third angle ∠BAC', 180 - (52 + 71), 57],
    ['Your Turn triangle sum check', 52 + 71 + 57, 180],
  ],
  chapters: [
    {
      title: 'The roof-truss mystery',
      cues: [
        {
          say: 'Welcome back to the Oke-Ado circular stage in Ibadan, radius ten metres. Uncle Musa needs the angle for a steel roof truss anchored across tie chord M P.',
          ops: [
            { clear: 'The Oke-Ado Roof Truss' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 38, rDeg: 174, sDeg: 334, showR: 1, showS: 1, showO: 1, showTangentWedge: 'acute', showAngles: 'given', sweep: 'none' } },
            { write: 'h1', tex: '\\text{Stage radius } r = 10\\text{ m}' },
          ],
        },
        {
          say: 'The safety rail tangent T M U touches the rim at M, and meets chord M P at sixty-four degrees. That is angle U M P.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'angleUMP' } },
            { write: 'h2', tex: `${tan(`\\angle UMP = 64${DEG}`)}`, note: 'tangent–chord' },
            { hl: ['tan'] },
            { camera: 'wide', focus: 'angleUMP' },
          ],
        },
        {
          say: 'Bracket S sits on the near side of chord M P, right beside ray M U. Bracket R sits across the chord on the far side.',
          ops: [
            { panel: 'circle-theorems', s: { focus: null, shadeSeg: 1 } },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Bola taps bracket S and says, this corner is right next to sixty-four degrees, so angle M S P must be sixty-four, and angle M R P is one hundred and sixteen.',
          ops: [
            { panel: 'circle-theorems', s: { bolaTrap: 1, focus: 'angleMSP' } },
            { write: 'h3', tex: `\\text{Bola: } ${same(`\\angle MSP = 64${DEG}\\ ?`)}`, note: 'same side?' },
            { hl: ['same'] },
            { camera: 'wide', focus: 'angleMSP' },
          ],
        },
        {
          say: 'Kemi stops him immediately. You have them backwards, Bola! Cross the chord first. Bracket R is sixty-four degrees, and bracket S is one hundred and sixteen.',
          ops: [
            { panel: 'circle-theorems', s: { bolaTrap: 0, sweep: 'acute', focus: null } },
            { write: 'h4', tex: `\\text{Kemi: } ${alt(`\\angle MRP = 64${DEG}`)},\\ ${same(`\\angle MSP = 116${DEG}`)}` },
            { hl: ['alt'] },
            { camera: 'wide' },
          ],
        },
        {
          say: 'By the end of this video, you will spot the alternate segment every time, prove why the theorem works, and solve W A E C tangent-chord riders without guessing.',
          ops: [
            { clear: 'By the end of this video' },
            { panel: null },
            { write: 'o1', tex: '\\square\\ \\ \\text{Spot the alternate segment}' },
            { write: 'o2', tex: '\\square\\ \\ \\text{Prove it using a diameter}', at: 3.5 },
            { write: 'o3', tex: '\\square\\ \\ \\text{Solve WAEC tangent riders}', at: 6.5 },
          ],
        },
      ],
    },
    {
      title: 'Cross the chord',
      cues: [
        {
          say: 'Let us see what Bola missed. Chord M P slices the circle into two separate regions, called segments, one on each side of the chord.',
          ops: [
            { clear: 'Crossing the chord' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 38, rDeg: 174, sDeg: 334, showR: 1, showS: 0, showO: 1, shadeSeg: 1, showTangentWedge: 'acute', showAngles: 'given', sweep: 'none' } },
            { write: 'c1', tex: '\\text{Chord } MP \\text{ splits the circle}' },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Angle U M P, sixty-four degrees, sits on the right side of chord M P, tucked against tangent ray M U. Its segment is the smaller minor segment on the right.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'angleUMP' } },
            { write: 'c2', tex: `${tan(`\\angle UMP = 64${DEG}`)} \\text{ (minor side)}` },
            { hl: ['tan'] },
            { camera: 'wide', focus: 'angleUMP' },
          ],
        },
        {
          say: 'Now watch the sixty-four degree wedge sweep straight across chord M P into the opposite, or alternate, segment. It lands exactly on angle M R P.',
          ops: [
            { panel: 'circle-theorems', s: { sweep: 'acute', focus: null } },
            { camera: 'kit' },
          ],
        },
        {
          say: 'Even if point R slides anywhere along that major arc, angle M R P stays sixty-four degrees, because angles in the same segment are equal.',
          ops: [
            { panel: 'circle-theorems', s: { rDeg: 132, sweep: 'none', showAngles: 'all' } },
            { write: 'c3', tex: alt(`\\angle MRP = 64${DEG}`), note: 'angle in alt. segment' },
            { hl: ['alt'] },
            { camera: 'wide' },
          ],
        },
        {
          say: 'This is the Alternate Segment Theorem. The angle between a tangent and a chord equals the angle subtended by that chord in the opposite segment.',
          ops: [
            { write: 'thm1', tex: `${tan('\\angle UMP')} = ${alt('\\angle MRP')}`, note: 'angle in alt. segment' },
            { box: 'thm1' },
            { hl: ['tan', 'alt'] },
          ],
        },
        {
          say: 'So here is the two-step finger check. Put your finger inside the tangent-chord angle, then step straight across the chord to the circumference corner on the other side.',
          ops: [
            { clear: 'The finger check' },
            { write: 'f1', tex: '\\text{1. Finger on tangent–chord } \\angle' },
            { write: 'f2', tex: '\\text{2. Cross chord to opposite } \\angle', at: 3.5 },
          ],
        },
        {
          say: 'Now what about bracket S on the same side as ray M U? Points M, R, P, S form a cyclic quadrilateral, so opposite angles add to one hundred and eighty.',
          ops: [
            { clear: 'Same side vs obtuse sweep' },
            { panel: 'circle-theorems', s: { rDeg: 174, showS: 1, showR: 1, showAngles: 'all', focus: 'angleMSP' } },
            { write: 's1', tex: `${same(`\\angle MSP`)} = 180${DEG} - 64${DEG}`, note: 'opp. ∠s cyclic quad' },
            { write: 's1b', tex: `\\phantom{\\angle MSP} = ${same(`116${DEG}`)}`, at: 3.5 },
            { hl: ['same'] },
            { camera: 'wide', focus: 'angleMSP' },
          ],
        },
        {
          say: 'Look at the obtuse tangent angle on the left, angle T M P. On straight line T M U, it also equals one hundred and eighty minus sixty-four, one hundred and sixteen.',
          ops: [
            { panel: 'circle-theorems', s: { showTangentWedge: 'obtuse', focus: 'angleTMP' } },
            { write: 's2', tex: `${same(`\\angle TMP`)} = 180${DEG} - 64${DEG} = ${same(`116${DEG}`)}`, note: 'straight line TMU' },
            { hl: ['same'] },
            { camera: 'wide', focus: 'angleTMP' },
          ],
        },
        {
          say: 'Sweep obtuse angle T M P across chord M P into its opposite segment on the right. It lands squarely on angle M S P, one hundred and sixteen degrees.',
          ops: [
            { panel: 'circle-theorems', s: { sweep: 'obtuse', focus: null } },
            { camera: 'kit' },
          ],
        },
        {
          say: 'Try an extreme tilt to be certain. Squeeze chord M P down to fifteen degrees. Opposite angle M R P shrinks to fifteen, while same-side angle M S P opens wide to one hundred and sixty-five.',
          ops: [
            { panel: 'circle-theorems', s: { pDeg: 300, showTangentWedge: 'acute', sweep: 'none', showAngles: 'all' } },
            { write: 's3', tex: `${tan(`\\angle UMP = 15${DEG}`)} \\implies ${alt(`\\angle MRP = 15${DEG}`)}` },
            { write: 's4', tex: `${same(`\\angle MSP`)} = 180${DEG} - 15${DEG} = ${same(`165${DEG}`)}`, at: 4.5 },
            { camera: 'wide' },
          ],
        },
      ],
    },
    {
      title: 'Proving the theorem',
      cues: [
        {
          say: 'In W A E C Paper Two, examples with numbers never count as a proof. Let us prove the Alternate Segment Theorem using general angles.',
          ops: [
            { clear: 'Proof: Alternate Segment' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 38, rDeg: 174, showR: 1, showS: 0, showO: 1, shadeSeg: 0, showTangentWedge: 'acute', symbolMode: 1, proofStep: 0 } },
            { write: 'p1', tex: `\\text{To prove: } ${tan('\\angle UMP')} = ${alt('\\angle MRP')}` },
            { camera: 'wide' },
          ],
        },
        {
          say: 'First, the construction. Draw diameter M D straight through centre O, and join point D to P to form triangle M P D.',
          ops: [
            { panel: 'circle-theorems', s: { proofStep: 1 } },
            { write: 'p2', tex: '\\text{Constr: diameter } MD', note: 'through centre O' },
            { write: 'p2b', tex: '\\text{Join } DP \\text{ to form } \\triangle MPD', at: 3.0 },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Since tangent T M U meets diameter M D at ninety degrees, let angle D M P be x. Then angle U M P equals ninety degrees minus x.',
          ops: [
            { panel: 'circle-theorems', s: { proofStep: 2, focus: 'angleUMD' } },
            { write: 'p3', tex: aux(`\\angle UMD = 90${DEG}`), note: 'tangent ⊥ radius' },
            { write: 'p4', tex: `${tan('\\angle UMP')} = 90${DEG} - ${aux('x')}`, note: 'let ∠DMP = x', at: 3.5 },
            { hl: ['tan', 'aux'] },
            { camera: 'wide', focus: 'angleUMD' },
          ],
        },
        {
          say: 'Now look at triangle M P D. Because M D is a diameter, angle M P D in the semicircle equals ninety degrees.',
          ops: [
            { clear: 'Proof: Inside triangle MPD' },
            { panel: 'circle-theorems', s: { proofStep: 3, focus: 'angleMPD' } },
            { write: 'p5', tex: aux(`\\angle MPD = 90${DEG}`), note: 'angle in semicircle' },
            { hl: ['aux'] },
            { camera: 'wide', focus: 'angleMPD' },
          ],
        },
        {
          say: 'Angles in triangle M P D add up to one hundred and eighty degrees. With one right angle and x, angle M D P is also ninety minus x.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'angleMDP' } },
            { write: 'p6', tex: `${tan('\\angle MDP')} = 90${DEG} - ${aux('x')}`, note: 'angle sum of △MPD' },
            { hl: ['tan', 'aux'] },
            { camera: 'wide', focus: 'angleMDP' },
          ],
        },
        {
          say: 'Compare those two lines. Both angle U M P and angle M D P equal ninety degrees minus x.',
          ops: [
            { panel: 'circle-theorems', s: { focus: null } },
            { write: 'p7', tex: `\\implies ${tan('\\angle UMP')} = ${tan('\\angle MDP')}` },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Finally, look at points D and R. Both sit on the same major arc facing chord M P, so angles in the same segment are equal.',
          ops: [
            { panel: 'circle-theorems', s: { proofStep: 4 } },
            { camera: 'kit', drift: .5 },
          ],
        },
        {
          say: 'Angle M R P equals angle M D P. Therefore angle U M P equals angle M R P. That completes the acute proof.',
          ops: [
            { clear: 'Proof concluded' },
            { write: 'prf1', tex: `${alt('\\angle MRP')} = ${tan('\\angle MDP')}`, note: 'angles same segment' },
            { write: 'prf2', tex: `\\therefore ${tan('\\angle UMP')} = ${alt('\\angle MRP')}`, note: 'proved', at: 3.2 },
            { box: 'prf2' },
            { hl: ['tan', 'alt'] },
            { camera: 'wide' },
          ],
        },
        {
          say: 'And for obtuse angle T M P, subtract from one hundred and eighty degrees. Using cyclic quadrilateral M R P S, it equals angle M S P.',
          ops: [
            { panel: 'circle-theorems', s: { showS: 1, showTangentWedge: 'obtuse', proofStep: 0 } },
            { write: 'prf3', tex: `${same('\\angle TMP')} = 180${DEG} - ${tan('\\angle UMP')}` },
            { write: 'prf4', tex: `\\phantom{\\angle TMP} = 180${DEG} - ${alt('\\angle MRP')}`, at: 3.0 },
            { write: 'prf5', tex: `\\phantom{\\angle TMP} = ${same('\\angle MSP')}\\ \\checkmark`, note: 'opp. ∠s cyclic quad', at: 5.0 },
          ],
        },
      ],
    },
    {
      title: 'Solving the Oke-Ado roof truss',
      cues: [
        {
          say: 'Now let us solve Uncle Musa\'s full Oke-Ado truss problem. Tangent T M U meets chord M P at sixty-four degrees, and R sits across the chord with angle M P R forty-eight degrees.',
          ops: [
            { clear: 'Example 1: Oke-Ado roof truss' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 38, rDeg: 174, sDeg: 334, showR: 1, showS: 1, showO: 0, shadeSeg: 1, showTangentWedge: 'both', symbolMode: 0, proofStep: 0, showAngles: 'given', sweep: 'none' } },
            { write: 'e1a', tex: `${tan(`\\angle UMP = 64${DEG}`)},\\ \\angle MPR = 48${DEG}` },
            { camera: 'wide' },
          ],
        },
        {
          say: 'We need three angles: M R P, R M P, and the obtuse outside angle T M P. Step one. Cross chord M P.',
          ops: [],
        },
        {
          say: 'Point R lies in the alternate segment to angle U M P. So angle M R P equals sixty-four degrees. Bola\'s guess is corrected.',
          ops: [
            { panel: 'circle-theorems', s: { sweep: 'acute', showAngles: 'all' } },
            { write: 'e1b', tex: alt(`\\angle MRP = 64${DEG}`), note: 'angle in alt. segment' },
            { hl: ['tan', 'alt'] },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Step two. Look inside triangle M R P. Sixty-four plus forty-eight equals one hundred and twelve. Subtract from one hundred and eighty to get angle R M P.',
          ops: [
            { camera: 'board' },
            { write: 'e1c', tex: `\\angle RMP = 180${DEG} - (${alt(`64${DEG}`)} + 48${DEG})`, note: 'angle sum of △MRP' },
            { write: 'e1d', tex: `\\phantom{\\angle RMP} = 180${DEG} - 112${DEG} = 68${DEG}`, at: 3.5 },
          ],
        },
        {
          say: 'Step three. On straight line T M U, obtuse angle T M P equals one hundred and eighty minus sixty-four, one hundred and sixteen degrees.',
          ops: [
            { clear: 'Example 1 · Check & answer' },
            { write: 'e1e', tex: `${same(`\\angle TMP`)} = 180${DEG} - ${tan(`64${DEG}`)}`, note: 'straight line' },
            { write: 'e1e2', tex: `\\phantom{\\angle TMP} = ${same(`116${DEG}`)}`, at: 3.0 },
            { hl: ['same'] },
          ],
        },
        {
          say: 'Let us check on the stage plan. Triangle M R P adds to one hundred and eighty, and bracket S on the near arc reads one hundred and sixteen.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'angleMSP' } },
            { write: 'e1f', tex: `\\text{Check: } 64 + 48 + 68 = 180${DEG}\\ \\checkmark` },
            { write: 'ex1', tex: `\\text{Ans: } ${alt(`64${DEG}`)},\\ 68${DEG},\\ ${same(`116${DEG}`)}`, at: 3.5 },
            { box: 'ex1' },
            { camera: 'wide', focus: 'angleMSP' },
          ],
        },
      ],
    },
    {
      title: 'Twin tangents and a parallel chord',
      cues: [
        {
          say: 'Here is a favourite W A E C proof rider. Tangents P A and P B from external point P touch a circle at A and B, making fifty-six degrees.',
          ops: [
            { clear: 'Example 2: Twin tangents' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'twin-tangent-parallel', apbDeg: 56, step: 0, equalTangents: 0, parallelArrows: 0, showAngles: 'given' } },
            { write: 't1', tex: `\\angle APB = 56${DEG},\\ \\ AC \\parallel PB` },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Chord A C is drawn parallel to tangent P B. Calculate angle B A C, and prove that triangle A B C is isosceles.',
          ops: [
            { panel: 'circle-theorems', s: { parallelArrows: 1 } },
            { write: 't2', tex: '\\text{Prove } \\triangle ABC \\text{ is isosceles}' },
          ],
        },
        {
          say: 'Step one. Tangents from an external point are equal, so P A equals P B. That makes triangle P A B isosceles with equal base angles at A and B.',
          ops: [
            { panel: 'circle-theorems', s: { equalTangents: 1, step: 1, focus: 'triPAB' } },
            { write: 't3', tex: aux('PA = PB'), note: 'equal tangents' },
            { hl: ['aux'] },
            { camera: 'wide', focus: 'triPAB' },
          ],
        },
        {
          say: 'Subtract fifty-six from one hundred and eighty to get one hundred and twenty-four. Divide by two. Angle P B A and angle P A B both equal sixty-two degrees.',
          ops: [
            { camera: 'board' },
            { write: 't4', tex: `${tan('\\angle PBA')} = (180${DEG} - 56${DEG}) \\div 2`, note: 'base ∠s isos. △' },
            { write: 't5', tex: `\\phantom{\\angle PBA} = 124${DEG} \\div 2 = ${tan(`62${DEG}`)}`, at: 3.5 },
            { hl: ['tan'] },
          ],
        },
        {
          say: 'Step two. Since chord A C is parallel to P B, look at the Z shape along A B. Angle B A C equals angle P B A, sixty-two degrees.',
          ops: [
            { clear: 'Finishing Example 2' },
            { panel: 'circle-theorems', s: { step: 2, focus: 'zAngle' } },
            { write: 't6', tex: aux(`\\angle BAC = 62${DEG}`), note: 'alt. interior ∠s' },
            { hl: ['aux'] },
            { camera: 'wide', focus: 'zAngle' },
          ],
        },
        {
          say: 'Step three. Now use the alternate segment theorem across chord A B. Corner C sits on the opposite side from tangent ray B P, so angle A C B also equals sixty-two.',
          ops: [
            { panel: 'circle-theorems', s: { step: 3, focus: 'angleACB' } },
            { write: 't7', tex: `${alt('\\angle ACB')} = ${tan('\\angle PBA')} = ${alt(`62${DEG}`)}`, note: 'angle in alt. segment' },
            { hl: ['alt'] },
            { camera: 'wide', focus: 'angleACB' },
          ],
        },
        {
          say: 'Step four. In triangle A B C, sixty-two plus sixty-two is one hundred and twenty-four. Subtract from one hundred and eighty, and angle A B C is fifty-six degrees.',
          ops: [
            { write: 't8', tex: `\\angle ABC = 180${DEG} - (${aux(`62${DEG}`)} + ${alt(`62${DEG}`)})`, note: '∠s of △ABC' },
            { write: 't9', tex: `\\phantom{\\angle ABC} = 180${DEG} - 124${DEG} = 56${DEG}`, at: 3.5 },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Because angle B A C equals angle A C B at sixty-two degrees, sides B C and B A are equal. Triangle A B C is isosceles. Proved.',
          ops: [
            { panel: 'circle-theorems', s: { step: 4, focus: null } },
            { write: 'ex2', tex: `${aux('\\angle BAC')} = ${alt('\\angle ACB')} \\implies \\triangle ABC \\text{ isos. } \\checkmark` },
            { box: 'ex2' },
            { camera: 'wide' },
          ],
        },
      ],
    },
    {
      title: 'Centre, radii and alternate segment',
      cues: [
        {
          say: 'One more classic exam combination: a circle with a marked centre O. Tangent S R T touches at R, chord P R meets radius O P at angle O P R equals twenty-three degrees.',
          ops: [
            { clear: 'Example 3: Centre + tangent' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'centre-tangent', oprDeg: 23, step: 0, showAngles: 'given' } },
            { write: 'r1', tex: '\\text{Centre } O,\\ \\text{tangent } SRT \\text{ at } R' },
            { write: 'r2', tex: aux(`\\angle OPR = 23${DEG}`), at: 3.5 },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Remember the first rule of any diagram with centre O: mark equal radii immediately. O P equals O R, so triangle O P R is isosceles.',
          ops: [
            { panel: 'circle-theorems', s: { step: 1, focus: 'radii' } },
            { write: 'r3', tex: `${aux('OP = OR')} \\implies ${aux(`\\angle ORP = 23${DEG}`)}`, note: 'equal radii' },
            { hl: ['aux'] },
            { camera: 'wide', focus: 'radii' },
          ],
        },
        {
          say: 'Next, radius O R meets tangent R T at ninety degrees. Subtract twenty-three from ninety. Tangent-chord angle T R P equals sixty-seven degrees.',
          ops: [
            { panel: 'circle-theorems', s: { step: 2, focus: 'angleORT' } },
            { write: 'r4', tex: `${tan('\\angle TRP')} = 90${DEG} - ${aux(`23${DEG}`)} = ${tan(`67${DEG}`)}`, note: 'tangent ⊥ radius' },
            { hl: ['tan'] },
            { camera: 'wide', focus: 'angleORT' },
          ],
        },
        {
          say: 'Now cross chord P R into the opposite major arc to point Q. By the alternate segment theorem, angle P Q R also equals sixty-seven degrees.',
          ops: [
            { panel: 'circle-theorems', s: { step: 3, focus: 'anglePQR' } },
            { write: 'r5', tex: alt(`\\angle PQR = 67${DEG}`), note: 'angle in alt. segment' },
            { hl: ['alt'] },
            { camera: 'wide', focus: 'anglePQR' },
          ],
        },
        {
          say: 'Here is a quick check using Theorem One. Twenty-three plus twenty-three is forty-six, so central angle P O R equals one hundred and eighty minus forty-six, one hundred and thirty-four.',
          ops: [
            { clear: 'Example 3 · Check' },
            { panel: 'circle-theorems', s: { step: 4, focus: null } },
            { camera: 'board' },
            { write: 'r6', tex: `${aux('\\angle POR')} = 180${DEG} - 46${DEG} = ${aux(`134${DEG}`)}`, note: 'check via centre' },
          ],
        },
        {
          say: 'Half of one hundred and thirty-four is sixty-seven degrees. Both methods agree cleanly.',
          ops: [
            { write: 'ex3', tex: `${alt('\\angle PQR')} = ${aux(`134${DEG}`)} \\div 2 = ${alt(`67${DEG}`)}\\ \\checkmark` },
            { box: 'ex3' },
            { camera: 'wide' },
          ],
        },
      ],
    },
    {
      title: 'Common mistakes, summary and your turn',
      cues: [
        {
          say: 'Before you try one yourself, watch out for four mistakes that cost marks in W A E C and N E C O.',
          ops: [
            { clear: 'Common mistakes' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 38, rDeg: 174, sDeg: 334, showR: 1, showS: 1, showO: 0, shadeSeg: 1, showTangentWedge: 'acute', showAngles: 'given', bolaTrap: 1, secantTrap: 0, vertexMap: 'TMUPRS' } },
            { camera: 'wide' },
          ],
        },
        {
          say: 'One. Equating the tangent angle to the same-side corner, like choosing one hundred and sixteen instead of sixty-four. Always put your finger on the angle and cross the chord.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'angleMSP' } },
            { write: 'm1', tex: `1.\\ ${same('\\times\\ \\text{Same side}')}\\ \\cdot\\ ${alt('\\checkmark\\ \\text{Cross chord}')}` },
            { hl: ['same', 'alt'] },
            { camera: 'wide', focus: 'angleMSP' },
          ],
        },
        {
          say: 'Two. Using the theorem when the line is a secant, cutting twice through the circle. Because a secant is not perpendicular to the radius, the ninety-degree proof breaks down.',
          ops: [
            { panel: 'circle-theorems', s: { bolaTrap: 0, secantTrap: 1, focus: 'angleUMP' } },
            { write: 'm2', tex: `2.\\ ${same(`\\times\\ \\text{Secant cuts twice } (\\neq 90${DEG})`)}` },
            { hl: ['same'] },
            { camera: 'wide', focus: 'angleUMP' },
          ],
        },
        {
          say: 'Three. Writing only the final number without the bracketed reason. Always write angle in alternate segment beside your step, and finish the third triangle angle when asked.',
          ops: [
            { panel: null },
            { write: 'm3', tex: '\\text{3. Write reason (alt. segment)}', note: 'include brackets' },
            { write: 'm4', tex: '\\text{4. Finish all triangle angles}', at: 4 },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Let us summarise the lesson. One. Tangent-chord angle equals the angle subtended by that chord in the opposite segment, written angle in alternate segment.',
          ops: [
            { clear: 'Summary' },
            { write: 'sum1', tex: `1.\\ ${tan('\\angle UMP')} = ${alt('\\angle MRP')}\\ \\text{(alt. segment)}` },
            { hl: ['tan', 'alt'] },
          ],
        },
        {
          say: 'Two. The same-side angle is its supplement, one hundred and eighty degrees minus the alternate angle, and matches the obtuse tangent angle.',
          ops: [
            { write: 'sum2', tex: `2.\\ ${same('\\text{Same side}')} = 180${DEG} - \\theta` },
            { hl: ['same'] },
          ],
        },
        {
          say: 'Three. Proving it takes three steps: tangent perpendicular to diameter, angle in a semicircle, and angles in the same segment.',
          ops: [
            { write: 'sum3', tex: `3.\\ \\text{Proof: } 90${DEG} + 90${DEG} + \\text{same seg.}` },
          ],
        },
        {
          say: 'Four. Watch for classic partners: equal radii and equal tangents form isosceles triangles, and parallel chords bring alternate interior Z-angles.',
          ops: [
            { write: 'sum4', tex: `4.\\ ${aux('\\text{Pair with radii, tangents, } \\parallel')}` },
            { hl: ['aux'] },
          ],
        },
        {
          say: 'Now it is your turn. Tangent X A Y touches circle A B C at A. Chord A B makes angle X A B equals fifty-two degrees, with C opposite, and angle A B C is seventy-one degrees.',
          ops: [
            { clear: 'Your turn' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 166, rDeg: 52, showR: 1, showS: 0, showO: 0, shadeSeg: 1, showTangentWedge: 'acute', symbolMode: 0, proofStep: 0, secantTrap: 0, vertexMap: 'XAYBC', showAngles: 'given', sweep: 'none' } },
            { write: 'y1', tex: `${tan(`\\angle XAB = 52${DEG}`)},\\ \\angle ABC = 71${DEG}` },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Calculate angle A C B and angle B A C, giving reasons. Pause the video and try it.',
          hold: 15,
          ops: [
            { write: 'y2', tex: '\\text{Find } \\angle ACB \\text{ and } \\angle BAC \\text{ (reasons)}' },
          ],
        },
        {
          say: 'Here is the solution. Point C sits across chord A B in the opposite segment, so angle A C B equals fifty-two degrees.',
          ops: [
            { clear: 'Your turn · Solution' },
            { panel: 'circle-theorems', s: { sweep: 'acute', showAngles: 'all', focus: 'angleMRP' } },
            { write: 'yt1', tex: alt(`\\angle ACB = 52${DEG}`), note: 'angle in alt. segment' },
            { hl: ['tan', 'alt'] },
            { camera: 'wide', focus: [185, 30, 210, 195] },
          ],
        },
        {
          say: 'Now inside triangle A B C, add fifty-two and seventy-one to get one hundred and twenty-three. Subtract from one hundred and eighty. Angle B A C is fifty-seven degrees.',
          ops: [
            { panel: 'circle-theorems', s: { focus: null } },
            { write: 'yt2', tex: `\\angle BAC = 180${DEG} - (${alt(`52${DEG}`)} + 71${DEG})`, note: '∠s of △ABC' },
            { write: 'yt2b', tex: `\\phantom{\\angle BAC} = 180${DEG} - 123${DEG} = 57${DEG}`, at: 3.5 },
            { write: 'yt3', tex: `\\text{Check: } 52 + 71 + 57 = 180${DEG}\\ \\checkmark`, at: 7 },
            { box: 'yt3' },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Well done if you got both angles. Continue to the Apply phase to practise the worked examples, the Bridge challenge, and the quiz.',
          ops: [
            { panel: null },
            { camera: 'wide' },
          ],
        },
      ],
    },
  ],
};
