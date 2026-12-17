# analysis-bench

Parametric 3D qualitative-analysis bench (Three.js, classic script).
`window.AnalysisBench.create(opts)` returns a group with `update(dt,t)`, `setState`, `action('test')`, `reading()`, `highlight(part)`.

Modes: `preliminary`, `cations-basic`, `cations-advanced`, `anions`, `gases`, `organic`, `unknown`.
Reagents: `naoh`, `nh3`, `ki`, `k2cro4`, `ba`, `ag`, `ring`, `hcl`, `fehling`, `iodine`, `biuret`, `sudan`, `flame`.
First used in `ss3-chem-qualitative-analysis`.
