# Review: ss2-math-circle-theorems (round 2)
verdict: PASS

Independent round-2 mathematical, syllabus, originality, StudyMath v3 (`scripts/lib/math-chain.mjs`), explainer-video (`scripts/video-picks.mjs`), and pedagogical review of `topics/ss2-math-circle-theorems/02-lesson.md` and `topics/ss2-math-circle-theorems/03-questions.md` against `01-topic-map.md`, `sources/Circle Theorems — Course Content (WAEC · NECO · JAMB).pdf`, `CLAUDE.md`, `.agents/skills/content-reviewer/SKILL.md`, and `.agents/skills/math-solver/SKILL.md`.

---

## Round 1 Fix Verification

All 3 blocking issues and 6 minor issues raised in round 1 were checked directly against the current text of `02-lesson.md` and `03-questions.md` and every mathematical change was recomputed independently:

| Round 1 ID | File & Location | Status | Verification |
|---|---|---|---|
| **Blocking #1** | `02-lesson.md` Part I § 3 (`Marks at stake`, l. 65) | **RESOLVED** | `[VERIFY exact per-sitting mark share]` removed; replaced with qualitative WAEC Paper 2 Section B rider/proof & Paper 1 MCQ description citing 2009–2021 Chief Examiner weak-spot reports. Zero `[VERIFY]` tags remain anywhere in `02-lesson.md` or `03-questions.md`. |
| **Blocking #2** | `02-lesson.md` Lesson 04 § 2B (`#expected`, ll. 657–660) | **RESOLVED** | Drafting scratch note removed; all three rows use consistent $r = 10.0\text{ m}$ units across all 6 `#results-table` columns. Recomputed exact values: Tower $K$ ($OK = 26.0\text{ m}$): $KM = KN = 24.0\text{ m}$, $\angle MKN = 2\arcsin(10/26) = 45.24^\circ \to 45^\circ$, $\angle MON = 134.76^\circ \to 135^\circ$, $\angle KMN = 67.38^\circ \to 67^\circ$; Scaled $3\text{–}4\text{–}5$ ($OK = 12.5\text{ m}$): $KM = KN = 7.5\text{ m}$, $\angle MKN = 2\arcsin(0.8) = 106.26^\circ \to 106^\circ$, $\angle MON = 73.74^\circ \to 74^\circ$, $\angle KMN = 36.87^\circ \to 37^\circ$; Pole $G$ ($\angle MGN = 52^\circ$): $OG = 10/\sin 26^\circ = 22.81\text{ m} \approx 22.8\text{ m}$, $GM = GN = 10/\tan 26^\circ = 20.50\text{ m} \approx 20.5\text{ m}$, $\angle MON = 128^\circ$, $\angle GMN = 64^\circ$. |
| **Blocking #3** | `03-questions.md` Lesson 06 Part 2 `b7(b)` (l. 995) | **RESOLVED** | Units aligned to `cm` matching the stem (`PE = 4.0 cm`, `EF = 5.0 cm`): `√(4 × 5) = √20 ≈ 4.47 cm` vs true `6.00 cm` (too low by `1.53 cm`). Passes `math-chain.mjs` (`si = false`: `4.4721 ≈ 4.47`). |
| **Minor #1** | `02-lesson.md` Lesson 07 § 0 (`Do Now`, ll. 1059–1067) | **RESOLVED** | `from: 1, 2, 3, 4, 5, 6` now matches all four Do Now cards: Q1 revisits Lessons 1, 2 & 4 (`OA = OB`, diameter, `PA = PB`, $90^\circ$); Q2 revisits Lessons 2, 3 & 5 (reasons); Q3 revisits Lesson 3 (`MPNO` vs `MQNO`); Q4 revisits Lesson 6 ($AX \cdot XB = CX \cdot XD$ and $PT^2 = PE \cdot PF$ with whole secant $PF = PE + EF$). |
| **Minor #2** | `02-lesson.md` Lesson 01 § 5A (`Exit Ticket`, ll. 270–271) | **RESOLVED** | Swapped from `10–12–13` (`sources/` Practice Bank #10) to fresh `16–15–17`: `h = 16 ÷ 2 = 8 cm`, `r = √(15² + 8²) = √(225 + 64) = √289 = 17 cm`. Recomputed and `math-chain.mjs`-compliant. |
| **Minor #3** | `02-lesson.md` L01, L02, L03 § 2B (`#expected`, ll. 199, 352, 507) | **RESOLVED** | L01 Trial 4 now includes `0² + 10² = 100 m² = r²`; L02 Bow-tie row now includes `Central = 108°` and `Ratio = 2.00`; L03 Diameter-Side Quad row now includes `∠SRT = 68°` (verified: $PQ$ diameter $\implies \angle PSQ = 90^\circ \implies \angle QPS = 68^\circ$, and extending $QR$ past $R$ to $T$ makes exterior $\angle SRT = \angle SPQ = 68^\circ$). |
| **Minor #4** | `02-lesson.md` Lesson 05 § 2A (`Sort Game`, Item 10, l. 796) | **RESOLVED** | Replaced with `"Angle between chord PM and the tangent at P that meets ray MU outside the circle"` $\to$ `equals-64`. Geometrically verified: tangent at $P(38^\circ)$ intersects ray $MU$ ($0^\circ$) externally at $K$, giving equal tangents $KM = KP \implies \angle KPM = \angle KMP = 64^\circ$. |
| **Minor #5** | `03-questions.md` Lesson 04 Part 2 `b7(b)` (ll. 664–665) | **RESOLVED** | Point order made explicit (`with M, M', and K in that order along the line`). Since the perpendicular from $O$ hits the midpoint of chord $MM'$, $\angle OMK$ along ray $MM'K$ is strictly $< 90^\circ$ (acute). |
| **Minor #6** | `02-lesson.md` Polar convention note (ll. 32, 34, 1114) | **RESOLVED** | Paper.js $y$-down clockwise convention for L07 (`A=210°, B=330°, C=30°, D=120°`) vs $y$-up polar angles in L05 (`M=270°, P=38°`) is explicitly documented for `kit-engineer`; all internal angles match identically. |

