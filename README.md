# Superconductivity Mastery

A complete, free, interactive course on superconductivity: **type I and type II in full**, from zero resistance to the research frontier.

**Open the course: https://gokaran-shukla.github.io/superconductivity-course/**

- **31 modules in 8 parts**: foundations, type I, Ginzburg–Landau theory, type II, microscopic theory, Josephson physics, materials, applications and measurement
- **Built on ten standard books** (Tinkham, Rose-Innes and Rhoderick, de Gennes, Schrieffer, Annett, Poole and others, Ketterson and Song, Fossheim and Sudbø, Mangin and Kahn, Combescot). All 154 chapters are mapped to lessons, and every module compares what the books say
- **Tinkham, chapter by chapter**: a study guide for each of his 11 chapters
- 136 quizzes, 62 auto-graded Python exercises, 31 interactive simulations
- After every module a project with a complete program, its real output and a line-by-line explanation: an Eliashberg solver, the vortex and wall problems of Ginzburg–Landau theory, a critical-state simulator, a dc SQUID, a transmon, pairing symmetry from repulsion and more
- For beginners: plain-words openings, a glossary in the page, a first-reading mode and one-page summaries

Python runs in your browser. Nothing to install.

## The course library

[`assets/sc.py`](assets/sc.py) contains constants, a table of materials, and short functions for the BCS gap, the density of states, critical fields and the Allen–Dynes formula. It needs only NumPy.

## Build and test

```bash
cd tools && npm ci && cd ..       # KaTeX for the formulas
pip install markdown pygments numpy scipy
python3 tools/build.py            # writes docs/
python3 tools/check.py            # runs every program and exercise
```

How to write modules: [`tools/AUTHORING.md`](tools/AUTHORING.md).

## About the books

Text, programs and exercises are original. The map to the books is based on their published tables of contents. Nothing is copied from them, and they remain worth reading.

## Author and licence

Gokaran Shukla · [ORCID 0000-0001-9332-3332](https://orcid.org/0000-0001-9332-3332) · gokaran.shukla@gmail.com

Text and figures: CC BY 4.0. Code: MIT.
