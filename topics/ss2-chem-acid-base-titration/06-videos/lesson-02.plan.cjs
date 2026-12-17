// Lesson 02 explainer plan: The Mole and Concentration — Making a Standard Solution
// Topic: ss2-chem-acid-base-titration
// Approved direction script: 06-videos/lesson-02-direction-script.md
// Kit: titration (plug-in, scenes mole, volumetric, dilute)
// Verification: node scripts/apply-video.mjs topics/ss2-chem-acid-base-titration --lesson lesson-02 --check-only

const k = (r, s) => `\\htmlClass{role-${r}}{${s}}`;
const m = s => k('m', s);
const M = s => k('M', s);
const n = s => k('n', s);
const V = s => k('V', s);
const C = s => k('C', s);
const rho = s => k('rho', s);
const T = s => `\\text{${s}}`;

module.exports = {
  meta: {
    title: 'The Mole and Concentration',
    subtitle: 'Lesson 02 · Making a standard solution',
    eq: 'n = m / M  ·  C = n / V  ·  ρ = C × M',
    subject: 'Chemistry',
    level: 'SS2 · WAEC / NECO / JAMB',
    next: '#apply',
    nextLabel: 'Continue to Apply →',
    roles: {
      m: { color: 'orange', name: 'mass of solute' },
      M: { color: 'purple', name: 'molar mass' },
      n: { color: 'gold', name: 'amount of substance' },
      V: { color: 'sky', name: 'volume' },
      C: { color: 'green', name: 'amount concentration' },
      rho: { color: 'pink', name: 'mass concentration' }
    },
    captionFixes: {}
  },

  checks: [
    // Chapter 2 · egg crate analogy & Avogadro constant
    ['egg crate 5 x 6 = 30 eggs', 5 * 6, 30],
    ['Avogadro particles in 1 mol', 6.02e23, 6.02e23],
    ['M(NaOH) = 23 + 16 + 1', 23 + 16 + 1, 40],
    ['particles in 0.100 mol NaOH', 0.100 * 6.02e23, 6.02e22, 1e16],

    // Chapter 2 & 3 · Worked Example 2 (NaOH solution)
    ['WE2 step 1 n = 4.00/40', 4.00 / 40, 0.100],
    ['unit conversion 250 cm³ in dm³', 250 / 1000, 0.250],
    ['WE2 step 2 C = 0.100/0.250', 0.100 / 0.250, 0.400],
    ['WE2 step 3 ρ = 0.400 * 40', 0.400 * 40, 16.0],
    ['WE2 step 3 check ρ = 4.00/0.250', 4.00 / 0.250, 16.0],

    // Chapter 4 · Worked Example 3 (converting units)
    ['WE3a ρ = 0.0800 * 40', 0.0800 * 40, 3.20],
    ['M(H₂SO₄) = 2*1 + 32 + 4*16', 2 * 1 + 32 + 4 * 16, 98],
    ['WE3b C = 4.90/98', 4.90 / 98, 0.0500],
    ['WE3b check 0.0500 * 98', 0.0500 * 98, 4.90],

    // Chapter 5 & 6 · Standard solution & Worked Example 1 (Na₂CO₃)
    ['M(Na₂CO₃) = 2*23 + 12 + 3*16', 2 * 23 + 12 + 3 * 16, 106],
    ['Bench Na₂CO₃ n = 5.30/106', 5.30 / 106, 0.0500],
    ['Bench Na₂CO₃ C = 0.0500/0.250', 0.0500 / 0.250, 0.200],
    ['WE1 step 1 V = 250/1000', 250 / 1000, 0.250],
    ['WE1 step 2 n = 0.200 * 0.250', 0.200 * 0.250, 0.0500],
    ['WE1 step 3 m = 0.0500 * 106', 0.0500 * 106, 5.30],
    ['WE1 check 5.30/106', 5.30 / 106, 0.0500],

    // Chapter 7 · Worked Example 4 (Dilution)
    ['dilution factor 250/25.0', 250 / 25.0, 10],
    ['WE4 C₂ numerator 0.400 * 25.0', 0.400 * 25.0, 10.0],
    ['WE4 C₂ = 10.0/250', 10.0 / 250, 0.0400],
    ['WE4 V₁ numerator 0.100 * 100', 0.100 * 100, 10.0],
    ['WE4 V₁ = 10.0/0.400', 10.0 / 0.400, 25.0],
    ['WE4 moles stock 0.400 * 0.0250', 0.400 * 0.0250, 0.0100],
    ['WE4 moles diluted 0.0400 * 0.250', 0.0400 * 0.250, 0.0100],

    // Chapter 8 · Common mistakes & overshoot
    ['Mistake 1 wrong value 0.100/250', 0.100 / 250, 0.000400],
    ['Mistake 1 right value 0.100/0.250', 0.100 / 0.250, 0.400],
    ['Mistake 2 wrong value 16.0 * 40', 16.0 * 40, 640],
    ['Mistake 2 right value 16.0/40', 16.0 / 40, 0.400],
    ['Overshoot total volume 250 + 2', 250 + 2, 252],
    ['Overshoot C = 0.0500/0.252', +(0.0500 / 0.252).toFixed(3), 0.198],
    ['Overshoot pct error', +((0.200 - 0.0500 / 0.252) / 0.200 * 100).toFixed(2), 0.79],

    // Chapter 10 · Your turn
    ['Your turn n = 6.00/40', 6.00 / 40, 0.150],
    ['Your turn V = 500/1000', 500 / 1000, 0.500],
    ['Your turn C = 0.150/0.500', 0.150 / 0.500, 0.300],
    ['Your turn ρ = 0.300 * 40', 0.300 * 40, 12.0],
    ['Your turn check ρ = 6.00/0.500', 6.00 / 0.500, 12.0]
  ],

  chapters: [
    {
      title: 'How strong is a handful?',
      cues: [
        {
          say: 'At Bodija, Mama Sade pours caustic soda pellets into her jerrycan. A handful for a small bucket, two handfuls for a big one. That is how her mother did it.',
          ops: [
            { clear: 'How strong is a handful?' },
            { panel: 'titration', s: { scene: 'volumetric', solid: 'naoh', step: 0, labels: 0 }, fresh: 1 },
            { write: 'h1', tex: T('Mama Sade: 1 handful = ?') }
          ]
        },
        {
          say: 'Tobi asks the real question. Mama, how strong is a handful? Your soap is different every week.',
          ops: [
            { write: 'h2', tex: T('soap different every week') }
          ]
        },
        {
          say: 'In the school lab, Mr Ayo answers. To a chemist, strong is a number: how many moles in each decimetre cubed. And Uche says, then just pour to the line! But a jerrycan has no line.',
          ops: [
            { write: 'h3', tex: T('strength = moles per dm³') },
            { write: 'h4', tex: `${T('jerrycan: no line')}\\ \\times`, at: 6 },
            { camera: 'wide', focus: 'flask' }
          ]
        },
        {
          say: 'A quick note. The masses in this video are a teaching model for our story, not measurements from Mama Sade\'s yard.',
          ops: [
            { write: 'h5', tex: T('story numbers = model') }
          ]
        },
        {
          say: 'By the end of this video, you will use n equals m over M, find a concentration in moles per decimetre cubed and in grams per decimetre cubed, describe how to make a standard solution, and dilute one.',
          ops: [
            { clear: 'By the end of this video' },
            { camera: 'wide' },
            { write: 'o1', tex: `\\square\\ \\ ${n('n')} = \\dfrac{${m('m')}}{${M('M')}}` },
            { write: 'o2', tex: `\\square\\ \\ ${C('C')} = \\dfrac{${n('n')}}{${V('V')}},\\ \\ ${rho('\\rho')} = ${C('C')} \\times ${M('M')}`, at: 3 },
            { write: 'o3', tex: `\\square\\ \\ ${T('make a standard solution')}`, at: 6 },
            { write: 'o4', tex: `\\square\\ \\ ${T('dilute: ')}C_1 V_1 = C_2 V_2`, at: 8 }
          ]
        }
      ]
    },

    {
      title: 'The mole, a counting unit',
      cues: [
        {
          say: 'At the market, nobody counts eggs one by one. You buy a crate, and everybody knows a crate is thirty eggs. A crate is a counting unit.',
          ops: [
            { clear: 'The mole' },
            { panel: 'titration', s: { scene: 'mole', eggs: 1, tagL: '1 crate = 30 eggs', heap: 0, solid: 'naoh', labels: 1 }, fresh: 1 },
            { camera: 'wide', focus: 'crate' }
          ]
        },
        {
          say: 'Chemists count particles the same way. One mole is six point zero two times ten to the power twenty-three particles, of anything.',
          ops: [
            { panel: 'titration', s: { tagR: '1 mol = 6.02 × 10²³' } },
            { write: 'm_def', tex: `1\\text{ mol} = 6.02 \\times 10^{23}\\text{ particles}` }
          ]
        },
        {
          say: 'Particles are far too small to count, so we weigh them. The mass of one mole is the molar mass, M. For sodium hydroxide, twenty-three plus sixteen plus one gives forty grams per mole.',
          ops: [
            { panel: 'titration', s: { solid: 'naoh', heap: 1, lcd: '40.00 g' } },
            { camera: 'wide', focus: 'moleBalance' },
            { write: 'm_mm1', tex: `${M('M')}(\\text{NaOH}) = 23 + 16 + 1` },
            { write: 'm_mm2', tex: `\\phantom{M} = ${M('40' + T(' g mol') + '^{-1}')}`, at: 5 }
          ]
        },
        {
          say: 'So the number of moles is the mass divided by the molar mass. n equals m over M.',
          ops: [
            { clear: 'Moles from mass' },
            { camera: 'wide' },
            { write: 'n_eq', tex: `${n('n')} = \\dfrac{${m('m')}}{${M('M')}}` },
            { box: 'n_eq' }
          ]
        },
        {
          say: 'Mr Ayo\'s balance reads four point zero zero grams. Four point zero zero over forty is zero point one zero zero moles.',
          ops: [
            { panel: 'titration', s: { heap: 0.4, lcd: '4.00 g', tagR: '0.100 mol = 4.00 g' } },
            { camera: 'wide', focus: 'moleBalance' },
            { write: 'n_calc', tex: `${n('n')} = \\dfrac{${m('4.00')}}{${M('40')}}` },
            { write: 'n_calcb', tex: `\\phantom{n} = ${n('0.100' + T(' mol'))}`, at: 4 },
            { box: 'n_calcb' }
          ]
        },
        {
          say: 'Look inside the heap. Zero point one zero zero moles is six point zero two times ten to the power twenty-two particles. The balance has counted them for us.',
          ops: [
            { panel: 'titration', s: { zoomIn: 1, zoomLabel: '6.02 × 10²² particles' } },
            { camera: 'kit', focus: 'bubble', drift: 0.5 }
          ]
        }
      ]
    },

    {
      title: 'Moles in every decimetre cubed',
      cues: [
        {
          say: 'Strength is not the moles alone. The same zero point one zero zero moles in a bucket or in a cup gives two very different solutions. What matters is the volume.',
          ops: [
            { clear: 'Concentration' },
            { camera: 'wide' },
            { write: 'conc_con', tex: `${T('same ')}${n('n')}${T(', bigger ')}${V('V')} \\to ${T('weaker')}` }
          ]
        },
        {
          say: 'Concentration, C, is the number of moles in each decimetre cubed of solution. C equals n over V, with V in decimetres cubed.',
          ops: [
            { write: 'c_eq', tex: `${C('C')} = \\dfrac{${n('n')}}{${V('V')}}` },
            { box: 'c_eq' },
            { write: 'c_unit', tex: `${T('unit: ')}${T('mol dm')}^{-3}`, note: 'V in dm³', at: 5 }
          ]
        },
        {
          say: 'Our flask holds two hundred and fifty centimetres cubed. One decimetre cubed is one thousand centimetres cubed, so divide by one thousand. That gives zero point two five zero decimetres cubed.',
          ops: [
            { clear: 'Volume in dm³' },
            { panel: 'titration', s: { scene: 'volumetric', step: 8, labels: 1, solid: 'naoh', focus: null }, fresh: 1 },
            { camera: 'wide', focus: 'flask' },
            { write: 'v_conv', tex: `1\\text{ dm}^3 = 1000\\text{ cm}^3` },
            { write: 'v_calc', tex: `${V('V')} = \\dfrac{250}{1000}`, at: 4 },
            { write: 'v_calcb', tex: `\\phantom{V} = ${V('0.250' + T(' dm') + '^3')}`, at: 6 }
          ]
        },
        {
          say: 'Now divide. Zero point one zero zero over zero point two five zero is zero point four zero zero moles per decimetre cubed.',
          ops: [
            { write: 'c_calc', tex: `${C('C')} = \\dfrac{${n('0.100')}}{${V('0.250')}}` },
            { write: 'c_calcb', tex: `\\phantom{C} = ${C('0.400' + T(' mol dm') + '^{-3}')}`, at: 4 },
            { box: 'c_calcb' }
          ]
        },
        {
          say: 'So four point zero zero grams of pure sodium hydroxide, made up to two hundred and fifty centimetres cubed, is zero point four zero zero moles per decimetre cubed. Strong is now a number.',
          ops: [
            { panel: 'titration', s: { readout: 1, readoutN: 'n = 0.100 mol', readoutC: 'C = 0.400 mol dm⁻³' } },
            { camera: 'wide', focus: 'flask' }
          ]
        }
      ]
    },

    {
      title: 'Two units, one solution',
      cues: [
        {
          say: 'Examiners also ask for the mass concentration, rho. That is grams in each decimetre cubed. Moles times molar mass gives grams, so rho equals C times M.',
          ops: [
            { clear: 'Mass concentration' },
            { panel: null },
            { camera: 'wide' },
            { write: 'rho_eq', tex: `${rho('\\rho')} = ${C('C')} \\times ${M('M')}` },
            { box: 'rho_eq' },
            { write: 'rho_un', tex: `${T('unit: ')}${T('g dm')}^{-3}`, at: 5 }
          ]
        },
        {
          say: 'For our solution, zero point four zero zero times forty is sixteen point zero grams per decimetre cubed.',
          ops: [
            { write: 'rho_calc', tex: `${rho('\\rho')} = ${C('0.400')} \\times ${M('40')}` },
            { write: 'rho_calcb', tex: `\\phantom{\\rho} = ${rho('16.0' + T(' g dm') + '^{-3}')}`, at: 4 },
            { box: 'rho_calcb' }
          ]
        },
        {
          say: 'Check it another way. Four point zero zero grams in zero point two five zero decimetres cubed is also sixteen point zero. Same solution, two numbers, linked by M.',
          ops: [
            { write: 'rho_alt', tex: `\\dfrac{4.00}{0.250} = 16.0\\text{ g dm}^{-3}\\ \\checkmark`, note: 'm ÷ V' }
          ]
        },
        {
          say: 'Going from moles to grams, multiply by M. Mama Sade\'s jerrycan liquid is zero point zero eight zero zero moles per decimetre cubed. Times forty gives three point two zero grams per decimetre cubed.',
          ops: [
            { clear: 'Converting' },
            { camera: 'board' },
            { write: 'c_m1', tex: `\\text{mol dm}^{-3} \\times ${M('M')} \\to \\text{g dm}^{-3}` },
            { write: 'c_m2', tex: `${rho('\\rho')} = ${C('0.0800')} \\times ${M('40')}`, at: 4 },
            { write: 'c_m2b', tex: `\\phantom{\\rho} = ${rho('3.20' + T(' g dm') + '^{-3}')}`, at: 7 }
          ]
        },
        {
          say: 'Going from grams to moles, divide by M. Sulfuric acid at four point nine zero grams per decimetre cubed, with M ninety-eight, is zero point zero five zero zero moles per decimetre cubed.',
          ops: [
            { clear: 'Grams to moles' },
            { write: 'g_m1', tex: `\\text{g dm}^{-3} \\div ${M('M')} \\to \\text{mol dm}^{-3}` },
            { write: 'g_m2', tex: `${C('C')} = \\dfrac{4.90}{${M('98')}}`, at: 4 },
            { write: 'g_m2b', tex: `\\phantom{C} = ${C('0.0500' + T(' mol dm') + '^{-3}')}`, at: 7 }
          ]
        },
        {
          say: 'Check by going back. Zero point zero five zero zero times ninety-eight gives four point nine zero again. It works.',
          ops: [
            { camera: 'wide' },
            { write: 'g_chk', tex: `0.0500 \\times 98 = 4.90\\ \\checkmark` }
          ]
        }
      ]
    },

    {
      title: 'Making a standard solution',
      cues: [
        {
          say: 'A standard solution is one whose concentration is known accurately. To make one, we need an exact mass and an exact volume.',
          ops: [
            { clear: 'Standard solution' },
            { panel: 'titration', s: { scene: 'volumetric', solid: 'naoh', step: 1, mass: '4.00 g', labels: 1, focus: null }, fresh: 1 },
            { camera: 'wide' },
            { write: 'std_def', tex: `${T('exact mass')} + ${T('exact volume')}` }
          ]
        },
        {
          say: 'First, the right solid. Leave sodium hydroxide pellets in the air and they soak up water and carbon dioxide. Watch the balance creep up. The mass you weigh is not all sodium hydroxide.',
          ops: [
            { panel: 'titration', s: { step: 2, creep: 1, creepTo: '4.06 g' } },
            { camera: 'wide', focus: 'balance' },
            { write: 'naoh_flt', tex: `${T('NaOH pellets: take in H')}_2${T('O, CO')}_2\\ \\times` }
          ]
        },
        {
          say: 'So Mr Ayo uses dried anhydrous sodium carbonate, soda ash, from a stoppered bottle. It barely takes up water, so the mass weighed is the true mass. Not washing soda, whose crystals hold water.',
          ops: [
            { panel: 'titration', s: { creep: 0, solid: 'na2co3', step: 1, mass: '5.30 g' } },
            { write: 'na2co3_ok', tex: `${T('anhydrous Na')}_2${T('CO')}_3\\ \\checkmark`, note: 'primary standard' }
          ]
        },
        {
          say: 'Put the boat on the balance and tare it to zero. Weigh five point three zero grams. Tip it into a beaker and dissolve it in a little distilled water.',
          ops: [
            { panel: 'titration', s: { step: 2 } },
            { camera: 'wide', focus: 'balance' },
            { write: 'prep_s1', tex: `${T('tare, weigh ')}${m('5.30' + T(' g'))}`, note: 'protects mass' },
            { panel: 'titration', s: { step: 3, focus: 'beaker' }, at: 5 }
          ]
        },
        {
          say: 'Pour it through a funnel into the two hundred and fifty centimetres cubed flask. Rinse the boat, the beaker, the rod and the funnel into the flask, so no solid is left behind.',
          ops: [
            { panel: 'titration', s: { step: 4 } },
            { camera: 'wide', focus: 'funnel' },
            { write: 'prep_s2', tex: T('rinse everything in'), note: 'protects mass' },
            { panel: 'titration', s: { step: 5, rinse: 1 }, at: 4 }
          ]
        },
        {
          say: 'If the solution is warm, let it cool first. Warm liquid takes more room, so it would fall below the mark on cooling. And notice: we make the solution up to the mark. We never dissolve the solid in two hundred and fifty of water.',
          ops: [
            { panel: 'titration', s: { warm: 1 } },
            { write: 'prep_s3', tex: T('cool first'), note: 'protects volume' },
            { panel: 'titration', s: { warm: 0 }, at: 3 },
            { write: 'prep_s4', tex: `${T('made up to ')}${V('250' + T(' cm') + '^3')}`, at: 4 }
          ]
        },
        {
          say: 'Add water until the level is about a centimetre below the mark. Then use a dropper, one drop at a time, until the bottom of the meniscus sits on the mark.',
          ops: [
            { panel: 'titration', s: { step: 6 } },
            { camera: 'wide', focus: 'neck' },
            { write: 'prep_s5', tex: T('dropper for the last drops') },
            { panel: 'titration', s: { step: 7 }, at: 4 }
          ]
        },
        {
          say: 'Read it with your eye level with the mark. From above or below, the mark seems to move.',
          ops: [
            { panel: 'titration', s: { meniscus: 1, eye: 1 } },
            { camera: 'wide', focus: 'meniscus' },
            { write: 'prep_s6', tex: T('bottom of meniscus, eye level'), note: 'protects volume' },
            { panel: 'titration', s: { eye: 0 }, at: 2.5 }
          ]
        },
        {
          say: 'Finally, stopper the flask and turn it upside down about ten times, so the solution is the same all through.',
          ops: [
            { panel: 'titration', s: { meniscus: 0, step: 8 } },
            { camera: 'kit', focus: 'flask', drift: 0.5 }
          ]
        },
        {
          say: 'Five point three zero grams over one hundred and six is zero point zero five zero zero moles. Over zero point two five zero decimetres cubed, that is zero point two zero zero moles per decimetre cubed.',
          ops: [
            { camera: 'wide' },
            { panel: 'titration', s: { readout: 1, readoutN: 'n = 0.0500 mol', readoutC: 'C = 0.200 mol dm⁻³' } },
            { write: 'std_n', tex: `${n('n')} = \\dfrac{${m('5.30')}}{${M('106')}} = ${n('0.0500' + T(' mol'))}` },
            { write: 'std_c', tex: `${C('C')} = \\dfrac{${n('0.0500')}}{${V('0.250')}}`, at: 4 },
            { write: 'std_cb', tex: `\\phantom{C} = ${C('0.200' + T(' mol dm') + '^{-3}')}`, at: 7 },
            { box: 'std_cb' }
          ]
        }
      ]
    },

    {
      title: 'Worked example: how much to weigh?',
      cues: [
        {
          say: 'Worked example. What mass of anhydrous sodium carbonate, M one hundred and six, makes two hundred and fifty centimetres cubed of zero point two zero zero moles per decimetre cubed solution?',
          ops: [
            { clear: 'Example: mass to weigh' },
            { panel: null },
            { camera: 'board' },
            { write: 'ex1_m', tex: `${M('M')} = 106\\text{ g mol}^{-1}`, note: 'model' },
            { write: 'ex1_giv', tex: `${V('V')} = 250\\text{ cm}^3,\\ \\ ${C('C')} = 0.200`, at: 4 },
            { write: 'ex1_ask', tex: `${m('m')} = {?}`, at: 7 }
          ]
        },
        {
          say: 'Step one. Volume in decimetres cubed. Two hundred and fifty over one thousand is zero point two five zero.',
          ops: [
            { hl: ['V'] },
            { write: 'ex1_v', tex: `${V('V')} = \\dfrac{250}{1000} = ${V('0.250' + T(' dm') + '^3')}` }
          ]
        },
        {
          say: 'Step two. Moles. n equals C times V. Zero point two zero zero times zero point two five zero is zero point zero five zero zero moles.',
          ops: [
            { hl: ['n'] },
            { write: 'ex1_n', tex: `${n('n')} = ${C('C')} \\times ${V('V')} = 0.200 \\times 0.250` },
            { write: 'ex1_nb', tex: `\\phantom{n} = ${n('0.0500' + T(' mol'))}`, at: 5 }
          ]
        },
        {
          say: 'Step three. Mass. m equals n times M. Zero point zero five zero zero times one hundred and six is five point three zero grams.',
          ops: [
            { hl: ['m'] },
            { write: 'ex1_ans', tex: `${m('m')} = ${n('n')} \\times ${M('M')} = 0.0500 \\times 106` },
            { write: 'ex1_ansb', tex: `\\phantom{m} = ${m('5.30' + T(' g'))}`, at: 5 },
            { box: 'ex1_ansb' }
          ]
        },
        {
          say: 'That is exactly what Mr Ayo weighed. Check: five point three zero over one hundred and six gives zero point zero five zero zero moles again.',
          ops: [
            { camera: 'wide' },
            { write: 'ex1_chk', tex: `\\dfrac{5.30}{106} = 0.0500\\text{ mol}\\ \\checkmark` }
          ]
        }
      ]
    },

    {
      title: 'Dilution keeps the moles',
      cues: [
        {
          say: 'Sometimes a solution is too strong. We dilute it. A pipette takes twenty-five point zero centimetres cubed of our zero point four zero zero solution into a clean two hundred and fifty centimetres cubed flask.',
          ops: [
            { clear: 'Dilution' },
            { panel: 'titration', s: { scene: 'dilute', stage: 1, labelL: '0.400 mol dm⁻³', vol: '25.0 cm³ → 250 cm³', labels: 1, focus: null }, fresh: 1 },
            { camera: 'wide', focus: 'pipette' },
            { write: 'dil1', tex: `25.0\\text{ cm}^3 \\to 250\\text{ cm}^3` }
          ]
        },
        {
          say: 'Water to the mark, stopper, invert. Watch the particles. There are just as many as before, but they now fill ten times the volume.',
          ops: [
            { panel: 'titration', s: { stage: 2, total: 1 } },
            { camera: 'kit', focus: 'flask', drift: 0.5 }
          ]
        },
        {
          say: 'Count them in one centimetre cubed. Ten in the stock, one in the new flask. Ten times fewer per centimetre cubed, but the total has not changed.',
          ops: [
            { panel: 'titration', s: { stage: 3, perLeft: '10 per cm³', perRight: '1 per cm³' } },
            { camera: 'wide', focus: 'windows' },
            { write: 'dil2', tex: T('moles unchanged') },
            { write: 'dil3', tex: `${T('volume')} \\times 10 \\to ${C('C')} \\div 10`, at: 4 }
          ]
        },
        {
          say: 'Because the moles do not change, C one V one equals C two V two. Here both volumes can stay in centimetres cubed, because they are on both sides.',
          ops: [
            { clear: 'C₁V₁ = C₂V₂' },
            { camera: 'board' },
            { write: 'dil_eq', tex: `C_1 V_1 = C_2 V_2` },
            { box: 'dil_eq' },
            { write: 'dil_note', tex: T('same units both sides'), note: 'same units both sides', at: 4 }
          ]
        },
        {
          say: 'So C two equals zero point four zero zero times twenty-five point zero, over two hundred and fifty. That is ten point zero over two hundred and fifty, which is zero point zero four zero zero moles per decimetre cubed.',
          ops: [
            { hl: ['C'] },
            { write: 'dil_c2', tex: `${C('C_2')} = \\dfrac{0.400 \\times 25.0}{250}` },
            { write: 'dil_c2b', tex: `\\phantom{C_2} = \\dfrac{10.0}{250}`, at: 5 },
            { write: 'dil_c2c', tex: `\\phantom{C_2} = ${C('0.0400' + T(' mol dm') + '^{-3}')}`, at: 8 },
            { box: 'dil_c2c' }
          ]
        },
        {
          say: 'Turn it round. To make one hundred centimetres cubed of zero point one zero zero, you need zero point one zero zero times one hundred, over zero point four zero zero. That is twenty-five point zero centimetres cubed of stock.',
          ops: [
            { clear: 'How much stock?' },
            { write: 'dil_v1', tex: `${V('V_1')} = \\dfrac{0.100 \\times 100}{0.400}` },
            { write: 'dil_v1b', tex: `\\phantom{V_1} = \\dfrac{10.0}{0.400}`, at: 5 },
            { write: 'dil_v1c', tex: `\\phantom{V_1} = ${V('25.0' + T(' cm') + '^3')}`, at: 8 },
            { box: 'dil_v1c' }
          ]
        },
        {
          say: 'Check the moles. Zero point four zero zero times zero point zero two five zero is zero point zero one zero zero moles. And zero point zero four zero zero times zero point two five zero is the same. It works.',
          ops: [
            { clear: 'Check: moles' },
            { write: 'dil_chk1', tex: `0.400 \\times 0.0250 = 0.0100\\text{ mol}` },
            { write: 'dil_chk2', tex: `0.0400 \\times 0.250 = 0.0100\\text{ mol}\\ \\checkmark`, at: 4 }
          ]
        }
      ]
    },

    {
      title: 'Mistakes that cost marks',
      cues: [
        {
          say: 'Mistake one. Dividing by two hundred and fifty instead of zero point two five zero. The answer comes out a thousand times too small. Change centimetres cubed to decimetres cubed first.',
          ops: [
            { clear: 'Common mistakes' },
            { panel: null },
            { camera: 'wide' },
            { write: 'mis1_w', tex: `\\times\\ \\dfrac{0.100}{250} = 0.000400` },
            { write: 'mis1_r', tex: `\\checkmark\\ \\dfrac{0.100}{0.250} = 0.400`, at: 5 }
          ]
        },
        {
          say: 'Mistake two. Going the wrong way between units. From grams per decimetre cubed to moles per decimetre cubed, you divide by M. Never multiply.',
          ops: [
            { write: 'mis2_w', tex: `\\times\\ 16.0 \\times 40 = 640` },
            { write: 'mis2_r', tex: `\\checkmark\\ \\dfrac{16.0}{40} = ${C('0.400' + T(' mol dm') + '^{-3}')}`, at: 5 }
          ]
        },
        {
          say: 'Mistake three. Writing that the solid was dissolved in two hundred and fifty centimetres cubed of water. It was made up to two hundred and fifty centimetres cubed of solution.',
          ops: [
            { clear: 'Preparation mistakes' },
            { write: 'mis3_w', tex: `${T('✗ dissolved in 250 cm')}^3\\text{ water}` },
            { write: 'mis3_r', tex: `${T('✓ made up to 250 cm')}^3`, at: 4 }
          ]
        },
        {
          say: 'Mistake four. Overshooting the mark. Two centimetres cubed too much spreads the same moles through two hundred and fifty-two, so the solution is about zero point eight percent too dilute.',
          ops: [
            { panel: 'titration', s: { scene: 'volumetric', solid: 'na2co3', step: 7, level: 2, tagFault: 'above the mark', labels: 1, focus: null }, fresh: 1 },
            { camera: 'wide', focus: 'neck' },
            { write: 'mis4_c', tex: `\\dfrac{0.0500}{0.252} = 0.198\\text{ mol dm}^{-3}` },
            { write: 'mis4_p', tex: T('too low, about 0.8\\%'), at: 5 }
          ]
        },
        {
          say: 'And an unrinsed boat leaves solid behind. Fewer moles reach the flask, so that solution is too dilute as well. Pour it away and start again.',
          ops: [
            { panel: 'titration', s: { level: 0, residue: 1 } },
            { camera: 'wide', focus: 'boat' },
            { write: 'mis5_b', tex: `${T('solid left')} \\to ${C('C')}${T(' too low')}` }
          ]
        }
      ]
    },

    {
      title: 'Summary',
      cues: [
        {
          say: 'To sum up. n equals m over M. C equals n over V, with V in decimetres cubed. Rho equals C times M.',
          ops: [
            { clear: 'Summary' },
            { panel: null },
            { camera: 'wide' },
            { write: 'sum1', tex: `${n('n')} = \\dfrac{${m('m')}}{${M('M')}}` },
            { write: 'sum2', tex: `${C('C')} = \\dfrac{${n('n')}}{${V('V')}}`, note: 'V in dm³', at: 3 },
            { write: 'sum3', tex: `${rho('\\rho')} = ${C('C')} \\times ${M('M')}`, at: 6 }
          ]
        },
        {
          say: 'Weigh exactly, rinse everything in, cool, fill to the mark at eye level, and mix. On dilution the moles stay the same, so C one V one equals C two V two. A handful is not a strength. A number is.',
          ops: [
            { write: 'sum4', tex: `C_1 V_1 = C_2 V_2` },
            { box: 'sum4' },
            { write: 'sum5', tex: T('weigh, rinse, cool, mark, mix'), at: 4 }
          ]
        }
      ]
    },

    {
      title: 'Your turn',
      cues: [
        {
          say: 'Your turn. Six point zero zero grams of pure sodium hydroxide is made up to five hundred centimetres cubed. Find its concentration in moles per decimetre cubed and in grams per decimetre cubed.',
          ops: [
            { clear: 'Your turn' },
            { camera: 'wide' },
            { write: 'yt1', tex: `${m('m')} = 6.00\\text{ g NaOH}` },
            { write: 'yt2', tex: `${V('V')} = 500\\text{ cm}^3,\\ \\ ${M('M')} = 40`, at: 4 },
            { write: 'yt3', tex: `${C('C')} = {?},\\ \\ ${rho('\\rho')} = {?}`, at: 7 }
          ]
        },
        {
          say: 'Pause and try it now.',
          hold: 15
        },
        {
          say: 'Step one. n equals six point zero zero over forty, zero point one five zero moles. Five hundred over one thousand is zero point five zero zero decimetres cubed.',
          ops: [
            { clear: 'Solution' },
            { camera: 'board' },
            { write: 'yt_sol1', tex: `${n('n')} = \\dfrac{6.00}{40} = ${n('0.150' + T(' mol'))}` },
            { write: 'yt_sol2', tex: `${V('V')} = \\dfrac{500}{1000} = ${V('0.500' + T(' dm') + '^3')}`, at: 4 }
          ]
        },
        {
          say: 'Step two. C equals zero point one five zero over zero point five zero zero, which is zero point three zero zero moles per decimetre cubed.',
          ops: [
            { write: 'yt_sol3', tex: `${C('C')} = \\dfrac{0.150}{0.500}` },
            { write: 'yt_sol3b', tex: `\\phantom{C} = ${C('0.300' + T(' mol dm') + '^{-3}')}`, at: 4 },
            { box: 'yt_sol3b' }
          ]
        },
        {
          say: 'Step three. Rho equals zero point three zero zero times forty, twelve point zero grams per decimetre cubed. Check: six point zero zero over zero point five zero zero is twelve point zero too. Well done.',
          ops: [
            { camera: 'wide' },
            { write: 'yt_sol4', tex: `${rho('\\rho')} = 0.300 \\times 40 = ${rho('12.0' + T(' g dm') + '^{-3}')}` },
            { box: 'yt_sol4' },
            { write: 'yt_sol5', tex: `\\dfrac{6.00}{0.500} = 12.0\\ \\checkmark`, at: 6 }
          ]
        }
      ]
    }
  ]
};
