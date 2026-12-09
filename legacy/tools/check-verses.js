/* Confere se todo capítulo:versículo citado nas introduções existe no texto da NVI do projeto. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const ctx = { console, window: {} }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js")); run(path.join(P, "2-data-ref.js")); run(path.join(P, "3-data-overview.js"));
vm.runInContext("DATA.bookIntros = {};", ctx);
fs.readdirSync(path.join(P, "intros")).forEach(f => run(path.join(P, "intros", f)));
const NVI = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^\uFEFF/, ""));
const D = ctx.DATA;
function fold(s) { s = String(s); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, ch, cat, al], i) => ({ id, name, abbr, ch, al, i }));
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.al].forEach(k => { const key = fold(k).replace(/[\s.]/g, ""); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const look = r => { const x = r.toLowerCase().replace(/[\s.]/g, ""); if (x === "jó" || x === "job") return BOOKS.find(b => b.id === "jo"); return KEYS.get(fold(r).replace(/[\s.]/g, "")); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
const bad = [];
function check(ref, where) {
  const m = ref.match(RE); if (!m) return; const b = look(m[1]); if (!b || !m[2]) return;
  const chs = NVI[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) return bad.push(`${where}: ${ref} (capítulo inexistente)`);
  if (m[3] && +m[3] > chs[c - 1].length) bad.push(`${where}: ${ref} (${b.name} ${c} tem ${chs[c - 1].length} versículos)`);
  if (m[3] && m[4] && !m[5] && +m[4] > chs[c - 1].length) bad.push(`${where}: ${ref} (fim do intervalo além de ${chs[c - 1].length})`);
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) bad.push(`${where}: ${ref} (fim inexistente)`); }
}
const walk = (o, where) => {
  if (typeof o === "string") { for (const m of o.matchAll(/\{\{(.+?)\}\}/g)) if (!/^[gtp]:/.test(m[1])) check(m[1], where); return; }
  if (Array.isArray(o)) return o.forEach((x, i) => walk(x, where));
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { if (k === "ref" && typeof v === "string") check(v, where + "." + k); else walk(v, where + "." + k); }
};
walk(D.bookIntros, "intros"); walk(D.themes, "temas"); walk(D.glossary, "glossario"); walk(D.overview, "visao"); walk(D.timeline, "tempo");
console.log(Object.keys(D.bookIntros).length + " introduções");
console.log(bad.length ? bad.join("\n") : "Todas as referências existem no texto da NVI.");
