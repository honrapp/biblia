/* Uso: node legacy/tools/validate-stories-nt.js
   Confere DATA.stories do Novo Testamento (n 16–30): campos, temas, pessoas, todas as referências
   (ref, key, related e marcações {{...}} / {{q:...}}) contra a NVI, '?' fora de `question`
   e trechos entre aspas que não estejam literalmente na NVI. Lógica de referências como em validate-armor-law.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
vm.runInContext("DATA.people = DATA.people || [];", ctx);
fs.readdirSync(path.join(P, "content")).filter(f => /^people-.*\.js$/.test(f)).sort().forEach(f => run(path.join(P, "content", f)));
const D = ctx.DATA;
const BOOKS_SRC = D.books;
// Carrega o arquivo de histórias isoladamente (global.DATA = {}; eval)
global.DATA = {};
eval(fs.readFileSync(path.join(P, "content", "stories-nt.js"), "utf8"));
const S = (global.DATA.stories || []).filter(s => s.testament === "nt");
const NVI = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^\uFEFF/, ""));

function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = BOOKS_SRC.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const keyOf = s => fold(s).replace(/[\s.º°ª]/g, "");
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = keyOf(k); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(keyOf(raw)); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;

const errs = [], warns = [], err = m => errs.push(m);
let nRefs = 0;
function checkRef(s, where, opts = {}) {
  nRefs++;
  const m = String(s).match(RE); const b = m && lookup(m[1]);
  if (!b) { err(`${where}: referência não reconhecida "${s}"`); return null; }
  if (!m[2]) { err(`${where}: informe o capítulo em "${s}"`); return null; }
  const chs = NVI[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) { err(`${where}: capítulo inexistente "${s}"`); return null; }
  if (!m[3]) { // intervalo de capítulos ("Mt 5-7")
    if (!opts.chapters || !m[4]) { err(`${where}: informe capítulo e versículo em "${s}"`); return null; }
    if (!chs[+m[4] - 1] || +m[4] < c) err(`${where}: intervalo de capítulos inválido "${s}"`);
    return { b, c, chapterRange: true };
  }
  const n = chs[c - 1].length;
  if (+m[3] > n || +m[3] < 1) err(`${where}: versículo inexistente "${s}" (${b.name} ${c} tem ${n})`);
  if (m[4] && !m[5]) { if (+m[4] > n) err(`${where}: fim de intervalo inexistente "${s}"`); if (+m[4] < +m[3]) err(`${where}: intervalo invertido "${s}"`); }
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) err(`${where}: fim inexistente "${s}"`); }
  return { b, c, v1: +m[3], v2: m[4] && !m[5] ? +m[4] : +m[3], cross: !!m[5] };
}
const NVITXT = fold(NVI.map(b => b.chapters.flat().join(" ")).join(" ")).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ");
const normQ = s => fold(s).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const words = t => t.replace(/\{\{[^}]*\}\}/g, " ").split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length;
function checkText(t, where) {
  if (typeof t !== "string" || !t.trim()) { err(`${where}: texto vazio`); return; }
  if (t.includes("?")) err(`${where}: contém '?' (perguntas só em question)`);
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    let inner = m[1];
    if (/^[gte]:/.test(inner)) continue;
    if (inner.startsWith("q:")) {
      inner = inner.slice(2);
      if (t.trim() !== m[0]) err(`${where}: {{q:...}} deve ficar sozinho no parágrafo`);
    }
    checkRef(inner, `${where} {{${m[1]}}}`);
  }
  if (/\{\{[^}]*$|^[^{]*\}\}/.test(t)) err(`${where}: marcação {{ }} malformada`);
  for (const m of t.matchAll(/[“"]([^”"]{3,300})[”"]/g)) {
    const q = normQ(m[1].replace(/\{\{[^}]*\}\}/g, ""));
    if (q.split(" ").length >= 2 && !NVITXT.includes(q)) warns.push(`${where}: aspas não encontradas literalmente na NVI: "${m[1].slice(0, 70)}"`);
  }
}
const THEMES = ["Fé", "Coragem", "Perdão", "Arrependimento", "Esperança", "Obediência", "Sofrimento", "Misericórdia", "Recomeço", "Amor", "Serviço", "Integridade", "Providência", "Libertação", "Identidade de Jesus"];
const PEOPLE = new Set((D.people || []).map(p => p.id));
if (!PEOPLE.size) err("DATA.people não carregado");
const paras = (arr, where, min, max, wmin, wmax) => {
  if (!Array.isArray(arr) || arr.length < min || arr.length > max) { err(`${where}: ${min}-${max} parágrafos`); return; }
  arr.forEach((p, i) => checkText(p, `${where}[${i}]`));
  const w = words(arr.join(" "));
  if (w < wmin || w > wmax) warns.push(`${where}: ${w} palavras (esperado ${wmin}-${wmax})`);
};

if (S.length !== 15) err(`devem ser 15 histórias do NT (há ${S.length})`);
const ids = new Set();
S.forEach((s, i) => {
  const w = `stories[${s.id || i}]`;
  if (s.n !== 16 + i) err(`${w}.n deve ser ${16 + i} (é ${s.n})`);
  if (!s.id || ids.has(s.id)) err(`${w}: id ausente ou duplicado`); ids.add(s.id);
  ["title", "tagline", "question"].forEach(k => { if (typeof s[k] !== "string" || !s[k].trim()) err(`${w}.${k} ausente`); });
  ["title", "tagline"].forEach(k => { if (String(s[k]).includes("?")) err(`${w}.${k} contém '?'`); });
  if (s.question && !/\?$/.test(s.question.trim())) err(`${w}.question deve terminar com '?'`);
  checkRef(s.ref, `${w}.ref`, { chapters: true });
  const k = checkRef(s.key, `${w}.key`);
  if (k && (k.cross || k.v2 - k.v1 > 2)) err(`${w}.key deve ter no máximo 3 versículos`);
  if (!Array.isArray(s.themes) || s.themes.length < 2 || s.themes.length > 3) err(`${w}.themes: 2-3 itens`);
  (s.themes || []).forEach(t => { if (!THEMES.includes(t)) err(`${w}.themes: tema fora da lista "${t}"`); });
  if (!Array.isArray(s.people)) err(`${w}.people deve ser lista`);
  (s.people || []).forEach(p => { if (!PEOPLE.has(p)) err(`${w}.people: id inexistente "${p}"`); });
  paras(s.story, `${w}.story`, 3, 7, 150, 250);
  paras(s.world, `${w}.world`, 2, 3, 100, 160);
  paras(s.meaning, `${w}.meaning`, 2, 3, 120, 180);
  const nq = (s.story || []).filter(p => /^\{\{q:/.test(p)).length;
  const allQ = ["story", "world", "meaning"].flatMap(f => s[f] || []).filter(p => /\{\{q:/.test(p)).length;
  if (allQ < 1 || allQ > 3) err(`${w}: use 1-3 citações {{q:...}} (há ${allQ})`);
  if (s.jesus !== undefined) checkText(s.jesus, `${w}.jesus`);
  if (!Array.isArray(s.related) || s.related.length < 2 || s.related.length > 4) err(`${w}.related: 2-4 itens`);
  (s.related || []).forEach((r, j) => checkRef(r, `${w}.related[${j}]`, { chapters: true }));
});

warns.forEach(w => console.log("AVISO  " + w));
errs.forEach(e => console.log("ERRO   " + e));
console.log(`stories NT: ${S.length} histórias | ${nRefs} referências conferidas`);
console.log(`${errs.length} erro(s), ${warns.length} aviso(s)`);
process.exit(errs.length ? 1 : 0);