---

## Blocking issues (must fix)
None.

---

## Minor issues (fix if quick)

1. **`[lesson-architect]` `02-lesson.md` — Optional table-cell polish in Lesson 02 & Lesson 05 `#expected` (ll. 353, 812–814):**
   - L02 Diameter row (l. 353) omits the explicit `Ratio = 2.00` text shown in the first four rows (`180° ÷ 90° = 2.00`), and L05 rows (ll. 812–814) omit the 6th column label (`Match: Yes`) from `#results-table`. Non-blocking; the renderer can populate the final column cleanly from the stage's live `derive()`.
2. **Non-verbatim Pythagorean triple echo with `sources/` (no copying):**
   - While all prose, scenarios, and questions are 100% original and paraphrased, `02-lesson.md` Lesson 01 WE2 (`r = 13 cm, d = 5 cm → c = 24 cm`, l. 241) shares the `5–12–13` chord dimensions of `sources/` Lesson 5 WE1, and `02-lesson.md` Lesson 04 Exit Ticket (`PA = 15 cm, OA = 8 cm → OP = 17 cm`, l. 732) shares the `8–15–17` tangent dimensions of `sources/` Practice Bank #8. The Oke-Ado stage anchor (`6–8–10` in L01, `6×4 = 3×8` & `4×9 = 6²` in L06) also echoes `sources/` Lesson 5 WE2–WE4 numbers inside completely original Nigerian stage-construction contexts. Since zero phrasing is copied and these are standard WAEC Pythagorean triples / integer factor pairs, this is non-blocking.

---

## Open `[VERIFY]` items (resolved & carried)

- **Learner-facing copy (`02-lesson.md` and `03-questions.md`):** **Zero `[VERIFY]` tags remain.**
- **Carried non-blocking (`01-topic-map.md` l. 17):** Exact verbatim wording of the official WAEC WASSCE e-syllabus PDF (and which proofs carry standalone *"Prove that…"* marks in current sittings) remains tagged `[VERIFY]` in `01-topic-map.md` only. It does **not** appear in learner-facing copy (`02-lesson.md` / `03-questions.md`), and cross-checks confirm full syllabus alignment of all taught theorems and proofs (`Given / To Prove / Construction / Proof`).

