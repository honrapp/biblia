/* Uso: node legacy/tools/validate-armor-law.js
   Confere esquema de DATA.armor e DATA.law, todas as referências (campos e marcações {{...}} / {{q:...}})
   contra o texto da NVI, intervalos dos mandamentos, '?' nos textos e trechos entre aspas (4+ palavras) que não estejam literalmente na NVI. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
run(path.join(P, "content", "armor.js"));
run(path.join(P, "content", "law.js"));
const D = ctx.DATA;
const NVI = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^﻿/, ""));

// Mapeamento de livros, como em validate-v6.js
function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const keyOf = s => fold(s).replace(/[\s.º°ª]/g, "");
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = keyOf(k); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(keyOf(raw)); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;

const errs = [], warns = [], err = m => errs.push(m);
let nRefs = 0;
function checkRef(s, where) {
  nRefs++;
  const m = String(s).match(RE); const b = m && lookup(m[1]);
  if (!b) { err(`${where}: referência não reconhecida "${s}"`); return null; }
  if (!m[2] || !m[3]) { err(`${where}: informe capítulo e versículo em "${s}"`); return null; }
  const chs = NVI[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) { err(`${where}: capítulo inexistente "${s}"`); return null; }
  const n = chs[c - 1].length;
  if (+m[3] > n || +m[3] < 1) err(`${where}: versículo inexistente "${s}" (${b.name} ${c} tem ${n})`);
  if (m[4] && !m[5]) { if (+m[4] > n) err(`${where}: fim de intervalo inexistente "${s}"`); if (+m[4] < +m[3]) err(`${where}: intervalo invertido "${s}"`); }
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) err(`${where}: fim inexistente "${s}"`); }
  return { b, c, v1: +m[3], v2: m[4] && !m[5] ? +m[4] : +m[3] };
}
const NVITXT = fold(NVI.map(b => b.chapters.flat().join(" ")).join(" ")).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ");
const normQ = s => fold(s).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
function checkText(t, where) {
  if (typeof t !== "string" || !t.trim()) { err(`${where}: texto vazio`); return; }
  if (t.includes("?")) err(`${where}: contém '?' (sem perguntas)`);
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    let inner = m[1];
    if (/^[gte]:/.test(inner)) continue;
    if (inner.startsWith("q:")) inner = inner.slice(2);
    checkRef(inner, `${where} {{${m[1]}}}`);
  }
  if (/\{\{[^}]*$|^[^{]*\}\}/.test(t)) err(`${where}: marcação {{ }} malformada`);
  for (const m of t.matchAll(/[“"]([^”"]{3,300})[”"]/g)) {
    const q = normQ(m[1].replace(/\{\{[^}]*\}\}/g, ""));
    if (q.split(" ").length >= 2 && !NVITXT.includes(q)) warns.push(`${where}: aspas não encontradas literalmente na NVI: "${m[1].slice(0, 70)}"`);
  }
}
const list = (arr, where, min, max) => { if (!Array.isArray(arr) || arr.length < min || arr.length > max) { err(`${where}: lista com ${min}-${max} itens`); return []; } arr.forEach((r, i) => checkRef(r, `${where}[${i}]`)); return arr; };
const uniq = (arr, what) => { const s = new Set(); arr.forEach(x => { if (s.has(x)) err(`${what} duplicado: ${x}`); s.add(x); }); };

// ---- armor ----
const A = D.armor, ICONS = ["shield", "target", "book", "cross", "heart", "sparkle", "seed", "compass", "scroll", "link", "info"];
if (!A) err("DATA.armor ausente"); else {
  checkRef(A.passage, "armor.passage");
  checkText(A.lead, "armor.lead");
  if (!Array.isArray(A.context) || A.context.length < 2) err("armor.context: mínimo 2 parágrafos"); else A.context.forEach((p, i) => checkText(p, `armor.context[${i}]`));
  if (!Array.isArray(A.pieces) || A.pieces.length !== 6) err("armor.pieces: devem ser 6");
  (A.pieces || []).forEach((p, i) => {
    const w = `armor.pieces[${p.id || i}]`;
    if (p.n !== i + 1) err(`${w}.n deve ser ${i + 1}`);
    if (!p.id || !p.name) err(`${w}: id e name obrigatórios`);
    if (!ICONS.includes(p.icon)) err(`${w}.icon inválido "${p.icon}"`);
    const r = checkRef(p.ref, `${w}.ref`); if (r && (r.b.abbr !== "Ef" || r.c !== 6 || r.v1 < 14 || r.v1 > 17)) err(`${w}.ref deve estar em Ef 6:14-17`);
    ["soldier", "meaning", "jesus", "daily"].forEach(k => checkText(p[k], `${w}.${k}`));
    list(p.roots, `${w}.roots`, 0, 2); list(p.verses, `${w}.verses`, 3, 5);
  });
  uniq((A.pieces || []).map(p => p.id), "armor id");
  if (!A.pray) err("armor.pray ausente"); else { checkRef(A.pray.ref, "armor.pray.ref"); checkText(A.pray.text, "armor.pray.text"); }
}

// ---- law ----
const L = D.law;
const EXP = [["Êx 20:3", "Dt 5:7"], ["Êx 20:4-6", "Dt 5:8-10"], ["Êx 20:7", "Dt 5:11"], ["Êx 20:8-11", "Dt 5:12-15"], ["Êx 20:12", "Dt 5:16"],
  ["Êx 20:13", "Dt 5:17"], ["Êx 20:14", "Dt 5:18"], ["Êx 20:15", "Dt 5:19"], ["Êx 20:16", "Dt 5:20"], ["Êx 20:17", "Dt 5:21"]];
const GROUPS = ["O maior mandamento", "O Sermão do Monte", "Os mandamentos de Jesus", "A Lei cumprida"];
if (!L) err("DATA.law ausente"); else {
  checkText(L.lead, "law.lead");
  if (!Array.isArray(L.context) || L.context.length < 2) err("law.context: mínimo 2 parágrafos"); else L.context.forEach((p, i) => checkText(p, `law.context[${i}]`));
  if (!Array.isArray(L.commandments) || L.commandments.length !== 10) err("law.commandments: devem ser 10");
  (L.commandments || []).forEach((c, i) => {
    const w = `law.commandments[${i + 1}]`;
    if (c.n !== i + 1) err(`${w}.n deve ser ${i + 1}`);
    if (!c.title) err(`${w}.title ausente`); else if (c.title.includes("?")) err(`${w}.title contém '?'`);
    checkRef(c.ex, `${w}.ex`); checkRef(c.dt, `${w}.dt`);
    if (c.ex !== EXP[i][0]) err(`${w}.ex deve ser ${EXP[i][0]} (é ${c.ex})`);
    if (c.dt !== EXP[i][1]) err(`${w}.dt deve ser ${EXP[i][1]} (é ${c.dt})`);
    if (c.table !== (i < 4 ? "deus" : "proximo")) err(`${w}.table deve ser ${i < 4 ? "deus" : "proximo"}`);
    checkText(c.meaning, `${w}.meaning`); checkText(c.jesus, `${w}.jesus`);
    list(c.nt, `${w}.nt`, 2, 4);
  });
  if (!L.greatest) err("law.greatest ausente"); else { checkRef(L.greatest.ref, "law.greatest.ref"); checkText(L.greatest.text, "law.greatest.text"); list(L.greatest.roots, "law.greatest.roots", 1, 3); }
  if (!Array.isArray(L.teachings) || L.teachings.length < 8 || L.teachings.length > 12) err("law.teachings: entre 8 e 12");
  (L.teachings || []).forEach((t, i) => {
    const w = `law.teachings[${t.id || i}]`;
    if (!t.id || !t.title) err(`${w}: id e title obrigatórios`); else if (t.title.includes("?")) err(`${w}.title contém '?'`);
    if (!GROUPS.includes(t.group)) err(`${w}.group inválido "${t.group}"`);
    checkRef(t.ref, `${w}.ref`); checkText(t.text, `${w}.text`); list(t.related, `${w}.related`, 1, 4);
  });
  uniq((L.teachings || []).map(t => t.id), "law teaching id");
}

warns.forEach(w => console.log("AVISO  " + w));
errs.forEach(e => console.log("ERRO   " + e));
console.log(`armor: ${(A && A.pieces || []).length} peças | law: ${(L && L.commandments || []).length} mandamentos, ${(L && L.teachings || []).length} ensinamentos | ${nRefs} referências conferidas`);
console.log(`${errs.length} erro(s), ${warns.length} aviso(s)`);
process.exit(errs.length ? 1 : 0);
