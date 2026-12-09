/* Uso: node legacy/tools/validate-stories-at.js
   Confere DATA.stories (Antigo Testamento, n 1-15) de legacy/parts/content/stories-at.js: esquema, temas, pessoas,
   todas as referências (ref, key, related e marcações {{...}} / {{q:...}}) contra o texto da NVI,
   '?' fora de `question` e trechos entre aspas que não estejam literalmente na NVI. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
vm.runInContext("DATA.people = DATA.people || [];", ctx);
fs.readdirSync(path.join(P, "content")).filter(f => /^people-.*\.js$/.test(f)).sort().forEach(f => run(path.join(P, "content", f)));
const D = ctx.DATA;
const PEOPLE = new Set((D.people || []).map(p => p.id));
// Carrega o arquivo de histórias isolado (global.DATA = {}; eval), como pede a especificação.
global.DATA = {};
eval(fs.readFileSync(path.join(P, "content", "stories-at.js"), "utf8"));
const S = (global.DATA.stories || []).filter(s => s.testament === "at");
const NVI = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^\uFEFF/, ""));

// Mapeamento de livros, como em validate-armor-law.js
function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const keyOf = s => fold(s).replace(/[\s.\u00ba\u00b0\u00aa]/g, "");
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = keyOf(k); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(keyOf(raw)); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;

const errs = [], warns = [], err = m => errs.push(m);
let nRefs = 0;
// allowChapters: aceita "Gn 22" ou "Gn 37-50" (só capítulos)
function checkRef(s, where, allowChapters) {
  nRefs++;
  const m = String(s).match(RE); const b = m && lookup(m[1]);
  if (!b) { err(`${where}: referência não reconhecida "${s}"`); return null; }
  if (!m[2]) { err(`${where}: informe o capítulo em "${s}"`); return null; }
  const chs = NVI[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) { err(`${where}: capítulo inexistente "${s}"`); return null; }
  if (!m[3]) {
    if (!allowChapters) { err(`${where}: informe capítulo e versículo em "${s}"`); return null; }
    if (m[5]) { err(`${where}: formato inválido "${s}"`); return null; }
    if (m[4]) { if (!chs[+m[4] - 1]) err(`${where}: capítulo final inexistente "${s}"`); if (+m[4] <= c) err(`${where}: intervalo de capítulos inválido "${s}"`); }
    return { b, c, v1: 1, v2: chs[c - 1].length, chapters: true };
  }
  const n = chs[c - 1].length;
  if (+m[3] > n || +m[3] < 1) err(`${where}: versículo inexistente "${s}" (${b.name} ${c} tem ${n})`);
  if (m[4] && !m[5]) { if (+m[4] > n) err(`${where}: fim de intervalo inexistente "${s}"`); if (+m[4] < +m[3]) err(`${where}: intervalo invertido "${s}"`); }
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) err(`${where}: fim inexistente "${s}"`); }
  return { b, c, v1: +m[3], v2: m[4] && !m[5] ? +m[4] : +m[3], cross: !!m[5] };
}
const NVITXT = fold(NVI.map(b => b.chapters.flat().join(" ")).join(" ")).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ");
const normQ = s => fold(s).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const words = arr => arr.join(" ").replace(/\{\{q:[^}]*\}\}/g, "").replace(/\{\{(?:[pgte]:[^|}]*\|)?([^}]*)\}\}/g, "$1").split(/\s+/).filter(Boolean).length;
function checkText(t, where) {
  let q = 0;
  if (typeof t !== "string" || !t.trim()) { err(`${where}: texto vazio`); return 0; }
  if (t.includes("?")) err(`${where}: contém '?' (perguntas só em question)`);
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    let inner = m[1];
    if (/^p:/.test(inner)) { const id = inner.slice(2).split("|")[0]; if (!PEOPLE.has(id)) err(`${where}: pessoa inexistente em {{${inner}}}`); continue; }
    if (/^[gte]:/.test(inner)) continue;
    if (inner.startsWith("q:")) {
      inner = inner.slice(2); q++;
      if (t.trim() !== m[0]) err(`${where}: {{q:...}} deve ficar sozinho no parágrafo`);
      const r = checkRef(inner, `${where} {{${m[1]}}}`);
      if (r && (r.cross || r.v2 - r.v1 > 4)) warns.push(`${where}: citação longa {{${m[1]}}} (prefira até 5 versículos)`);
      continue;
    }
    checkRef(inner, `${where} {{${m[1]}}}`);
  }
  if (/\{\{[^}]*$|^[^{]*\}\}/.test(t)) err(`${where}: marcação {{ }} malformada`);
  for (const m of t.matchAll(/[“"‘]([^”"’]{3,300})[”"’]/g)) {
    const qq = normQ(m[1].replace(/\{\{[^}]*\}\}/g, ""));
    if (qq.split(" ").length >= 2 && !NVITXT.includes(qq)) warns.push(`${where}: aspas não encontradas literalmente na NVI: "${m[1].slice(0, 70)}"`);
  }
  return q;
}
const THEMES = ["Fé", "Coragem", "Perdão", "Arrependimento", "Esperança", "Obediência", "Sofrimento", "Misericórdia", "Recomeço", "Amor", "Serviço", "Integridade", "Providência", "Libertação"];
const FIELDS = ["id", "n", "testament", "title", "tagline", "question", "ref", "key", "themes", "people", "story", "world", "meaning", "related"];
const isQ = p => /^\s*\{\{q:[^}]+\}\}\s*$/.test(p);
const info = [];

if (S.length !== 15) err(`devem ser 15 histórias do AT (há ${S.length})`);
const ids = new Set();
S.forEach((s, i) => {
  const w = `stories[${s.id || i}]`;
  FIELDS.forEach(k => { if (s[k] === undefined || s[k] === "") err(`${w}: campo ${k} ausente`); });
  Object.keys(s).forEach(k => { if (!FIELDS.includes(k) && k !== "jesus") err(`${w}: campo desconhecido ${k}`); });
  if (s.n !== i + 1) err(`${w}.n deve ser ${i + 1} (é ${s.n})`);
  if (ids.has(s.id)) err(`id duplicado: ${s.id}`); ids.add(s.id);
  if (s.id && !/^[a-z0-9-]+$/.test(s.id)) err(`${w}.id inválido`);
  if (s.testament !== "at") err(`${w}.testament deve ser "at"`);
  ["title", "tagline"].forEach(k => { if (typeof s[k] === "string" && s[k].includes("?")) err(`${w}.${k} contém '?'`); });
  if (typeof s.question !== "string" || !s.question.trim().endsWith("?")) err(`${w}.question deve terminar com '?'`);
  else if ((s.question.match(/\?/g) || []).length !== 1) err(`${w}.question: use uma única interrogação`);
  checkRef(s.ref, `${w}.ref`, true);
  const k = checkRef(s.key, `${w}.key`);
  if (k && (k.cross || k.v2 - k.v1 > 2)) err(`${w}.key deve ter no máximo 3 versículos`);
  if (!Array.isArray(s.themes) || s.themes.length < 2 || s.themes.length > 3) err(`${w}.themes: 2-3 temas`);
  (s.themes || []).forEach(t => { if (!THEMES.includes(t)) err(`${w}.themes: tema fora da lista "${t}"`); });
  if (!Array.isArray(s.people)) err(`${w}.people deve ser lista`);
  (s.people || []).forEach(p => { if (!PEOPLE.has(p)) err(`${w}.people: id inexistente "${p}"`); });
  let q = 0;
  const sec = (key, min, max) => {
    const a = s[key];
    if (!Array.isArray(a)) { err(`${w}.${key} deve ser lista`); return; }
    const np = a.filter(p => !isQ(p)).length;
    if (np < min || np > max) err(`${w}.${key}: ${min}-${max} parágrafos (há ${np})`);
    a.forEach((p, j) => { q += checkText(p, `${w}.${key}[${j}]`); });
  };
  sec("story", 3, 6); sec("world", 2, 3); sec("meaning", 2, 3);
  if (s.jesus !== undefined) q += checkText(s.jesus, `${w}.jesus`);
  if (q < 1 || q > 3) err(`${w}: use 1-3 citações {{q:...}} (há ${q})`);
  if (!Array.isArray(s.related) || s.related.length < 2 || s.related.length > 4) err(`${w}.related: 2-4 referências`);
  (s.related || []).forEach((r, j) => checkRef(r, `${w}.related[${j}]`));
  if (Array.isArray(s.story) && Array.isArray(s.world) && Array.isArray(s.meaning))
    info.push(`${String(s.n).padStart(2)} ${s.id.padEnd(28)} palavras: story ${words(s.story)}, world ${words(s.world)}, meaning ${words(s.meaning)}`);
});

info.forEach(l => console.log("INFO   " + l));
warns.forEach(w => console.log("AVISO  " + w));
errs.forEach(e => console.log("ERRO   " + e));
console.log(`stories AT: ${S.length} histórias | ${nRefs} referências conferidas`);
console.log(`${errs.length} erro(s), ${warns.length} aviso(s)`);
process.exit(errs.length ? 1 : 0);