---

## Calculation audit

Every calculation, algebraic equation, geometric angle, coordinate specification, circle-realizability check, and `scripts/lib/math-chain.mjs` tolerance rule was recomputed independently across `02-lesson.md` and `03-questions.md`.

### A. Anchor Blueprint & Welcome Hub (`02-lesson.md` Part I)
- **Oke-Ado Stage Blueprint (`r = 10 m`, ll. 19–32):**
  - L01: $c = 16\text{ m} \implies h = 8\text{ m},\; d = \sqrt{10^2 - 8^2} = 6\text{ m}$ — verified.
  - L02: $\angle OAB = 36^\circ \implies \angle AOB = 108^\circ \implies \angle ACB = 54^\circ$; reflex $\angle AOB = 252^\circ \implies \angle AEB = 126^\circ$ ($54^\circ + 126^\circ = 180^\circ$); diameter $PQ \implies 90^\circ$ — verified.
  - L03: $PQRS$ ($76^\circ, 104^\circ$, ext $76^\circ$); non-cyclic $PXOY$ ($62^\circ + 124^\circ = 186^\circ \ne 180^\circ$, reflex $236^\circ$) — verified.
  - L04: $OK = 26\text{ m} \implies KM = KN = 24\text{ m}$; Pole $G$ ($\angle MGN = 52^\circ \implies \angle MON = 128^\circ, \angle GMN = 64^\circ$) — verified.
  - L05: $\angle UMP = 64^\circ \implies \angle MRP = 64^\circ, \angle MSP = 116^\circ$ — verified.
  - L06: $6\times 4 = 3\times 8 \implies XD = 8\text{ m}$ ($OX^2 = 76$, realizable on $r = 10\text{ m}$); $PE = 4\text{ m}, EF = 5\text{ m} \implies PF = 9\text{ m} \implies PT = \sqrt{36} = 6\text{ m}$ ($OP^2 = 136$, $d_{\text{sec}}^2 = 93.75$, realizable on $r = 10\text{ m}$) — verified.
  - L07: Paper.js $y$-down clockwise $A=210^\circ, B=330^\circ, C=30^\circ, D=120^\circ$: $AC$ diameter ($210^\circ - 30^\circ = 180^\circ$), arc $AB = 120^\circ \implies \angle AOB = 120^\circ, \angle ACB = \angle ADB = 60^\circ$; arc $CD = 90^\circ \implies \angle CAD = 45^\circ$; arc $DA = 90^\circ \implies \angle ACD = 45^\circ$; $\angle ABC = \angle ADC = 90^\circ$; $\angle DAB = 45^\circ + 30^\circ = 75^\circ$; $\angle BCD = 60^\circ + 45^\circ = 105^\circ$; $\angle TAB = 90^\circ - 30^\circ = 60^\circ$ — verified exact.
- **Hub 6 Calculation Archetypes (ll. 94–99):** `6 m`; `108° / 54° / 252° / 126°`; `104° / y = 30`; `24 m / 64°`; `68°`; `8 m / 6 m` — all 6 chains verified `math-chain.mjs`-compliant.

