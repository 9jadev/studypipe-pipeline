// Demo for video kit "circle-theorems": exercises every scene, state, preset and close-up across Lessons 02, 05, and 07.
// Build: node .agents/skills/explainer-video/scripts/build.cjs kits/video/circle-theorems/demo.plan.cjs
// QA:    node .agents/skills/explainer-video/scripts/qa.cjs kits/video/circle-theorems/demo.html
module.exports = {
  meta: {
    title: 'Circle theorems kit demo',
    subtitle: 'Kit demo · circle-theorems',
    subject: 'Mathematics',
    level: 'QA',
    theme: 'classic',
    roles: {
      centre: { color: 'gold', name: 'central angle' },
      rim: { color: 'sky', name: 'rim angle' },
      x: { color: 'green', name: 'first base angle' },
      y: { color: 'purple', name: 'second base angle' },
      semi: { color: 'orange', name: 'semicircle 90°' },
      trap: { color: 'red', name: 'trap' },
      tan: { color: 'gold', name: 'tangent-chord' },
      alt: { color: 'sky', name: 'alternate segment' },
      same: { color: 'red', name: 'same-side' },
      aux: { color: 'purple', name: 'auxiliary' },
      mark: { color: 'gold', name: 'equal mark' },
      cyc: { color: 'green', name: 'cyclic quad' },
    },
  },
  checks: [
    ['Oke-Ado back row ∠ACB', 108 / 2, 54],
    ['Oke-Ado front apron ∠AEB', (360 - 108) / 2, 126],
    ['Proof inside 2(41+13)', 2 * (41 + 13), 108],
    ['Proof outside 2(62-8)', 2 * (62 - 8), 108],
    ['Proof reflex 2(70+56)', 2 * (70 + 56), 252],
    ['Bow-tie ∠PQS = ∠PRS', 180 - (34 + (180 - 106)), 72],
    ['Alt segment ∠UMP = ∠MRP', (38 - 270 + 360) / 2, 64],
    ['Twin tangent ∠PBA', (180 - 56) / 2, 62],
    ['Centre-tangent ∠TRP', 90 - 23, 67],
    ['Audit ∠BCD', 180 - 75, 105],
    ['Intersecting a + 2b', 64 + 2 * 58, 180],
    ['Intersecting R2/R1 at 64°', +(2 * Math.sin(32 * Math.PI / 180)).toFixed(3), 1.06],
  ],
  chapters: [
    {
      title: 'L02 · Centre, same segment & semicircle',
      cues: [
        {
          say: 'Oke-Ado stage: central angle one hundred and eight degrees gives fifty-four at the rim.',
          ops: [
            { clear: 'L02: Centre & Rim' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'centre', ptSet: 'OABCD', aDeg: 216, bDeg: 324, cDeg: 90, dDeg: 50, showO: 1, showC: 1, showD: 0, radii: 1, ticks: 0, chordAB: 0, diameter: 0, chordsC: 1, chordsD: 0, arcMark: 'minor', angleO: 1, reflex: 0, angleC: 1, angleD: 0, rightC: 0, rightD: 0, baseAngles: 0, triAngles: 0, bolaClaim: 1, stageTag: 1, readout: 1, showAngles: 'all', labels: 1, focus: null } },
            { write: 'l1', tex: '\\angle AOB = 108^\\circ,\\ \\angle ACB = 54^\\circ' },
          ],
        },
        {
          say: 'Slide C to twenty degrees, then show reflex angle on the minor arc.',
          ops: [
            { panel: 'circle-theorems', s: { cDeg: 20, bolaClaim: 0, focus: 'centreO' } },
            { camera: 'wide', focus: 'centreO' },
          ],
        },
        {
          say: 'Front apron seat E sees one hundred and twenty-six degrees from the reflex angle.',
          ops: [
            { panel: 'circle-theorems', s: { ptSet: 'OABCE', cDeg: 270, reflex: 1, arcMark: 'major', focus: 'rimBottom' } },
            { camera: 'wide', focus: 'rimBottom' },
          ],
        },
        {
          say: 'Same-segment bow-tie and two ninety-degree semicircles on diameter A B.',
          ops: [
            { panel: 'circle-theorems', s: { ptSet: 'OABCD', aDeg: 180, bDeg: 0, cDeg: 74, dDeg: 296, showD: 1, radii: 0, chordAB: 1, diameter: 1, chordsD: 1, arcMark: 'none', angleO: 0, reflex: 0, angleC: 0, angleD: 0, rightC: 1, rightD: 1, triAngles: 1, stageTag: 0, readout: 0, focus: 'rimTop' } },
            { camera: 'wide', focus: 'rimTop' },
          ],
        },
        {
          say: 'Hidden isosceles radii with ticks and base angles.',
          ops: [
            { panel: 'circle-theorems', s: { ptSet: 'OMNK', aDeg: 208, bDeg: 332, cDeg: 100, showD: 0, radii: 1, ticks: 1, baseAngles: 1, diameter: 0, chordsD: 0, rightC: 0, rightD: 0, triAngles: 0, angleO: 1, angleC: 1, focus: null } },
            { camera: 'wide' },
          ],
        },
      ],
    },
    {
      title: 'L02 · Proof 1 & Bow-tie',
      cues: [
        {
          say: 'Theorem one formal proof: inside case with ray C O D.',
          ops: [
            { clear: 'L02: Proof 1 & Bow-tie' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'proof1', caseMode: 'inside', step: 4, symbolMode: 1, labels: 1, focus: null } },
            { camera: 'wide' },
            { write: 'p1', tex: '\\angle AOB = 2(x + y)' },
          ],
        },
        {
          say: 'Outside case with numeric degrees, then reflex case.',
          ops: [
            { panel: 'circle-theorems', s: { caseMode: 'outside', step: 4, symbolMode: 0 } },
          ],
        },
        {
          say: 'Reflex case on the minor arc.',
          ops: [
            { panel: 'circle-theorems', s: { caseMode: 'reflex', step: 4, symbolMode: 1 } },
          ],
        },
        {
          say: 'Intersecting chords bow-tie rider focused on crossing point X.',
          ops: [
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'bowtie', step: 4, showAngles: 'all', labels: 1, focus: 'crossX' } },
            { camera: 'wide', focus: 'crossX' },
            { write: 'p2', tex: '\\angle PRS = 72^\\circ' },
          ],
        },
      ],
    },
    {
      title: 'L05 · Alternate Segment & Traps',
      cues: [
        {
          say: 'Alternate segment sweep across chord M P, with segment shading and same-side trap.',
          ops: [
            { clear: 'L05: Alternate Segment' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'alt-segment', pDeg: 38, rDeg: 174, sDeg: 334, showR: 1, showS: 1, showO: 1, shadeSeg: 1, showTangentWedge: 'both', sweep: 'acute', bolaTrap: 1, secantTrap: 0, proofStep: 0, symbolMode: 0, vertexMap: 'TMUPRS', showAngles: 'all', labels: 1, focus: 'angleUMP' } },
            { camera: 'wide', focus: 'angleUMP' },
            { write: 'a1', tex: '\\angle UMP = \\angle MRP = 64^\\circ' },
          ],
        },
        {
          say: 'Close-ups on obtuse angle T M P, opposite corner R, and same-side corner S.',
          ops: [
            { panel: 'circle-theorems', s: { bolaTrap: 0, sweep: 'obtuse', focus: 'angleTMP' } },
            { camera: 'wide', focus: 'angleTMP' },
          ],
        },
        {
          say: 'Secant trap: cutting the circle twice breaks the ninety-degree tangent law.',
          ops: [
            { panel: 'circle-theorems', s: { sweep: 'none', secantTrap: 1, focus: 'angleMSP' } },
            { camera: 'wide', focus: 'angleMSP' },
          ],
        },
        {
          say: 'Formal diameter proof with right-angle squares and algebraic ninety minus x.',
          ops: [
            { panel: 'circle-theorems', s: { secantTrap: 0, showS: 0, shadeSeg: 0, showTangentWedge: 'acute', proofStep: 4, symbolMode: 1, focus: 'angleMDP' } },
            { camera: 'wide', focus: 'angleMDP' },
          ],
        },
        {
          say: 'Close-ups on right angles U M D and M P D, plus Your Turn lettering X A Y B C.',
          ops: [
            { panel: 'circle-theorems', s: { proofStep: 0, symbolMode: 0, vertexMap: 'XAYBC', pDeg: 166, rDeg: 52, shadeSeg: 1, focus: 'angleMRP' } },
            { camera: 'wide', focus: 'angleMRP' },
          ],
        },
      ],
    },
    {
      title: 'L05 · Twin Tangents & Centre-Tangent',
      cues: [
        {
          say: 'Twin tangents P A equals P B with parallel chord A C and Z-angle.',
          ops: [
            { clear: 'L05: Tangent Riders' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'twin-tangent-parallel', apbDeg: 56, equalTangents: 1, parallelArrows: 1, step: 4, showAngles: 'all', labels: 1, focus: 'zAngle' } },
            { camera: 'wide', focus: 'zAngle' },
            { write: 't1', tex: '\\angle BAC = \\angle ACB = 62^\\circ' },
          ],
        },
        {
          say: 'Close-up on triangle P A B and vertex C.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'triPAB' } },
            { camera: 'wide', focus: 'triPAB' },
          ],
        },
        {
          say: 'Centre plus tangent rider: equal radii twenty-three degrees give sixty-seven at the rim.',
          ops: [
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'centre-tangent', oprDeg: 23, step: 4, showAngles: 'all', labels: 1, focus: 'radii' } },
            { camera: 'wide', focus: 'radii' },
            { write: 't2', tex: '\\angle TRP = \\angle PQR = 67^\\circ' },
          ],
        },
        {
          say: 'Close-up on right angle O R T and major-arc vertex Q.',
          ops: [
            { panel: 'circle-theorems', s: { focus: 'anglePQR' } },
            { camera: 'wide', focus: 'anglePQR' },
          ],
        },
      ],
    },
    {
      title: 'L07 · Composite Solver & Isolator',
      cues: [
        {
          say: 'Oke-Ado Final Audit with marks and shape isolator highlighting cyclic quad A B C D.',
          ops: [
            { clear: 'L07: Solver & Isolator' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'solver', preset: 'audit', marks: 1, aux: 0, isolate: 'cyclic', trap: 0, step: 6, labels: 1, focus: 'cornerA' } },
            { camera: 'wide', focus: 'cornerA' },
            { write: 's1', tex: '\\angle BCD = 105^\\circ,\\ \\angle TAB = 60^\\circ' },
          ],
        },
        {
          say: 'Auxiliary triggers: lone chord radii and tangent proof diameter.',
          ops: [
            { panel: 'circle-theorems', s: { preset: 'lone-chord', aux: 1, isolate: 'none', focus: null } },
            { camera: 'wide' },
          ],
        },
        {
          say: 'Tangent proof diameter trigger.',
          ops: [
            { panel: 'circle-theorems', s: { preset: 'tan-proof', aux: 1, marks: 1 } },
          ],
        },
        {
          say: 'Reflex central angle plus vertical tangent S G T prime.',
          ops: [
            { panel: 'circle-theorems', s: { preset: 'reflex', marks: 1, isolate: 'altseg', step: 5, focus: 'tangentG' } },
            { camera: 'wide', focus: 'tangentG' },
          ],
        },
        {
          say: 'Twin tangents rider focused on external point P.',
          ops: [
            { panel: 'circle-theorems', s: { preset: 'twin', marks: 1, isolate: 'none', step: 3, focus: 'vertexP' } },
            { camera: 'wide', focus: 'vertexP' },
          ],
        },
        {
          say: 'Non-cyclic centre-vertex trap and Your Turn composite problem.',
          ops: [
            { panel: 'circle-theorems', s: { preset: 'otrap', trap: 1, isolate: 'trap', step: 0, focus: 'trapZone' } },
            { camera: 'wide', focus: 'trapZone' },
          ],
        },
        {
          say: 'Your turn composite diagram solved to step four.',
          ops: [
            { panel: 'circle-theorems', s: { preset: 'yourturn', marks: 1, trap: 0, isolate: 'none', step: 4, focus: 'cornerC' } },
            { camera: 'wide', focus: 'cornerC' },
          ],
        },
      ],
    },
    {
      title: 'L07 · Intersecting Circles',
      cues: [
        {
          say: 'Two true-scale intersecting circles with centre O on the left circle and auxiliary radii.',
          ops: [
            { clear: 'L07: Intersecting Circles' },
            { panel: 'circle-theorems', fresh: 1, s: { scene: 'intersecting', aux: 1, step: 4, symbolMode: 0, trap: 0, labels: 1, focus: 'circle1' } },
            { camera: 'wide', focus: 'circle1' },
            { write: 'i1', tex: '64^\\circ + 2(58^\\circ) = 180^\\circ' },
          ],
        },
        {
          say: 'Algebraic proof mode a plus two b equals one hundred and eighty degrees.',
          ops: [
            { panel: 'circle-theorems', s: { symbolMode: 1, focus: 'circle2' } },
            { camera: 'wide', focus: 'circle2' },
          ],
        },
        {
          say: 'Non-cyclic quadrilateral M P Q N trap.',
          ops: [
            { panel: 'circle-theorems', s: { symbolMode: 0, trap: 1, step: 2, focus: null } },
            { camera: 'wide' },
          ],
        },
      ],
    },
  ],
};
