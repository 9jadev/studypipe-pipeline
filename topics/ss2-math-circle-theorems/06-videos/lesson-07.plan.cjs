// Lesson 07 explainer plan (director output, schema v1).
// Approved direction script: topics/ss2-math-circle-theorems/06-videos/lesson-07-direction-script.md
// Kit: circle-theorems (plug-in: scenes solver, intersecting). Unit theme unset so video follows status.md (exam-classic).
const k = (r, s) => `\\htmlClass{role-${r}}{${s}}`;
const MK = s => k('mark', s), CT = s => k('centre', s), RM = s => k('rim', s);
const CY = s => k('cyc', s), AX = s => k('aux', s), TR = s => k('trap', s);
const T = s => `\\text{${s}}`;
const K = 'circle-theorems';

const N = {
  "1.1": "Final inspection at Oke-Ado stage in Ibadan. Engineer Olatunji spreads the blueprint with rim points A, B, C, D, diameter A C, and tangent A T.",
  "1.2": "Only two angles are given: O A B is thirty degrees, and A C D is forty-five degrees. Five audit angles wait.",
  "1.3": "Bola drops his pencil. With five theorems on one circle, how do you know which theorem comes first?",
  "1.4": "Kemi grabs her highlighters. Never stare at the whole web. Run three steps in order: Mark, Match, Move.",
  "1.5": "By the end, you will untangle crowded W A E C diagrams with Mark, Match, Move, add auxiliary lines, and write full reasons.",
  "2.1": "Step one is Mark. Spend ten seconds ticking every equality and right angle before touching a calculator.",
  "2.2": "Check centre O first. Radii are equal, so O A equals O B, making triangle O A B isosceles immediately.",
  "2.3": "Next, spot diameters and tangents. Diameter A C locks ninety degrees at B and D. Tangent A T meets radius O A at ninety degrees.",
  "2.4": "Also tick equal tangents from one external point, and mark any parallel arrows.",
  "2.5": "Ten seconds of marking turns clutter into isosceles and right-angled triangles.",
  "3.1": "Step two is Match. Pick one unknown angle and spot the theorem shape touching it, ignoring everything else.",
  "3.2": "Watch as we fade the clutter out and light up just one shape at a time.",
  "3.3": "An arrowhead from O means central angle equals twice the rim angle. A bow-tie on one chord means same-segment angles match.",
  "3.4": "Four corners on the rim form a cyclic quad, whose opposite angles sum to one hundred and eighty degrees.",
  "3.5": "A diameter gives a ninety-degree semicircle. A tangent meeting a chord sweeps across into the opposite segment.",
  "3.6": "Twin tangents make a kite, and crossing chords or secants use segment products. Match one clear shape at a time.",
  "4.1": "Step three is Move. Write one step per line, with the exact W A E C reason in brackets beside it.",
  "4.2": "Examiners penalise vague labels. Writing circle rule or tangent chord rule earns zero reason marks.",
  "4.3": "State the full rule: angle at centre equals two times angle at circumference, or angle in alternate segment.",
  "4.4": "Never write only angles add to one hundred and eighty. State why: opposite angles of a cyclic quad, or angle sum of a triangle.",
  "4.5": "Number plus exact reason protects every method mark.",
  "5.1": "Let us solve the Oke-Ado audit. Mark O A equals O B, so base angle O B A is thirty degrees.",
  "5.2": "In triangle O A B, angle A O B equals one hundred and eighty minus sixty, one hundred and twenty degrees.",
  "5.3": "Match the arrowhead and bow-tie on arc A B. Angles A C B and A D B both equal half of one hundred and twenty, sixty degrees.",
  "5.4": "Match diameter A C. Angles A B C and A D C sit in a semicircle, so both are ninety degrees.",
  "5.5": "In right triangle A D C, angle D A C is ninety minus forty-five, forty-five degrees. Adding thirty gives angle D A B equals seventy-five degrees.",
  "5.6": "Opposite angle B C D in cyclic quad A B C D is one hundred and eighty minus seventy-five, one hundred and five degrees.",
  "5.7": "Tangent A T meets radius O A at ninety degrees, so angle T A B is ninety minus thirty, sixty degrees, matching A C B. Audit passed.",
  "6.1": "If no shape matches because lines are missing, add an auxiliary line.",
  "6.2": "Trigger one. Centre O sits alone beside a chord: join radii O A and O B to unlock an isosceles triangle and central angle.",
  "6.3": "Trigger two. Proving the alternate segment theorem: draw diameter A D from contact A to unlock two ninety-degree corners.",
  "6.4": "Trigger three. Two circles cross at M and N, with centre O of one circle on the other: join radii O M and O N.",
  "6.5": "Watch what that single pair of radii unlocks across both circles.",
  "7.1": "Rider one. Two circles cross at M and N. Centre O of the right circle lies on the left circle, and angle M P N is sixty-four degrees.",
  "7.2": "Join radii O M and O N. All four points M, P, N, O lie on the left circle, forming cyclic quad M P N O.",
  "7.3": "Opposite angles of cyclic quad M P N O sum to one hundred and eighty, so angle M O N equals one hundred and eighty minus sixty-four, one hundred and sixteen degrees.",
  "7.4": "In the right circle centred at O, central angle M O N is twice angle M Q N, so M Q N is fifty-eight degrees.",
  "7.5": "Now prove the general rule. Let angle M P N equal a and angle M Q N equal b. Then angle M O N equals two b.",
  "7.6": "In cyclic quad M P N O, a plus angle M O N equals one hundred and eighty. Substituting two b gives a plus two b equals one hundred and eighty. Proved.",
  "7.7": "Check with our numbers: sixty-four plus two times fifty-eight is sixty-four plus one hundred and sixteen, which equals one hundred and eighty.",
  "8.1": "Rider two. E F G H is a circle with centre O, and H sits on minor arc E G.",
  "8.2": "Tangent S G T prime touches at G. Reflex angle E O G is two hundred and twenty-eight degrees, and angle E G H is thirty-six degrees.",
  "8.3": "Around centre O, non-reflex angle E O G is three hundred and sixty minus two hundred and twenty-eight, one hundred and thirty-two degrees.",
  "8.4": "Angle E F G on the same arc is half of one hundred and thirty-two, giving sixty-six degrees.",
  "8.5": "Mark O E equals O G. Base angle O E G is one hundred and eighty minus one hundred and thirty-two, divided by two, twenty-four degrees.",
  "8.6": "Since O G T prime is ninety degrees, angle T prime G E is ninety minus twenty-four, sixty-six degrees.",
  "8.7": "Subtract thirty-six degrees to get T prime G H equals thirty degrees. Across chord G H, alternate angle G E H is thirty degrees too.",
  "8.8": "Check in triangle E H G: H is half of two hundred and twenty-eight, one hundred and fourteen. Plus thirty-six plus thirty equals one hundred and eighty.",
  "9.1": "Rider three. Tangents P A and P B touch circle A B C from P. Angle A P B is forty-eight degrees, and B A C is fifty-two degrees.",
  "9.2": "Mark first: external tangents are equal, so P A equals P B and triangle P A B is isosceles.",
  "9.3": "Base angle P A B equals one hundred and eighty minus forty-eight, divided by two, sixty-six degrees.",
  "9.4": "Across chord A B, point C sits in the alternate segment, so angle A C B equals sixty-six degrees.",
  "9.5": "In triangle A B C, sixty-six plus fifty-two is one hundred and eighteen, leaving angle A B C equal to sixty-two degrees.",
  "10.1": "Here are five examiner traps that cost marks in W A E C, N E C O, and J A M B.",
  "10.2": "Trap one. Treating a shape with a corner at centre O or crossing X as cyclic. Only four corners on the rim sum to one hundred and eighty.",
  "10.3": "On intersecting circles, M P N O is cyclic on the left circle, whereas M P Q N is not cyclic at all.",
  "10.4": "Trap two. Halving the acute central angle when the rim point lies on the minor arc. Always use the reflex central angle.",
  "10.5": "Trap three. Picking the same-side corner in the alternate segment theorem instead of crossing the chord.",
  "10.6": "Trap four, bare numbers without reasons. Trap five, using inner chord E F instead of whole secant P F in P T squared equals P E times P F.",
  "11.1": "To sum up. On any crowded diagram, never guess. Run Mark, Match, Move.",
  "11.2": "Mark equal radii, equal tangents, ninety-degree corners, and parallel arrows in ten seconds.",
  "11.3": "Match one isolated shape, adding auxiliary radii or a diameter whenever lines are missing.",
  "11.4": "Move one justified line at a time, with exact W A E C reasons beside each step.",
  "12.1": "Your turn. A, B, C, D lie clockwise on a circle with centre O, and tangent A T meets A on the B side.",
  "12.2": "Angle O A B is twenty-seven degrees and B C D is one hundred and seven degrees. Find A C B, T A B, and B A D with reasons. Pause and try now.",
  "12.3": "Solution. Mark O A equals O B, so angle O B A is twenty-seven degrees and angle A O B is one hundred and eighty minus fifty-four, one hundred and twenty-six degrees.",
  "12.4": "Match the arrowhead on arc A B. Angle A C B is half of one hundred and twenty-six, sixty-three degrees, by angle at centre equals two times angle at circumference.",
  "12.5": "Tangent A T meets O A at ninety degrees, so angle T A B is ninety minus twenty-seven, sixty-three degrees, matching A C B by alternate segment.",
  "12.6": "Match cyclic quad A B C D. Angle B A D is one hundred and eighty minus one hundred and seven, seventy-three degrees, by opposite angles of a cyclic quadrilateral.",
  "12.7": "Well done. Continue to Apply for the Bridge audit and the twelve-question quiz."
};
const c = (id, ops, extra) => Object.assign({ say: N[id], ops }, extra || {});