### B. `02-lesson.md` Lessons 01–07 (28 Worked Examples, 28 Do Now, 7 `#expected`, 7 Exit Tickets)
- **Lesson 01:** Do Now (`180°, 40°, 6 m`, congruence) ✓ · `#expected` (`12/6/8→100`, `16/8/6→100`, `19.2/9.6/2.8→7.84+92.16=100`, `20/10/0→100`) ✓ · WE1 ($r=10, c=16 \implies 6\text{ m}$) ✓ · WE2 ($r=13, d=5 \implies 24\text{ cm}$) ✓ · WE3 ($16, 12$ opp. sides, $r=10 \implies 6+8=14\text{ cm}$) ✓ · WE4 ($30, d=8, 124^\circ \implies r=17\text{ cm}, 28^\circ$; exact $2\arccos(8/17) = 123.86^\circ \approx 124^\circ$) ✓ · Exit Ticket ($16\text{ cm}, 15\text{ cm} \implies r=17\text{ cm}$) ✓.
- **Lesson 02:** Do Now ($16\text{ m}$) ✓ · `#expected` ($A=216^\circ, B=324^\circ$: $90^\circ$ inside $O$, $20^\circ$ outside $O$, $270^\circ$ minor-arc reflex $252^\circ/126^\circ$, $140^\circ/50^\circ$ bow-tie $54^\circ$, diameter $180^\circ/90^\circ$) ✓ · WE1 ($132^\circ \implies 66^\circ, 114^\circ$) ✓ · WE2 ($28^\circ \implies 124^\circ \implies 62^\circ$) ✓ · WE3 ($34^\circ, 106^\circ \implies 34^\circ, 74^\circ, 72^\circ, 72^\circ$) ✓ · WE4 ($37^\circ, 58^\circ \implies 53^\circ, 32^\circ$) ✓ · Exit Ticket ($118^\circ \implies 236^\circ \implies 124^\circ$) ✓.
- **Lesson 03:** Do Now ($58^\circ$) ✓ · `#expected` ($76+104=180/76$, $58+122=180/58$, $68+112=180/68$, $62+124=186\ne 180$) ✓ · WE1 ($76^\circ \implies 104^\circ, 76^\circ$) ✓ · WE2 ($5y+30=180 \implies y=30, 104^\circ, 76^\circ$) ✓ · WE3 ($22^\circ \implies 68^\circ, 112^\circ$) ✓ · WE4 ($142^\circ \implies 71^\circ, 109^\circ$) ✓ · Exit Ticket ($83^\circ \implies 97^\circ, 83^\circ$) ✓.
- **Lesson 04:** Do Now ($24\text{ m}, 128^\circ$) ✓ · `#expected` (all 3 rows recomputed above) ✓ · WE1 ($26, 10 \implies 24\text{ m}$) ✓ · WE2 ($52^\circ \implies 128^\circ, 64^\circ, 26^\circ$) ✓ · WE3 ($44^\circ \implies 136^\circ, 68^\circ$) ✓ · WE4 ($5, 7, 4 \implies 32\text{ cm}$; sides $12, 11, 9$ valid) ✓ · Exit Ticket ($15, 8 \implies 17\text{ cm}$) ✓.
- **Lesson 05:** Do Now ($90^\circ, 90^\circ, 116^\circ$) ✓ · `#expected` ($M=270^\circ, P=38^\circ \implies \arctan((1+\sin 38^\circ)/\cos 38^\circ) = 64.000^\circ$; $64/116, 48/132, 25/155$) ✓ · WE1 ($64^\circ, 48^\circ \implies 64^\circ, 68^\circ, 116^\circ$) ✓ · WE2 ($34^\circ \implies 56^\circ, 56^\circ$) ✓ · WE3 ($56^\circ \implies 62^\circ, 62^\circ, 56^\circ$) ✓ · WE4 ($23^\circ \implies 67^\circ, 67^\circ$) ✓ · Exit Ticket ($58^\circ, 69^\circ \implies 58^\circ, 53^\circ$) ✓.
- **Lesson 06:** Do Now ($13\text{ cm}$) ✓ · `#expected` ($24, 36, 36, 36$; $PG=3, PH=12$ realizable on $r=10\text{ m}$) ✓ · WE1 ($8\text{ m}, 11\text{ m}$) ✓ · WE2 ($x(13-x)=36 \implies 4\text{ cm}, 9\text{ cm}$) ✓ · WE3 ($9\text{ m}, 6\text{ m}, 12\text{ m}, 9\text{ m}$) ✓ · WE4 ($21\text{ cm}, 60^\circ, 22/7 \implies 132\text{ cm}, 22\text{ cm}, 21\text{ cm}$) ✓ · Exit Ticket ($12, 8 \implies 18\text{ cm}, 10\text{ cm}$) ✓.
- **Lesson 07:** Do Now (all Lessons 1–6 covered) ✓ · `#expected` ($120^\circ, 60^\circ, 90^\circ, 75^\circ, 105^\circ, 60^\circ$) ✓ · WE1 ($K=0^\circ, L=136^\circ, M=206^\circ, N=284^\circ \implies 68^\circ, 77^\circ, 106^\circ$) ✓ · WE2 ($G=0^\circ, H=60^\circ, E=132^\circ, F=246^\circ \implies 66^\circ, 24^\circ, 30^\circ, 30^\circ$) ✓ · WE3 ($48^\circ, 52^\circ \implies 66^\circ, 62^\circ$) ✓ · WE4 ($64^\circ \implies 116^\circ \implies 58^\circ$; $64+116=180$) ✓ · Exit Ticket ($35^\circ \implies 55^\circ, 55^\circ$) ✓.

