/* Uso: node legacy/tools/validate-studies.js legacy/parts/content/studies-1.js [ids,esperados]
   Confere os Estudos: estrutura, referências ({{Ref}} e {{q:Ref}}) na NVI e ligações
   ({{p:}}, {{g:}}, {{t:}}, {{e:}}, links.people/books/verses/pages/studies) com o restante do app. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts"), C = path.join(P, "content");
const file = process.argv[2], expected = (process.argv[3] || "").split(",").filter(Boolean);
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js"));
vm.runInContext("DATA.glossary = []; DATA.people = []; DATA.verses = []; DATA.studies = [];", ctx);
["themes.js", ...fs.readdirSync(C).filter(f => /^(glossary|people|verses)-/.test(f))].forEach(f => run(path.join(C, f)));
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
  if (!m[2]) return quote && err(`${w}: {{q:}} precisa de capítulo e versículo "${s}"`);
  const chs = N[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) return err(`${w}: capítulo inexistente "${s}"`);
  if (quote && (!m[3] || m[5])) return err(`${w}: {{q:}} deve ser versículo ou intervalo no mesmo capítulo "${s}"`);
  if (m[3] && +m[3] > chs[c - 1].length) err(`${w}: versículo inexistente "${s}"`);
  if (m[3] && m[4] && !m[5] && +m[4] > chs[c - 1].length) err(`${w}: fim de intervalo inexistente "${s}"`);
  if (quote && m[4] && +m[4] - +m[3] > 5) err(`${w}: citação longa demais (máx. 6 versículos) "${s}"`);
}
const GROUPS = ["biblia", "jesus", "tempo", "vida", "estudar", "conhecimento"];
const PEOPLE = new Set(D.people.map(p => p.id)), GLOSS = new Set(D.glossary.map(g => g.id)), THEMES = new Set(D.themes.map(t => t.id)), VG = new Set(D.verses.map(v => v.id));
const PAGES = new Set(["biblia", "livros", "trilhas", "versiculos", "carta-do-pai", "oracoes", "historia-de-jesus", "contando-a-historia", "jesus", "eu-sou/eusou", "eu-sou/parabolas", "eu-sou/milagres", "personagens", "atlas", "linha-do-tempo", "visao-geral", "temas", "glossario"]);
const ALL = ["salmos-e-louvores", "ensinamentos-de-jesus", "grandes-acontecimentos", "vida-no-tempo-da-biblia", "seguindo-jesus", "oracao-e-jejum", "fruto-do-espirito", "armadura-de-deus", "provacoes-e-tentacoes", "sabedoria-para-o-dia-a-dia", "profetas-e-suas-mensagens", "aliancas-de-deus", "perguntas-dificeis", "nomes-de-deus", "espirito-santo", "anjos-e-seres-espirituais", "simbolos-e-significados", "leis-e-mandamentos", "curiosidades-biblicas"];
const allIds = new Set(ALL);
let words = 0, quotes = 0;
function text(t, w) {
  if (typeof t !== "string" || !t.trim()) return err(`${w}: texto vazio`);
  words += t.split(/\s+/).length;
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    const x = m[1], k = x.match(/^([gtpqe]):([^|]+)/);
    if (!k) ref(x, w);
    else if (k[1] === "q") { quotes++; ref(k[2], w, true); }
    else if (k[1] === "p" && !PEOPLE.has(k[2])) err(`${w}: personagem inexistente {{p:${k[2]}}}`);
    else if (k[1] === "g" && !GLOSS.has(k[2])) err(`${w}: termo de glossário inexistente {{g:${k[2]}}} (use texto simples e sugira o termo no relatório)`);
    else if (k[1] === "t" && !THEMES.has(k[2])) err(`${w}: tema inexistente {{t:${k[2]}}}`);
    else if (k[1] === "e" && !allIds.has(k[2])) err(`${w}: estudo inexistente {{e:${k[2]}}}`);
  }
  if (/“[^”]{60,}”/.test(t.replace(/\{\{.+?\}\}/g, ""))) err(`${w}: citação bíblica longa entre aspas; use {{q:Ref}}`);
}
const seen = new Set();
D.studies.forEach(s => {
  const w = s.id || "?";
  if (seen.has(s.id)) err(`duplicado: ${s.id}`); seen.add(s.id);
  if (!allIds.has(s.id)) err(`id fora da lista: ${s.id}`);
  ["id", "title", "icon", "lead", "summary"].forEach(k => s[k] || err(`${w}.${k} vazio`));
  if (!GROUPS.includes(s.group)) err(`${w}.group inválido "${s.group}"`);
  text(s.summary, w + ".summary");
  if (!Array.isArray(s.sections) || s.sections.length < 3) err(`${w}.sections: mínimo 3`);
  (s.sections || []).forEach((sec, i) => { if (!sec.title) err(`${w}.sections[${i}].title`); if (!Array.isArray(sec.paragraphs) || !sec.paragraphs.length) err(`${w}.sections[${i}].paragraphs`); (sec.paragraphs || []).forEach((p, j) => text(p, `${w}.s${i}.p${j}`)); });
  if (!Array.isArray(s.reflect) || s.reflect.length < 2) err(`${w}.reflect: mínimo 2 perguntas`);
  (s.diverge || []).forEach((p, j) => text(p, `${w}.diverge${j}`));
  const L = s.links || {};
  (L.people || []).forEach(x => PEOPLE.has(x) || err(`${w}.links.people: inexistente "${x}"`));
  (L.books || []).forEach(x => BOOK[x] || err(`${w}.links.books: inexistente "${x}"`));
  (L.verses || []).forEach(x => VG.has(x) || err(`${w}.links.verses: grupo inexistente "${x}"`));
  (L.pages || []).forEach(x => PAGES.has(x) || err(`${w}.links.pages: página inexistente "${x}"`));
  (L.studies || []).forEach(x => allIds.has(x) || err(`${w}.links.studies: inexistente "${x}"`));
});
expected.forEach(id => { if (!seen.has(id)) err(`faltando: ${id}`); });
console.log(errs.length ? errs.slice(0, 60).join("\n") : `OK — ${D.studies.length} estudos, ${words} palavras, ${quotes} citações da NVI.`);
process.exit(errs.length ? 1 : 0);
