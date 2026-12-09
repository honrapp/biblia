/* Uso: node validate-data.js <themes|glossary|timeline> <arquivo.js> [arquivo2.js ...]
   Carrega a base (livros, fontes, introduções) e os arquivos indicados e verifica
   esquema, ids, referências bíblicas (capítulo E versículo conferidos no texto da NVI)
   e links internos {{g:id|...}} / {{t:id|...}}. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const kind = process.argv[2], files = process.argv.slice(3);
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
run(path.join(P, "2-data-ref.js")); /* conteúdo antigo: base para ids existentes */
const OLD = { themes: ctx.DATA.themes.map(t => t.id), glossary: ctx.DATA.glossary.map(g => g.id) };
vm.runInContext("DATA.bookIntros = {};", ctx);
fs.readdirSync(path.join(P, "intros")).forEach(f => run(path.join(P, "intros", f)));
/* carrega os arquivos novos já existentes (para validar links cruzados) */
const C = path.join(P, "content");
const all = fs.existsSync(C) ? fs.readdirSync(C).map(f => path.join(C, f)) : [];
const glossFiles = all.filter(f => /glossary/.test(f)), themeFile = all.find(f => /themes/.test(f));
if (glossFiles.length) { vm.runInContext("DATA.glossary = [];", ctx); glossFiles.forEach(run); }
if (themeFile) run(themeFile);
files.forEach(f => { if (!glossFiles.includes(path.resolve(f)) && path.resolve(f) !== themeFile) { if (kind === "glossary") vm.runInContext("DATA.glossary = DATA.glossary || [];", ctx); run(f); } });
const D = ctx.DATA;
const NVI = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^\uFEFF/, ""));

function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const keyOf = s => fold(s).replace(/[\s.º°ª]/g, "");
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = keyOf(k); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(keyOf(raw)); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
const errs = [], err = m => errs.push(m);
function checkRef(s, where) {
  const m = String(s).match(RE); const b = m && lookup(m[1]);
  if (!b) return err(`${where}: referência não reconhecida "${s}"`);
  if (!m[2]) return;
  const chs = NVI[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) return err(`${where}: capítulo inexistente "${s}" (${b.name} tem ${b.chapters})`);
  if (m[3] && +m[3] > chs[c - 1].length) err(`${where}: versículo inexistente "${s}" (${b.name} ${c} tem ${chs[c - 1].length})`);
  if (m[3] && m[4] && !m[5] && +m[4] > chs[c - 1].length) err(`${where}: fim de intervalo inexistente "${s}"`);
  if (!m[3] && m[4] && +m[4] > b.chapters) err(`${where}: intervalo de capítulos inexistente "${s}"`);
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) err(`${where}: fim inexistente "${s}"`); }
}
const ids = f => fs.readFileSync(path.join(__dirname, f), 'utf8').split(/\s+/).filter(Boolean);
const THEMES = new Set([...(D.themes || []).map(t => t.id), ...ids('ids-themes.txt')]), GL = new Set([...(D.glossary || []).map(g => g.id), ...ids('ids-glossary-1.txt'), ...ids('ids-glossary-2.txt')]);
function checkText(t, where, required = true) {
  if (typeof t !== "string" || !t.trim()) { if (required) err(`${where}: texto vazio`); return; }
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    const mm = m[1].match(/^([gtp]):([^|]+)\|(.+)$/);
    if (mm) { if (mm[1] === "g" && !GL.has(mm[2])) err(`${where}: termo de glossário inexistente "${mm[2]}"`); if (mm[1] === "t" && !THEMES.has(mm[2])) err(`${where}: tema inexistente "${mm[2]}"`); }
    else checkRef(m[1], where);
  }
}
const checkChKey = (k, where) => { const i = String(k).lastIndexOf("-"); const b = BOOK[k.slice(0, i)], c = +k.slice(i + 1); if (!b || !(c >= 1 && c <= b.chapters)) err(`${where}: chave de capítulo inválida "${k}" (use "livroId-capítulo", ex.: "genesis-1")`); };
const uniq = (arr, what) => { const s = new Set(); arr.forEach(x => { if (s.has(x)) err(`${what} duplicado: ${x}`); s.add(x); }); };

