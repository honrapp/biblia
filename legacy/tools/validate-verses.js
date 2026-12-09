/* Uso: node legacy/tools/validate-verses.js legacy/parts/content/verses-1.js [ids,esperados]
   Confere "Versículos para a vida": grupos, referências na NVI (até 4 versículos, mesmo capítulo),
   contexto obrigatório e nota opcional. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const file = process.argv[2], expected = (process.argv[3] || "").split(",").filter(Boolean);
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
vm.runInContext("DATA.verses = [];", ctx);
run(path.resolve(file));
const D = ctx.DATA, N = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^﻿/, ""));
function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = fold(k).replace(/[\s.º°ª]/g, ""); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(fold(raw).replace(/[\s.º°ª]/g, "")); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+):(\d+)(?:\s*-\s*(\d+))?\s*$/;
const errs = [], err = m => errs.push(m), seenRef = new Set(), seen = new Set(); let total = 0;
D.verses.forEach(g => {
  const w = g.id || "?";
  if (seen.has(g.id)) err(`grupo duplicado: ${g.id}`); seen.add(g.id);
  ["id", "title", "icon", "desc"].forEach(k => g[k] || err(`${w}.${k} vazio`));
  if (!Array.isArray(g.items) || g.items.length < 5) err(`${w}.items: mínimo 5`);
  (g.items || []).forEach((it, i) => {
    total++;
    const m = String(it.ref).match(RE), b = m && lookup(m[1]);
    if (!b) return err(`${w}[${i}]: referência inválida "${it.ref}" (use Livro C:V ou C:V-V)`);
    const ch = N[b.i].chapters[+m[2] - 1];
    if (!ch) return err(`${w}[${i}]: capítulo inexistente "${it.ref}"`);
    if (+m[3] > ch.length || (m[4] && +m[4] > ch.length)) err(`${w}[${i}]: versículo inexistente "${it.ref}"`);
    if (m[4] && +m[4] - +m[3] > 3) err(`${w}[${i}]: máx. 4 versículos "${it.ref}"`);
    const key = b.id + m[2] + ":" + m[3]; if (seenRef.has(key + w)) err(`${w}[${i}]: repetido no grupo "${it.ref}"`); seenRef.add(key + w);
    if (!it.context || it.context.length < 40) err(`${w}[${i}]: context curto ou ausente`);
    if (/“[^”]{25,}”/.test(it.context + (it.note || ""))) err(`${w}[${i}]: não cite a Bíblia entre aspas no contexto/nota`);
  });
});
expected.forEach(id => { if (!seen.has(id)) err(`faltando: ${id}`); });
console.log(errs.length ? errs.slice(0, 60).join("\n") : `OK — ${D.verses.length} grupos, ${total} versículos.`);
process.exit(errs.length ? 1 : 0);
