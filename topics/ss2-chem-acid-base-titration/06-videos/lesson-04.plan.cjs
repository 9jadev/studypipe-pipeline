// Plan: Lesson 04 · Titration Calculations I: Concentration from a Titre
// Human-approved direction script: topics/ss2-chem-acid-base-titration/06-videos/lesson-04-direction-script.md
// Kit: titration (plug-in, scenes: titre, ratio)
const k = (r, s) => `\\htmlClass{role-${r}}{${s}}`;
const acid = s => k('acid', s);
const base = s => k('base', s);
const ratio = s => k('ratio', s);
const rho = s => k('rho', s);

module.exports = {
  meta: {
    title: 'Titration Calculations I: Concentration from a Titre',
    subtitle: 'Lesson 04 · How a 20.00 cm³ titre becomes the strength of the jerrycan',
    eq: '(CₐVₐ) / (CᵦVᵦ) = nₐ / nᵦ',
    subject: 'Chemistry',
    level: 'SS2 · WAEC / NECO / JAMB',
    next: '#apply',
    nextLabel: 'Continue to Apply →',
    roles: {
      acid: { color: 'red', name: 'acid and its quantities' },
      base: { color: 'blue', name: 'base and its quantities' },
      ratio: { color: 'amber', name: 'mole ratio' },
      rho: { color: 'pink', name: 'mass concentration' },
    },
    captionFixes: {
      'C A V A': 'CₐVₐ',
      'C B V B': 'C_bV_b',
      'C A': 'Cₐ',
      'C B': 'C_b',
      'V A': 'Vₐ',
      'V B': 'V_b',
      'n A': 'nₐ',
      'n B': 'n_b',
      'Rho': 'ρ',
      'rho': 'ρ',
    },
  },
  checks: [
    // Standard school molar masses (H 1, C 12, O 16, Na 23, S 32, Cl 35.5)
    ['M(NaOH)', 23 + 16 + 1, 40],
    ['M(HCl)', 1 + 35.5, 36.5],
    ['M(Na2CO3)', 2 * 23 + 12 + 3 * 16, 106],
    ['M(H2SO4)', 2 * 1 + 32 + 4 * 16, 98],

    // Chapter 1: titre volume from burette
    ['titre from burette', 20.00 - 0.00, 20.00],

    // Chapter 3: WE1 jerrycan by moles
    ['WE1 n(HCl) product', 0.100 * 20.00, 2.00],
    ['WE1 n(HCl)', (0.100 * 20.00) / 1000, 0.00200],
    ['WE1 n(NaOH) (1 : 1 ratio)', 0.00200 * 1, 0.00200],
    ['WE1 V(flask) in dm3', 25.0 / 1000, 0.0250],
    ['WE1 C_b by moles', 0.00200 / 0.0250, 0.0800],

    // Chapter 4: WE1 jerrycan by formula
    ['WE1 C_b by formula', (0.100 * 20.00) / 25.0, 0.0800],

    // Chapter 6: WE2 soda ash (2 : 1)
    ['WE2 C_a * V_a', 0.100 * 22.50, 2.250],
    ['WE2 2 * V_b', 2 * 25.0, 50.0],
    ['WE2 C_b by formula', 2.250 / 50.0, 0.0450],
    ['WE2 n(HCl)', 2.250 / 1000, 0.00225],
    ['WE2 n(Na2CO3) (2 : 1 ratio)', 0.00225 / 2, 0.001125],
    ['WE2 C_b by moles', 0.001125 / 0.0250, 0.0450],

    // Chapter 7: mass concentration rho = C * M
    ['WE1 rho(NaOH)', 0.0800 * 40, 3.20],
    ['WE2 rho(Na2CO3)', 0.0450 * 106, 4.77],

    // Chapter 8: WE3 sulfuric acid (1 : 2)
    ['WE3 C_b * V_b', 0.100 * 30.00, 3.00],
    ['WE3 2 * V_a', 2 * 25.0, 50.0],
    ['WE3 C_a by formula', 3.00 / 50.0, 0.0600],
    ['WE3 rho(H2SO4)', 0.0600 * 98, 5.88],
    ['WE3 wrong formula (missing 2)', 3.00 / 25.0, 0.120],

    // Chapter 9: WE4 running chain backwards & leftover
    ['WE4 top line 2 * C_b * V_b', 2 * 0.0450 * 25.0, 2.25],
    ['WE4 V_a needed', 2.25 / 0.100, 22.5],
    ['leftover acid particles', 6 - 4, 2],

    // Chapter 10: common mistakes
    ['mistake swapped volumes', (0.100 * 25.0) / 20.00, 0.125],
    ['mistake wrong M for jerrycan', 0.0800 * 36.5, 2.92],

    // Chapter 11: your turn (fresh numbers)
    ['your turn C_b * V_b', 0.100 * 23.00, 2.300],
    ['your turn 2 * V_a', 2 * 25.0, 50.0],
    ['your turn C_a', 2.300 / 50.0, 0.0460],
    ['your turn rho exact', 0.0460 * 98, 4.508],
    { name: 'your turn rho approx', approx: [[0.0460 * 98, 4.51, 2]] },
    ['your turn trap (missing 2)', 2.300 / 25.0, 0.0920],

    // Clue / hook close & story model target
    ['hook close dilution factor', 0.400 / 0.0800, 5],
    ['Mama Sade target C', (4.00 / 40) / 0.250, 0.400],

    // Ratio particle stoichiometry tests
    { name: 'ratio counts 1:1', test: () => 4 === 4 },
    { name: 'ratio counts 1:2', test: () => 2 * 2 === 4 },
    { name: 'ratio counts 2:1', test: () => 4 === 2 * 2 },
    { name: 'ratio counts leftover', test: () => 6 - 4 === 2 },
  ],
  chapters: [
    {
      title: 'Twenty is a volume, not a strength',
      cues: [
        {
          say: 'Tobi has her titre. Twenty point zero zero centimetres cubed of acid emptied the burette into the jerrycan liquid. Is that the strength of the jerrycan?',
          ops: [
            { clear: 'What does 20.00 tell us?' },
            {
              panel: 'titration',
              s: {
                scene: 'titre',
                initial: 0,
                final: 20,
                flow: 1,
                indicator: 'mo',
                endpoint: 1,
                aliquot: '25.0 cm³',
                strength: '?',
                acidConc: '0.100 mol dm⁻³',
                bracket: 0,
                labels: 1,
              },
              fresh: 1,
            },
          ],
        },
        {
          say: 'Uche says yes. It is twenty, so the liquid must be twenty something strong.',
          ops: [
            { write: 'uche', tex: '\\text{Uche: "20 = strength" ?}' },
          ],
        },
        {
          say: 'Look at the burette. Twenty point zero zero is how much acid ran out. It is a volume, not a strength. These story numbers are a teaching model.',
          ops: [
            { panel: 'titration', s: { bracket: 1, titreLabel: '20.00 cm³' } },
            { camera: 'wide', focus: 'burette' },
            { write: 'vol', tex: `${acid('20.00\\text{ cm}^3')} = \\text{volume}`, note: 'not strength' },
          ],
        },
        {
          say: 'To find a strength, we need three more things: how strong the acid was, how much jerrycan liquid sat in the flask, and the equation.',
          ops: [
            { camera: 'wide', focus: 'flask' },
            { write: 'c_acid', tex: `+ \\; ${acid('0.100\\text{ mol dm}^{-3}')}\\text{ acid}` },
            { write: 'v_flask', tex: `+ \\; ${base('25.0\\text{ cm}^3')}\\text{ in the flask}`, at: 1.5 },
            { write: 'eq_need', tex: `+ \\; \\text{the equation}`, at: 3.0 },
          ],
        },
        {
          say: 'By the end, you will read the mole ratio, solve by moles and by the formula, handle one to two and two to one, and give answers in both units.',
          ops: [
            { clear: 'By the end of this video' },
            { camera: 'wide' },
            { write: 'obj1', tex: `\\square\\; ${ratio('\\text{ratio from the equation}')}` },
            { write: 'obj2', tex: `\\square\\; \\text{mole route} = \\text{formula route}`, at: 1.2 },
            { write: 'obj3', tex: `\\square\\; ${ratio('1 : 2')}\\text{ and }${ratio('2 : 1')}`, at: 2.4 },
            { write: 'obj4', tex: `\\square\\; \\text{mol dm}^{-3}\\text{ and }${rho('\\text{g dm}^{-3}')}`, at: 3.6 },
          ],
        },
      ],
    },
    {
      title: 'Count the particles',
      cues: [
        {
          say: 'First, the equation. Hydrochloric acid and sodium hydroxide give sodium chloride and water.',
          ops: [
            { clear: 'Equation first' },
            {
              panel: 'titration',
              s: {
                scene: 'ratio',
                pair: 'hcl-naoh',
                base: 4,
                acid: 0,
                react: 0,
                eq: 1,
                chip: 0,
                counters: 1,
                labels: 1,
                focus: null,
              },
            },
            { camera: 'wide' },
            { write: 'eq1', tex: `${acid('\\text{HCl}')} + ${base('\\text{NaOH}')} \\to \\text{NaCl} + \\text{H}_2\\text{O}` },
          ],
        },
        {
          say: 'Watch the flask. Each acid particle that drops in finds one sodium hydroxide particle, and the pair becomes salt and water.',
          ops: [
            { panel: 'titration', s: { acid: 4, react: 1 } },
            { camera: 'wide', focus: 'particles' },
          ],
        },
        {
          say: 'Four acid, four base. One acid cancels one alkali. The mole ratio, acid to base, is one to one.',
          ops: [
            { panel: 'titration', s: { chip: 1 } },
            { camera: 'wide', focus: 'counters' },
            { write: 'r1', tex: `${acid('n_\\text{a}')} : ${base('n_\\text{b}')} = ${ratio('1 : 1')}` },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'The burette is closed at the end-point, the moment the indicator just changes. Methyl orange goes from yellow to orange.',
          ops: [
            { panel: 'titration', s: { scene: 'titre', initial: 0, final: 20, flow: 1, endpoint: 1, bracket: 0, indicator: 'mo', focus: null } },
            { camera: 'wide', focus: 'flask' },
            { write: 'ep', tex: `\\text{end-point: colour just changes}` },
          ],
        },
        {
          say: "The equivalence point is where the moles are exactly in the equation's ratio. With the right indicator, both fall within about one drop, so the titre counts as the equivalence volume.",
          ops: [
            { camera: 'wide' },
            { write: 'equiv', tex: `\\text{equivalence: moles in ratio}` },
            { write: 'approx', tex: `\\text{end-point} \\approx \\text{equivalence}`, note: 'within 1 drop', at: 2.0 },
          ],
        },
        {
          say: "So at the end-point, moles of acid added equal moles of alkali in the flask. That is Tobi's idea, and it is the whole key.",
          ops: [
            { camera: 'wide' },
            { write: 'key', tex: `${acid('n_\\text{a}')} = ${base('n_\\text{b}')}\\quad(\\text{for } 1 : 1)` },
            { box: 'key' },
          ],
        },
      ],
    },
    {
      title: 'The mole route for the jerrycan',
      cues: [
        {
          say: 'Now the numbers. Step one. Moles of acid equal concentration times volume in decimetres cubed. Zero point one zero zero times twenty point zero zero, divided by a thousand.',
          ops: [
            { clear: 'Jerrycan by moles' },
            { panel: null },
            { camera: 'board' },
            { write: 'n_acid', tex: `${acid('n(\\text{HCl})')} = \\frac{0.100 \\times 20.00}{1000}`, note: 'model' },
          ],
        },
        {
          say: 'That is two point zero zero divided by a thousand, which is zero point zero zero two zero zero moles.',
          ops: [
            { write: 'n_step', tex: `\\phantom{n} = \\frac{2.00}{1000}` },
            { write: 'n_val', tex: `\\phantom{n} = ${acid('0.00200\\text{ mol}')}`, at: 1.5 },
          ],
        },
        {
          say: 'Step two. The ratio is one to one, so the moles of sodium hydroxide in the flask are also zero point zero zero two zero zero.',
          ops: [
            { write: 'n_base', tex: `${base('n(\\text{NaOH})')} = ${base('0.00200\\text{ mol}')}`, note: 'ratio 1 : 1' },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'Step three. Change the flask volume to decimetres cubed. Twenty-five point zero divided by a thousand is zero point zero two five zero.',
          ops: [
            { clear: 'Jerrycan by moles (2)' },
            { write: 'v_dm', tex: `V = \\frac{25.0}{1000}` },
            { write: 'v_val', tex: `\\phantom{V} = ${base('0.0250\\text{ dm}^3')}`, at: 1.5 },
          ],
        },
        {
          say: 'Step four. Concentration is moles over volume. Zero point zero zero two zero zero over zero point zero two five zero gives zero point zero eight zero zero moles per decimetre cubed.',
          ops: [
            { write: 'c_base', tex: `${base('C_\\text{b}')} = \\frac{0.00200}{0.0250}` },
            { write: 'c_val', tex: `\\phantom{C} = ${base('0.0800\\text{ mol dm}^{-3}')}`, at: 2.0 },
            { box: 'c_val' },
          ],
        },
        {
          say: "There is the jerrycan's strength. Not twenty. Zero point zero eight zero zero moles per decimetre cubed.",
          ops: [
            { panel: 'titration', s: { scene: 'titre', strength: '0.0800 mol dm⁻³', focus: 'flask' } },
            { camera: 'wide', focus: 'flask' },
          ],
        },
      ],
    },
    {
      title: 'The formula is the mole route in one line',
      cues: [
        {
          say: 'Every mole route does the same thing, so we can squeeze it into one line. For the acid, moles equal C A times V A.',
          ops: [
            { clear: 'Building the formula' },
            { panel: null },
            { camera: 'board' },
            { write: 'f_na', tex: `${acid('n_\\text{a}')} = ${acid('C_\\text{a}V_\\text{a}')}` },
          ],
        },
        {
          say: 'For the base, moles equal C B times V B.',
          ops: [
            { write: 'f_nb', tex: `${base('n_\\text{b}')} = ${base('C_\\text{b}V_\\text{b}')}` },
          ],
        },
        {
          say: 'Divide one by the other. C A V A over C B V B equals n A over n B, the mole ratio from the equation.',
          ops: [
            { write: 'f_formula', tex: `\\frac{${acid('C_\\text{a}V_\\text{a}')}}{${base('C_\\text{b}V_\\text{b}')}} = \\frac{${acid('n_\\text{a}')}}{${base('n_\\text{b}')}}` },
            { box: 'f_formula' },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'The thousand cancels top and bottom, so volumes may stay in centimetres cubed, as long as both are in the same unit.',
          ops: [
            { write: 'f_unit', tex: `\\text{same volume unit both sides}`, note: '÷1000 cancels' },
          ],
        },
        {
          say: 'For the jerrycan the ratio is one, so C B equals C A V A over V B.',
          ops: [
            { clear: 'Jerrycan by formula' },
            { write: 'jf_rearr', tex: `${base('C_\\text{b}')} = \\frac{${acid('C_\\text{a}V_\\text{a}')}}{${base('V_\\text{b}')}}`, note: 'ratio = 1' },
          ],
        },
        {
          say: 'Zero point one zero zero times twenty point zero zero, over twenty-five point zero. That is two point zero zero over twenty-five point zero.',
          ops: [
            { write: 'jf_sub', tex: `${base('C_\\text{b}')} = \\frac{0.100 \\times 20.00}{25.0}` },
            { write: 'jf_step', tex: `\\phantom{C_\\text{b}} = \\frac{2.00}{25.0}`, at: 1.8 },
          ],
        },
        {
          say: 'Zero point zero eight zero zero moles per decimetre cubed. The same answer as the mole route. Two roads, one town.',
          ops: [
            { write: 'jf_ans', tex: `\\phantom{C_\\text{b}} = ${base('0.0800\\text{ mol dm}^{-3}')}` },
            { box: 'jf_ans' },
            { write: 'jf_match', tex: `\\checkmark\\; \\text{same as by moles}`, at: 1.8 },
          ],
        },
      ],
    },
    {
      title: 'When the ratio is not one to one',
      cues: [
        {
          say: 'Sulfuric acid is different. Each sulfuric acid particle carries two hydrogen ions, so it needs two sodium hydroxide particles.',
          ops: [
            { clear: '1 : 2 and 2 : 1' },
            {
              panel: 'titration',
              s: {
                scene: 'ratio',
                pair: 'h2so4-naoh',
                base: 4,
                acid: 2,
                react: 1,
                eq: 1,
                chip: 1,
                counters: 1,
                wrongRatio: 0,
                focus: 'eq',
              },
            },
            { camera: 'wide', focus: 'eq' },
            { write: 'eq_h2so4', tex: `${acid('\\text{H}_2\\text{SO}_4')} + ${base('2\\text{NaOH}')} \\to \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}` },
          ],
        },
        {
          say: 'Two acid particles used up four base particles. Acid to base is one to two, so n A over n B is one half.',
          ops: [
            { camera: 'wide', focus: 'counters' },
            { write: 'r_h2so4', tex: `${acid('n_\\text{a}')} : ${base('n_\\text{b}')} = ${ratio('1 : 2')},\\; \\frac{${acid('n_\\text{a}')}}{${base('n_\\text{b}')}} = ${ratio('\\frac{1}{2}')}` },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'Sodium carbonate goes the other way. One carbonate takes two hydrochloric acid particles and gives off carbon dioxide.',
          ops: [
            { panel: 'titration', s: { pair: 'hcl-na2co3', base: 2, acid: 4, react: 1, focus: 'particles' } },
            { camera: 'wide', focus: 'particles' },
            { write: 'eq_na2co3', tex: `${acid('2\\text{HCl}')} + ${base('\\text{Na}_2\\text{CO}_3')} \\to 2\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2` },
          ],
        },
        {
          say: 'Four acid, two carbonate. Acid to base is two to one, so n A over n B is two.',
          ops: [
            { camera: 'wide', focus: 'counters' },
            { write: 'r_na2co3', tex: `${acid('n_\\text{a}')} : ${base('n_\\text{b}')} = ${ratio('2 : 1')},\\; \\frac{${acid('n_\\text{a}')}}{${base('n_\\text{b}')}} = ${ratio('2')}` },
          ],
        },
        {
          say: 'So C A V A equals C B V B only works when the ratio is one to one. Otherwise, the two must go in.',
          ops: [
            { panel: 'titration', s: { wrongRatio: 1, focus: 'eq' } },
            { camera: 'wide', focus: 'eq' },
            { write: 'callout_11', tex: `C_\\text{a}V_\\text{a} = C_\\text{b}V_\\text{b}\\;\\text{only for } ${ratio('1 : 1')}` },
            { box: 'callout_11' },
          ],
        },
      ],
    },
    {
      title: 'Soda ash, two to one',
      cues: [
        {
          say: 'Twenty-five point zero centimetres cubed of anhydrous sodium carbonate, soda ash, needs twenty-two point five zero of the zero point one zero zero acid. Methyl orange is the indicator.',
          ops: [
            { clear: 'Soda ash, 2 : 1' },
            { panel: null },
            { camera: 'board' },
            { write: 'w2_v', tex: `${base('V_\\text{b} = 25.0\\text{ cm}^3')},\\; ${acid('V_\\text{a} = 22.50\\text{ cm}^3')}` },
            { write: 'w2_c', tex: `${acid('C_\\text{a} = 0.100\\text{ mol dm}^{-3}')}`, note: 'methyl orange', at: 1.8 },
          ],
        },
        {
          say: 'Methyl orange matters here. Phenolphthalein changes when the carbonate is only half used, and the two to one ratio would not hold at that end-point.',
          ops: [
            { write: 'w2_ind', tex: `\\text{phenolphthalein } \\text{✗ here}`, note: 'stops halfway' },
          ],
        },
        {
          say: 'Step one. The acid product. Zero point one zero zero times twenty-two point five zero is two point two five zero.',
          ops: [
            { write: 'w2_cava', tex: `${acid('C_\\text{a}V_\\text{a}')} = 0.100 \\times 22.50 = 2.250` },
          ],
        },
        {
          say: 'Step two. The ratio is two, so the two goes with the base volume. C B equals C A V A over two times V B.',
          ops: [
            { clear: 'Soda ash (2)' },
            { write: 'w2_rearr', tex: `${base('C_\\text{b}')} = \\frac{${acid('C_\\text{a}V_\\text{a}')}}{${ratio('2')} \\times ${base('V_\\text{b}')}}` },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'Step three. Two point two five zero over two times twenty-five point zero. That is two point two five zero over fifty point zero, zero point zero four five zero moles per decimetre cubed.',
          ops: [
            { write: 'w2_sub', tex: `${base('C_\\text{b}')} = \\frac{2.250}{${ratio('2')} \\times 25.0}` },
            { write: 'w2_step', tex: `\\phantom{C_\\text{b}} = \\frac{2.250}{50.0}`, at: 1.5 },
            { write: 'w2_ans', tex: `\\phantom{C_\\text{b}} = ${base('0.0450\\text{ mol dm}^{-3}')}`, at: 3.0 },
            { box: 'w2_ans' },
          ],
        },
        {
          say: 'Check by moles. The acid is zero point zero zero two two five moles. Half of that is carbonate, zero point zero zero one one two five, over zero point zero two five zero gives zero point zero four five zero again.',
          ops: [
            { clear: 'Check by moles' },
            { write: 'w2m_na', tex: `${acid('n(\\text{HCl})')} = 0.00225\\text{ mol}` },
            { write: 'w2m_nb', tex: `${base('n(\\text{Na}_2\\text{CO}_3)')} = \\frac{0.00225}{${ratio('2')}}`, at: 1.5 },
            { write: 'w2m_nbval', tex: `\\phantom{n} = 0.001125\\text{ mol}`, at: 2.5 },
            { write: 'w2m_c', tex: `C = \\frac{0.001125}{0.0250} = ${base('0.0450')}\\;\\checkmark`, at: 4.0 },
          ],
        },
      ],
    },
    {
      title: 'From mol dm⁻³ to g dm⁻³',
      cues: [
        {
          say: 'Examiners also want grams per decimetre cubed. Multiply by the molar mass of the substance in that solution. Rho equals C times M.',
          ops: [
            { clear: 'Both units' },
            { camera: 'board' },
            { write: 'rho_form', tex: `${rho('\\rho')} = C \\times M` },
            { box: 'rho_form' },
            { hl: ['rho'] },
          ],
        },
        {
          say: 'The jerrycan is sodium hydroxide, molar mass forty. Zero point zero eight zero zero times forty is three point two zero grams per decimetre cubed.',
          ops: [
            { write: 'rho_jerry', tex: `${rho('\\rho')} = 0.0800 \\times 40 = ${rho('3.20\\text{ g dm}^{-3}')}` },
          ],
        },
        {
          say: 'Soda ash is sodium carbonate, molar mass one hundred and six. Zero point zero four five zero times one hundred and six is four point seven seven.',
          ops: [
            { write: 'rho_soda', tex: `${rho('\\rho')} = 0.0450 \\times 106 = ${rho('4.77\\text{ g dm}^{-3}')}` },
          ],
        },
        {
          say: 'Use the molar mass of the solution you are describing, never the one in the burette.',
          ops: [
            { write: 'rho_rule', tex: `M\\;\\text{of the unknown}`, note: "not the acid's" },
          ],
        },
      ],
    },
    {
      title: 'Sulfuric acid, one to two',
      cues: [
        {
          say: 'Now the acid is the unknown. Twenty-five point zero of sulfuric acid is neutralised by thirty point zero zero of zero point one zero zero sodium hydroxide.',
          ops: [
            { clear: 'Sulfuric acid, 1 : 2' },
            { camera: 'board' },
            { write: 'w3_va', tex: `${acid('V_\\text{a} = 25.0\\text{ cm}^3')}` },
            { write: 'w3_base', tex: `${base('C_\\text{b} = 0.100')},\\; ${base('V_\\text{b} = 30.00\\text{ cm}^3')}`, at: 1.5 },
          ],
        },
        {
          say: 'Step one. The base product. Zero point one zero zero times thirty point zero zero is three point zero zero.',
          ops: [
            { write: 'w3_cbvb', tex: `${base('C_\\text{b}V_\\text{b}')} = 0.100 \\times 30.00 = 3.00` },
          ],
        },
        {
          say: 'Step two. The ratio is one half, so one acid needs two base. C A equals C B V B over two times V A.',
          ops: [
            { write: 'w3_rearr', tex: `${acid('C_\\text{a}')} = \\frac{${base('C_\\text{b}V_\\text{b}')}}{${ratio('2')} \\times ${acid('V_\\text{a}')}}` },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'Step three. Three point zero zero over fifty point zero gives zero point zero six zero zero moles per decimetre cubed.',
          ops: [
            { clear: 'Sulfuric acid (2)' },
            { write: 'w3_sub', tex: `${acid('C_\\text{a}')} = \\frac{3.00}{${ratio('2')} \\times 25.0}` },
            { write: 'w3_step', tex: `\\phantom{C} = \\frac{3.00}{50.0}`, at: 1.5 },
            { write: 'w3_ans', tex: `\\phantom{C} = ${acid('0.0600\\text{ mol dm}^{-3}')}`, at: 3.0 },
            { box: 'w3_ans' },
          ],
        },
        {
          say: 'Step four. Molar mass of sulfuric acid is ninety-eight. Zero point zero six zero zero times ninety-eight is five point eight eight grams per decimetre cubed.',
          ops: [
            { write: 'w3_rho', tex: `${rho('\\rho')} = 0.0600 \\times 98 = ${rho('5.88\\text{ g dm}^{-3}')}` },
          ],
        },
        {
          say: 'Leave out the two, and you get three point zero zero over twenty-five point zero, zero point one two zero. Exactly twice too big.',
          ops: [
            { write: 'w3_trap', tex: `\\text{✗ } \\frac{3.00}{25.0} = 0.120`, note: 'twice too big' },
          ],
        },
      ],
    },
    {
      title: 'Running the chain backwards',
      cues: [
        {
          say: 'A good chemist checks by running the chain backwards. What volume of the acid neutralises twenty-five point zero of the soda ash?',
          ops: [
            { clear: 'Backwards check' },
            { camera: 'board' },
            { write: 'w4_setup', tex: `${acid('V_\\text{a}')} = ?\\;(${base('C_\\text{b} = 0.0450')},\\; ${base('V_\\text{b} = 25.0')})` },
          ],
        },
        {
          say: 'The ratio is two to one, so more acid is needed: the two goes on top. V A equals two times C B V B, over C A.',
          ops: [
            { write: 'w4_rearr', tex: `${acid('V_\\text{a}')} = \\frac{${ratio('2')} \\times ${base('C_\\text{b}V_\\text{b}')}}{${acid('C_\\text{a}')}}` },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'Two times zero point zero four five zero times twenty-five point zero is two point two five. Over zero point one zero zero, twenty-two point five centimetres cubed.',
          ops: [
            { write: 'w4_sub', tex: `${acid('V_\\text{a}')} = \\frac{${ratio('2')} \\times 0.0450 \\times 25.0}{0.100}` },
            { write: 'w4_ans', tex: `\\phantom{V} = \\frac{2.25}{0.100} = ${acid('22.5\\text{ cm}^3')}`, at: 2.0 },
            { box: 'w4_ans' },
          ],
        },
        {
          say: 'That is the titre we started from. The chain closes.',
          ops: [
            { write: 'w4_match', tex: `\\checkmark\\; \\text{matches } ${acid('22.50\\text{ cm}^3')}` },
            { camera: 'wide' },
          ],
        },
        {
          say: 'And if acid keeps flowing past the end-point? Six acid into four base: four react, two are left over. The extra volume measures nothing.',
          ops: [
            { clear: 'Past the end-point' },
            {
              panel: 'titration',
              s: {
                scene: 'ratio',
                pair: 'hcl-naoh',
                base: 4,
                acid: 6,
                react: 1,
                leftover: 1,
                wrongRatio: 0,
                chip: 1,
                focus: 'leftover',
              },
            },
            { camera: 'wide', focus: 'leftover' },
          ],
        },
      ],
    },
    {
      title: 'Common mistakes',
      cues: [
        {
          say: 'Mistake one. Calling the titre a strength. Twenty point zero zero is a volume in centimetres cubed.',
          ops: [
            { clear: 'Common mistakes' },
            { panel: null },
            { camera: 'wide' },
            { write: 'm1_bad', tex: `\\text{✗ } \\text{titre} = \\text{strength}` },
            { write: 'm1_good', tex: `\\checkmark\\; \\text{titre} = \\text{volume (cm}^3\\text{)}`, at: 1.5 },
          ],
        },
        {
          say: 'Mistake two. Using C A V A equals C B V B for one to two or two to one. The answer is out by a factor of two.',
          ops: [
            { write: 'm2_bad', tex: `\\text{✗ } C_\\text{a}V_\\text{a} = C_\\text{b}V_\\text{b}\\;\\text{for } ${ratio('1 : 2')}` },
            { write: 'm2_good', tex: `\\checkmark\\; \\text{use } ${ratio('n_\\text{a}/n_\\text{b}')}`, note: 'factor 2', at: 1.8 },
          ],
        },
        {
          say: 'Mistake three. Swapping the volumes. For the jerrycan, that gives zero point one two five, not zero point zero eight zero zero.',
          ops: [
            { clear: 'Common mistakes (2)' },
            { write: 'm3_bad', tex: `\\text{✗ } \\frac{0.100 \\times 25.0}{20.00} = 0.125` },
            { write: 'm3_good', tex: `\\checkmark\\; \\frac{0.100 \\times 20.00}{25.0} = 0.0800`, at: 1.8 },
          ],
        },
        {
          say: 'Mistake four. Using the wrong molar mass. The jerrycan is sodium hydroxide, forty, not the acid\'s thirty-six point five.',
          ops: [
            { write: 'm4_bad', tex: `\\text{✗ } 0.0800 \\times 36.5` },
            { write: 'm4_good', tex: `\\checkmark\\; 0.0800 \\times 40 = ${rho('3.20\\text{ g dm}^{-3}')}`, at: 1.8 },
          ],
        },
      ],
    },
    {
      title: 'Summary and your turn',
      cues: [
        {
          say: 'Here is the whole lesson. Write the balanced equation, and read the ratio, acid first.',
          ops: [
            { clear: 'Summary' },
            { camera: 'wide' },
            { write: 's1', tex: `1.\\; \\text{equation} \\to ${ratio('n_\\text{a} : n_\\text{b}')}` },
          ],
        },
        {
          say: 'Moles of the known times the ratio give moles of the unknown. Divide by its volume for its strength.',
          ops: [
            { write: 's2', tex: `2.\\; n = C \\times V,\\; \\text{use the ratio}` },
            { write: 's3', tex: `3.\\; C = \\frac{n}{V}\\;(\\text{dm}^3)`, at: 1.8 },
          ],
        },
        {
          say: 'Or use the formula, with the ratio in it. Then multiply by the molar mass for grams per decimetre cubed.',
          ops: [
            { write: 's4', tex: `4.\\; \\frac{C_\\text{a}V_\\text{a}}{C_\\text{b}V_\\text{b}} = ${ratio('\\frac{n_\\text{a}}{n_\\text{b}}')}` },
            { write: 's5', tex: `5.\\; ${rho('\\rho')} = C \\times M`, at: 1.8 },
          ],
        },
        {
          say: 'Your turn. Twenty-five point zero of Mr Ayo\'s dilute sulfuric acid needs twenty-three point zero zero of zero point one zero zero sodium hydroxide. Find its strength in both units. Pause and try.',
          hold: 15,
          ops: [
            { clear: 'Your turn' },
            { write: 'yt_va', tex: `${acid('V_\\text{a} = 25.0\\text{ cm}^3\\text{ H}_2\\text{SO}_4')}` },
            { write: 'yt_vb', tex: `${base('V_\\text{b} = 23.00\\text{ cm}^3')},\\; ${base('C_\\text{b} = 0.100')}`, at: 1.8 },
            { write: 'yt_q', tex: `${acid('C_\\text{a}')} = ?\\quad ${rho('\\rho')} = ?\\quad (M = 98)`, at: 3.6 },
          ],
        },
        {
          say: 'The ratio is one to two. C A equals zero point one zero zero times twenty-three point zero zero, over two times twenty-five point zero.',
          ops: [
            { clear: 'Solution' },
            { write: 'sol_sub', tex: `${acid('C_\\text{a}')} = \\frac{0.100 \\times 23.00}{${ratio('2')} \\times 25.0}` },
            { hl: ['ratio'] },
          ],
        },
        {
          say: 'That is two point three zero zero over fifty point zero, zero point zero four six zero moles per decimetre cubed.',
          ops: [
            { write: 'sol_step', tex: `\\phantom{C} = \\frac{2.300}{50.0}` },
            { write: 'sol_c', tex: `\\phantom{C} = ${acid('0.0460\\text{ mol dm}^{-3}')}`, at: 1.8 },
            { box: 'sol_c' },
          ],
        },
        {
          say: 'Times ninety-eight is four point five one grams per decimetre cubed. If you got zero point zero nine two zero, you forgot the two.',
          ops: [
            { write: 'sol_rho', tex: `${rho('\\rho')} = 0.0460 \\times 98 = ${rho('4.51\\text{ g dm}^{-3}')}` },
            { write: 'sol_trap', tex: `\\text{✗ } 0.0920 = \\text{no factor } 2`, at: 2.0 },
          ],
        },
        {
          say: "And Mama Sade's jerrycan? She wanted zero point four zero zero. It holds zero point zero eight zero zero, one fifth as strong. That is the first clue. Now, on to Apply.",
          ops: [
            { clear: 'The first clue' },
            { panel: 'titration', s: { scene: 'titre', strength: '0.0800 mol dm⁻³', focus: 'flask' } },
            { camera: 'wide', focus: 'flask' },
            { write: 'clue_want', tex: `\\text{wanted } 0.400` },
            { write: 'clue_found', tex: `\\text{found } ${base('0.0800\\text{ mol dm}^{-3}')}`, at: 1.5 },
            { write: 'clue_ratio', tex: `0.400 \\div 0.0800 = 5`, at: 3.0 },
          ],
        },
      ],
    },
  ],
};
