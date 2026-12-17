# analysis-zoom (v3)

Studio-grade particle-level 3D concept zoom for qualitative analysis (Three.js, classic script, 100% offline).

- **API:** `window.AnalysisZoom = { create(opts), modes, makeHighlighter }`
- **Return contract:** `THREE.Group` with `.group`, `.parts` (`stage`, `beaker`, `tube`, `content`, `ions`), `.setState({mode})`, `.action("run"|"reset")`, `.reading()` (`{ observation, counter }`), `.update(dt, t)`, `.tick`, `.reset()`, `.highlight(partName, colorHex)`.
- **14 Modes:** `hydrate`, `flame`, `hydroxide`, `ammine`, `amphoteric`, `confirm`, `gas`, `dichromate`, `acidify`, `brownring`, `organic`, `iodine`, `examiner`, `confirmed`.
- First used in `ss3-chem-qualitative-analysis`.
