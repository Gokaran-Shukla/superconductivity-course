# Authoring guide

Each module is `content/NN-slug.md` with front matter: `title`, `part`, `focus`, `time`, `summary` (text after " Project - " is dropped on the home page), `tag` (one plain sentence) and `first` (sections for a first reading).

Order in a module: introduction, `:::start` card, sections `## N.k Title`, `## This module on one page`, `## Challenge questions`, `## Plan your project: …` with one `:::answer` holding a program, its output and the walkthrough, `## The research frontier`, `## Ten books, one chapter`, further reading.

| Block | Syntax |
|---|---|
| Quiz | `:::quiz single` or `:::quiz multi`, options `- [x]` / `- [ ]`, explanation lines with `>` |
| Exercise | `:::exercise Title`, prompt, ```` ```python starter ````, `solution`, `tests`, then the walkthrough |
| Start card | `:::start` with `plain:`, `can:`, `words:` (every word must be in `_glossary.md`) |
| Widget | `:::widget name` (functions in `assets/widgets.js`) |
| Ten books | `:::merge` with `all:`, lines `key 4:8.1,8.2; 5:11.1 \| what it adds`, `differ:` |
| Further reading | `:::books` with `key \| where \| why` |
| Answer, note | `:::answer Title`, `:::note Title`, `:::warn`, `:::tip`, `:::deep` |

The chapter map is collected from the `:::merge` blocks. The build stops if a chapter listed in `_tenbooks.json` is mapped to no section. The Tinkham guide is `_tinkham.md`.

Math is `$…$` and `$$…$$` (KaTeX at build time). Macros such as `\Bc`, `\Bcone`, `\Bctwo`, `\Tc`, `\kB`, `\ee` are in `tools/katex_render.js`.

Conventions: SI units, critical fields as $B=\mu_0H$ in tesla, pair charge $-2e$, $N(0)$ per spin.

```bash
python3 tools/build.py
python3 tools/check.py [module prefix ...]
```