### C. `03-questions.md` Audit (84 MCQs, 7 Home Investigations, 7 × 30-mark Papers)
- **MCQ Key Balance:** Every lesson uses `A: 3, B: 3, C: 3, D: 3` (`A: 21 · B: 21 · C: 21 · D: 21` across the unit) — verified item by item.
- **Bloom Balance:** Every lesson has ≤ 2 `Remember` items (L01: 2; L02–L07: 1 each) and 10–11 `Understand/Apply/Analyse` items — verified.
- **Written Paper Mark Totals (`b1`–`b8`):** Every lesson sums to **30 marks**:
  - L01: `3+3+4+4+5+5+3+3 = 30`
  - L02: `3+3+5+4+5+5+3+2 = 30`
  - L03: `3+4+4+4+5+4+3+3 = 30`
  - L04: `3+3+5+4+4+5+3+3 = 30`
  - L05: `3+3+5+4+5+4+3+3 = 30`
  - L06: `3+4+5+4+5+4+3+2 = 30`
  - L07: `3+3+5+5+4+4+3+3 = 30`
- **All 84 MCQs, 7 Home Investigations, & 56 Written Questions Recomputed:**
  - L01: Q5 (`12 m`), Q6 (`25 cm`), Q7 (`30 cm`), Q8 (`7 cm`), Q10 (`6 cm, 7 cm`), Q12 (`192 cm²`); Part A (`25.0, 25.0, 24.8`); `b4` (`23 cm, 7 cm`), `b5` (`24 cm, 54 cm, 108 cm², 9 cm`), `b6` (`100, 100, 100, 115.3`, $d$ too large), `b8` (`6 m`) — all verified.
  - L02: Q2 (`73°`), Q3 (`122°`), Q4 (`59°`), Q6 (`29°, 104°`), Q7 (`36°`), Q9 (`40°` $O$-outside realizable at $80^\circ/120^\circ$ from $C$), Q10 (`92°`), Q11 (`64°, 41°` clockwise `W-X-Y-Z` verified), Q12 (`x=38, 128°`); Part A (`50, 50, 130, 90`); `b4` (`112°, 56°, 124°`), `b5` (`52°, 52°, 38°, 87°`), `b6` (`260°, 64°, 90°`), `b7` (`54°`, too low by `72°`), `b8` (`54°, 126°`) — all verified.
  - L03: Q2 (`67°, 113°`), Q3 (`y=27, 96°`), Q4 (`116°`), Q5 (`117°`), Q7 (`76°, 104°`), Q9 (`82°, 47°`), Q10 (`74°, 53°`), Q11 (`inside`), Q12 (`110°`); Part A (`180, 180, 156`); `b3` (`95°, 85°`), `b4` (`90°, 64°, 116°`), `b5` (`y=20, 76°, 104°, 108°, 72°`), `b6` (`198°, 110°, 164°`), `b8` (`104°, 76°, 124°, 186°`) — all verified.
  - L04: Q2 (`40 cm`), Q3 (`20 cm`), Q5 (`112°, 56°`), Q6 (`63°`), Q7 (`5 cm`), Q9 (`46°`), Q10 (`42 cm`), Q11 (`24 cm`), Q12 (`x=26, 58°`); Part A (`24.0, 90, 180, 67.5`); `b2` (`16 cm`, too high by `7.3 cm`), `b4` (`136°, 44°, 68°, 68°`), `b5` (`5 cm, 14/13/11`), `b6` (`24 m, 7.5 m, 112°, 56°`), `b7(b)` (`< 90°`, explicit $M\text{–}M'\text{–}K$ order), `b8` (`24 m, 128°, 64°`) — all verified.
  - L05: Q2 (`59°, 121°`), Q3 (`59°`), Q5 (`52°, 52°`), Q6 (`46°`), Q7 (`61°, 61°`), Q8 (`∠ACB` clockwise verified), Q10 (`58°`), Q11 (`55°`), Q12 (`49°, 98°`); Part A (`35/145, 55/125, 72/108`); `b2` (`116°, 64°, 116°`), `b4` (`64°, 64°, 52°`), `b5` (`26°, 64°, 64°, 72°, 18°` verified at $Q=118^\circ, P=206^\circ, R=334^\circ$), `b6` (`42/138/138, 73/107/107, 49/49/131, 90/diameter`), `b8` (`64°, 65°, 116°`) — all verified.
  - L06: Q2 (`12 cm`), Q3 (`5 cm`), Q4 (`6 cm`), Q5 (`15 cm`), Q6 (`7 cm`), Q9 (`22 cm, 19.8 cm`), Q10 (`16 cm`), Q11 (`d² - r²`), Q12 (`120°, 20.8 cm`); Part A (`60, 56, 90`, all realizable on $20.0\text{ cm}$ diameter bowl); `b3` (`8 cm, 9 cm`), `b4` (`18 cm, 10 cm, 8 cm`), `b5` (`44 cm, 36.4 cm, 10.5 cm`), `b6` (`36.0 cm², 12.0 cm, 20.0 cm, 10.0 cm`), `b7(b)` (`√20 ≈ 4.47 cm` vs `6.00 cm`, too low by `1.53 cm`), `b8` (`8 m, 6 m`) — all verified.
  - L07: Q3 (`57°, 91°`), Q4 (`62°, 28°`), Q5 (`68°`), Q6 (`54°, 61°`), Q7 (`65°, 58°`), Q9 (`38°, 64°`), Q10 (`58°, 99°`), Q12 (`14 m, 8 m`); Part A (`112, 56, 90, 82, 98, 56`); `b4` (`70°, 20°, 37°, 37°`), `b5` (`62°, 62°, 70°, 118°`), `b6` (`12 cm, 15 cm, 25 cm, 11 cm`), `b8` (`120°, 60°, 90°, 75°, 105°, 60°`) — all verified.
- **`math-chain.mjs` Compliance:** Every calculation chain across `02-lesson.md` and `03-questions.md` was checked directly against `scripts/lib/math-chain.mjs` (`tokenize`, `parseChain`, `compareSides`, `opCount`, `chainsInProse`). All steps stay $\le 3$ operations per alignment, satisfy both `si = true` / `si = false` rounding tolerances (including `19.8 cm`, `20.8 cm`, `36.4 cm`, `192 cm²`, `4.47 cm`), and avoid prose words inside `=` chains.

---

## Originality, 5-Phase Inquiry, Practical Rigour & Rule 5b Audit

- **Originality & Copyright:** Zero verbatim copying from `sources/Circle Theorems — Course Content (WAEC · NECO · JAMB).pdf` or online past papers; no external national curriculum is named anywhere in `02-lesson.md` or `03-questions.md`.
- **5-Phase Inquiry Cycle:** Complete across Hub and all 7 lessons (`0. Do Now → 1. Wonder → 2. Investigate → 3. Make sense → 4. Apply → 5. Reflect & Assignment` with `L1`–`L7` competences, 45–50 min movement breaks, 1–4 self-rating, and locked solutions).
- **Practical / Diagram Rigour:** All Phase 2 precautions and `b7(a)` model answers use the **past tense** and explain error directions accurately.
- **Rule 5b (2D Paper.js vs 3D Three.js):** All geometry stages (`#lab-canvas`, `#combo-canvas`, L01–L07 `#bench-stage` & `#zoom-stage`) are specified in **2D Paper.js** (`paper-core.min.js`); only character stories (`#story-stage`) use 3D `StoryStage`, and `#sort` uses pure DOM (`sort-dnd.js`).
- **Language & Context:** Clear SS2 Nigerian English, British spelling, SI units, authentic Nigerian settings.

---

## Explainer Video Plan Audit (`02-lesson.md` § 7)

Checked against `.agents/skills/lesson-designer/references/video-criteria.md` and `scripts/video-picks.mjs`:
- `video_cap: 3` (matches `status.md`).
- Scores match exact sums of `+N` / `−N` reasons:
  - `lesson-01`: `+3 +2 +2 −3 −2 = 2` (`no`)
  - `lesson-02`: `+3 +2 +2 +1 +1 = 9` (`yes`)
  - `lesson-03`: `+3 +2 +2 +1 −3 = 5` (`yes`, dropped by cap)
  - `lesson-04`: `+3 +2 +2 +1 −3 = 5` (`yes`, dropped by cap)
  - `lesson-05`: `+3 +2 +2 +1 +1 = 9` (`yes`)
  - `lesson-06`: `+3 +2 +2 +1 = 8` (`yes`, dropped by cap)
  - `lesson-07`: `+3 +2 +2 +1 +1 = 9` (`yes`)
- Resolved recommendations: **`lesson-02, lesson-05, lesson-07`**, matching § 6 narration blueprint and `video-picks.mjs` rules with zero discrepancies.

---

## Coverage matrix

| Objective (`01-topic-map.md`) | Taught in (`02-lesson.md`) | Tested by (`03-questions.md`) |
|---|---|---|
| **LO1** (Circle parts, *subtends*, *concyclic*) | Hub Marquee; L01 § 2A Sort, § 2B Lab, § 3 Definitions & Table; L03 § 3 | L01 Q1–Q3, `b1`; L03 Q1, `b1(a–b)` |
| **LO2** (Chord–centre symmetry, RHS/SSS proofs, equal chords, Pythagoras) | Hub Tab 4 & Archetype 1; L01 § 2B Lab, § 3 Proofs & Zoom, WE 1–4, Bridge | L01 Q4–Q12, Part A, `b2`–`b8`; L07 Q12, `b6(c)` |
| **LO3** (Theorem 1 incl. reflex, same segment, semicircle $90^\circ$ & converse, isosceles radii) | Hub Tab 1; L02 § 2–4 (Bench, COD Proof Zoom, WE 1–4, Bridge) | L02 Q1–Q12, Part A, `b1`–`b8`; L07 Q3, Q4, Q6, `b4`, `b8` |
| **LO4** (Cyclic quad $180^\circ$, exterior angle, concyclic tests, $O$-vertex trap) | Hub Tab 2; L03 § 2–4 (Cyclic & Trap Bench, Proof Zoom, WE 1–4, Bridge) | L03 Q1–Q12, Part A, `b1`–`b8`; L07 Q5, Q8, `b3`, `b5(d)`, `b7(b)` |
| **LO5** (Tangent $\perp$ radius, equal tangents RHS, kite symmetry, incircle perimeter) | L04 § 2–4 (Tangent–Kite Bench, RHS Zoom, WE 1–4, Bridge) | L04 Q1–Q12, Part A, `b1`–`b8`; L07 Q7, Q10, `b5(a)` |
| **LO6** (Alternate segment theorem acute/obtuse, diameter proof, parallel-chord riders) | Hub Tab 3; L05 § 2–4 (Alt-Segment Sweep Bench, Diameter Zoom, WE 1–4, Bridge) | L05 Q1–Q12, Part A, `b1`–`b8`; L07 Q4, Q6, Q7, Q9, `b4(c)`, `b5(b)` |
| **LO7** (Intersecting chords $AX\cdot XB=CX\cdot XD$, tangent–secant, secant–secant, arc/chord mensuration) | L06 § 2–4 (Area-Product Lab, Similar-Triangles Zoom, WE 1–4, Bridge) | L06 Q1–Q12, Part A, `b1`–`b8`; L07 Q12, `b6(a,b,d)` |
| **LO8** ("Mark, Match, Move" composite solver, auxiliary lines, WAEC bracketed reasons) | Hub `solver` mode; L07 § 2–4 (Solver Bench, Aux-Line Clinic Zoom, WE 1–4, Final Audit Bridge) | L07 Q1–Q12, Part A, `b1`–`b8` |

---

## Confirmed 3D & Interactive Scenes for Renderer

Per `CLAUDE.md` Rule 5b, **all mathematical geometry stages below must be built in 2D Paper.js** (`assets/js/paper-core.min.js`, kit `circle-theorems-2d` extending `kits/plane-geometry/`), exposing coordinate-computed `derive()` readouts and whole-degree preset snapping. Only character story beats use 3D `StoryStage`, and all `#sort` activities stay pure HTML/CSS/DOM (`sort-dnd.js`).

| Scene ID | Type | Target parts / Events |
|---|---|---|
| Hub `#lab-canvas` (`StudyLab`) | **2D Paper.js** (`circle-theorems-2d`: `centre`, `cyclic-tangent`, `solver`) | Draggable $A,B,C,D$, reflex central wedge, $O$-trap toggle, composite solver spotlight; `derive()` live HUD |
| Hub `#combo-canvas` (`welcome-explorer.js`) | **2D Paper.js** (Rule 5b) | 4 explorer tabs (Central vs Rim, Same vs Opp. Segment step, Tangent–Chord Sweep bar, $c = 2\sqrt{r^2-d^2}$ curve) |
| L01–L07 `#story-stage` (`story.js`) | **3D `StoryStage`** (characters & courtyard props only) | Cast: `kemi`, `bola`, `olatunji`, `musa`; Set 1 Oke-Ado stage courtyard, Set 2 Drafting Studio (`story:0`–`4`) |
| L01 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `parts-chords`) | Parts: `centre-O`, `chord-AB`, `perp-OM`, `segment-shade`, `sector-shade`, `tangent-line`, `bisectors`; events: `l1:bench`, `l1:bench-done` |
| L01 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `chord-proof`) | 4-step RHS congruence $\triangle OAM \equiv \triangle OBM$ + 2-bisector Buried Peg recovery tab |
| L02 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `angle-centre`) | Parts: `centre-O`, `angle-AOB`, `angle-ACB`, `angle-ADB`, `reflex-arc`, `diameter-AB`, `chord-AB`; events: `l2:bench`, `l2:bench-done` |
| L02 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `theorem1-proof`) | 4-frame ray $COD$ proof ($x, x \to 2x$; $y, y \to 2y$) across inside / outside / reflex + corollaries |
| L03 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `cyclic-quad`) | Parts: `quad-PQRS`, `angle-P`, `angle-R`, `ext-angle-SRT`, `trap-PXOY`, `centre-O`; events: `l3:bench`, `l3:bench-done` |
| L03 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `cyclic-proof`) | 3-step $2P+2R=360^\circ$ proof + Concyclic Radial Slider ($d/r$ from $0$ to $1.5$) |
| L04 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `tangent-kite`) | Parts: `radius-OM`, `tangent-KM`, `tangent-KN`, `right-angle-M`, `axis-OK`, `chord-MN`, `kite-OMKN`; events: `l4:bench`, `l4:bench-done` |
| L04 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `tangent-proof`) | 3-step RHS fold $\triangle OMK \equiv \triangle ONK$ + Isosceles $\triangle KMN$ mode |
| L05 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `alt-segment`) | Parts: `tangent-TMU`, `chord-MP`, `angle-UMP`, `angle-MRP`, `angle-MSP`, `sweep-wedge`; events: `l5:bench`, `l5:bench-done` |
| L05 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `alt-proof`) | 3-frame diameter $MD$ proof + Twin-Tangents Parallel-Chord mode |
| L06 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `intersecting-chords`) | Parts: `chord-AB`, `chord-CD`, `junction-X`, `area-box-1`, `area-box-2`, `tangent-PT`, `whole-secant-PF`; events: `l6:bench`, `l6:bench-done` |
| L06 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `chords-proof`) | $\triangle AXC \sim \triangle DXB$ & $\triangle PTE \sim \triangle PFT$ pull-apart proof + Arc/Chord triangle |
| L07 `#bench-stage` (`bench`) | **2D Paper.js** (`circle-theorems-2d`: `solver`) | Parts: `preset-picker`, `mark-btn`, `aux-btn`, `shape-overlay`, `reason-picker`, `audit-board`; events: `l7:bench`, `l7:bench-done` |
| L07 `#zoom-stage` (`zoom`) | **2D Paper.js** (`circle-theorems-2d`: `auxiliary-clinic`) | Side-by-side unmarked vs auxiliary-radii/diameter clinic + WAEC reason grader |
