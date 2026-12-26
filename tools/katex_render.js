// Batch KaTeX rendering: reads [{t: tex, d: displayMode}] on stdin, prints [html|{err}] as JSON.
const katex = require("./node_modules/katex");
const MACROS = {
  "\\ket": "\\left|#1\\right\\rangle", "\\bra": "\\left\\langle #1\\right|", "\\braket": "\\left\\langle #1\\middle|#2\\right\\rangle",
  "\\ketbra": "\\left|#1\\middle\\rangle\\!\\middle\\langle #2\\right|", "\\expval": "\\left\\langle #1\\right\\rangle",
  "\\Tr": "\\operatorname{Tr}", "\\tr": "\\operatorname{tr}", "\\abs": "\\left|#1\\right|", "\\norm": "\\left\\lVert #1\\right\\rVert",
  "\\C": "\\mathbb{C}", "\\R": "\\mathbb{R}", "\\Z": "\\mathbb{Z}", "\\N": "\\mathbb{N}", "\\dg": "^{\\dagger}",
  "\\Bc": "B_{\\mathrm{c}}", "\\Bcone": "B_{\\mathrm{c1}}", "\\Bctwo": "B_{\\mathrm{c2}}", "\\Tc": "T_{\\mathrm{c}}", "\\kB": "k_{\\mathrm B}", "\\Re": "\\operatorname{Re}", "\\Im": "\\operatorname{Im}", "\\ee": "\\mathrm{e}", "\\up": "\\uparrow", "\\dn": "\\downarrow",
  "\\sgn": "\\operatorname{sgn}", "\\diag": "\\operatorname{diag}",
};
const items = JSON.parse(require("fs").readFileSync(0, "utf8"));
const out = items.map(({ t, d }) => {
  try { return katex.renderToString(t, { displayMode: d, throwOnError: true, macros: { ...MACROS }, strict: "ignore" }); }
  catch (e) { return { err: String(e.message || e) }; }
});
process.stdout.write(JSON.stringify(out));
