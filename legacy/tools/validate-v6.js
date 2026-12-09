/* Uso: node legacy/tools/validate-v6.js <jesus|prayers|collections> <arquivo.js> [ids esperados separados por vírgula]
   Confere esquema, referências (capítulo E versículo no texto da NVI), ids de temas/glossário/livros
   e se trechos entre aspas com 4+ palavras existem literalmente na NVI (avisos). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const P = path.join(__dirname, "..", "parts");
const [kind, file, exp] = process.argv.slice(2);
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, "utf8").replace(/^const DATA = \{\};/m, "var DATA = {};"), ctx, { filename: f });
run(path.join(P, "1-data-base.js")); run(path.join(P, "content", "themes.js"));
vm.runInContext("DATA.glossary = []; DATA.jesus = {}; DATA.prayers = []; DATA.collections = { eusou: [], parabolas: [], milagres: [] }; DATA.story = [];", ctx);
run(path.join(P, "content", "glossary-1.js")); run(path.join(P, "content", "glossary-2.js"));
run(path.resolve(file));
const D = ctx.DATA;
const NVI = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "data", "BibliaNVI.json"), "utf8").replace(/^﻿/, ""));
function fold(s) { s = String(s ?? ""); let o = ""; for (let i = 0; i < s.length; i++) { const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); o += n.length === 1 ? n : (n[0] || " "); } return o; }
const BOOKS = D.books.map(([id, name, abbr, chapters, cat, aliases], i) => ({ id, name, abbr, chapters, aliases, i, nt: ["evangelhos", "historico-nt", "paulinas", "gerais", "profetico-nt"].includes(cat) }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const keyOf = s => fold(s).replace(/[\s.º°ª]/g, "");
const KEYS = new Map(); BOOKS.forEach(b => [b.name, b.abbr, b.id, ...b.aliases].forEach(k => { const key = keyOf(k); if (key === "jo" && b.id === "jo") return; if (!KEYS.has(key)) KEYS.set(key, b); }));
const lookup = raw => { const r = String(raw).toLowerCase().replace(/[\s.]/g, ""); if (r === "jó" || r === "job") return BOOK.jo; return KEYS.get(keyOf(raw)); };
const RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
const errs = [], warns = [], err = m => errs.push(m);
function checkRef(s, where, needVerse = false) {
  const m = String(s).match(RE); const b = m && lookup(m[1]);
  if (!b) { err(`${where}: referência não reconhecida "${s}"`); return null; }
  if (!m[2]) { if (needVerse) err(`${where}: informe capítulo e versículo em "${s}"`); return b; }
  const chs = NVI[b.i].chapters, c = +m[2];
  if (!chs[c - 1]) { err(`${where}: capítulo inexistente "${s}"`); return b; }
  if (needVerse && !m[3]) err(`${where}: informe o versículo em "${s}"`);
  if (m[3] && +m[3] > chs[c - 1].length) err(`${where}: versículo inexistente "${s}" (${b.name} ${c} tem ${chs[c - 1].length})`);
  if (m[3] && m[4] && !m[5] && +m[4] > chs[c - 1].length) err(`${where}: fim de intervalo inexistente "${s}"`);
  if (m[5]) { const c2 = +m[4]; if (!chs[c2 - 1] || +m[5] > chs[c2 - 1].length) err(`${where}: fim inexistente "${s}"`); }
  return b;
}
const TH = new Set(D.themes.map(t => t.id)), GL = new Set(D.glossary.map(g => g.id));
const NVITXT = fold(NVI.map(b => b.chapters.flat().join(" ")).join(" ")).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ");
const normQ = s => fold(s).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
function checkText(t, where, required = true) {
  if (typeof t !== "string" || !t.trim()) { if (required) err(`${where}: texto vazio`); return; }
  for (const m of t.matchAll(/\{\{(.+?)\}\}/g)) {
    const mm = m[1].match(/^([gtp]):([^|]+)\|(.+)$/);
    if (mm) { if (mm[1] === "g" && !GL.has(mm[2])) err(`${where}: glossário inexistente "${mm[2]}"`); if (mm[1] === "t" && !TH.has(mm[2])) err(`${where}: tema inexistente "${mm[2]}"`); }
    else checkRef(m[1], where);
  }
  for (const m of t.matchAll(/“([^”]{12,300})”/g)) { const q = normQ(m[1].replace(/\{\{[^}]*\}\}/g, "")); if (q.split(" ").length >= 4 && !NVITXT.includes(q)) warns.push(`${where}: aspas não encontradas literalmente na NVI: “${m[1].slice(0, 70)}”`); }
}
const uniq = (arr, what) => { const s = new Set(); arr.forEach(x => { if (s.has(x)) err(`${what} duplicado: ${x}`); s.add(x); }); };
const KINDS = ["citacao", "leitura", "retrato"];

if (kind === "jesus") {
  const J = D.jesus, ids = (exp || "").split(",").filter(Boolean);
  ids.forEach(id => { if (!J[id]) err(`faltando: ${id}`); });
  for (const [id, j] of Object.entries(J)) {
    const b = BOOK[id]; if (!b) { err(`id de livro inválido: ${id}`); continue; }
    if (!j.title) err(`${id}.title ausente`);
    checkText(j.summary, `${id}.summary`);
    if (!Array.isArray(j.items) || j.items.length < 2 || j.items.length > 5) { err(`${id}.items: entre 2 e 5`); continue; }
    j.items.forEach((it, i) => {
      const w = `${id}.items[${i}]`;
      if (!KINDS.includes(it.kind)) err(`${w}.kind deve ser ${KINDS.join("|")}`);
      if (it.kind === "retrato" && !b.nt) err(`${w}: "retrato" só para livros do NT`);
      if (!it.type || !it.title) err(`${w}: type e title obrigatórios`);
      const rb = checkRef(it.ref, `${w}.ref`, true);
      if (rb && rb.id !== id) err(`${w}.ref deve ser uma passagem do próprio livro (${b.name})`);
      if (!Array.isArray(it.links)) err(`${w}.links deve ser lista`);
      else {
        it.links.forEach(r => checkRef(r, `${w}.links`, true));
        if (it.kind === "citacao" && !it.links.length) err(`${w}: "citacao" exige a referência que cita/aplica o texto em links`);
        if (it.kind === "citacao" && !b.nt && !it.links.some(r => { const x = String(r).match(RE); const bb = x && lookup(x[1]); return bb && bb.nt; })) err(`${w}: "citacao" em livro do AT exige ao menos uma referência do NT em links`);
      }
      checkText(it.text, `${w}.text`);
    });
  }
  console.log(`${Object.keys(J).length} livros`);
}
if (kind === "prayers") {
  const PR = D.prayers;
  if (PR.length < 40) err(`mínimo 40 orações (tem ${PR.length})`);
  uniq(PR.map(p => p.id), "id");
  const GROUPS = ["Jesus", "Salmos", "Paulo", "Antigo Testamento", "Novo Testamento"];
  PR.forEach(p => {
    const w = `oração ${p.id}`;
    ["title", "who", "group"].forEach(k => { if (!p[k]) err(`${w}.${k} ausente`); });
    if (!GROUPS.includes(p.group)) err(`${w}.group deve ser um de: ${GROUPS.join(", ")}`);
    checkRef(p.ref, `${w}.ref`, true);
    if (!Array.isArray(p.tags) || !p.tags.length) err(`${w}.tags: ao menos 1`);
    (p.themes || []).forEach(t => { if (!TH.has(t)) err(`${w}.themes: tema inexistente ${t}`); });
    (p.related || []).forEach(r => checkRef(r, `${w}.related`, true));
    checkText(p.occasion, `${w}.occasion`); checkText(p.summary, `${w}.summary`); checkText(p.pray, `${w}.pray`);
  });
  console.log(`${PR.length} orações`);
}
if (kind === "collections") {
  const C = D.collections, MIN = { eusou: 7, parabolas: 30, milagres: 30 };
  Object.entries(C).forEach(([k, arr]) => {
    if (!arr.length) return;
    if (arr.length < MIN[k]) err(`${k}: mínimo ${MIN[k]} (tem ${arr.length})`);
    uniq(arr.map(x => x.id), `${k} id`);
    arr.forEach(x => {
      const w = `${k}.${x.id}`;
      ["title", "group"].forEach(f => { if (!x[f]) err(`${w}.${f} ausente`); });
      const b = checkRef(x.ref, `${w}.ref`, true);
      if (b && !["mateus", "marcos", "lucas", "joao"].includes(b.id)) err(`${w}.ref deve estar nos evangelhos`);
      (x.parallels || []).forEach(r => checkRef(r, `${w}.parallels`, true));
      (x.related || []).forEach(r => checkRef(r, `${w}.related`, true));
      checkText(x.context, `${w}.context`); checkText(x.reveals, `${w}.reveals`);
      if (x.meaning !== undefined) checkText(x.meaning, `${w}.meaning`);
    });
    console.log(`${k}: ${arr.length}`);
  });
}
if (kind === "story") {
  vm.runInContext("DATA.story = DATA.story || [];", ctx);
  run(path.join(P, "content", "atlas.js")); run(path.join(P, "content", "timeline.js"));
  const S = D.story, PL = new Set(D.atlas.places.map(p => p[0])), EV = new Set(D.atlas.events.map(e => e[0])), TP = new Set(D.timeline.periods.map(p => p.id)), TE = new Set(D.timeline.events.map(e => e.id));
  const ids = (exp || "").split(",").filter(Boolean);
  ids.forEach(id => { if (!S.find(c => c.id === id)) err(`faltando capítulo: ${id}`); });
  uniq(S.map(c => c.id), "capítulo");
  const GOS = { mt: "mateus", mc: "marcos", lc: "lucas", jo: "joao" };
  S.forEach(c => {
    const w = `capítulo ${c.id}`;
    ["title", "subtitle", "when"].forEach(k => { if (!c[k]) err(`${w}.${k} ausente`); });
    if (!Number.isInteger(c.n)) err(`${w}.n deve ser número inteiro`);
    checkText(c.lead, `${w}.lead`);
    if (!Array.isArray(c.panels) || c.panels.length < 2 || c.panels.length > 5) err(`${w}.panels: 2 a 5 quadros`); else c.panels.forEach((p, i) => { if (!p.title) err(`${w}.panels[${i}].title`); checkText(p.text, `${w}.panels[${i}].text`); });
    (c.texts || []).forEach(t => { checkRef(t.ref, `${w}.texts`, true); if (!t.label) err(`${w}.texts: label ausente`); });
    (c.episodes || []).forEach((e, i) => {
      if (!e.title) err(`${w}.episodes[${i}].title`);
      const ks = Object.keys(e.refs || {}); if (!ks.length) err(`${w}.episodes[${i}]: refs vazio`);
      ks.forEach(k => { if (!GOS[k]) err(`${w}.episodes[${i}]: chave ${k} (use mt, mc, lc, jo)`); const b = checkRef(e.refs[k], `${w}.episodes[${i}].refs.${k}`, true); if (b && GOS[k] && b.id !== GOS[k]) err(`${w}.episodes[${i}].refs.${k} deve ser de ${GOS[k]}`);
        const m = String(e.refs[k]).match(/:(\d+)-(\d+)$/); if (m && +m[2] - +m[1] > 24) err(`${w}.episodes[${i}].refs.${k}: no máximo 25 versículos por coluna`); });
    });
    if (!(c.texts || []).length && !(c.episodes || []).length) err(`${w}: informe texts ou episodes`);
    (c.prophecies || []).forEach((p, i) => { const x = `${w}.prophecies[${i}]`; if (!["citacao", "alusao", "leitura"].includes(p.kind)) err(`${x}.kind deve ser citacao|alusao|leitura`); checkRef(p.ot, `${x}.ot`, true); checkRef(p.nt, `${x}.nt`, true); if (!p.title) err(`${x}.title`); checkText(p.text, `${x}.text`); });
    (c.places || []).forEach(p => { if (!PL.has(p)) err(`${w}.places: lugar inexistente no atlas "${p}"`); });
    (c.atlas || []).forEach(p => { if (!EV.has(p)) err(`${w}.atlas: acontecimento inexistente "${p}"`); });
    if (c.timeline && !TP.has(c.timeline) && !TE.has(c.timeline)) err(`${w}.timeline: período/evento inexistente "${c.timeline}"`);
    if (!c.meditation || !/\?$/.test(c.meditation.trim())) err(`${w}.meditation: uma pergunta terminando com "?"`);
  });
  console.log(`${S.length} capítulos`);
}
if (warns.length) console.log("AVISOS (corrija citando exatamente a NVI ou retire as aspas):\n" + warns.slice(0, 40).join("\n"));
console.log(errs.length ? errs.slice(0, 80).join("\n") + (errs.length > 80 ? `\n... e mais ${errs.length - 80}` : "") : `OK — ${kind} válido.`);
process.exit(errs.length ? 1 : 0);
