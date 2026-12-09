/* Uso: node legacy/tools/validate-narrative.js legacy/parts/content/narrative-1.js [ids,esperados]
   Confere a narrativa "Contando a História": ids de capítulo, parágrafos e todas as
   referências ({{Ref}} e {{q:Ref}}) no texto da NVI. Citações {{q:}} até 6 versículos. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const file = process.argv[2], expected = (process.argv[3] || "").split(",").filter(Boolean);
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
vm.runInContext("DATA.story = []; DATA.narrative = [];", ctx);
["story-1.js", "story-2.js"].forEach(f => run(path.join(P, "content", f)));
run(path.resolve(file));
const D = ctx.DATA, N = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^﻿/, ""));
function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = fold(k).replace(/[\s.º°ª]/g, ""); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(fold(raw).replace(/[\s.º°ª]/g, "")); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
const errs = [], err = m => errs.push(m);
function ref(s, w, quote) {
  const m = String(s).match(RE), b = m && lookup(m[1]);
  if (!b) return err(`${w}: referência não reconhecida "${s}"`);
  if (!m[2]) return quote && err(`${w}: citação {{q:}} precisa de capítulo e versículo "${s}"`);
  const chs = N[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) return err(`${w}: capítulo inexistente "${s}"`);
  if (quote && (!m[3] || m[5])) return err(`${w}: citação {{q:}} deve ser um versículo ou intervalo no mesmo capítulo "${s}"`);
  if (m[3] && +m[3] > chs[c - 1].length) err(`${w}: versículo inexistente "${s}"`);
  if (m[3] && m[4] && !m[5] && +m[4] > chs[c - 1].length) err(`${w}: fim de intervalo inexistente "${s}"`);
  if (quote && m[4] && +m[4] - +m[3] > 5) err(`${w}: citação longa demais (máx. 6 versículos) "${s}"`);
}
const STORY = new Set(D.story.map(s => s.id));
const seen = new Set(); let words = 0, quotes = 0;
D.narrative.forEach(n => {
  const w = n.id || "?";
  if (!STORY.has(n.id)) err(`id de capítulo inexistente: ${n.id}`);
  if (seen.has(n.id)) err(`duplicado: ${n.id}`); seen.add(n.id);
  if (!n.title) err(`${w}.title`);
  if (!Array.isArray(n.paragraphs) || n.paragraphs.length < 8) err(`${w}.paragraphs: mínimo 8`);
  (n.paragraphs || []).forEach((p, i) => {
    if (typeof p !== "string" || !p.trim()) return err(`${w}.paragraphs[${i}] vazio`);
    words += p.split(/\s+/).length;
    for (const m of p.matchAll(/\{\{(.+?)\}\}/g)) { const q = m[1].match(/^q:(.+)$/); if (q) { quotes++; ref(q[1], `${w}[${i}]`, true); } else if (!/^[gtp]:/.test(m[1])) ref(m[1], `${w}[${i}]`); }
    if (/“[^”]{25,}”/.test(p.replace(/\{\{.+?\}\}/g, ""))) err(`${w}[${i}]: use {{q:Ref}} para citar a NVI em vez de escrever a citação entre aspas`);
  });
});
expected.forEach(id => { if (!seen.has(id)) err(`faltando: ${id}`); });
console.log(errs.length ? errs.slice(0, 60).join("\n") : `OK — ${D.narrative.length} capítulos, ${words} palavras, ${quotes} citações da NVI.`);
process.exit(errs.length ? 1 : 0);