if (kind === "themes") {
  const T = D.themes;
  if (!Array.isArray(T) || T.length < 25) err(`DATA.themes deve ter pelo menos 25 temas (tem ${T ? T.length : 0})`);
  uniq(T.map(t => t.id), "id de tema");
  OLD.themes.forEach(id => { if (!THEMES.has(id)) err(`tema existente removido: ${id} (mantenha os ids antigos)`); });
  T.forEach(t => {
    const w = `tema ${t.id}`;
    ["title", "group", "summary"].forEach(k => { if (!t[k]) err(`${w}.${k} ausente`); });
    checkText(t.intro, w + ".intro");
    if (!Array.isArray(t.usages) || t.usages.length < 2) err(`${w}.usages: mínimo 2`); else t.usages.forEach((u, i) => { if (!u.label) err(`${w}.usages[${i}].label`); checkText(u.text, `${w}.usages[${i}]`); });
    if (!Array.isArray(t.passages) || t.passages.length < 5) err(`${w}.passages: mínimo 5`); else t.passages.forEach((p, i) => { checkRef(p.ref, `${w}.passages[${i}].ref`); checkText(p.context, `${w}.passages[${i}].context`); });
    (t.chapters || []).forEach(k => checkChKey(k, w + ".chapters"));
    if (!Array.isArray(t.books) || !t.books.length) err(`${w}.books: liste ids de livros em que o tema se destaca`); else t.books.forEach(b => { if (!BOOK[b]) err(`${w}.books: id inválido ${b}`); });
    (t.related || []).forEach(r => { if (!THEMES.has(r)) err(`${w}.related: tema inexistente ${r}`); });
    if (t.application) checkText(t.application, w + ".application");
  });
}
if (kind === "glossary") {
  const G = D.glossary;
  uniq(G.map(g => g.id), "id de termo");
  uniq(G.map(g => fold(g.term)), "termo");
  G.forEach(g => {
    const w = `termo ${g.id}`;
    ["term", "cat"].forEach(k => { if (!g[k]) err(`${w}.${k} ausente`); });
    checkText(g.def, w + ".def");
    if (!Array.isArray(g.refs)) err(`${w}.refs deve ser lista`); else g.refs.forEach(r => checkRef(r, w + ".refs"));
    if (!Array.isArray(g.chapters)) err(`${w}.chapters deve ser lista`); else g.chapters.forEach(k => checkChKey(k, w + ".chapters"));
    (g.see || []).forEach(s => { if (!GL.has(s)) err(`${w}.see: termo inexistente ${s}`); });
  });
  console.log(`Total no glossário (todos os arquivos): ${G.length}`);
}
if (kind === "timeline") {
  const T = D.timeline;
  if (!T || !Array.isArray(T.periods) || !Array.isArray(T.events) || !Array.isArray(T.composition)) err("DATA.timeline precisa de periods, events e composition");
  else {
    uniq(T.periods.map(p => p.id), "período"); uniq(T.events.map(e => e.id), "evento");
    const PER = new Set(T.periods.map(p => p.id));
    T.periods.forEach(p => { if (!p.name || !p.range) err(`período ${p.id}: name e range obrigatórios`); checkText(p.desc, `período ${p.id}.desc`); });
    if (T.events.length < 55) err(`events: mínimo 55 (tem ${T.events.length})`);
    T.events.forEach(e => {
      const w = `evento ${e.id}`;
      if (!PER.has(e.period)) err(`${w}: período inexistente ${e.period}`);
      if (!["aprox", "debate", "nd", "exata"].includes(e.certainty)) err(`${w}: certainty inválido`);
      ["title", "date"].forEach(k => { if (!e[k]) err(`${w}.${k} ausente`); });
      checkText(e.text, w + ".text");
      (e.books || []).forEach(b => { if (!BOOK[b]) err(`${w}.books: id inválido ${b}`); });
      if (!Array.isArray(e.refs) || !e.refs.length) err(`${w}.refs: ao menos 1 referência`); else e.refs.forEach(r => checkRef(r, w + ".refs"));
    });
    const cb = T.composition.map(c => c.book); uniq(cb, "livro na composição");
    BOOKS.forEach(b => { if (!cb.includes(b.id)) err(`composition: falta ${b.id}`); });
    T.composition.forEach(c => { if (!BOOK[c.book]) err(`composition: id inválido ${c.book}`); if (!c.date) err(`composition ${c.book}: date`); if (!["aprox", "debate", "nd", "exata"].includes(c.certainty)) err(`composition ${c.book}: certainty`); checkText(c.text, `composition ${c.book}.text`); });
  }
}
console.log(errs.length ? errs.slice(0, 80).join("\n") + (errs.length > 80 ? `\n... e mais ${errs.length - 80}` : "") : `OK — ${kind} válido.`);
process.exit(errs.length ? 1 : 0);