module.exports = {
  meta: {
    title: 'Which Theorem Applies? Solver & Exam Clinic',
    subtitle: 'Lesson 07 · Mark, Match, Move on crowded diagrams',
    eq: 'Mark (equal, 90°, ∥) → Match (shape) → Move (WAEC reason)',
    subject: 'Mathematics',
    level: 'SS2 · WAEC / NECO / JAMB',
    next: '#apply',
    nextLabel: 'Continue to Apply →',
    roles: {
      mark: { color: 'gold', name: 'equal marks & matched shape' },
      centre: { color: 'amber', name: 'central & 90° angles' },
      rim: { color: 'sky', name: 'circumference & alt-segment angles' },
      cyc: { color: 'green', name: 'cyclic quad & verified checks' },
      aux: { color: 'purple', name: 'auxiliary helper lines' },
      trap: { color: 'red', name: 'exam traps & non-cyclic errors' }
    },
    captionFixes: {
      'S G T prime': "SGT'", 'O G T prime': "OGT'", 'T prime G E': "T'GE", 'T prime G H': "T'GH",
      'W A E C': 'WAEC', 'N E C O': 'NECO', 'J A M B': 'JAMB',
      'M P N O': 'MPNO', 'M P Q N': 'MPQN', 'E F G H': 'EFGH',
      'O A B': 'OAB', 'A C D': 'ACD', 'O B A': 'OBA', 'A O B': 'AOB', 'A C B': 'ACB',
      'A D B': 'ADB', 'A B C': 'ABC', 'A D C': 'ADC', 'D A C': 'DAC', 'D A B': 'DAB',
      'B C D': 'BCD', 'T A B': 'TAB', 'O A T': 'OAT', 'M P N': 'MPN', 'M O N': 'MON',
      'M Q N': 'MQN', 'E O G': 'EOG', 'E G H': 'EGH', 'E F G': 'EFG', 'O E G': 'OEG',
      'G E H': 'GEH', 'E H G': 'EHG', 'A P B': 'APB', 'B A C': 'BAC', 'P A B': 'PAB',
      'B A D': 'BAD',
      'O A': 'OA', 'O B': 'OB', 'A C': 'AC', 'A T': 'AT', 'A B': 'AB', 'P A': 'PA',
      'P B': 'PB', 'A D': 'AD', 'O M': 'OM', 'O N': 'ON', 'E G': 'EG', 'O E': 'OE',
      'O G': 'OG', 'G H': 'GH', 'E F': 'EF', 'P F': 'PF', 'P T': 'PT', 'P E': 'PE'
    }
  },
  checks: [
    // Oke-Ado stage & Final Audit (Chapters 1 & 5)
    ['Oke-Ado stage radius (m)', 10, 10],
    ['Audit triangle OAB base sum', 2 * 30, 60],
    ['Audit ∠AOB', 180 - 2 * 30, 120],
    ['Audit ∠ACB and ∠ADB', 120 / 2, 60],
    ['Audit semicircle 90°', 180 / 2, 90],
    ['Audit ∠DAC', 180 - (90 + 45), 45],
    ['Audit ∠DAB', 45 + 30, 75],
    ['Audit ∠BCD (cyclic)', 180 - 75, 105],
    ['Audit ∠BCD check (60 + 45)', 60 + 45, 105],
    ['Audit ∠TAB (tangent ⊥ radius)', 90 - 30, 60],
    ['Audit ∠TAB matches ∠ACB', 90 - 30, 120 / 2],
    // Rider 1: WE4 Intersecting circles & general proof (Chapter 7)
    ['WE4 ∠MON', 180 - 64, 116],
    ['WE4 ∠MQN', 116 / 2, 58],
    ['WE4 check 64 + 2(58)', 64 + 2 * 58, 180],
    { name: 'WE4 general proof a + 2b = 180°', same: [a => a + 2 * ((180 - a) / 2), () => 180], range: [20, 140] },
    { name: 'WE4 true-scale R2/R1 = 2 sin 32° ≈ 1.06', approx: [[2 * Math.sin(32 * Math.PI / 180), 1.06, 2]] },
    // Rider 2: WE2 Reflex central angle + alternate segment (Chapter 8)
    ['WE2 non-reflex ∠EOG', 360 - 228, 132],
    ['WE2 ∠EFG', 132 / 2, 66],
    ['WE2 180 - 132', 180 - 132, 48],
    ['WE2 ∠OEG', (180 - 132) / 2, 24],
    ["WE2 ∠T'GE", 90 - 24, 66],
    ["WE2 ∠T'GH and ∠GEH", 66 - 36, 30],
    ['WE2 ∠EHG (from reflex 228°)', 228 / 2, 114],
    ['WE2 triangle EHG sum', 114 + 36 + 30, 180],
    // Rider 3: WE3 Twin tangents + alternate segment (Chapter 9)
    ['WE3 180 - 48', 180 - 48, 132],
    ['WE3 ∠PAB and ∠ACB', (180 - 48) / 2, 66],
    ['WE3 sum 66 + 52', 66 + 52, 118],
    ['WE3 ∠ABC', 180 - (66 + 52), 62],
    // Your Turn (Chapter 12)
    ['Your Turn 2 × 27', 2 * 27, 54],
    ['Your Turn ∠AOB', 180 - 2 * 27, 126],
    ['Your Turn ∠ACB', 126 / 2, 63],
    ['Your Turn ∠TAB', 90 - 27, 63],
    ['Your Turn ∠BAD', 180 - 107, 73],
    ['Your Turn cyclic check', 107 + 73, 180]
  ],
  chapters: [
    { title: 'The tangled stage blueprint', cues: [
      c('1.1', [
        { clear: 'Oke-Ado Final Audit' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'audit', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } },
        { write: 'g0', tex: `${T('r = 10 m, diameter ')}${CT('AC')}`, at: 2.0 }
      ]),
      c('1.2', [
        { write: 'g1', tex: `${MK('\\angle OAB = 30^\\circ')},\\ ${CY('\\angle ACD = 45^\\circ')}` },
        { write: 'g2', tex: T('5 audit angles = ?'), at: 3.5 }
      ]),
      c('1.3', [
        { write: 'g3', tex: T('Which theorem comes first?') }
      ]),
      c('1.4', [
        { write: 'g4', tex: `${MK('Mark')} \\to ${CT('Match')} \\to ${CY('Move')}` },
        { box: 'g4', at: 3.0 }
      ]),
      c('1.5', [
        { clear: 'By the end of this video' },
        { panel: null },
        { write: 'o1', tex: `\\square\\ ${T('Mark lengths \\& 90°')}` },
        { write: 'o2', tex: `\\square\\ ${T('Match isolated shapes')}`, at: 1.5 },
        { write: 'o3', tex: `\\square\\ ${T('Add auxiliary lines')}`, at: 3.0 },
        { write: 'o4', tex: `\\square\\ ${T('Write WAEC reasons')}`, at: 4.5 }
      ])
    ] },

    { title: 'Step 1: MARK before you calculate', cues: [
      c('2.1', [
        { clear: 'Step 1: MARK (10 s)' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'audit', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } }
      ]),
      c('2.2', [
        { panel: K, s: { marks: 1, focus: 'centreO' } },
        { camera: 'wide', focus: 'centreO' },
        { hl: ['mark'] },
        { write: 'm1', tex: MK('OA = OB'), note: 'equal radii', at: 1.5 }
      ]),
      c('2.3', [
        { panel: K, s: { focus: 'cornerA' } },
        { camera: 'wide', focus: 'cornerA' },
        { hl: ['centre'] },
        { write: 'm2', tex: CT('\\angle ABC = \\angle ADC = 90^\\circ') },
        { write: 'm3', tex: CT('\\angle OAT = 90^\\circ'), at: 3.5 }
      ]),
      c('2.4', [
        { panel: K, s: { focus: null } },
        { camera: 'wide' },
        { write: 'm4', tex: MK('PA = PB'), note: 'twin tangents' }
      ]),
      c('2.5', [
        { hl: ['cyc'] },
        { write: 'm5', tex: `${CY(T('triangles unlocked'))}\\ \\checkmark` }
      ])
    ] },

    { title: 'Step 2: MATCH one shape out of the clutter', cues: [
      c('3.1', [
        { clear: 'Step 2: MATCH' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'audit', marks: 1, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } }
      ]),
      c('3.2', [
        { panel: K, s: { isolate: 'arrowhead' } },
        { camera: 'kit', drift: 0.4 }
      ]),
      c('3.3', [
        { camera: 'wide' },
        { panel: K, s: { isolate: 'bowtie' }, at: 3.5 },
        { hl: ['mark'] },
        { write: 't1', tex: `${MK(T('arrowhead'))}: O = 2 \\times ${RM(T('rim'))}` },
        { write: 't2', tex: `${RM(T('bow-tie'))}: ${T('same segment =')}`, at: 3.5 }
      ]),
      c('3.4', [
        { panel: K, s: { isolate: 'cyclic' } },
        { hl: ['cyc'] },
        { write: 't3', tex: `${CY(T('4 on rim'))}: ${T('opp. ')}\\angle\\text{s} = 180^\\circ` }
      ]),
      c('3.5', [
        { clear: 'Match: More Shapes' },
        { panel: K, s: { isolate: 'semicircle' } },
        { panel: K, s: { isolate: 'altseg' }, at: 2.5 },
        { hl: ['rim'] },
        { write: 't4', tex: `${CT(T('diameter'))} \\to 90^\\circ` },
        { write: 't5', tex: `${T('tan + chord')} \\to ${RM(T('alt. seg.'))}`, at: 2.5 }
      ]),
      c('3.6', [
        { panel: K, s: { isolate: 'none' } },
        { write: 't6', tex: T('kite / crossing chords') }
      ])
    ] },

    { title: 'Step 3: MOVE with exact WAEC reasons', cues: [
      c('4.1', [
        { clear: 'Step 3: MOVE' },
        { panel: null },
        { write: 'r1', tex: T('Angle = value (reason)') }
      ]),
      c('4.2', [
        { hl: ['trap'] },
        { write: 'r2', tex: `\\times\\ ${TR(T('"circle rule"'))}` },
        { write: 'r3', tex: `\\times\\ ${TR(T('"tangent chord rule"'))}`, at: 2.5 }
      ]),
      c('4.3', [
        { clear: 'Exact WAEC Reasons' },
        { hl: ['cyc'] },
        { write: 'r4', tex: `\\checkmark\\ ${CY(T('angle at centre ='))}` },
        { write: 'r5', tex: `${CY(T('= 2 × angle at circumference'))}`, at: 1.5 },
        { write: 'r6', tex: `\\checkmark\\ ${CY(T('angle in alt. segment'))}`, at: 4.0 }
      ]),
      c('4.4', [
        { clear: 'Why 180° applies' },
        { hl: ['cyc'] },
        { write: 'r7', tex: `\\times\\ ${TR(T('"angles = 180°"'))}` },
        { write: 'r8', tex: `\\checkmark\\ ${CY(`${T('opp. ')}\\angle\\text{s of cyclic quad}`)}`, at: 3.0 },
        { write: 'r9', tex: `\\checkmark\\ ${CY(T('angle sum of triangle'))}`, at: 5.5 }
      ]),
      c('4.5', [
        { write: 'r10', tex: `${CY(T('value + reason = full marks'))}` },
        { box: 'r10', at: 2.0 }
      ])
    ] },

    { title: 'Solving the Oke-Ado audit', cues: [
      c('5.1', [
        { clear: 'Oke-Ado Audit' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'audit', marks: 1, aux: 0, isolate: 'iso', trap: 0, step: 0, labels: 1, focus: null } },
        { write: 'a1', tex: MK('OA = OB'), at: 1.5 },
        { write: 'a1b', tex: `\\implies \\angle OBA = 30^\\circ`, note: 'base ∠s isosceles', at: 3.0 }
      ]),
      c('5.2', [
        { panel: K, s: { step: 1, focus: 'centreO' } },
        { camera: 'wide', focus: 'centreO' },
        { hl: ['centre'] },
        { write: 'a2', tex: `${CT('\\angle AOB')} = 180^\\circ - 60^\\circ = ${CT('120^\\circ')}`, note: 'triangle sum' }
      ]),
      c('5.3', [
        { camera: 'wide' },
        { panel: K, s: { isolate: 'arrowhead', step: 2, focus: null } },
        { panel: K, s: { isolate: 'bowtie' }, at: 3.5 },
        { hl: ['rim'] },
        { write: 'a3', tex: `${RM('\\angle ACB')} = 120^\\circ \\div 2 = ${RM('60^\\circ')}`, note: 'centre = 2×rim', at: 1.0 },
        { write: 'a4', tex: `${RM('\\angle ADB')} = ${RM('60^\\circ')}`, note: 'same segment', at: 4.0 }
      ]),
      c('5.4', [
        { panel: K, s: { isolate: 'semicircle', step: 3 } },
        { hl: ['centre'] },
        { write: 'a5', tex: `${CT('\\angle ABC')} = ${CT('\\angle ADC')} = ${CT('90^\\circ')}`, note: 'semicircle' }
      ]),
      c('5.5', [
        { clear: 'Audit: Cyclic & Tangent' },
        { panel: K, s: { isolate: 'cyclic', step: 4 } },
        { hl: ['cyc'] },
        { write: 'a6', tex: `${CY('\\angle DAC')} = 90^\\circ - 45^\\circ = 45^\\circ` },
        { write: 'a7', tex: `${CY('\\angle DAB')} = 45^\\circ + 30^\\circ = ${CY('75^\\circ')}`, at: 4.0 }
      ]),
      c('5.6', [
        { panel: K, s: { step: 5, focus: 'cornerC' } },
        { camera: 'wide', focus: 'cornerC' },
        { hl: ['cyc'] },
        { write: 'a8', tex: `${CY('\\angle BCD')} = 180^\\circ - 75^\\circ` },
        { write: 'a8b', tex: `\\phantom{\\angle BCD} = ${CY('105^\\circ')}`, note: 'opp. ∠s cyclic quad', at: 3.0 }
      ]),
      c('5.7', [
        { panel: K, s: { isolate: 'altseg', step: 6, focus: 'cornerA' } },
        { camera: 'wide', focus: 'cornerA' },
        { hl: ['rim'] },
        { write: 'a9', tex: `${RM('\\angle TAB')} = 90^\\circ - 30^\\circ = ${RM('60^\\circ')}`, note: 'tan ⊥ rad ✓' },
        { box: 'a9', at: 4.5 }
      ])
    ] },

    { title: 'Auxiliary lines: when the diagram is too empty', cues: [
      c('6.1', [
        { clear: 'Auxiliary Triggers' },
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'lone-chord', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } }
      ]),
      c('6.2', [
        { panel: K, s: { aux: 1, marks: 1 } },
        { hl: ['aux'] },
        { write: 'x1', tex: `${T('1. Lone ')}\\ O \\to ${AX(T('join OA, OB'))}` }
      ]),
      c('6.3', [
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'tan-proof', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1 } },
        { panel: K, s: { aux: 1, marks: 1 }, at: 2.5 },
        { hl: ['aux'] },
        { write: 'x2', tex: `${T('2. Tan proof')} \\to ${AX(T('diameter AD'))}` }
      ]),
      c('6.4', [
        { panel: K, fresh: 1, s: { scene: 'intersecting', aux: 0, step: 0, symbolMode: 0, trap: 0, labels: 1, focus: null } },
        { hl: ['aux'] },
        { write: 'x3', tex: `${T('3. 2 circles')} \\to ${AX(T('join OM, ON'))}` }
      ]),
      c('6.5', [
        { panel: K, s: { aux: 1 } },
        { camera: 'kit', drift: 0.4 }
      ])
    ] },

    { title: 'Worked rider 1: Intersecting circles and a + 2b = 180°', cues: [
      c('7.1', [
        { clear: 'Rider 1: Intersecting Circles' },
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'intersecting', aux: 0, step: 0, symbolMode: 0, trap: 0, labels: 1, focus: null } },
        { write: 'i1', tex: `${MK('\\angle MPN = 64^\\circ')},\\ ${T('find ')}\\angle MQN` }
      ]),
      c('7.2', [
        { panel: K, s: { aux: 1, step: 1, focus: 'circle1' } },
        { camera: 'wide', focus: 'circle1' },
        { hl: ['aux'] },
        { write: 'i2', tex: AX(T('join OM, ON')), note: 'aux. radii' }
      ]),
      c('7.3', [
        { panel: K, s: { step: 2 } },
        { hl: ['cyc'] },
        { write: 'i3', tex: `${CY('\\angle MON')} = 180^\\circ - 64^\\circ` },
        { write: 'i3b', tex: `\\phantom{\\angle MON} = ${CY('116^\\circ')}`, note: 'opp. ∠s cyclic quad', at: 3.5 }
      ]),
      c('7.4', [
        { panel: K, s: { step: 3, focus: 'circle2' } },
        { camera: 'wide', focus: 'circle2' },
        { hl: ['rim'] },
        { write: 'i4', tex: `${RM('\\angle MQN')} = 116^\\circ \\div 2 = ${RM('58^\\circ')}`, note: 'centre = 2×rim' },
        { box: 'i4', at: 4.5 }
      ]),
      c('7.5', [
        { clear: 'Prove: a + 2b = 180°' },
        { camera: 'wide' },
        { panel: K, s: { scene: 'intersecting', aux: 1, step: 3, symbolMode: 1, trap: 0, focus: null } },
        { write: 'p1', tex: `${T('let ')}\\angle MPN = ${MK('a')},\\ \\angle MQN = ${RM('b')}` },
        { write: 'p2', tex: `${CY('\\angle MON')} = 2${RM('b')}`, note: 'centre = 2×rim', at: 3.5 }
      ]),
      c('7.6', [
        { camera: 'board' },
        { hl: ['cyc'] },
        { write: 'p3', tex: `${MK('a')} + ${CY('\\angle MON')} = 180^\\circ`, note: 'cyclic quad MPNO' },
        { write: 'p4', tex: `${CY('a + 2b = 180^\\circ')}\\ \\checkmark`, at: 3.5 },
        { box: 'p4', at: 5.5 }
      ]),
      c('7.7', [
        { camera: 'wide' },
        { panel: K, s: { symbolMode: 0, step: 4 } },
        { write: 'p5', tex: `64^\\circ + 2(58^\\circ) = 180^\\circ\\ \\checkmark` }
      ])
    ] },

    { title: 'Worked rider 2: Reflex central angle and alternate segment', cues: [
      c('8.1', [
        { clear: 'Rider 2: Reflex + Tangent' },
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'reflex', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } },
        { write: 'w1', tex: T('H on minor arc EG') }
      ]),
      c('8.2', [
        { write: 'w2', tex: `${CT('reflex ')}\\angle EOG = 228^\\circ` },
        { write: 'w3', tex: `\\angle EGH = 36^\\circ`, at: 3.0 }
      ]),
      c('8.3', [
        { clear: 'Rider 2: Centre & Radii' },
        { panel: K, s: { step: 1, focus: 'centreO' } },
        { camera: 'wide', focus: 'centreO' },
        { hl: ['centre'] },
        { write: 'w4', tex: `${CT('\\angle EOG')} = 360^\\circ - 228^\\circ = ${CT('132^\\circ')}`, note: '∠s at a point' }
      ]),
      c('8.4', [
        { camera: 'wide' },
        { panel: K, s: { isolate: 'arrowhead', step: 2, focus: null } },
        { hl: ['rim'] },
        { write: 'w5', tex: `${RM('\\angle EFG')} = 132^\\circ \\div 2 = ${RM('66^\\circ')}`, note: 'centre = 2×rim' }
      ]),
      c('8.5', [
        { panel: K, s: { marks: 1, isolate: 'iso', step: 3 } },
        { hl: ['mark'] },
        { write: 'w6', tex: `${MK('\\angle OEG')} = (180^\\circ - 132^\\circ) \\div 2` },
        { write: 'w7', tex: `\\phantom{\\angle OEG} = ${MK('24^\\circ')}`, note: 'base ∠s isosceles', at: 3.5 }
      ]),
      c('8.6', [
        { clear: 'Rider 2: Tangent Steps' },
        { panel: K, s: { isolate: 'tanrad', step: 4, focus: 'tangentG' } },
        { camera: 'wide', focus: 'tangentG' },
        { hl: ['centre'] },
        { write: 'w8', tex: `${CT("\\angle OGT'")} = 90^\\circ`, note: 'tangent ⊥ radius' },
        { write: 'w9', tex: `${CT("\\angle T'GE")} = 90^\\circ - 24^\\circ = ${CT('66^\\circ')}`, at: 3.0 }
      ]),
      c('8.7', [
        { clear: 'Rider 2: Alt. Segment' },
        { camera: 'wide' },
        { panel: K, s: { isolate: 'altseg', step: 5, focus: null } },
        { hl: ['rim'] },
        { write: 'w10', tex: `${RM("\\angle T'GH")} = 66^\\circ - 36^\\circ = ${RM('30^\\circ')}` },
        { write: 'w11', tex: `${RM('\\angle GEH')} = ${RM('30^\\circ')}`, note: 'alternate segment', at: 3.5 },
        { box: 'w11', at: 5.5 }
      ]),
      c('8.8', [
        { panel: K, s: { isolate: 'none' } },
        { hl: ['cyc'] },
        { write: 'w12', tex: `${CY('\\angle EHG')} = 228^\\circ \\div 2 = ${CY('114^\\circ')}` },
        { write: 'w13', tex: `${CY('114^\\circ + 36^\\circ + 30^\\circ = 180^\\circ')}\\ \\checkmark`, at: 3.5 }
      ])
    ] },

    { title: 'Worked rider 3: Twin tangents and alternate segment', cues: [
      c('9.1', [
        { clear: 'Rider 3: Twin Tangents' },
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'twin', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } },
        { write: 'k1', tex: `${MK('\\angle APB = 48^\\circ')},\\ \\angle BAC = 52^\\circ` }
      ]),
      c('9.2', [
        { panel: K, s: { marks: 1, isolate: 'kite', focus: 'vertexP' } },
        { camera: 'wide', focus: 'vertexP' },
        { hl: ['mark'] },
        { write: 'k2', tex: MK('PA = PB'), note: 'equal tangents' }
      ]),
      c('9.3', [
        { panel: K, s: { step: 1 } },
        { hl: ['mark'] },
        { write: 'k3', tex: `${MK('\\angle PAB')} = 132^\\circ \\div 2 = ${MK('66^\\circ')}`, note: 'base ∠s isosceles' }
      ]),
      c('9.4', [
        { camera: 'wide' },
        { panel: K, s: { isolate: 'altseg', step: 2, focus: null } },
        { hl: ['rim'] },
        { write: 'k4', tex: `${RM('\\angle ACB')} = ${RM('66^\\circ')}`, note: 'alternate segment' }
      ]),
      c('9.5', [
        { panel: K, s: { isolate: 'none', step: 3 } },
        { write: 'k5', tex: `${CY('\\angle ABC')} = 180^\\circ - 118^\\circ = ${CY('62^\\circ')}`, note: 'triangle sum' },
        { box: 'k5', at: 4.0 }
      ])
    ] },

    { title: 'Common mistakes: Chief Examiner traps', cues: [
      c('10.1', [
        { clear: 'Common Mistakes' },
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'otrap', marks: 0, aux: 0, isolate: 'trap', trap: 1, step: 0, labels: 1, focus: null } }
      ]),
      c('10.2', [
        { panel: K, s: { focus: 'trapZone' } },
        { camera: 'wide', focus: 'trapZone' },
        { hl: ['trap'] },
        { write: 'e1', tex: `\\times\\ ${TR(T('OXAB cyclic'))}` },
        { write: 'e2', tex: `\\checkmark\\ ${CY(T('4 on rim = 180°'))}`, at: 3.5 }
      ]),
      c('10.3', [
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'intersecting', aux: 1, step: 2, symbolMode: 0, trap: 1, labels: 1, focus: null } },
        { hl: ['trap'] },
        { write: 'e3', tex: `\\checkmark\\ ${CY(T('MPNO cyclic'))}` },
        { write: 'e4', tex: `\\times\\ ${TR(T('MPQN not cyclic'))}`, at: 2.5 }
      ]),
      c('10.4', [
        { clear: 'More Exam Traps' },
        { panel: null },
        { camera: 'board' },
        { write: 'e5', tex: `${T('minor-arc')} \\to ${CT(T('use reflex O'))}` }
      ]),
      c('10.5', [
        { hl: ['rim'] },
        { write: 'e6', tex: `\\times\\ ${TR(T('same side'))}\\quad \\checkmark\\ ${RM(T('cross chord'))}` }
      ]),
      c('10.6', [
        { hl: ['trap'] },
        { write: 'e7', tex: `\\times\\ ${TR(T('bare number'))}\\quad \\checkmark\\ ${CY(T('value + reason'))}` },
        { write: 'e8', tex: `\\checkmark\\ ${CY('PF = PE + EF')}`, note: 'whole secant', at: 4.0 }
      ])
    ] },

    { title: 'Summary', cues: [
      c('11.1', [
        { clear: 'Summary' },
        { panel: null },
        { write: 's1', tex: `${MK('Mark')} \\to ${CT('Match')} \\to ${CY('Move')}` }
      ]),
      c('11.2', [
        { write: 's2', tex: `${MK('1. Mark:')} ${T('radii, tan, 90°, ')}\\parallel` }
      ]),
      c('11.3', [
        { write: 's3', tex: `${CT('2. Match')} ${T('1 shape')} (+ ${AX(T('aux'))})` }
      ]),
      c('11.4', [
        { write: 's4', tex: `${CY('3. Move:')} ${T('value + reason')}` },
        { box: 's4', at: 2.5 }
      ])
    ] },

    { title: 'Your turn', cues: [
      c('12.1', [
        { clear: 'Your Turn' },
        { camera: 'wide' },
        { panel: K, fresh: 1, s: { scene: 'solver', preset: 'yourturn', marks: 0, aux: 0, isolate: 'none', trap: 0, step: 0, labels: 1, focus: null } },
        { write: 'y1', tex: `${MK('\\angle OAB = 27^\\circ')},\\ ${CY('\\angle BCD = 107^\\circ')}`, at: 2.0 }
      ]),
      c('12.2', [
        { write: 'y2', tex: `${T('Find ')}\\angle ACB,\\ \\angle TAB,\\ \\angle BAD` }
      ], { hold: 15 }),
      c('12.3', [
        { clear: 'Solution' },
        { panel: K, s: { marks: 1, isolate: 'iso', step: 1, focus: 'centreO' } },
        { camera: 'wide', focus: 'centreO' },
        { hl: ['mark'] },
        { write: 'y3', tex: `${MK('\\angle AOB')} = 180^\\circ - 54^\\circ` },
        { write: 'y3b', tex: `\\phantom{\\angle AOB} = ${MK('126^\\circ')}`, note: 'isosceles + △ sum', at: 3.5 }
      ]),
      c('12.4', [
        { camera: 'wide' },
        { panel: K, s: { isolate: 'arrowhead', step: 2, focus: null } },
        { hl: ['rim'] },
        { write: 'y4', tex: `${RM('\\angle ACB')} = 126^\\circ \\div 2 = ${RM('63^\\circ')}`, note: 'centre = 2×rim' }
      ]),
      c('12.5', [
        { panel: K, s: { isolate: 'tanrad', step: 3, focus: 'cornerA' } },
        { camera: 'wide', focus: 'cornerA' },
        { hl: ['centre'] },
        { write: 'y5', tex: `${CT('\\angle TAB')} = 90^\\circ - 27^\\circ = ${CT('63^\\circ')}`, note: 'tan ⊥ rad ✓' }
      ]),
      c('12.6', [
        { camera: 'wide' },
        { panel: K, s: { isolate: 'cyclic', step: 4, focus: null } },
        { hl: ['cyc'] },
        { write: 'y6', tex: `${CY('\\angle BAD')} = 180^\\circ - 107^\\circ` },
        { write: 'y6b', tex: `${CY('\\angle BAD')} = ${CY('73^\\circ')}`, note: 'opp. ∠s cyclic quad', at: 3.0 },
        { box: 'y6b', at: 4.5 }
      ]),
      c('12.7', [])
    ] }
  ]
};
