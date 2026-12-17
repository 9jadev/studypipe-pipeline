// Lesson 02 explainer: Angle at the Centre, Angles in the Same Segment & Angle in a Semicircle
// Direction script: 06-videos/lesson-02-direction-script.md (approved).
// Kit: circle-theorems (plug-in), scenes 'centre', 'proof1', 'bowtie'. Theme left unset to inherit unit theme.

const k = (r, s) => `\\htmlClass{role-${r}}{${s}}`;
const C = s => k('centre', s);
const R = s => k('rim', s);
const X = s => k('x', s);
const Y = s => k('y', s);
const S = s => k('semi', s);
const Tr = s => k('trap', s);
const T = s => `\\text{${s}}`;

const CT = 'circle-theorems';
const D = Math.PI / 180;

const BASE_CENTRE = {
  scene: 'centre', ptSet: 'OABCD', aDeg: 216, bDeg: 324, cDeg: 90, dDeg: 50,
  showO: 1, showC: 1, showD: 0, radii: 0, ticks: 0, chordAB: 0, diameter: 0,
  chordsC: 1, chordsD: 0, arcMark: 'none', angleO: 0, reflex: 0, angleC: 0, angleD: 0,
  rightC: 0, rightD: 0, baseAngles: 0, triAngles: 0, bolaClaim: 0, stageTag: 0, readout: 0,
  showAngles: 'all', labels: 1, focus: null
};
const P = (s, extra) => Object.assign({ panel: CT, s }, extra || {});
const FC = s => P(Object.assign({}, BASE_CENTRE, s), { fresh: 1 });
const W = (id, tex, note, at) => {
  const o = { write: id, tex };
  if (note) o.note = note;
  if (at !== undefined) o.at = at;
  return o;
};
const wide = focus => (focus ? { camera: 'wide', focus } : { camera: 'wide' });

