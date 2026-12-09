/* Uso: node validate-intros.js <arquivo-de-introducoes.js> [ids esperados separados por vírgula]
   Verifica esquema, referências bíblicas, ids de temas/glossário/fontes. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const ctx = { console };
vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
run(path.join(P, "2-data-ref.js"));
vm.runInContext("DATA.bookIntros = {};", ctx);
const file = process.argv[2];
run(file);
const DATA = ctx.DATA;
const expected = (process.argv[3] || "").split(",").filter(Boolean);

function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = DATA.books.map(([id, name, abbr, chapters, cat, aliases]) => ({ id, name, abbr, chapters, aliases }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const keyOf = s => fold(s).replace(/[\s.º°ª]/g, "");
const KEYS = new Map();
BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = keyOf(k); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(keyOf(raw)); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
const errs = [];
function checkRef(s, where) {
  const m = String(s).match(RE); const b = m && lookup(m[1]);
  if (!b) return errs.push(`${where}: referência não reconhecida "${s}"`);
  if (m[2] && (+m[2] < 1 || +m[2] > b.chapters)) errs.push(`${where}: capítulo fora do livro "${s}" (${b.name} tem ${b.chapters})`);
  if (m[4] && !m[3] && +m[4] > b.chapters) errs.push(`${where}: intervalo de capítulos fora do livro "${s}"`);
}
const THEMES = new Set(DATA.themes.map(t => t.id)), GL = new Set(DATA.glossary.map(g => g.id)), SRC = new Set(DATA.sources.map(s => s.id));
function checkText(t, where) {
  if (typeof t !== "string" || !t.trim()) return errs.push(`${where}: texto vazio`);
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    const mm = m[1].match(/^([gtp]):([^|]+)\|(.+)$/);
    if (mm) { if (mm[1] === "g" && !GL.has(mm[2])) errs.push(`${where}: termo de glossário inexistente ${mm[2]}`); if (mm[1] === "t" && !THEMES.has(mm[2])) errs.push(`${where}: tema inexistente ${mm[2]}`); }
    else checkRef(m[1], where);
  }
  if (/\{\{[^}]*$|^[^{]*\}\}/.test(t)) errs.push(`${where}: chaves desbalanceadas`);
}
const STR = ["summary", "keyword", "message", "name", "date", "audience", "context", "genre", "purpose", "themesText", "people", "places", "structureNote", "contribution", "lessons"];
const intros = DATA.bookIntros;
expected.forEach(id => { if (!intros[id]) errs.push(`faltando: ${id}`); });
for (const [id, I] of Object.entries(intros)) {
  if (!BOOK[id]) { errs.push(`id de livro inválido: ${id}`); continue; }
  STR.forEach(k => checkText(I[k], `${id}.${k}`));
  if (!Array.isArray(I.authorship) || I.authorship.length < 1) errs.push(`${id}.authorship deve ser lista`); else I.authorship.forEach((a, i) => { if (!a.label) errs.push(`${id}.authorship[${i}].label`); checkText(a.text, `${id}.authorship[${i}]`); });
  if (!Array.isArray(I.themes) || I.themes.some(t => !THEMES.has(t))) errs.push(`${id}.themes: use apenas ${[...THEMES].join(", ")}`);
  if (!Array.isArray(I.structure) || I.structure.length < 2) errs.push(`${id}.structure: mínimo 2 partes`); else I.structure.forEach((s, i) => { if (!s.range || !s.title) errs.push(`${id}.structure[${i}] incompleto`); checkRef(s.ref, `${id}.structure[${i}].ref`); });
  ["keyVerses", "connections"].forEach(k => { if (!Array.isArray(I[k]) || I[k].length < 2) errs.push(`${id}.${k}: mínimo 2`); else I[k].forEach((x, i) => { checkRef(x.ref, `${id}.${k}[${i}].ref`); checkText(x.why || x.text, `${id}.${k}[${i}]`); }); });
  if (!Array.isArray(I.sources) || !I.sources.length || I.sources.some(s => !SRC.has(s))) errs.push(`${id}.sources: use apenas ${[...SRC].join(", ")}`);
  if (/NVI diz|segundo a NVI:/i.test(JSON.stringify(I))) errs.push(`${id}: evite apresentar citações da NVI`);
}
console.log(errs.length ? errs.join("\n") : `OK — ${Object.keys(intros).length} introduções válidas: ${Object.keys(intros).join(", ")}`);
process.exit(errs.length ? 1 : 0);
