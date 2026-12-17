// Lesson 05 explainer plan: Titration Calculations II — Purity, Mixtures & Back-reasoning
// Direction script: 06-videos/lesson-05-direction-script.md (approved). Kit: titration (plug-in, scene scaleup).
// Verification: node scripts/apply-video.mjs topics/ss2-chem-acid-base-titration --lesson lesson-05 --check-only

const k = (r, s) => `\\htmlClass{role-${r}}{${s}}`;
const C = s => k('C', s), N = s => k('n', s), M = s => k('m', s);
const P = s => k('p', s), F = s => k('F', s), RHO = s => k('rho', s);

module.exports = {
  meta: {
    title: 'Titration Calculations II — Purity, Mixtures & Back-reasoning',
    subtitle: "Lesson 05 · Was Mama Sade's sack really pure?",
    eq: 'p = (m(found) / m(weighed)) × 100 %',
    subject: 'Chemistry',
    level: 'SS2 · WAEC / NECO / JAMB',
    next: '#apply',
    nextLabel: 'Continue to Apply →',
    roles: {
      C: { color: 'green', name: 'concentration' },
      n: { color: 'gold', name: 'moles' },
      m: { color: 'orange', name: 'mass' },
      p: { color: 'purple', name: 'percentage purity' },
      F: { color: 'red', name: 'scale / dilution factor' },
      rho: { color: 'pink', name: 'mass concentration' }
    },
    captionFixes: {
      'H C l': 'HCl',
      'N a O H': 'NaOH',
      'N a C l': 'NaCl',
      'p H': 'pH',
      'C b': 'C_b'
    }
  },

  checks: [
    ['aliquot scale factor 250 / 25.0', 250 / 25.0, 10.0],
    ['WE1 product 0.200 * 22.50', 0.200 * 22.50, 4.50],
    ['WE1 C_b 4.50 / 25.0', 4.50 / 25.0, 0.180],
    ['WE1 n (flask) 0.180 * 0.250', 0.180 * 0.250, 0.0450],
    ['WE1 m 0.0450 * 40', 0.0450 * 40, 1.80],
    ['WE1 p (1.80 / 2.00) * 100', (1.80 / 2.00) * 100, 90.0],
    ['WE1 non-NaOH 2.00 - 1.80', 2.00 - 1.80, 0.20],
    ['WE1 mole-road portion (0.200 * 22.50) / 1000', (0.200 * 22.50) / 1000, 0.00450],
    ['WE1 mole-road flask 0.00450 * 10.0', 0.00450 * 10.0, 0.0450],
    ['WE2 C_b product 0.100 * 20.00', 0.100 * 20.00, 2.00],
    ['WE2 C_b 2.00 / 25.0', 2.00 / 25.0, 0.0800],
    ['WE2 n (500 cm3) 0.0800 * 0.500', 0.0800 * 0.500, 0.0400],
    ['WE2 m(NaOH) 0.0400 * 40', 0.0400 * 40, 1.60],
    ['WE2 m(NaCl) 5.00 - 1.60', 5.00 - 1.60, 3.40],
    ['WE2 p (1.60 / 5.00) * 100', (1.60 / 5.00) * 100, 32.0],
    ['WE2 factor 500 / 25.0', 500 / 25.0, 20.0],
    ['WE3 C diluted (0.100 * 20.00) / 25.0', (0.100 * 20.00) / 25.0, 0.0800],
    ['WE3 dilution factor 100 / 10.0', 100 / 10.0, 10.0],
    ['WE3 C original 0.0800 * 10.0', 0.0800 * 10.0, 0.800],
    ['WE3 rho 0.800 * 60', 0.800 * 60, 48.0],
    ['WE3 per 100 cm3 48.0 / 10', 48.0 / 10, 4.80],
    ['ch7 other % 100 - 90.0', 100 - 90.0, 10.0],
    ['mistake 1 n = 0.180 * 0.0250', 0.180 * 0.0250, 0.00450],
    ['mistake 1 m = 0.00450 * 40', 0.00450 * 40, 0.180],
    ['mistake 1 p = (0.180 / 2.00) * 100', (0.180 / 2.00) * 100, 9.00],
    ['mistake 2 m = 1.80 * 10', 1.80 * 10, 18.0],
    { name: 'mistake 3 fraction inverted', approx: [[(2.00 / 1.80) * 100, 111, 0]] },
    ['mistake 5 divided 0.0800 / 10.0', 0.0800 / 10.0, 0.00800],
    ['your-turn product 0.200 * 16.50', 0.200 * 16.50, 3.30],
    ['your-turn C_b 3.30 / 25.0', 3.30 / 25.0, 0.132],
    ['your-turn n 0.132 * 0.250', 0.132 * 0.250, 0.0330],
    ['your-turn m 0.0330 * 40', 0.0330 * 40, 1.32],
    ['your-turn p (1.32 / 1.50) * 100', (1.32 / 1.50) * 100, 88.0]
  ],

  chapters: [
    {
      title: 'The sack that says "pure"',
      cues: [
        {
          say: "At Bodija, Mama Sade's new soap is soft and greasy, yet her sack of caustic soda pellets is stamped pure. Our numbers today are a teaching model.",
          ops: [
            { clear: "The 'pure' sack" },
            { panel: 'titration', s: { scene: 'scaleup', sample: 'sack', sackTag: 1, lcd: '0.00 g', flaskV: 250, step: 0, pct: 90, labels: 1 }, fresh: 1 },
            { write: 'h1', tex: '\\text{sack says "pure"}', note: 'story model' }
          ]
        },
        {
          say: 'Mr Ayo weighs two point zero zero grams of the pellets, dissolves them, and makes the solution up to two hundred and fifty centimetres cubed.',
          ops: [
            { panel: 'titration', s: { lcd: '2.00 g', step: 1 } },
            { camera: 'wide', focus: 'volFlask' },
            { write: 'h2', tex: `m_{\\text{weighed}} = ${M('2.00\\text{ g}')}` },
            { write: 'h3', tex: `\\text{made up to } 250\\text{ cm}^3`, at: 3.0 }
          ]
        },
        {
          say: 'Tobi pipettes twenty-five point zero centimetres cubed into a conical flask, adds methyl orange, and titrates with nought point two zero zero moles per decimetre cubed hydrochloric acid.',
          ops: [
            { panel: 'titration', s: { step: 2, titrant: 'HCl 0.200 mol dm⁻³' } },
            { camera: 'wide' },
            { write: 'h4', tex: `\\text{portion: } 25.0\\text{ cm}^3` },
            { write: 'h5', tex: `\\text{HCl: } ${C('0.200\\text{ mol dm}^{-3}')}`, at: 3.5 }
          ]
        },
        {
          say: 'The colour turns orange and stays. The burette reads twenty-two point five zero centimetres cubed.',
          ops: [
            { panel: 'titration', s: { step: 3, titre: 22.50, reading: '22.50 cm³', end: 1 } },
            { camera: 'wide', focus: 'burette' },
            { write: 'h6', tex: `\\text{titre} = 22.50\\text{ cm}^3` }
          ]
        },
        {
          say: 'Uche shouts, twenty-two point five of acid, so the sack is full of strong caustic soda! Mr Ayo says, the titre is a volume. Turn it into grams.',
          ops: [
            { camera: 'wide' },
            { clear: 'Uche: "a big titre = pure" ✗' },
            { write: 'u1', tex: `\\text{titre is a volume, not a mass}` }
          ]
        },
        {
          say: 'So, of those two point zero zero grams, how much is really sodium hydroxide? By the end, you will scale a portion up, find purity, find a mixture by difference, and undo a dilution.',
          ops: [
            { panel: 'titration', s: { sackDoubt: 1 } },
            { clear: 'By the end of this video' },
            { write: 'o1', tex: `\\square\\ \\ \\text{scale a portion up}` },
            { write: 'o2', tex: `\\square\\ \\ \\text{percentage purity}`, at: 2.2 },
            { write: 'o3', tex: `\\square\\ \\ \\text{mixture by difference}`, at: 4.2 },
            { write: 'o4', tex: `\\square\\ \\ \\text{undo a dilution}`, at: 6.0 }
          ]
        }
      ]
    },

    {
      title: 'One portion, same strength',
      cues: [
        {
          say: 'First idea. The flask was shaken well, so every centimetre cubed of it carries the same number of sodium hydroxide particles.',
          ops: [
            { clear: 'One portion, same strength' },
            { panel: 'titration', s: { step: 2, window: 1, perFlask: '9 dots', perPortion: '9 dots' } },
            { camera: 'wide', focus: 'windows' },
            { write: 'p1', tex: `\\text{same } ${C('C')} \\text{ in portion and flask}` }
          ]
        },
        {
          say: 'So the pipette does not take a weaker sample. It takes a smaller one. Same strength, but only part of the amount.',
          ops: [
            { camera: 'wide' },
            { write: 'p2', tex: `\\text{portion: smaller, not weaker}` }
          ]
        },
        {
          say: 'How many portions fit in the flask? Two hundred and fifty divided by twenty-five point zero. That is ten point zero.',
          ops: [
            { panel: 'titration', s: { portions: 10, factor: '250 ÷ 25.0 = 10.0' } },
            { camera: 'wide', focus: 'volFlask' },
            { write: 'p3', tex: `${F('F')} = \\dfrac{250}{25.0} = ${F('10.0')}` },
            { hl: ['F'] }
          ]
        },
        {
          say: 'That number is the scale factor. Moles in one portion, times ten point zero, gives moles in the whole flask.',
          ops: [
            { camera: 'wide' },
            { write: 'p4', tex: `${N('n_{\\text{flask}}')} = ${N('n_{\\text{portion}}')} \\times ${F('F')}` },
            { box: 'p4' }
          ]
        },
        {
          say: 'There is a second road. The concentration already describes the whole flask. Multiply it by the flask\'s own volume, nought point two five zero decimetres cubed, and no factor is needed.',
          ops: [
            { write: 'p5', tex: `${N('n_{\\text{flask}}')} = ${C('C')} \\times V_{\\text{flask}}` },
            { write: 'p6', tex: `V_{\\text{flask}} = 0.250\\text{ dm}^3`, at: 2.5 },
            { box: 'p5' }
          ]
        },
        {
          say: 'Either road works. Use the factor once. Never twice, and never forget it.',
          ops: [
            { write: 'p7', tex: `\\text{scale up } \\mathbf{\\text{once!}}`, note: 'one road only' }
          ]
        }
      ]
    },

    {
      title: 'What "pure" means',
      cues: [
        {
          say: 'Second idea. Percentage purity is the mass of the real compound found, divided by the mass of sample weighed, times one hundred percent.',
          ops: [
            { clear: 'Percentage purity' },
            { panel: 'titration', s: { portions: 0, window: 0, bar: 1, pct: 0, barA: 'NaOH ?', barB: 'other ?' } },
            { write: 'd1', tex: `${P('p')} = \\dfrac{m_{\\text{found}}}{m_{\\text{weighed}}} \\times 100\\%` },
            { box: 'd1' }
          ]
        },
        {
          say: 'The titration gives the mass found. The balance gives the mass weighed. The found mass always goes on top.',
          ops: [
            { write: 'd2', tex: `m_{\\text{found}} \\leftarrow \\text{titration}` },
            { write: 'd3', tex: `m_{\\text{weighed}} \\leftarrow \\text{balance}`, at: 2.2 }
          ]
        },
        {
          say: 'One condition. The other matter must not react with the acid. Water, salt, sand or dust use no acid, so the titre counts only sodium hydroxide.',
          ops: [
            { panel: 'titration', s: { step: 3 } },
            { camera: 'wide', focus: 'flask' },
            { write: 'd4', tex: `\\text{other matter: inert}` }
          ]
        },
        {
          say: 'That is why we never take sodium carbonate as the impurity here. It would use up acid too, and the purity would come out too high.',
          ops: [
            { panel: 'titration', s: { trap: 1 } },
            { write: 'd5', tex: `\\text{carbonate uses acid} \\implies p\\text{ too high } \\mathbf{\\times}` },
            { panel: 'titration', s: { trap: 0 }, at: 5.5 }
          ]
        }
      ]
    },

    {
      title: 'Is the sack pure?',
      cues: [
        {
          say: 'Now Mama Sade\'s case. Two point zero zero grams made up to two hundred and fifty. A twenty-five point zero portion needs twenty-two point five zero of nought point two zero zero acid.',
          ops: [
            { clear: 'Case: the pellets' },
            { camera: 'board' },
            { write: 'c1', tex: `2.00\\text{ g} \\to 250\\text{ cm}^3` },
            { write: 'c2', tex: `25.0\\text{ cm}^3 \\text{ needs } 22.50\\text{ cm}^3`, at: 3.0 },
            { write: 'c3', tex: `\\text{HCl: } ${C('0.200\\text{ mol dm}^{-3}')}`, at: 6.0 }
          ]
        },
        {
          say: 'The equation is H C l plus N a O H gives N a C l plus water. One to one.',
          ops: [
            { write: 'c4', tex: `\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}` },
            { write: 'c5', tex: `\\text{ratio } 1 : 1`, at: 2.5 }
          ]
        },
        {
          say: 'Step one. Concentration of the solution. C b equals nought point two zero zero times twenty-two point five zero, over twenty-five point zero.',
          ops: [
            { clear: 'Step 1 · C of the solution' },
            { write: 's1', tex: `${C('C_b')} = \\dfrac{0.200 \\times 22.50}{25.0}` }
          ]
        },
        {
          say: 'That is four point five zero over twenty-five point zero, which is nought point one eight zero moles per decimetre cubed.',
          ops: [
            { write: 's2', tex: `\\phantom{C_b} = \\dfrac{4.50}{25.0}` },
            { write: 's3', tex: `\\phantom{C_b} = ${C('0.180\\text{ mol dm}^{-3}')}`, at: 3.0 },
            { hl: ['C'] }
          ]
        },
        {
          say: 'Step two. Moles in the whole flask. n equals nought point one eight zero times nought point two five zero, which is nought point zero four five zero moles.',
          ops: [
            { write: 's4', tex: `${N('n')} = 0.180 \\times 0.250` },
            { write: 's5', tex: `\\phantom{n} = ${N('0.0450\\text{ mol}')}`, note: 'whole flask', at: 3.0 }
          ]
        },
        {
          say: 'Step three. Mass of sodium hydroxide. m equals nought point zero four five zero times forty, which is one point eight zero grams.',
          ops: [
            { clear: 'Steps 3–4' },
            { write: 'm1', tex: `${M('m')} = 0.0450 \\times 40` },
            { write: 'm2', tex: `\\phantom{m} = ${M('1.80\\text{ g}')}`, at: 2.5 }
          ]
        },
        {
          say: 'Step four. Purity. p equals one point eight zero over two point zero zero, times one hundred. Ninety point zero percent.',
          ops: [
            { write: 'p1', tex: `${P('p')} = \\dfrac{1.80}{2.00} \\times 100` },
            { write: 'p2', tex: `\\phantom{p} = ${P('90.0\\%')}`, at: 3.0 },
            { box: 'p2' }
          ]
        },
        {
          say: 'Check by the mole road. Acid moles are nought point zero zero four five zero in the portion. Times ten point zero gives nought point zero four five zero again. It works.',
          ops: [
            { clear: 'Check: mole road' },
            { write: 'ck1', tex: `n(\\text{HCl}) = \\dfrac{0.200 \\times 22.50}{1000}` },
            { write: 'ck2', tex: `\\phantom{n(\\text{HCl})} = 0.00450\\text{ mol}`, at: 2.5 },
            { write: 'ck3', tex: `0.00450 \\times 10.0 = 0.0450\\ \\checkmark`, at: 5.0 }
          ]
        },
        {
          say: 'So in every two point zero zero grams Mama Sade weighs, nought point two zero grams is not caustic soda. The sack is not pure.',
          ops: [
            { panel: 'titration', s: { bar: 1, pct: 90, barA: 'NaOH 90.0 %', barB: 'other 10.0 %' } },
            { camera: 'wide', focus: 'bar' },
            { write: 'ck4', tex: `0.20\\text{ g in } 2.00\\text{ g is not NaOH}` }
          ]
        }
      ]
    },

    {
      title: 'A mixture, by difference',
      cues: [
        {
          say: 'Now a mixture. Five point zero zero grams of sodium hydroxide and sodium chloride is made up to five hundred centimetres cubed. Only the hydroxide reacts with the acid.',
          ops: [
            { clear: 'Mixture: NaOH + NaCl' },
            { panel: 'titration', s: { sample: 'mixture', lcd: '5.00 g', flaskV: 500, step: 1, pct: 32, portions: 0, bar: 0, focus: null } },
            { camera: 'wide', focus: 'volFlask' },
            { write: 'mx1', tex: `5.00\\text{ g} \\to 500\\text{ cm}^3` },
            { write: 'mx2', tex: `25.0\\text{ cm}^3 \\text{ needs } 20.00\\text{ cm}^3`, at: 3.0 },
            { write: 'mx3', tex: `\\text{HCl: } 0.100\\text{ mol dm}^{-3}`, at: 5.5 }
          ]
        },
        {
          say: 'Concentration first. Nought point one zero zero times twenty point zero zero, over twenty-five point zero, is two point zero zero over twenty-five point zero. That is nought point zero eight zero zero.',
          ops: [
            { clear: 'Step 1 · Concentration' },
            { camera: 'board' },
            { write: 'mc1', tex: `${C('C_b')} = \\dfrac{0.100 \\times 20.00}{25.0}` },
            { write: 'mc2', tex: `\\phantom{C_b} = \\dfrac{2.00}{25.0}`, at: 3.0 },
            { write: 'mc3', tex: `\\phantom{C_b} = ${C('0.0800\\text{ mol dm}^{-3}')}`, at: 5.5 }
          ]
        },
        {
          say: 'Watch the flask. This one is five hundred, so use nought point five zero zero decimetres cubed. That gives nought point zero four zero zero moles.',
          ops: [
            { write: 'mc4', tex: `${N('n')} = 0.0800 \\times 0.500` },
            { write: 'mc5', tex: `\\phantom{n} = ${N('0.0400\\text{ mol}')}`, note: '500, not 250', at: 3.0 }
          ]
        },
        {
          say: 'Mass of sodium hydroxide. Nought point zero four zero zero times forty is one point six zero grams.',
          ops: [
            { clear: 'Steps 3–5' },
            { write: 'mm1', tex: `m(\\text{NaOH}) = 0.0400 \\times 40` },
            { write: 'mm2', tex: `\\phantom{m(\\text{NaOH})} = ${M('1.60\\text{ g}')}`, at: 2.5 }
          ]
        },
        {
          say: 'Sodium chloride used no acid, so we find it by difference. Five point zero zero minus one point six zero is three point four zero grams.',
          ops: [
            { write: 'mm3', tex: `m(\\text{NaCl}) = 5.00 - 1.60` },
            { write: 'mm4', tex: `\\phantom{m(\\text{NaCl})} = ${M('3.40\\text{ g}')}`, at: 2.5 },
            { hl: ['m'] }
          ]
        },
        {
          say: 'Percentage of sodium hydroxide: one point six zero over five point zero zero, times one hundred, is thirty-two point zero percent.',
          ops: [
            { write: 'mm5', tex: `${P('p')} = \\dfrac{1.60}{5.00} \\times 100` },
            { write: 'mm6', tex: `\\phantom{p} = ${P('32.0\\%')}`, at: 2.5 },
            { box: 'mm6' },
            { panel: 'titration', s: { bar: 1, pct: 32, barA: 'NaOH 32.0 %', barB: 'NaCl 68.0 %' } },
            { camera: 'wide', focus: 'bar', at: 3.0 }
          ]
        }
      ]
    },

    {
      title: "Mama Kemi's vinegar",
      cues: [
        {
          say: "Mama Kemi's sour water is too strong to titrate as it is. So ten point zero centimetres cubed is diluted to one hundred centimetres cubed.",
          ops: [
            { clear: "Mama Kemi's vinegar" },
            { panel: 'titration', s: { sample: 'vinegar', sampleTag: 'vinegar', flaskV: 100, dilute: 1, dilTag: '10.0 cm³ → 100 cm³', dilFactor: '× 10.0', bar: 0, focus: null } },
            { camera: 'wide', focus: 'dilution' },
            { write: 'v1', tex: `10.0\\text{ cm}^3 \\to 100\\text{ cm}^3` }
          ]
        },
        {
          say: 'Ethanoic acid is a weak acid, so the indicator is phenolphthalein. At the equivalence point the liquid is slightly alkaline, about p H eight point seven.',
          ops: [
            { panel: 'titration', s: { step: 2, ind: 'pp', titrant: 'NaOH 0.100 mol dm⁻³' } },
            { camera: 'wide' },
            { write: 'v2', tex: `\\text{indicator: phenolphthalein}` }
          ]
        },
        {
          say: 'Twenty-five point zero of the diluted vinegar needs twenty point zero zero of nought point one zero zero sodium hydroxide. The ratio is one to one.',
          ops: [
            { panel: 'titration', s: { step: 3, titre: 20.00, reading: '20.00 cm³', end: 1 } },
            { camera: 'wide', focus: 'flask' },
            { write: 'v3', tex: `25.0\\text{ cm}^3 \\text{ needs } 20.00\\text{ cm}^3\\text{ NaOH}` },
            { write: 'v4', tex: `\\text{ratio } 1 : 1`, at: 3.0 }
          ]
        },
        {
          say: 'Step one, the diluted liquid. Nought point one zero zero times twenty point zero zero, over twenty-five point zero, is nought point zero eight zero zero moles per decimetre cubed.',
          ops: [
            { clear: 'Step 1 · Diluted liquid' },
            { camera: 'board' },
            { write: 'vc1', tex: `${C('C')} = \\dfrac{0.100 \\times 20.00}{25.0}` },
            { write: 'vc2', tex: `\\phantom{C} = \\dfrac{2.00}{25.0}`, at: 2.5 },
            { write: 'vc3', tex: `\\phantom{C} = ${C('0.0800\\text{ mol dm}^{-3}')}`, at: 4.5 }
          ]
        },
        {
          say: 'Step two. The dilution factor is one hundred over ten point zero, which is ten point zero.',
          ops: [
            { write: 'vc4', tex: `${F('F')} = \\dfrac{100}{10.0} = ${F('10.0')}` },
            { hl: ['F'] }
          ]
        },
        {
          say: 'Step three. The bottle is ten times stronger than what we titrated, so multiply back. Nought point zero eight zero zero times ten point zero is nought point eight zero zero.',
          ops: [
            { clear: 'Steps 3–4' },
            { write: 'vc5', tex: `${C('C')} = 0.0800 \\times 10.0` },
            { write: 'vc6', tex: `\\phantom{C} = ${C('0.800\\text{ mol dm}^{-3}')}`, at: 2.5 },
            { box: 'vc6' }
          ]
        },
        {
          say: 'Step four. In grams per decimetre cubed, nought point eight zero zero times sixty is forty-eight point zero. That is four point eight zero grams in every one hundred centimetres cubed.',
          ops: [
            { write: 'vc7', tex: `${RHO('\\rho')} = 0.800 \\times 60 = ${RHO('48.0\\text{ g dm}^{-3}')}` },
            { write: 'vc8', tex: `= 4.80\\text{ g per } 100\\text{ cm}^3`, at: 3.5 },
            { box: 'vc8' }
          ]
        },
        {
          say: 'Notice, the twenty-five point zero portion needed no factor here, because we worked with concentration. Only the dilution was undone, once.',
          ops: [
            { write: 'vc9', tex: `\\text{only dilution factor, once}`, note: 'one road only' }
          ]
        }
      ]
    },

    {
      title: 'What the 90.0 % means for the soap',
      cues: [
        {
          say: 'Back to Mama Sade. Only ninety point zero percent of what she weighs is sodium hydroxide, so she used less alkali than she thought. Some oil stayed unchanged, and the soap came out soft and greasy.',
          ops: [
            { clear: 'Back to the soap' },
            { panel: 'titration', s: { sample: 'sack', flaskV: 250, dilute: 0, bar: 1, pct: 90, barA: 'NaOH 90.0 %', barB: 'other 10.0 %', focus: null } },
            { camera: 'wide', focus: 'bar' },
            { write: 'b1', tex: `90.0\\%\\text{ NaOH} \\implies \\text{too little alkali}` },
            { write: 'b2', tex: `\\implies \\text{soft, greasy soap}`, at: 3.5 }
          ]
        },
        {
          say: 'So how much should Mama Sade weigh to get a true four point zero zero grams of sodium hydroxide? That is your job in Lesson six.',
          ops: [
            { camera: 'wide' },
            { write: 'b3', tex: `\\text{true } 4.00\\text{ g NaOH: weigh how much?}` },
            { write: 'b4', tex: `\\to \\text{Lesson 06}`, at: 2.5 }
          ]
        }
      ]
    },

    {
      title: 'Where marks are lost',
      cues: [
        {
          say: 'Mistake one. Forgetting to scale up. Using the twenty-five point zero portion as the flask gives nought point one eight zero grams, and only nine point zero zero percent.',
          ops: [
            { clear: 'Where marks are lost' },
            { panel: null },
            { write: 'e1', tex: `\\mathbf{\\times}\\ \\ n = 0.180 \\times 0.0250 \\to 9.00\\%` },
            { write: 'e2', tex: `\\checkmark\\ \\ 0.180 \\times 0.250 \\to 90.0\\%`, at: 3.5 }
          ]
        },
        {
          say: 'Mistake two. Scaling twice. Multiplying by ten after using the flask volume gives eighteen point zero grams from a two gram sample. Impossible.',
          ops: [
            { write: 'e3', tex: `\\mathbf{\\times}\\ \\ 1.80 \\times 10 = 18.0\\text{ g} > 2.00\\text{ g}` }
          ]
        },
        {
          say: 'Mistake three. The fraction upside down. Two point zero zero over one point eight zero gives one hundred and eleven percent. Purity can never pass one hundred.',
          ops: [
            { write: 'e4', tex: `\\mathbf{\\times}\\ \\ \\left(\\dfrac{2.00}{1.80}\\right) \\times 100 = 111\\%`, note: 'never > 100%' }
          ]
        },
        {
          say: 'Mistake four. Giving the impurity. The question asks for the purity, ninety point zero percent, not ten point zero.',
          ops: [
            { clear: 'Mistakes 4–5' },
            { write: 'e5', tex: `\\mathbf{\\times}\\ \\ 10.0\\%\\text{ (impurity)}` },
            { write: 'e6', tex: `\\checkmark\\ \\ 90.0\\%\\text{ (purity)}`, at: 2.0 }
          ]
        },
        {
          say: 'Mistake five. Dividing by the dilution factor. The bottle is stronger than the diluted liquid, so always multiply.',
          ops: [
            { write: 'e7', tex: `\\mathbf{\\times}\\ \\ 0.0800 \\div 10.0 = 0.00800` },
            { write: 'e8', tex: `\\checkmark\\ \\ 0.0800 \\times 10.0 = 0.800`, at: 2.5 }
          ]
        }
      ]
    },

    {
      title: 'The chain on one board',
      cues: [
        {
          say: 'Here is the whole chain. Find the concentration from the titre. Then scale to the whole flask, once, by C times the flask volume, or by the factor.',
          ops: [
            { clear: 'Summary' },
            { write: 'sm1', tex: `1 \\cdot C \\text{ from the titre}` },
            { write: 'sm2', tex: `2 \\cdot n = C \\times V_{\\text{flask}},\\text{ or } \\times F`, at: 3.0 }
          ]
        },
        {
          say: 'Change moles to mass with the molar mass. Then purity is mass found over mass weighed, times one hundred.',
          ops: [
            { write: 'sm3', tex: `3 \\cdot m = n \\times M` },
            { write: 'sm4', tex: `4 \\cdot p = \\dfrac{m_{\\text{found}}}{m_{\\text{weighed}}} \\times 100\\%`, at: 2.5 }
          ]
        },
        {
          say: 'For a mixture, find the other part by difference. For a diluted sample, multiply back by the dilution factor.',
          ops: [
            { write: 'sm5', tex: `\\text{mixture: by difference}` },
            { write: 'sm6', tex: `\\text{dilution: } \\times F`, at: 2.0 }
          ]
        }
      ]
    },

    {
      title: 'Your turn',
      cues: [
        {
          say: 'Your turn. One point five zero grams of impure sodium hydroxide is made up to two hundred and fifty centimetres cubed. A twenty-five point zero portion needs sixteen point five zero of nought point two zero zero acid.',
          ops: [
            { clear: 'Your turn' },
            { write: 'y1', tex: `1.50\\text{ g} \\to 250\\text{ cm}^3` },
            { write: 'y2', tex: `25.0\\text{ cm}^3 \\text{ needs } 16.50\\text{ cm}^3`, at: 3.0 },
            { write: 'y3', tex: `\\text{HCl: } 0.200\\text{ mol dm}^{-3}`, at: 6.0 }
          ]
        },
        {
          say: 'The other matter does not react with the acid. Find the percentage purity. Pause the video and try it now.',
          hold: 15,
          ops: [
            { write: 'y4', tex: `\\text{find } ${P('p')}` }
          ]
        },
        {
          say: 'Here is the solution. Nought point two zero zero times sixteen point five zero is three point three zero. Over twenty-five point zero, that is nought point one three two.',
          ops: [
            { clear: 'Solution' },
            { camera: 'board' },
            { write: 'ys1', tex: `${C('C_b')} = \\dfrac{0.200 \\times 16.50}{25.0}` },
            { write: 'ys2', tex: `\\phantom{C_b} = \\dfrac{3.30}{25.0}`, at: 2.5 },
            { write: 'ys3', tex: `\\phantom{C_b} = ${C('0.132\\text{ mol dm}^{-3}')}`, at: 4.5 }
          ]
        },
        {
          say: 'The whole flask holds nought point one three two times nought point two five zero, which is nought point zero three three zero moles. Times forty gives one point three two grams.',
          ops: [
            { clear: 'Solution (steps 2–4)' },
            { write: 'ys4', tex: `${N('n')} = 0.132 \\times 0.250` },
            { write: 'ys5', tex: `\\phantom{n} = ${N('0.0330\\text{ mol}')}`, at: 2.5 },
            { write: 'ys6', tex: `${M('m')} = 0.0330 \\times 40 = ${M('1.32\\text{ g}')}`, at: 5.0 }
          ]
        },
        {
          say: 'Purity: one point three two over one point five zero, times one hundred, is eighty-eight point zero percent. Now on to the Apply questions.',
          ops: [
            { write: 'ys7', tex: `${P('p')} = \\dfrac{1.32}{1.50} \\times 100` },
            { write: 'ys8', tex: `\\phantom{p} = ${P('88.0\\%')}`, at: 2.5 },
            { box: 'ys8' },
            { camera: 'wide', at: 3.5 }
          ]
        }
      ]
    }
  ]
};
