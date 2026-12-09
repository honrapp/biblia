/* Uso: node legacy/tools/validate-people.js legacy/parts/content/people-1.js [ids,esperados]
   Confere o esquema das biografias, ids de livros/lugares/personagens/fontes e
   todas as referências bíblicas (capítulo e versículo) no texto da NVI. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts"), C = path.join(P, "content");
const file = process.argv[2], expected = (process.argv[3] || "").split(",").filter(Boolean);
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js")); run(path.join(P, "2-data-ref.js"));
vm.runInContext("DATA.glossary = [];", ctx);
fs.readdirSync(C).filter(f => /^glossary-/.test(f)).forEach(f => run(path.join(C, f)));
run(path.join(C, "themes.js")); run(path.join(C, "atlas.js")); run(path.join(C, "journeys.js"));
vm.runInContext("DATA.people = [];", ctx);
run(path.resolve(file));
const D = ctx.DATA, N = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^﻿/, ""));
const ALL_IDS = "adao-eva noe abraao moises davi salomao abel enoque sara isaque jaco jose-egito josue sansao rute samuel elias eliseu ester jo isaias jeremias daniel jonas neemias jesus maria joao-batista pedro paulo jose isabel joao tiago andre maria-betania marta lazaro estevao timoteo filipe bartolomeu tome mateus tiago-alfeu tadeu simao-zelote judas-iscariotes matias".split(" ");
const GROUPS = ["Origens e patriarcas", "Libertadores e líderes", "Reis e rainhas", "Profetas", "Fé em tempos difíceis", "Jesus e seus seguidores", "Igreja primitiva"];
function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = fold(k).replace(/[\s.º°ª]/g, ""); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(fold(raw).replace(/[\s.º°ª]/g, "")); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
const errs = [], err = m => errs.push(m);
function checkRef(s, w) {
  const m = String(s).match(RE), b = m && lookup(m[1]);
  if (!b) return err(`${w}: referência não reconhecida "${s}"`);
  if (!m[2]) return;
  const chs = N[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) return err(`${w}: capítulo inexistente "${s}"`);
  if (m[3] && +m[3] > chs[c - 1].length) err(`${w}: versículo inexistente "${s}" (${b.name} ${c} tem ${chs[c - 1].length})`);
  if (m[3] && m[4] && !m[5] && +m[4] > chs[c - 1].length) err(`${w}: fim de intervalo inexistente "${s}"`);
  if (!m[3] && m[4] && +m[4] > b.chapters) err(`${w}: intervalo de capítulos inexistente "${s}"`);
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) err(`${w}: fim inexistente "${s}"`); }
}
const GL = new Set(D.glossary.map(g => g.id)), TH = new Set(D.themes.map(t => t.id)), PL = new Set(D.atlas.places.map(p => p[0])), SRC = new Set(D.sources.map(s => s.id));
function text(t, w, req = true) {
  if (typeof t !== "string" || !t.trim()) { if (req) err(`${w}: texto vazio`); return; }
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    const mm = m[1].match(/^([gtp]):([^|]+)\|(.+)$/);
    if (mm) { if (mm[1] === "g" && !GL.has(mm[2])) err(`${w}: termo inexistente ${mm[2]}`); if (mm[1] === "t" && !TH.has(mm[2])) err(`${w}: tema inexistente ${mm[2]}`); if (mm[1] === "p" && !ALL_IDS.includes(mm[2])) err(`${w}: personagem inexistente ${mm[2]}`); }
    else checkRef(m[1], w);
  }
}
const list = (a, w, min, fn) => { if (!Array.isArray(a) || a.length < min) return err(`${w}: mínimo ${min}`); a.forEach((x, i) => fn(x, `${w}[${i}]`)); };
const seen = new Set();
D.people.forEach(p => {
  const w = p.id || "?";
  if (!ALL_IDS.includes(p.id)) err(`id fora da lista: ${p.id}`);
  if (seen.has(p.id)) err(`id duplicado: ${p.id}`); seen.add(p.id);
  ["name", "summary"].forEach(k => { if (!p[k]) err(`${w}.${k} ausente`); });
  if (!["at", "nt"].includes(p.testament)) err(`${w}.testament`);
  if (!GROUPS.includes(p.group)) err(`${w}.group inválido: ${p.group}`);
  text(p.meaning, `${w}.meaning`);
  ["family", "origin", "era", "occupation"].forEach(k => text(p.identity?.[k], `${w}.identity.${k}`));
  list(p.bio, `${w}.bio`, 5, (x, ww) => { if (!x.title) err(`${ww}.title`); text(x.text, ww); list(x.refs, `${ww}.refs`, 1, r => checkRef(r, ww)); });
  ["context", "purpose", "withGod", "lessons", "application", "silence"].forEach(k => text(p[k], `${w}.${k}`));
  list(p.traits, `${w}.traits`, 2, (x, ww) => { if (!x.label) err(`${ww}.label`); text(x.text, ww); });
  list(p.flaws, `${w}.flaws`, p.id === "jesus" ? 0 : 1, (x, ww) => { if (!x.label) err(`${ww}.label`); text(x.text, ww); });
  if (p.id === "jesus") text(p.flawsNote, `${w}.flawsNote`);
  list(p.moments, `${w}.moments`, 3, (x, ww) => { if (!x.title) err(`${ww}.title`); checkRef(x.ref, ww); });
  list(p.keyRefs, `${w}.keyRefs`, 2, (r, ww) => checkRef(r, ww));
  (p.books || []).forEach(b => { if (!BOOK[b]) err(`${w}.books: ${b}`); });
  (p.places || []).forEach(x => { if (!PL.has(x)) err(`${w}.places: lugar inexistente ${x}`); });
  (p.related || []).forEach(x => { if (!ALL_IDS.includes(x)) err(`${w}.related: ${x}`); });
  if (!Array.isArray(p.sources) || !p.sources.length || p.sources.some(s => !SRC.has(s))) err(`${w}.sources: use ${[...SRC].join(", ")}`);
});
expected.forEach(id => { if (!seen.has(id)) err(`faltando: ${id}`); });
console.log(errs.length ? errs.slice(0, 80).join("\n") : `OK — ${D.people.length} personagens válidos: ${[...seen].join(", ")}`);
process.exit(errs.length ? 1 : 0);