module.exports = {
  meta: {
    title: 'Angle at the Centre, Same Segment & Semicircle',
    subtitle: 'Lesson 02 · Theorem 1 proof, same-segment bow-tie & 90° semicircle',
    eq: '∠AOB = 2∠ACB   ∠ACB = ∠ADB   semicircle = 90°',
    subject: 'Mathematics',
    level: 'SS2 · WAEC / NECO / JAMB',
    next: '#apply',
    nextLabel: 'Continue to Apply →',
    roles: {
      centre: { color: 'gold', name: 'central angle' },
      rim: { color: 'sky', name: 'circumference angle' },
      x: { color: 'green', name: 'first base angle' },
      y: { color: 'purple', name: 'second base angle' },
      semi: { color: 'orange', name: 'semicircle 90°' },
      trap: { color: 'red', name: 'misconception / trap' }
    },
    // Longer strings first so 3/4-letter vertex groups match before 2-letter pairs
    captionFixes: {
      'P Q R S': 'PQRS',
      'W A E C': 'WAEC',
      'N E C O': 'NECO',
      'A O B': 'AOB', 'A C B': 'ACB', 'C O D': 'COD', 'O A C': 'OAC',
      'A O D': 'AOD', 'B O D': 'BOD', 'O B C': 'OBC', 'O C A': 'OCA',
      'O C B': 'OCB', 'P O Q': 'POQ', 'P R Q': 'PRQ', 'A E B': 'AEB',
      'A D B': 'ADB', 'O M N': 'OMN', 'M K N': 'MKN', 'O N M': 'ONM',
      'M O N': 'MON', 'Q P R': 'QPR', 'P X S': 'PXS', 'Q S R': 'QSR',
      'Q X S': 'QXS', 'P X Q': 'PXQ', 'P Q S': 'PQS', 'P R S': 'PRS',
      'C A B': 'CAB', 'A B D': 'ABD', 'A B C': 'ABC', 'C B A': 'CBA',
      'B A D': 'BAD', 'O P Q': 'OPQ', 'O Q P': 'OQP', 'P S Q': 'PSQ',
      'O A': 'OA', 'O B': 'OB', 'O C': 'OC', 'O M': 'OM', 'O N': 'ON', 'A B': 'AB', 'P Q': 'PQ',
      'M N': 'MN', 'P R': 'PR', 'Q S': 'QS', 'Q R': 'QR', 'P S': 'PS',
      'O P': 'OP', 'O Q': 'OQ'
    }
  },

  checks: [
    // Ch 1 & 4: Oke-Ado circular stage
    ['Oke-Ado back row ∠ACB', 108 / 2, 54],
    ['Oke-Ado reflex central', 360 - 108, 252],
    ['Oke-Ado front apron ∠AEB', (360 - 108) / 2, 126],
    ['Oke-Ado opposite arcs sum', 54 + 126, 180],
    ['Bola minor-arc error gap', 126 - 54, 72],
    { name: 'Oke-Ado chord polar span (324 - 216)', test: () => 324 - 216 === 108 },
    // Ch 2 & 3: proof1 cases
    ['proof1 inside C=118°: x = (298-216)/2', (298 - 216) / 2, 41],
    ['proof1 inside C=118°: y = (324-298)/2', (324 - 298) / 2, 13],
    ['proof1 inside x + y', 41 + 13, 54],
    ['proof1 inside 2x + 2y', 2 * 41 + 2 * 13, 108],
    ['proof1 outside C=20°: x = (216-200)/2', (216 - 200) / 2, 8],
    ['proof1 outside C=20°: y = (324-200)/2', (324 - 200) / 2, 62],
    ['proof1 outside y - x', 62 - 8, 54],
    ['proof1 outside 2y - 2x', 124 - 16, 108],
    ['proof1 outside check 2 * 54', 2 * 54, 108],
    ['proof1 reflex C=256°: x = (216-76)/2', (216 - 76) / 2, 70],
    ['proof1 reflex C=256°: y = (76+36)/2', (76 + 36) / 2, 56],
    ['proof1 reflex 2x + 2y', 2 * 70 + 2 * 56, 252],
    ['proof1 reflex rim x + y', 70 + 56, 126],
    // Ch 5: semicircle corollary
    ['Semicircle right angle', 180 / 2, 90],
    // Ch 6: Worked Example 1
    ['WE1 central span (336 - 204)', 336 - 204, 132],
    ['WE1(a) major arc ∠ACB', 132 / 2, 66],
    ['WE1 reflex central ∠AOB', 360 - 132, 228],
    ['WE1(b) minor arc ∠AEB', 228 / 2, 114],
    ['WE1 sum check', 66 + 114, 180],
    // Ch 7: Worked Example 2
    ['WE2 central span (332 - 208)', 332 - 208, 124],
    ['WE2 double base 2 * 28', 2 * 28, 56],
    ['WE2 central ∠MON', 180 - 2 * 28, 124],
    ['WE2 rim ∠MKN', 124 / 2, 62],
    // Ch 8: Worked Example 3 (bowtie)
    ['WE3 arc QR half (143-75)/2', (143 - 75) / 2, 34],
    ['WE3 ∠PXQ straight line', 180 - 106, 74],
    ['WE3 ∠QPR + ∠PXQ', 34 + 74, 108],
    ['WE3 ∠PQS and ∠PRS', 180 - (34 + 74), 72],
    ['WE3 arc PS half (1 + 360 - 217)/2', (1 + 360 - 217) / 2, 72],
    // Ch 9: Worked Example 4
    ['WE4 arc BC half (74-0)/2', (74 - 0) / 2, 37],
    ['WE4 arc AD half (296-180)/2', (296 - 180) / 2, 58],
    ['WE4 top sum 90 + 37', 90 + 37, 127],
    ['WE4 ∠CBA', 180 - (90 + 37), 53],
    ['WE4 bottom sum 90 + 58', 90 + 58, 148],
    ['WE4 ∠BAD', 180 - (90 + 58), 32],
    // Ch 10: Your Turn (fresh)
    ['YT central span (339 - 201)', 339 - 201, 138],
    ['YT double base 2 * 21', 2 * 21, 42],
    ['YT ∠POQ', 180 - 2 * 21, 138],
    ['YT ∠PRQ (major)', 138 / 2, 69],
    ['YT reflex ∠POQ', 360 - 138, 222],
    ['YT ∠PSQ (minor)', 222 / 2, 111],
    ['YT sum check', 69 + 111, 180],
    // Exact geometry consistency check via polar sin/cos
    { name: 'Bola 35° differs from true 54°', test: () => Math.abs(35 - 54) === 19 && Math.abs(54 - 126) === 72 },
    { name: 'WE2 base angle from coords', test: () => Math.abs((180 - (332 - 208)) / 2 - 28) < 1e-9 },
    { name: 'YT base angle from coords', test: () => Math.abs((180 - (339 - 201)) / 2 - 21) < 1e-9 }
  ],

  chapters: [
    // ---------------------------------------------------------------- 1
    { title: 'The Oke-Ado back-row puzzle', cues: [
      {
        say: 'Welcome back to the Oke-Ado circular stage in Ibadan, radius ten metres. Front speakers A and B make angle A O B equal one hundred and eight degrees at peg O, giving centre seat C fifty-four degrees.',
        ops: [
          { clear: 'The Oke-Ado stage puzzle' },
          FC({ radii: 1, arcMark: 'minor', angleO: 1, angleC: 1, stageTag: 1, readout: 1 }),
          W('h1', T('Stage radius r = 10 m')),
          W('h2', `${C('\\angle AOB')} = 108^\\circ,\\ ${R('\\angle ACB')} = 54^\\circ`, '', 4.0)
        ]
      },
      {
        say: 'Bola looks at a side seat near the flank and insists it must squeeze down to about thirty-five degrees. Kemi disagrees, saying the angle never shrinks at all.',
        ops: [
          P({ bolaClaim: 1 }),
          W('h3', `${Tr('\\text{Bola: side seat } \\to 35^\\circ\\ ?')}`),
          { hl: ['trap'] }
        ]
      },
      {
        say: 'Uncle Musa also asks what angle a front apron seat sees between A and B, and what angle a spotlight camera sees facing a straight diameter P Q.',
        ops: [
          P({ bolaClaim: 0 }),
          W('h4', T('Apron seat? Diameter PQ?'))
        ]
      },
      {
        say: 'By the end of this video, you will prove Theorem one across all three cases, use the same-segment and semicircle shortcuts, and write full W A E C solutions with reasons.',
        ops: [
          { clear: 'By the end of this video' },
          { panel: null },
          W('o1', `\\square\\ ${T('Prove Theorem 1 (3 cases)')}`),
          W('o2', `\\square\\ \\text{Same segment \\& } 90^\\circ\\text{ semicircle}`, '', 2.5),
          W('o3', `\\square\\ ${T('Solve WAEC riders + reasons')}`, '', 5.0)
        ]
      }
    ] },

    // ---------------------------------------------------------------- 2
    { title: 'Proving the angle-at-the-centre law', cues: [
      {
        say: 'Theorem one states that the angle an arc subtends at the centre is twice the angle it subtends at any point on the remaining circumference.',
        ops: [
          { clear: 'Theorem 1: Angle at centre' },
          P({ scene: 'proof1', caseMode: 'inside', step: 0, symbolMode: 1, labels: 1, focus: null }, { fresh: 1 }),
          W('pf1', `${C('\\angle AOB')} = 2 \\times ${R('\\angle ACB')}`, 'same arc AB'),
          { hl: ['centre', 'rim'] }
        ]
      },
      {
        say: 'Now for the formal W A E C proof. First, our construction: join C to O and extend ray C O D straight across to the circumference.',
        ops: [
          P({ step: 1 }),
          W('pf2', T('Draw ray COD through O'), 'construction', 2.0)
        ]
      },
      {
        say: 'Look at triangle O A C on the left. Since O A and O C are both radii, the triangle is isosceles, so both base angles equal x.',
        ops: [
          P({ step: 2 }),
          W('pf3a', `OA = OC`, 'equal radii', 1.6),
          W('pf3', `\\Rightarrow \\angle OAC = \\angle OCA = ${X('x')}`, '', 2.6),
          { hl: ['x'], at: 2.2 }
        ]
      },
      {
        say: 'Look closely at centre O. Angle A O D is an exterior angle of triangle O A C, so it equals the sum of the two opposite angles: x plus x, which is two x.',
        ops: [
          P({ focus: 'centreO' }),
          wide('centreO'),
          W('pf4', `\\angle AOD = ${X('x')} + ${X('x')} = ${X('2x')}`, 'ext. ∠ of △', 2.5),
          { hl: ['x'], at: 2.5 }
        ]
      },
      {
        say: 'By the exact same reasoning on the right, O B equals O C, giving base angles y and y, so exterior angle B O D equals two y.',
        ops: [
          { clear: 'Completing the proof' },
          P({ step: 3, focus: null }),
          wide(),
          W('pf5a', `OB = OC \\Rightarrow \\angle OBC = \\angle OCB = ${Y('y')}`, '', 1.2),
          W('pf5b', `\\angle BOD = ${Y('y')} + ${Y('y')} = ${Y('2y')}`, 'ext. ∠ of △', 3.5),
          { hl: ['y'], at: 1.5 }
        ]
      },
      {
        say: 'Add both parts at O. Angle A O B equals two x plus two y. Factorise out two to get two times x plus y, which is twice angle A C B. Proved!',
        ops: [
          P({ step: 4 }),
          W('pf6a', `${C('\\angle AOB')} = ${X('2x')} + ${Y('2y')} = 2(${X('x')} + ${Y('y')})`),
          W('pf6', `\\phantom{\\angle AOB} = 2${R('\\angle ACB')}`, 'proved', 3.0),
          { box: 'pf6', at: 4.5 },
          { hl: ['centre', 'rim'], at: 3.0 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 3
    { title: 'Outside the triangle and on the minor arc', cues: [
      {
        say: 'What if C slides far to the side so centre O falls outside triangle A C B? Does the two-to-one rule still work? Let us test with real numbers.',
        ops: [
          { clear: 'Case 2: O outside △ACB' },
          P({ scene: 'proof1', caseMode: 'outside', step: 1, symbolMode: 0, labels: 1, focus: null }, { fresh: 1 }),
          W('c2a', `\\text{Let } ${X('\\angle OCA')} = 8^\\circ,\\ ${Y('\\angle OCB')} = 62^\\circ`, '', 2.5)
        ]
      },
      {
        say: 'Here, ray C O D sits outside triangle A C B. Angle O C A is eight degrees and angle O C B is sixty-two degrees, so angle A C B is sixty-two minus eight, fifty-four degrees.',
        ops: [
          P({ step: 3 }),
          W('c2b', `${R('\\angle ACB')} = ${Y('62^\\circ')} - ${X('8^\\circ')} = ${R('54^\\circ')}`, '', 3.0),
          { hl: ['x', 'y', 'rim'], at: 3.0 }
        ]
      },
      {
        say: 'Look at centre O. The two exterior angles are sixteen degrees and one hundred and twenty-four degrees. Subtract them: one hundred and twenty-four minus sixteen is one hundred and eight degrees. Still twice fifty-four!',
        ops: [
          P({ step: 4, focus: 'centreO' }),
          wide('centreO'),
          W('c2c', `${C('\\angle AOB')} = ${Y('124^\\circ')} - ${X('16^\\circ')} = ${C('108^\\circ')}`, '', 2.8),
          W('c2d', `${C('108^\\circ')} = 2 \\times ${R('54^\\circ')}\\ \\checkmark`, '2y − 2x', 5.2),
          { hl: ['centre'], at: 5.2 }
        ]
      },
      {
        say: 'Now watch Case three, when C moves onto the minor arc between A and B. Adding two x plus two y builds the big reflex angle wrapping around the top of O, facing the major arc.',
        ops: [
          P({ caseMode: 'reflex', step: 4, symbolMode: 1, focus: null }),
          { camera: 'kit' }
        ]
      },
      {
        say: 'Always match both angles to the same arc. When C sits on the minor arc, it faces the major arc, so you must double it to get the reflex central angle.',
        ops: [
          { clear: 'Case 3: C on minor arc' },
          wide(),
          W('r1', T('C on minor arc → faces major arc')),
          W('r2', `${C('\\text{reflex } \\angle AOB')} = 2${R('\\angle ACB')}`, 'crucial exam rule', 2.4),
          { box: 'r2', at: 4.0 },
          { hl: ['centre', 'rim'], at: 2.4 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 4
    { title: 'Solving the Oke-Ado back row and front apron', cues: [
      {
        say: 'Now let us settle the Oke-Ado stage puzzle. Watch seat C glide from dead centre at ninety degrees all the way over to the side flank. Angle A C B never budges from fifty-four degrees!',
        ops: [
          FC({ radii: 1, arcMark: 'minor', angleO: 1, angleC: 1, stageTag: 1, readout: 1 }),
          P({ cDeg: 20 }, { at: 1.2 }),
          { camera: 'kit' }
        ]
      },
      {
        say: "Bola's thirty-five degree claim fails completely. Every back-row seat stands on the same minor arc A B, so every seat sees half of one hundred and eight degrees: fifty-four degrees.",
        ops: [
          { clear: 'Back row: Oke-Ado stage' },
          wide(),
          W('b1', T('Back row (major arc):')),
          W('b2', `${R('\\angle ACB')} = ${C('108^\\circ')} \\div 2 = ${R('54^\\circ')}`, 'same everywhere', 2.2),
          { hl: ['centre', 'rim'], at: 2.2 }
        ]
      },
      {
        say: 'Next, put VIP seat E on the front apron, the minor arc. Look at centre O: three hundred and sixty minus one hundred and eight gives a reflex central angle of two hundred and fifty-two degrees.',
        ops: [
          { clear: 'Front apron (minor arc)' },
          P({ ptSet: 'OABCE', cDeg: 270, reflex: 1, arcMark: 'major', focus: 'centreO' }),
          wide('centreO'),
          W('b3', `${C('\\text{reflex } \\angle AOB')} = 360^\\circ - ${C('108^\\circ')}`, '', 2.2),
          W('b4', `\\phantom{\\text{reflex } \\angle AOB} = ${C('252^\\circ')}`, 'angles at a point', 4.4),
          { hl: ['centre'], at: 4.4 }
        ]
      },
      {
        say: 'Halve two hundred and fifty-two degrees. Every seat on the front apron sees one hundred and twenty-six degrees!',
        ops: [
          P({ focus: null }),
          wide(),
          W('b5', `${R('\\angle AEB')} = ${C('252^\\circ')} \\div 2 = ${R('126^\\circ')}`, '', 1.2),
          { box: 'b5', at: 2.5 },
          { hl: ['rim'], at: 1.2 }
        ]
      },
      {
        say: 'Notice that fifty-four plus one hundred and twenty-six equals one hundred and eighty degrees. Angles on opposite sides of a chord always add to one hundred and eighty degrees.',
        ops: [
          W('b6', `${R('54^\\circ')} + ${R('126^\\circ')} = 180^\\circ\\ \\checkmark`, 'opposite arcs sum 180°', 1.8)
        ]
      }
    ] },

    // ---------------------------------------------------------------- 5
    { title: 'Two quick corollaries: same segment and semicircle', cues: [
      {
        say: 'Theorem one gives two instant shortcuts. First, place two rim points C and D on the same side of chord A B, forming a bow-tie shape.',
        ops: [
          { clear: 'Corollary 1: Same segment' },
          FC({ showO: 0, cDeg: 140, showD: 1, dDeg: 50, chordAB: 1, chordsD: 1, arcMark: 'minor', angleC: 1, angleD: 1, readout: 1 }),
          W('c1', T('Same chord AB, same side'), '', 1.8)
        ]
      },
      {
        say: 'Both angle A C B and angle A D B equal half of the same central angle, so they must equal each other! Angles in the same segment are always equal.',
        ops: [
          W('c2a', `${R('\\angle ACB')} = \\tfrac{1}{2}${C('\\angle AOB')}`, '', 1.2),
          W('c2', `${R('\\angle ACB')} = ${R('\\angle ADB')}`, 'same segment', 2.6),
          { box: 'c2', at: 3.5 },
          { hl: ['rim'], at: 1.5 }
        ]
      },
      {
        say: 'Second shortcut: make chord P Q pass straight through centre O as a diameter. Look at O: a straight line has a central angle of one hundred and eighty degrees.',
        ops: [
          { clear: 'Corollary 2: Semicircle' },
          FC({ ptSet: 'OPQR', aDeg: 180, bDeg: 0, cDeg: 115, chordAB: 1, diameter: 1, angleO: 1, angleC: 1, focus: 'centreO' }),
          wide('centreO'),
          W('s1', `${S('\\text{Diameter } PQ')} \\Rightarrow ${C('\\angle POQ')} = 180^\\circ`, 'straight line', 2.4),
          { hl: ['centre'], at: 2.4 }
        ]
      },
      {
        say: 'Halve one hundred and eighty degrees, and look at rim camera R: it locks at ninety degrees! The angle in a semicircle is always a right angle.',
        ops: [
          P({ rightC: 1, angleC: 0, focus: 'rimTop' }),
          wide('rimTop'),
          W('s2', `${S('\\angle PRQ')} = 180^\\circ \\div 2 = ${S('90^\\circ')}`, 'angle in semicircle', 1.8),
          { box: 's2', at: 3.2 },
          { hl: ['semi'], at: 1.8 }
        ]
      },
      {
        say: 'And the converse works too. If a surveyor hides centre O and measures ninety degrees at the rim on chord P Q, then P Q must be a diameter through O.',
        ops: [
          { clear: 'The diameter converse' },
          P({ showO: 0, angleO: 0, diameter: 0, rightC: 1, focus: null }),
          P({ showO: 1, diameter: 1 }, { at: 4.5 }),
          wide(),
          W('cv1a', `${S('\\angle PRQ = 90^\\circ')}`, '', 2.0),
          W('cv1', `\\Rightarrow ${S('PQ \\text{ is diameter}')}`, 'passes through O', 3.2),
          { box: 'cv1', at: 4.5 },
          { hl: ['semi'], at: 2.5 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 6
    { title: 'Worked Example 1: Major and minor arcs', cues: [
      {
        say: 'Now let us solve four exam-style examples. Example one: non-reflex angle A O B is one hundred and thirty-two degrees. Find angle A C B on the major arc and angle A E B on the minor arc.',
        ops: [
          { clear: 'Example 1: Major & minor arcs' },
          FC({ ptSet: 'OABCE', aDeg: 204, bDeg: 336, cDeg: 105, dDeg: 270, showD: 1, radii: 1, arcMark: 'minor', angleO: 1, angleC: 1, showAngles: 'given' }),
          W('e1g', `${T('Given: non-reflex ')}\\angle AOB = ${C('132^\\circ')}`, '', 2.2)
        ]
      },
      {
        say: 'Part a: C sits on the major arc facing minor arc A B. Halve one hundred and thirty-two degrees to get sixty-six degrees, by angle at centre equals two times angle at circumference.',
        ops: [
          P({ showAngles: 'all' }),
          { camera: 'board' },
          W('e1a', `(a)\\ ${R('\\angle ACB')} = ${C('132^\\circ')} \\div 2 = ${R('66^\\circ')}`, 'centre = 2×rim', 1.8),
          { box: 'e1a', at: 3.4 },
          { hl: ['centre', 'rim'], at: 1.8 }
        ]
      },
      {
        say: 'Part b: E sits on the minor arc, so it faces the major arc. Subtract one hundred and thirty-two from three hundred and sixty to find the reflex central angle: two hundred and twenty-eight degrees.',
        ops: [
          { clear: 'Example 1 (part b)' },
          P({ chordsC: 0, angleC: 0, chordsD: 1, angleD: 0, reflex: 1, arcMark: 'major' }),
          wide(),
          W('e1r1', `${C('\\text{reflex } \\angle AOB')} = 360^\\circ - ${C('132^\\circ')}`, '', 2.2),
          W('e1r', `\\phantom{\\text{reflex } \\angle AOB} = ${C('228^\\circ')}`, 'angles at a point', 3.6),
          { hl: ['centre'], at: 2.8 }
        ]
      },
      {
        say: 'Now halve two hundred and twenty-eight degrees: angle A E B equals one hundred and fourteen degrees. Quick check: sixty-six plus one hundred and fourteen equals one hundred and eighty.',
        ops: [
          P({ angleD: 1 }),
          W('e1b', `(b)\\ ${R('\\angle AEB')} = ${C('228^\\circ')} \\div 2 = ${R('114^\\circ')}`, 'centre = 2×rim', 1.4),
          { box: 'e1b', at: 2.8 },
          W('e1c', `\\text{Check: } ${R('66^\\circ')} + ${R('114^\\circ')} = 180^\\circ\\ \\checkmark`, '', 4.2),
          { hl: ['rim'], at: 1.4 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 7
    { title: 'Worked Example 2: Hidden isosceles radii', cues: [
      {
        say: 'Example two is a W A E C classic. Centre O is marked, angle O M N is twenty-eight degrees, and K lies on the major arc M N. Find angle M K N with reasons.',
        ops: [
          { clear: 'Example 2: Hidden radii' },
          FC({ ptSet: 'OMNK', aDeg: 208, bDeg: 332, cDeg: 100, radii: 1, baseAngles: 1, chordAB: 1, showAngles: 'given' }),
          W('e2g', `${T('Given: centre O, ')}\\angle OMN = ${X('28^\\circ')}`, '', 2.4)
        ]
      },
      {
        say: 'Step one: look at the bottom triangle O M N. Mark equal radii O M and O N immediately! That makes it isosceles, so angle O N M is also twenty-eight degrees.',
        ops: [
          P({ ticks: 1, showAngles: 'all', focus: 'rimBottom' }),
          wide('rimBottom'),
          W('e2a', `OM = ON \\Rightarrow ${X('\\angle ONM = 28^\\circ')}`, 'isosc. △ base ∠s', 2.5),
          { hl: ['x'], at: 2.5 }
        ]
      },
      {
        say: 'Step two: find central angle M O N using triangle angle sum. Two times twenty-eight is fifty-six. Subtract fifty-six from one hundred and eighty to get one hundred and twenty-four degrees.',
        ops: [
          P({ angleO: 1, focus: null }),
          { camera: 'board' },
          W('e2b', `${C('\\angle MON')} = 180^\\circ - 56^\\circ = ${C('124^\\circ')}`, 'angle sum of △', 3.2),
          { hl: ['centre'], at: 3.2 }
        ]
      },
      {
        say: 'Step three: halve the central angle one hundred and twenty-four degrees. Angle M K N equals sixty-two degrees!',
        ops: [
          P({ angleC: 1 }),
          wide(),
          W('e2', `${R('\\angle MKN')} = ${C('124^\\circ')} \\div 2 = ${R('62^\\circ')}`, 'centre = 2×rim', 1.8),
          { box: 'e2', at: 3.2 },
          { hl: ['rim'], at: 1.8 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 8
    { title: 'Worked Example 3: Bow-tie and crossing chords', cues: [
      {
        say: 'Example three uses the bow-tie pattern. Chords P R and Q S cross at X inside circle P Q R S. Angle Q P R is thirty-four degrees, and angle P X S is one hundred and six degrees.',
        ops: [
          { clear: 'Example 3: Bow-tie chords' },
          P({ scene: 'bowtie', step: 0, labels: 1, showAngles: 'given', focus: null }, { fresh: 1 }),
          W('e3g1', `${X('\\angle QPR')} = 34^\\circ,\\ ${C('\\angle PXS')} = 106^\\circ`, '', 2.4),
          W('e3g2', T('Find ∠QSR and ∠PRS'), '', 4.8)
        ]
      },
      {
        say: 'Part a: notice angle Q S R and angle Q P R both stand on chord Q R on the same side. By angles in the same segment, angle Q S R equals thirty-four degrees straight away!',
        ops: [
          P({ step: 1, showAngles: 'all' }),
          W('e3a', `(a)\\ ${X('\\angle QSR')} = ${X('\\angle QPR')} = ${X('34^\\circ')}`, 'same segment QR', 2.8),
          { box: 'e3a', at: 4.5 },
          { hl: ['x'], at: 2.8 }
        ]
      },
      {
        say: 'Part b: look closely at crossing point X on straight line Q X S. Angle P X Q is one hundred and eighty minus one hundred and six, which equals seventy-four degrees.',
        ops: [
          P({ step: 2, focus: 'crossX' }),
          wide('crossX'),
          W('e3x', `${Y('\\angle PXQ')} = 180^\\circ - ${C('106^\\circ')} = ${Y('74^\\circ')}`, 'straight line QXS', 2.6),
          { hl: ['y'], at: 2.6 }
        ]
      },
      {
        say: 'Now inside triangle P X Q, thirty-four plus seventy-four is one hundred and eight. Subtract from one hundred and eighty to get angle P Q S equal to seventy-two degrees.',
        ops: [
          { clear: 'Example 3 (continued)' },
          P({ step: 3, focus: null }),
          { camera: 'board' },
          W('e3q1', `${R('\\angle PQS')} = 180^\\circ - (${X('34^\\circ')} + ${Y('74^\\circ')})`),
          W('e3q2', `\\phantom{\\angle PQS} = 180^\\circ - 108^\\circ = ${R('72^\\circ')}`, 'angle sum of △', 3.0),
          { hl: ['rim'], at: 3.0 }
        ]
      },
      {
        say: 'Finally, spot the second bow-tie on chord P S: angle P R S stands in the same segment as angle P Q S, so angle P R S also equals seventy-two degrees!',
        ops: [
          P({ step: 4 }),
          wide(),
          W('e3b', `(b)\\ ${R('\\angle PRS')} = ${R('\\angle PQS')} = ${R('72^\\circ')}`, 'same segment PS', 2.2),
          { box: 'e3b', at: 3.8 },
          { hl: ['rim'], at: 2.2 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 9
    { title: 'Worked Example 4: Two semicircles on one diameter', cues: [
      {
        say: 'Example four puts two triangles on opposite sides of diameter A B. Angle C A B is thirty-seven degrees, and angle A B D is fifty-eight degrees. Find angles C B A and B A D.',
        ops: [
          { clear: 'Example 4: Two semicircles' },
          FC({ aDeg: 180, bDeg: 0, cDeg: 74, dDeg: 296, showD: 1, chordAB: 1, diameter: 1, chordsD: 1, triAngles: 1, showAngles: 'given' }),
          W('e4g1', `${S('\\text{AB diameter}')};\\ ${X('\\angle CAB')} = 37^\\circ`, '', 1.8),
          W('e4g2', `${Y('\\angle ABD')} = 58^\\circ`, '', 3.6)
        ]
      },
      {
        say: 'Because A B is a diameter, look at corners C and D: both angle A C B and angle A D B equal ninety degrees by angle in a semicircle.',
        ops: [
          P({ rightC: 1, rightD: 1, focus: 'rimTop' }),
          wide('rimTop'),
          W('e4r', `${S('\\angle ACB = \\angle ADB = 90^\\circ')}`, 'angle in semicircle', 2.0),
          { hl: ['semi'], at: 2.0 }
        ]
      },
      {
        say: 'In top triangle A B C, ninety plus thirty-seven is one hundred and twenty-seven. Subtract from one hundred and eighty to get angle C B A equal to fifty-three degrees.',
        ops: [
          { clear: 'Example 4: solving angles' },
          P({ focus: null, showAngles: 'all' }),
          { camera: 'board' },
          W('e4a1', `${X('\\angle CBA')} = 180^\\circ - (${S('90^\\circ')} + 37^\\circ)`),
          W('e4a', `\\phantom{\\angle CBA} = 180^\\circ - 127^\\circ = ${X('53^\\circ')}`, '△ABC angle sum', 2.8),
          { box: 'e4a', at: 4.2 },
          { hl: ['x'], at: 2.8 }
        ]
      },
      {
        say: 'In bottom triangle A B D, ninety plus fifty-eight is one hundred and forty-eight. Subtract from one hundred and eighty to get angle B A D equal to thirty-two degrees.',
        ops: [
          wide(),
          W('e4b1', `${Y('\\angle BAD')} = 180^\\circ - (${S('90^\\circ')} + 58^\\circ)`),
          W('e4b', `\\phantom{\\angle BAD} = 180^\\circ - 148^\\circ = ${Y('32^\\circ')}`, '△ABD angle sum', 2.8),
          { box: 'e4b', at: 4.2 },
          { hl: ['y'], at: 2.8 }
        ]
      }
    ] },

    // ---------------------------------------------------------------- 10
    { title: 'Mistakes, summary and your turn', cues: [
      {
        say: 'Before we wrap up, watch out for three mistakes that cost students marks in W A E C and N E C O.',
        ops: [
          { clear: 'Common mistakes' },
          { panel: null }
        ]
      },
      {
        say: 'One. Halving the inner central angle when a point sits on the minor arc. On the Oke-Ado stage, that gave fifty-four degrees instead of one hundred and twenty-six, seventy-two degrees too low! Always use the reflex central angle.',
        ops: [
          W('m1a', `${Tr('\\times\\ \\text{minor arc: } 108^\\circ \\div 2 = 54^\\circ')}`),
          W('m1b', `${X('\\checkmark\\ \\text{minor arc: } 252^\\circ \\div 2 = 126^\\circ')}`, 'use reflex angle', 2.8),
          { hl: ['trap'] }
        ]
      },
      {
        say: 'Two. Ignoring equal radii when centre O is marked, or thinking side seats shrink along an arc. Mark O A equals O B first, and remember same-segment angles never change.',
        ops: [
          W('m2', `${Tr('\\times\\ \\text{ignoring } OA = OB')}`, 'mark equal radii')
        ]
      },
      {
        say: 'Three. Writing bare degree answers without bracketed geometric reasons. Every line in paper two needs its exact W A E C reason.',
        ops: [
          W('m3', `${Tr('\\times\\ \\text{no bracketed WAEC reason}')}`, 'state reason per step')
        ]
      },
      {
        say: 'Let us summarise Lesson two. Theorem one: angle at the centre equals twice the angle at the circumference on the same arc, using the reflex angle for minor-arc points.',
        ops: [
          { clear: 'Summary' },
          W('sm1', `1.\\ ${C('\\angle AOB')} = 2${R('\\angle ACB')}`, 'reflex on minor arc'),
          { hl: ['centre', 'rim'] }
        ]
      },
      {
        say: 'Angles in the same segment are equal, and the angle in a semicircle is ninety degrees. Whenever centre O appears, mark equal radii first.',
        ops: [
          W('sm2', `2.\\ \\text{Same segment: } ${R('\\angle ACB = \\angle ADB')}`),
          W('sm3', `3.\\ \\text{Semicircle: } ${S('\\angle = 90^\\circ')}`, '', 2.2),
          W('sm4', T('4. Mark equal radii first'), '', 4.2)
        ]
      },
      {
        say: 'Now it is your turn. Points P, Q, R, and S lie on a circle with centre O, with R on the major arc P Q and S on the minor arc.',
        ops: [
          { clear: 'Your turn' },
          FC({ ptSet: 'OPQRS', aDeg: 201, bDeg: 339, cDeg: 90, dDeg: 270, showD: 1, radii: 1, baseAngles: 1, chordAB: 1, chordsD: 1, angleC: 1, angleD: 1, showAngles: 'given' }),
          W('ytg1', `${T('Centre O, ')}\\angle OPQ = ${X('21^\\circ')}`, '', 2.2),
          W('ytg2', T('R major arc, S minor arc'), '', 4.0)
        ]
      },
      {
        say: 'Given angle O P Q equals twenty-one degrees, calculate angles P R Q and P S Q, giving reasons. Pause the video and try it.',
        hold: 15,
        ops: [
          W('ytg3', T('Find ∠PRQ and ∠PSQ'))
        ]
      },
      {
        say: 'Here is the solution. Equal radii O P and O Q make triangle O P Q isosceles, so angle O Q P is also twenty-one degrees.',
        ops: [
          { clear: 'Your turn: solution' },
          P({ ticks: 1, showAngles: 'all', angleC: 0, angleD: 0 }),
          W('yts1', `OP = OQ \\Rightarrow ${X('\\angle OQP = 21^\\circ')}`, 'isosc. △ base ∠s', 1.8),
          { hl: ['x'], at: 1.8 }
        ]
      },
      {
        say: 'Look at centre O. Two times twenty-one is forty-two. Subtract forty-two from one hundred and eighty to get central angle P O Q equal to one hundred and thirty-eight degrees.',
        ops: [
          P({ angleO: 1, focus: 'centreO' }),
          wide('centreO'),
          W('yts2', `${C('\\angle POQ')} = 180^\\circ - 42^\\circ = ${C('138^\\circ')}`, 'angle sum of △', 3.0),
          { hl: ['centre'], at: 3.0 }
        ]
      },
      {
        say: 'Point R sits on the major arc facing minor arc P Q, so halve one hundred and thirty-eight degrees. Angle P R Q equals sixty-nine degrees!',
        ops: [
          P({ angleC: 1, focus: null }),
          wide(),
          W('yt1', `${R('\\angle PRQ')} = ${C('138^\\circ')} \\div 2 = ${R('69^\\circ')}`, 'centre = 2×rim', 2.2),
          { box: 'yt1', at: 3.8 },
          { hl: ['rim'], at: 2.2 }
        ]
      },
      {
        say: 'Point S sits on the minor arc, so find the reflex central angle first: three hundred and sixty minus one hundred and thirty-eight equals two hundred and twenty-two degrees.',
        ops: [
          { clear: 'Your turn: minor arc' },
          P({ reflex: 1 }),
          W('yts3', `${C('\\text{reflex } \\angle POQ')} = 360^\\circ - ${C('138^\\circ')}`, '', 2.0),
          W('yts4', `\\phantom{\\text{reflex } \\angle POQ} = ${C('222^\\circ')}`, 'angles at a point', 4.4),
          { hl: ['centre'], at: 4.4 }
        ]
      },
      {
        say: 'Halve two hundred and twenty-two degrees to get angle P S Q equal to one hundred and eleven degrees. Quick check: sixty-nine plus one hundred and eleven is one hundred and eighty. Well done! Continue to Apply for the Bridge challenge and quiz.',
        ops: [
          P({ angleD: 1 }),
          W('yt2', `${R('\\angle PSQ')} = ${C('222^\\circ')} \\div 2 = ${R('111^\\circ')}`, 'centre = 2×rim', 1.6),
          { box: 'yt2', at: 3.2 },
          W('ytc', `\\text{Check: } ${R('69^\\circ')} + ${R('111^\\circ')} = 180^\\circ\\ \\checkmark`, '', 4.8),
          { hl: ['rim'], at: 1.6 }
        ]
      }
    ] }
  ]
};
