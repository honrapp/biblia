/* =====================================================================
   APRESENTAÇÃO — lê DATA e monta as páginas. Não contém conteúdo editorial.
   ===================================================================== */
"use strict";

/* ---------- Utilitários ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* Normaliza para busca sem acentos, preservando o comprimento (posições alinhadas) */
const TOUCH = matchMedia("(pointer: coarse)").matches;
function fold(s) {
  s = String(s ?? ""); let o = "";
  for (let i = 0; i < s.length; i++) {
    const n = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    o += n.length === 1 ? n : (n[0] || " ");
  }
  return o;
}
const plain = t => String(t ?? "").replace(/\{\{(?:[gtp]:[^|}]+\|)?(.+?)\}\}/g, "$1").replace(/\*+/g, "");
const fmtNum = n => n.toLocaleString("pt-BR");

/* ---------- Ícones (outline) ---------- */
const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="m10 17-5-5 5-5"/><path d="M5 12h11"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  marker: '<path d="m9 15-4 4h5l2-2"/><path d="m9 15 8.5-8.5a2.1 2.1 0 0 1 3 3L12 18z"/>',
  roller: '<rect x="3" y="3" width="15" height="6" rx="2"/><path d="M18 6h1.5A1.5 1.5 0 0 1 21 7.5v2a2 2 0 0 1-2 2h-6.5a1.5 1.5 0 0 0-1.5 1.5V15"/><rect x="9" y="15" width="4" height="6" rx="1"/>',
  shieldk: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z"/><path d="M12 6.5v13"/>',
  library: '<path d="M5 4v16M9 4v16"/><path d="m13 5 4-1 3 15.5-4 1z"/><path d="M3 20h18"/>',
  tag: '<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8" r="1.2"/>',
  glossary: '<path d="M4 19V5a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h12"/><path d="M9 7h5M9 10.5h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M15.5 10l-2 2 2 2"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  map: '<path d="m3 6 6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 3.5v14.5M15 6v14.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  cross: '<path d="M12 3v18M7 8h10"/>',
  scroll: '<path d="M8 3h11a2 2 0 0 1 2 2v1h-4"/><path d="M17 6v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2h11"/><path d="M8 3a2 2 0 0 0-2 2v12"/><path d="M10 9h4M10 13h4"/>',
  seed: '<path d="M12 21v-8"/><path d="M12 13c0-4 2.5-7 7-7 0 4.5-3 7-7 7z"/><path d="M12 15c0-3.2-2.2-5.5-6-5.5 0 3.6 2.4 5.5 6 5.5z"/>',
  fish: '<path d="M2.5 12c3-4.6 9.4-6.2 14.5-1.8L21 7v10l-4-3.2C11.9 18.2 5.5 16.6 2.5 12z"/><circle cx="7.5" cy="11.2" r=".6"/>',
  pray: '<path d="M12 21c-3.5 0-6-2.4-6-5.6 0-3.3 2.6-5 3.4-8.4.2-.8 1.2-1 1.6-.3C12.6 9 15 10 15 13c.8-.5 1.4-1.4 1.6-2.4 1.3 1.3 2.4 3 2.4 4.8 0 3.2-2.5 5.6-6 5.6z"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 12v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  broom: '<path d="M19.5 3.5 13 10"/><path d="M13.5 9.5 16 12c.6.6.6 1.5 0 2l-1 1-6-6 1-1c.5-.6 1.4-.6 2 0z"/><path d="M9 9c-2 1-4.5 1.5-6 1.5 0 4 2.5 9 8.5 10 .5-2 1-4 2.5-5.5"/><path d="M6.5 14.5 9 13"/>',
  sidebar: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/><path d="m15 10-2 2 2 2"/>',
  play: '<path d="M8 5.5v13l11-6.5z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 9"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3z"/><path d="m9 12 2 2 4-4"/>',
  tablets: '<path d="M3.5 20V9a4 4 0 0 1 8 0v11z"/><path d="M12.5 20V9a4 4 0 0 1 8 0v11z"/><path d="M6 12h3M6 15h3M15 12h3M15 15h3"/>',
  legend: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".6" fill="currentColor"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- Índices dos dados ---------- */
const CAT = Object.fromEntries(DATA.categories.map(c => [c.id, c]));
const BOOKS = DATA.books.map(([id, name, abbr, chapters, cat, aliases], i) =>
  ({ id, name, abbr, chapters, cat, aliases, order: i, testament: CAT[cat].testament }));
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const THEME = Object.fromEntries(DATA.themes.map(t => [t.id, t]));
const GLOSS = Object.fromEntries(DATA.glossary.map(g => [g.id, g]));
const SRC = Object.fromEntries(DATA.sources.map(s => [s.id, s]));
const TEST = { at: "Antigo Testamento", nt: "Novo Testamento" };
/* Texto bíblico (arquivo biblia-nvi.js, gerado de BibliaNVI.json) */
const TEXT = window.NVI || null;
const chText = (b, c) => (TEXT && TEXT.books[b.order] && TEXT.books[b.order][c - 1]) || null;
/* "genesis-1" → { book, ch } (usado por temas e glossário) */
const keyToCh = k => { const i = k.lastIndexOf("-"); return { book: BOOK[k.slice(0, i)], ch: +k.slice(i + 1) }; };
const chLink = (k, extra = "") => { const { book, ch } = keyToCh(k); return `<a class="chip" href="#/biblia/${book.id}/${ch}">${esc(book.name)} ${ch}${extra}</a>`; };

/* ---------- Validação da navegação (nomes, ordem, capítulos) ---------- */
const VALID = (() => {
  const at = BOOKS.filter(b => b.testament === "at"), nt = BOOKS.filter(b => b.testament === "nt");
  const sum = a => a.reduce((s, b) => s + b.chapters, 0);
  const ids = new Set(BOOKS.map(b => b.id));
  const r = {
    books: BOOKS.length, at: at.length, nt: nt.length, chaptersAT: sum(at), chaptersNT: sum(nt),
    uniqueIds: ids.size === BOOKS.length,
    text: !!TEXT,
    textOk: !!TEXT && TEXT.books.length === BOOKS.length && BOOKS.every(b => TEXT.books[b.order].length === b.chapters),
    verses: TEXT ? TEXT.books.reduce((s, b) => s + b.reduce((t, c) => t + c.length, 0), 0) : 0,
    linksOk: true
  };
  r.ok = r.uniqueIds && (!TEXT || r.textOk) && Object.entries(DATA.expected).every(([k, v]) => r[k] === v);
  if (!r.ok) console.warn("Validação da navegação falhou", r);
  return r;
})();

/* ---------- Livros: nomes e abreviações ---------- */
const keyOf = s => fold(s).replace(/[\s.º°ª]/g, "");
const BOOK_KEYS = new Map();
BOOKS.forEach(b => {
  [b.name, b.abbr, b.id, ...b.aliases].forEach(k => {
    const key = keyOf(k);
    if (key === "jo" && b.id === "jo") return; /* “Jo” sem acento = João; “Jó” é tratado à parte */
    if (!BOOK_KEYS.has(key)) BOOK_KEYS.set(key, b);
  });
});
function lookupBook(raw) {
  const r = String(raw).toLowerCase().replace(/[\s.]/g, "");
  if (r === "jó" || r === "job") return BOOK.jo;
  return BOOK_KEYS.get(keyOf(raw)) || null;
}

/* ---------- Referências bíblicas ---------- */
const REF_RE = /^\s*([1-3]?\s*[^\d:]+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+))?(?:\s*[:.]\s*(\d+))?\s*$/;
function parseRef(str) {
  const m = String(str).match(REF_RE);
  if (!m) return null;
  const book = lookupBook(m[1]);
  if (!book) return null;
  const r = { book, ch: m[2] ? +m[2] : null, v: m[3] ? +m[3] : null };
  if (m[4]) { if (r.v && m[5]) { r.chEnd = +m[4]; r.vEnd = +m[5]; } else if (r.v) r.vEnd = +m[4]; else r.chEnd = +m[4]; }
  if (r.ch !== null && (r.ch < 1 || r.ch > book.chapters)) r.invalid = true;
  return r;
}
function refUrl(r) {
  if (!r.ch) return `#/livro/${r.book.id}`;
  return `#/biblia/${r.book.id}/${r.ch}` + (r.v ? `?v=${r.v}${r.vEnd && !r.chEnd ? "-" + r.vEnd : ""}` : "");
}
function refLabel(r) {
  let s = `${r.book.name}${r.ch ? " " + r.ch : ""}`;
  if (r.v) s += `:${r.v}`;
  if (r.vEnd) s += `–${r.chEnd ? r.chEnd + ":" : ""}${r.vEnd}`;
  else if (r.chEnd) s += `–${r.chEnd}`;
  return s;
}
function refHTML(label) {
  const r = parseRef(label);
  if (!r || r.invalid) { VALID.linksOk = false; console.warn("Referência não reconhecida:", label); return `<span>${esc(label)}</span>`; }
  return `<a class="ref" href="${refUrl(r)}" title="${esc(refLabel(r))}">${esc(label)}</a>`;
}

/* ---------- Marcação editorial → HTML ---------- */
function rich(t, para = true) {
  let h = esc(t);
  h = h.replace(/\{\{(.+?)\}\}/g, (all, inner) => {
    const m = inner.match(/^([gtpe]):([^|]+)\|(.+)$/);
    if (m) {
      const [, k, id, label] = m;
      if (k === "g") { if (!GLOSS[id]) console.warn("Termo inexistente:", id); return `<a class="gl" href="#/glossario/${id}">${label}</a>`; }
      if (k === "e") return `<a class="st-link" href="#/estudos/${id}">${label}</a>`;
      if (k === "t") { if (!THEME[id]) console.warn("Tema inexistente:", id); return `<a class="th" href="#/temas/${id}">${label}</a>`; }
      /* {{p:id|…}}: personagem quando o id é de uma biografia; senão, página do guia */
      return (DATA.people || []).some(x => x.id === id) && !["temas", "linha-do-tempo", "atlas", "glossario", "sobre"].includes(id) ? `<a href="#/personagens/${id}">${label}</a>` : `<a href="#/${id}">${label}</a>`;
    }
    return refHTML(inner.replace(/&#39;/g, "'"));
  });
  h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  return para ? h.split(/\n\n+/).map(p => `<p>${p}</p>`).join("") : h;
}
const inl = t => rich(t, false);

/* ---------- Componentes ---------- */
function seg(name, options, value, label, extra = "") {
  return `<div class="seg" role="radiogroup" aria-label="${esc(label)}" data-seg="${name}" ${extra}>` +
    options.map(([v, l]) => `<button type="button" role="radio" aria-checked="${v === value}" tabindex="${v === value ? 0 : -1}" data-v="${v}">${l}</button>`).join("") +
    `<span class="ind" aria-hidden="true"></span></div>`;
}
function placeInd(s, animate = true) {
  const on = s.querySelector('[aria-checked="true"]'), ind = s.querySelector(".ind");
  if (!on || !ind || !on.offsetWidth) return;
  if (!animate) ind.style.transition = "none";
  ind.style.width = on.offsetWidth + "px";
  ind.style.transform = `translateX(${on.offsetLeft - 2}px)`;
  if (!animate) { ind.offsetWidth; ind.style.transition = ""; }
  ind.style.left = "2px";
}
const placeAll = (root = document, animate = false) => $$(".seg", root).forEach(s => placeInd(s, animate));

const crumbs = list => `<nav aria-label="Caminho de navegação"><ol class="crumbs">` +
  list.map(([l, h], i) => `<li>${h && i < list.length - 1 ? `<a href="${h}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}</li>`).join("") + `</ol></nav>`;

function sec(id, title, body, letter = "") {
  return `<section class="sec" id="${id}" aria-labelledby="h-${id}"><h2 id="h-${id}">${letter ? `<span class="l" aria-hidden="true">${letter}</span>` : ""}${esc(title)}</h2>${body}</section>`;
}
const notice = (html, ic = "info") => `<div class="notice" role="note">${icon(ic)}<div>${html}</div></div>`;
const bookStatus = b => DATA.bookIntros[b.id]
  ? `<span class="status on">Introdução</span>` : `<span class="status">Introdução ainda não preparada</span>`;
function chGrid(b, current) {
  let h = `<div class="ch-grid" role="list" aria-label="Capítulos de ${esc(b.name)}">`;
  for (let i = 1; i <= b.chapters; i++)
    h += `<a role="listitem" href="#/biblia/${b.id}/${i}" ${i === current ? 'aria-current="page"' : ""} aria-label="Ler ${esc(b.name)} ${i}">${i}</a>`;
  return h + `</div>`;
}
function neighbor(b, c, dir) {
  if (dir < 0) { if (c > 1) return [b, c - 1]; const p = BOOKS[b.order - 1]; return p ? [p, p.chapters] : null; }
  if (c < b.chapters) return [b, c + 1]; const n = BOOKS[b.order + 1]; return n ? [n, 1] : null;
}
function bookPicker(b, c) {
  const opts = BOOKS.map(x => `<option value="${x.id}" ${x.id === b.id ? "selected" : ""}>${esc(x.name)}</option>`).join("");
  let ch = `<option value="">Introdução</option>`;
  for (let i = 1; i <= b.chapters; i++) ch += `<option value="${i}" ${i === c ? "selected" : ""}>Capítulo ${i}</option>`;
  return `<div class="picker glass" role="group" aria-label="Escolher livro e capítulo">
    <label for="pkBook">Livro</label><select class="select grow" id="pkBook" data-pick="book">${opts}</select>
    <label for="pkCh">Capítulo</label><select class="select" id="pkCh" data-pick="ch">${ch}</select></div>`;
}

/* =====================================================================
   PÁGINAS
   ===================================================================== */
const V = {};

/* versículo do dia: lista curada, muda uma vez por dia */
const DAILY = ["Jo 3:16", "Jo 1:14", "Jo 8:12", "Jo 10:11", "Jo 11:25", "Jo 14:6", "Jo 15:5", "Jo 6:35", "Jo 14:27", "Jo 16:33", "Mt 11:28", "Mt 5:16", "Mt 6:33", "Mt 28:20", "Mc 10:45", "Lc 19:10", "Lc 15:7", "Rm 5:8", "Rm 8:1", "Rm 8:38-39", "2Co 5:17", "Gl 2:20", "Ef 2:8", "Fp 2:5-7", "Fp 4:13", "Cl 1:15", "Hb 4:15", "Hb 12:2", "1Pe 2:24", "1Jo 1:9", "1Jo 4:19", "Ap 3:20", "Ap 21:5", "Is 9:6", "Is 53:5", "Sl 23:1", "Mq 5:2", "Zc 9:9", "Is 40:31", "Sl 119:105", "Lm 3:22-23", "Jo 20:29", "Jo 13:34", "Mt 16:16", "Lc 2:11", "At 4:12", "1Co 15:3-4", "Jo 1:29"];
const dayIndex = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000); };
const pickDay = (arr, salt = 0) => arr.length ? arr[(dayIndex() + salt) % arr.length] : null;

function homeVerse() {
  const P = DATA.verses?.find(g => g.id === "principais"), ref = pickDay(P ? P.items.map(x => x.ref) : DAILY), r = parseRef(ref); if (!r) return "";
  const vs = chText(r.book, r.ch); if (!vs) return "";
  const a = r.v, z = r.vEnd || r.v;
  const txt = vs.slice(a - 1, z).map(t => verseHTML(t)).join(" ");
  return `<section class="hv glass" aria-labelledby="h-hv"><p class="eyebrow" id="h-hv">Versículo do dia</p>
    <blockquote><p>${txt}</p><cite>${esc(refLabel(r))} · NVI</cite></blockquote>
    <div class="hv-act"><a class="btn sm primary" href="${refUrl(r)}">${icon("book")}Ler o capítulo</a><button type="button" class="btn sm" data-hv-share="${esc(ref)}">${icon("share")}Compartilhar</button></div></section>`;
}

/* vitrine: uma faixa por área, cada uma com um exemplo real do conteúdo */
function homeShowcase() {
  const d = dayIndex();
  const rows = [];
  /* Bíblia: um versículo com palavra de Jesus e nota na margem */
  {
    const b = BOOK.joao, c = 11, vs = chText(b, c);
    const seg = vs ? (jesusSegments(b, vs, c) || [])[24] : null;
    const ex = seg ? `<p class="sc-verse"><sup>25</sup>${segHTML(seg)}<span class="sc-mark" title="Nota na margem">${icon("heart")}</span></p><p class="sc-note">${icon("heart")}Obras de Jesus · “Eu sou a ressurreição e a vida”</p>` : "";
    rows.push({ id: "biblia", kicker: "Bíblia", title: "Leia, ouça e entenda cada capítulo", text: "O texto completo da NVI com títulos de seção, palavras de Jesus em destaque, notas na margem que ligam ao glossário e ao mapa, leitura em voz alta e trilhas para começar.", href: "#/biblia", cta: "Abrir a Bíblia", ex: `<div class="sc-card">${ex}<p class="sc-ref">João 11 · NVI</p></div>` });
  }
  const st = pickDay(DATA.story || [], 1);
  if (st) rows.push({ id: "historia", kicker: "História de Jesus", title: "Do anúncio à ressurreição", text: `A vida de Jesus contada em ${DATA.story.length} capítulos, desde as promessas do Antigo Testamento até a ascensão, com os Evangelhos lado a lado.`, href: `#/historia-de-jesus?s=cap-${st.id}`, cta: "Ler a História de Jesus", ex: `<div class="sc-card sc-story"><span class="sc-n">${st.n}</span><p class="eyebrow">${esc(st.when || "")}</p><strong>${esc(st.title)}</strong><p>${esc(st.subtitle)}</p></div>` });
  const jk = Object.keys(DATA.jesus || {}), jb = pickDay(jk, 2), J = jb && DATA.jesus[jb];
  if (J) rows.push({ id: "jesus", kicker: "Jesus nas Escrituras", title: "Como cada livro aponta para Cristo", text: "De Gênesis ao Apocalipse, veja as promessas, figuras e profecias que o Novo Testamento vê cumpridas em Jesus — com a indicação clara de cada tipo de ligação.", href: `#/jesus?b=${jb}`, cta: "Explorar Jesus nas Escrituras", ex: `<div class="sc-card"><p class="eyebrow">${esc(BOOK[jb].name)}</p><strong>${esc(J.title)}</strong><p>${esc(plain(J.summary || "").slice(0, 150))}…</p></div>` });
  const jr = (DATA.journeys || []).find(j => j.id === "jesus") || DATA.journeys?.[0];
  if (jr) rows.push({ id: "atlas", kicker: "Atlas Bíblico", title: "Caminhe pelos lugares onde tudo aconteceu", text: `${DATA.journeys.length} jornadas no mapa real — a vida de Jesus, as viagens de Paulo, o Êxodo e outras — etapa por etapa, sempre ligadas ao texto bíblico.`, href: `#/atlas/${jr.id}`, cta: "Abrir o Atlas", ex: `<div class="sc-card sc-map">${jMini(jr)}<p><strong>${esc(jr.title)}</strong> · ${jr.steps.length} etapas</p></div>` });
  const kinds = Object.keys(DATA.collections || {}).filter(k => DATA.collections[k].length), kk = pickDay(kinds, 3), co = kk && pickDay(DATA.collections[kk], 4);
  if (co) rows.push({ id: "obras", kicker: "Obras de Jesus", title: "Os “Eu sou”, as parábolas e os milagres", text: "Cada ensino e cada sinal com contexto, significado e o que revela sobre quem Jesus é.", href: collUrl(kk, co.id), cta: "Ver as obras de Jesus", ex: `<div class="sc-card"><p class="eyebrow">${esc(COLL[kk][0])} · ${esc(co.ref)}</p><strong>${esc(co.title)}</strong><p>${esc(plain(co.context || "").slice(0, 150))}…</p></div>` });
  const pr = pickDay(DATA.prayers || [], 5);
  if (pr) rows.push({ id: "oracoes", kicker: "Orações", title: "Ore com as palavras da própria Bíblia", text: "Orações de Jesus, dos Salmos e dos apóstolos, com a ocasião em que foram feitas e como podem guiar a sua oração hoje.", href: `#/oracoes/${pr.id}`, cta: "Ver as orações", ex: `<div class="sc-card"><p class="eyebrow">${esc(pr.ref)}</p><strong>${esc(pr.title)}</strong><p>${esc(pr.who || "")}</p></div>` });
  const bk = pickDay(BOOKS.filter(b => DATA.bookIntros[b.id]), 6), BI = bk && DATA.bookIntros[bk.id];
  if (BI) rows.push({ id: "livros", kicker: "Livros da Bíblia", title: "Quem escreveu, quando e por quê", text: "A introdução de cada um dos 66 livros: contexto, estrutura, versículos-chave e a mensagem central, em quadros fáceis de ler.", href: `#/livro/${bk.id}`, cta: "Conhecer os livros", ex: `<div class="sc-card"><p class="eyebrow">${esc(bk.name)}</p><strong class="sc-key">${esc(BI.keyword)}</strong><p>${esc(plain(BI.message))}</p></div>` });
  return `<section class="showcase" aria-labelledby="h-sc"><p class="eyebrow">Para se aprofundar</p><h2 id="h-sc">O que você vai encontrar aqui</h2>
    ${rows.map((r, i) => `<article class="sc-row${i % 2 ? " rev" : ""}" aria-labelledby="sc-${r.id}"><div class="sc-text"><p class="eyebrow">${esc(r.kicker)}</p><h3 id="sc-${r.id}">${esc(r.title)}</h3><p>${esc(r.text)}</p><a class="btn" href="${r.href}">${esc(r.cta)}${icon("right")}</a></div><a class="sc-ex" href="${r.href}" tabindex="-1" aria-hidden="true">${r.ex}</a></article>`).join("")}
    <div class="sc-mini"><p class="eyebrow">Para entender o conjunto</p><div>
      <a class="glass" href="#/personagens">${icon("users")}<strong>Personagens</strong><span>${(DATA.people || []).length} vidas transformadas por Deus</span></a>
      <a class="glass" href="#/temas">${icon("tag")}<strong>Temas Bíblicos</strong><span>${DATA.themes.length} assuntos que atravessam a Bíblia</span></a>
      <a class="glass" href="#/glossario">${icon("glossary")}<strong>Glossário</strong><span>${DATA.glossary.length} termos, costumes e lugares</span></a>
      <a class="glass" href="#/linha-do-tempo">${icon("clock")}<strong>Linha do Tempo</strong><span>${DATA.timeline.events.length} acontecimentos em ordem</span></a>
    </div></div></section>`;
}

/* frase de cada módulo, usada no Início para explicar o app */
const MOD_DESC = {
  "Ler a Bíblia": "O texto da NVI e tudo o que ajuda a lê-lo: introduções, trilhas, versículos por situação, orações e salmos.",
  "Conhecer Jesus": "A vida, as palavras e as obras de Jesus — em telas, como um livro e em cada parte da Escritura.",
  "Pessoas, lugares e tempo": "Quem viveu a história, onde ela aconteceu, quando e como era a vida naquela época.",
  "Vida com Deus": "Estudos práticos para o dia a dia da fé: oração, caráter, provações e sabedoria.",
  "Estudar": "Panorama, temas, profetas, alianças, perguntas difíceis e conhecimento bíblico.",
  "Sobre": "Como o app funciona, de onde vem o conteúdo e quem o fez."
};
V.home = () => {
  const L0 = loadLast();
  const paths = [
    [L0 ? `#/biblia/${L0.b.id}/${L0.c}` : "#/biblia", "book", L0 ? `Continuar: ${L0.b.name} ${L0.c}` : "Ler a Bíblia", L0 ? "Volte exatamente de onde parou." : "Escolha um livro e um capítulo."],
    ["#/contando-a-historia", "scroll", "Conhecer Jesus", "A vida de Jesus contada como um livro."],
    ["#/versiculos", "heart", "Uma palavra para hoje", "Versículos para o que você está vivendo."],
    ["#/vida-com-deus", "seed", "Crescer na fé", "Estudos práticos para o dia a dia."]
  ];
  return {
    title: "Início", crumbs: null,
    html: `
    <section class="home-hero page-head">
      <p class="eyebrow">Bíblia Sagrada · NVI</p>
      <h1 tabindex="-1">Uma história antiga<br>que ainda <em>procura você</em>.</h1>
      <p class="lede">A Bíblia inteira conta uma só história, e ela converge para Jesus. A Honra ajuda você a ler essa história, entender o seu contexto e levá-la para a vida.</p>
      <form role="search" data-search action="#" style="position:relative">
        <label class="sr-only" for="homeQ">Buscar no app</label>
        <div class="field big">${icon("search")}<input id="homeQ" type="search" placeholder="Busque um livro, capítulo, pessoa ou tema" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="homeSuggest"></div>
        <div class="suggest" id="homeSuggest" role="listbox" aria-label="Sugestões" hidden></div>
      </form>
    </section>
    <section class="home-sec" aria-labelledby="h-start"><h2 id="h-start" class="home-h">Por onde começar</h2>
      <div class="home-paths">${paths.map(([h, ic, t, d], i) => `<a class="home-path glass${i === 0 ? " primary" : ""}" href="${h}"><span class="hp-ic">${icon(ic)}</span><strong>${esc(t)}</strong><span>${esc(d)}</span>${icon("right")}</a>`).join("")}</div>
    </section>
    ${homeVerse()}
    <section class="home-sec" aria-labelledby="h-map"><h2 id="h-map" class="home-h">O que você encontra aqui</h2>
      <p class="muted home-hsub">O app é organizado em módulos. Toque em qualquer tela para abrir.</p>
      <div class="home-mods">${NAVG.filter(g => g[0]).map(([g, items]) => `<article class="home-mod glass"><h3>${esc(g)}</h3><p>${esc(MOD_DESC[g] || "")}</p>
        <ul>${items.map(([h, ic, l, k]) => `<li><a href="${h}">${icon(ic)}<span><strong>${esc(l)}</strong><small>${esc(NAV_DESC[k] || "")}</small></span></a></li>`).join("")}</ul></article>`).join("")}</div>
    </section>`
  };
};

V.overview = () => {
  const O = DATA.overview, S = id => O.sections.find(s => s.id === id) || { blocks: [] };
  const KIND = { narrativa: "Resumo da narrativa", historia: "Informação histórica", teologia: "Interpretação teológica", leitura: "Orientação de leitura" };
  /* "**Título.** texto" → { title, body } */
  const split = t => { const m = String(t).match(/^\*\*(.+?)\*\*\s*([\s\S]*)$/); return m ? { title: m[1].replace(/\.$/, ""), body: m[2] } : { title: "", body: t }; };
  const kindTag = k => `<span class="kind ${k}">${KIND[k]}</span>`;
  const sum = (arr, f) => arr.reduce((s, x) => s + f(x), 0);
  const stats = [
    [fmtNum(BOOKS.length), "livros", "39 no Antigo e 27 no Novo Testamento"],
    [fmtNum(VALID.chaptersAT + VALID.chaptersNT), "capítulos", `${fmtNum(VALID.chaptersAT)} + ${fmtNum(VALID.chaptersNT)}`],
    [fmtNum(VALID.verses || 31105), "versículos", "na divisão da NVI"],
    ["3", "línguas", "hebraico, aramaico e grego"],
    ["c. 1.500", "anos de escrita", "estimativa aproximada"],
    ["c. 40", "autores", "segundo a tradição"]
  ];
  /* estante: cada testamento como barra dividida por categoria (proporcional aos capítulos) */
  const shelf = t => {
    const cats = DATA.categories.filter(c => c.testament === t), tot = sum(BOOKS.filter(b => b.testament === t), b => b.chapters);
    return `<div class="shelf"><div class="shelf-head"><h3>${TEST[t]}</h3><span>${BOOKS.filter(b => b.testament === t).length} livros · ${fmtNum(tot)} capítulos</span></div>
      <div class="shelf-bar" role="img" aria-label="Distribuição dos capítulos por categoria no ${TEST[t]}">${cats.map((c, i) => { const ch = sum(BOOKS.filter(b => b.cat === c.id), b => b.chapters); return `<span class="seg-${i}" style="flex:${ch}" title="${esc(c.name)}: ${ch} capítulos"></span>`; }).join("")}</div>
      <ul class="shelf-legend">${cats.map((c, i) => { const bs = BOOKS.filter(b => b.cat === c.id); return `<li><a href="#/testamento/${t}"><i class="seg-${i}"></i><strong>${esc(c.name)}</strong><span>${bs.length} ${bs.length > 1 ? "livros" : "livro"} · ${fmtNum(sum(bs, b => b.chapters))} cap.</span><small>${esc(c.desc)}</small></a></li>`; }).join("")}</ul></div>`;
  };
  const story = S("narrativa").blocks.filter(b => b.kind === "narrativa").map(b => split(b.text));
  const storyNote = S("narrativa").blocks.find(b => b.kind === "teologia");
  const genres = S("generos").blocks.map(b => split(b.text));
  const GICON = { "Narrativa": "book", "Lei": "list", "Poesia": "heart", "Sabedoria": "compass", "Profecia": "info", "Evangelhos": "users", "Cartas": "glossary", "Apocalíptico": "layers" };
  const steps = S("como-ler").blocks.map(b => split(b.text)).map(s => ({ title: s.title.replace(/^\d+\.\s*/, ""), body: s.body }));
  const card = (b) => `<article class="ov-card glass">${kindTag(b.kind)}${chunk(b.text, 300)}</article>`;
  const sec = (id, eyebrow, title, lede, body) => `<section class="ov-sec" id="${id}" aria-labelledby="h-${id}"><p class="eyebrow">${eyebrow}</p><h2 id="h-${id}">${title}</h2>${lede ? `<p class="ov-lede">${lede}</p>` : ""}${body}</section>`;
  const toc = [["numeros", "Em números"], ["biblioteca", "Uma biblioteca"], ["historia", "A grande história"], ["o-que-e", "O que é a Bíblia"], ["generos", "Gêneros"], ["mundo", "O mundo da Bíblia"], ["testamentos", "AT e NT"], ["temas-ov", "Grandes temas"], ["como-ler", "Como ler"]];
  return {
    title: "Visão Geral", crumbs: [["Início", "#/"], ["Visão Geral"]],
    legend: { title: "Tipos de conteúdo", html: legendHTML("Cada quadro indica que tipo de informação traz:", [["narrativa", "O que o texto bíblico narra, resumido."], ["historia", "Época, lugares, costumes e autoria, a partir de estudos históricos."], ["teologia", "Leitura teológica do texto; quando há divergência, ela é indicada."], ["leitura", "Dicas práticas para ler e entender a passagem."]].map(([k, d]) => [kindTag(k), d])) },
    toc: toc.map(([id, label]) => ({ id, label })),
    html: `<header class="page-head ov-hero"><p class="eyebrow">Visão Geral</p><h1 tabindex="-1">A Bíblia em perspectiva</h1>
      <p class="lede">Antes de mergulhar em um livro, veja o conjunto: como a Bíblia está organizada, que história ela conta do começo ao fim e como ler cada parte com proveito.</p></header>` +
      sec("numeros", "Em números", "Uma coleção de livros, uma só história", "", `<div class="stats">${stats.map(([n, l, s]) => `<div class="stat glass"><strong>${n}</strong><span>${l}</span><small>${s}</small></div>`).join("")}</div>`) +
      sec("biblioteca", "Organização", "Uma biblioteca em dois testamentos", inl(split(S("organizacao").blocks[0]?.text || "").body || ""), `<div class="shelves">${shelf("at")}${shelf("nt")}</div>
        <div class="ov-grid two">${S("organizacao").blocks.slice(1).map(card).join("")}</div>`) +
      sec("historia", "Resumo da narrativa", "A grande história em atos", "Do jardim à cidade: a Bíblia avança como uma narrativa em que cada parte prepara a seguinte.", `<ol class="journey">${story.map((s, i) => `<li class="glass"><span class="jn">${i + 1}</span><h3>${esc(s.title)}</h3>${chunk(s.body, 260)}</li>`).join("")}</ol>
        ${storyNote ? `<div class="ov-note">${kindTag(storyNote.kind)}${chunk(storyNote.text)}</div>` : ""}<p class="ov-cta"><a class="btn" href="#/linha-do-tempo">${icon("clock")}Ver na Linha do Tempo</a><a class="btn" href="#/atlas">${icon("map")}Ver no Atlas</a></p>`) +
      sec("o-que-e", "Fundamentos", "O que é a Bíblia", "", `<div class="ov-grid three">${S("o-que-e").blocks.map(card).join("")}</div>`) +
      sec("generos", "Orientação de leitura", "Cada gênero se lê de um jeito", "Saber o tipo de texto evita confundir poesia com relatório, provérbio com promessa ou visão simbólica com mapa do futuro.", `<div class="genres">${genres.map(g => `<article class="genre glass"><span class="qi">${icon(GICON[g.title] || "book")}</span><h3>${esc(g.title)}</h3><p>${inl(g.body)}</p></article>`).join("")}</div>`) +
      sec("mundo", "Informação histórica", "O mundo da Bíblia", "", `<div class="ov-grid three">${S("contexto").blocks.map(card).join("")}</div>
        <div class="ov-links"><a class="ov-link glass" href="#/atlas">${icon("map")}<strong>Atlas Bíblico</strong><span>${ATL.events.length} acontecimentos no mapa</span></a><a class="ov-link glass" href="#/linha-do-tempo">${icon("clock")}<strong>Linha do Tempo</strong><span>${DATA.timeline.events.length} acontecimentos em ${DATA.timeline.periods.length} períodos</span></a><a class="ov-link glass" href="#/glossario">${icon("glossary")}<strong>Glossário</strong><span>${DATA.glossary.length} termos, lugares e costumes</span></a></div>`) +
      sec("testamentos", "Relações", "Antigo e Novo Testamento conversam", "", `<div class="ov-grid three">${S("relacoes").blocks.map(card).join("")}</div>
        <div class="ov-links"><a class="ov-link glass feature" href="#/jesus">${icon("scroll")}<strong>Jesus nas Escrituras</strong><span>Como cada um dos 66 livros aponta para Cristo ou se cumpre nele</span></a></div>`) +
      sec("temas-ov", "Interpretação teológica", "Grandes temas que atravessam os livros", "", `<div class="ov-grid two">${S("temas").blocks.map(card).join("")}</div>
        <p class="chips">${DATA.themes.slice(0, 18).map(t => `<a class="chip" href="#/temas/${t.id}">${esc(t.title)}</a>`).join("")}<a class="chip" href="#/temas">Todos os ${DATA.themes.length} temas →</a></p>`) +
      sec("como-ler", "Orientação de leitura", "Como compreender uma passagem", "Seis passos simples que valem para qualquer texto bíblico.", `<ol class="ov-steps">${steps.map((s, i) => `<li class="glass"><span class="jn">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${inl(s.body)}</p></div></li>`).join("")}</ol>`)
  };
};

V.testament = t => {
  t = t === "nt" ? "nt" : "at";
  const panel = tt => `<div data-panel="${tt}" ${tt !== t ? "hidden" : ""}>` + DATA.categories.filter(c => c.testament === tt).map(c => `
    <section class="sec" aria-labelledby="h-${c.id}"><h2 id="h-${c.id}">${esc(c.name)}</h2><p class="muted">${esc(c.desc)}</p>
    <ul class="lines">${BOOKS.filter(b => b.cat === c.id).map(b => `<li class="book-row"><a href="#/livro/${b.id}">${esc(b.name)}</a><span class="small muted">${b.chapters} cap.</span><a class="btn sm" href="#/biblia/${b.id}/1">Ler</a></li>`).join("")}</ul></section>`).join("") + `</div>`;
  return {
    title: TEST[t], crumbs: [["Início", "#/"], [TEST[t]]],
    html: `<header class="page-head"><p class="eyebrow">Testamentos</p><h1 tabindex="-1">${TEST[t]}</h1><p class="lede">Escolha um livro para ver a introdução ou comece a leitura. A ordem segue a NVI.</p>
      ${seg("testament-page", [["at", "Antigo Testamento"], ["nt", "Novo Testamento"]], t, "Testamento", 'data-href="#/testamento/"')}</header>
      <div data-panels>${panel("at")}${panel("nt")}</div>`
  };
};

/* Divide um texto longo em parágrafos curtos (2 frases ou ~280 caracteres) para leitura em quadros */
const ABBR = /(?:^|\s)(?:séc|sécs|c|cf|ex|v|vv|cap|caps|aprox|p|pp|ss|sr|sra|dr|st|a\.C|d\.C|[A-ZÀ-Ý])$/;
function chunk(text, maxLen = 280) {
  if (!text) return "";
  return String(text).split(/\n\n+/).map(par => {
    const sents = []; let start = 0;
    for (const m of par.matchAll(/[.!?…]["”’)]?\s+(?=[A-ZÀ-Ý“"(¿])/g)) {
      const end = m.index + m[0].trimEnd().length;
      const before = par.slice(start, m.index);
      if (ABBR.test(before.replace(/\{\{[^}]*\}\}/g, "x"))) continue;
      sents.push(par.slice(start, end)); start = m.index + m[0].length;
    }
    sents.push(par.slice(start));
    const out = []; let cur = "";
    sents.forEach(s => { if (cur && (cur.length + s.length > maxLen)) { out.push(cur); cur = s; } else cur = cur ? cur + " " + s : s; });
    if (cur) out.push(cur);
    return out.map(p => `<p>${inl(p)}</p>`).join("");
  }).join("");
}
/* Quadro de conteúdo */
const qcard = (id, title, ic, body, cls = "") =>
  `<section class="qcard glass ${cls}" id="${id}" aria-labelledby="h-${id}"><h2 id="h-${id}"><span class="qi" aria-hidden="true">${icon(ic)}</span>${esc(title)}</h2>${body}</section>`;
/* Prévia breve do texto da NVI de uma passagem (até 3 versículos; intervalos maiores mostram o início) */
function passagePreview(ref, max = 3) {
  const r = parseRef(ref); if (!r || !r.ch || r.chEnd) return "";
  const vs = chText(r.book, r.ch); if (!vs) return "";
  const a = r.v || 1, z = Math.min(r.v ? (r.vEnd || r.v) : 1, vs.length);
  if (a > vs.length) return "";
  const end = Math.min(z, a + max - 1);
  const html = vs.slice(a - 1, end).map((t, i) => (end > a ? `<sup>${a + i}</sup>` : "") + verseHTML(t)).join(" ");
  return `<blockquote class="vq">${html}${end < z || !r.v ? " …" : ""}</blockquote>`;
}

/* ---------- Filtros reutilizáveis ----------
   Itens filtráveis carregam data-t (testamento), data-c (categoria/grupo), data-p (período),
   data-b (ids de livros) e data-q (texto normalizado). Contêineres com data-group somem quando vazios. */
/* abas que ligam telas irmãs (ex.: em capítulos / como livro) */
const tabs = (label, list) => `<nav class="tabs" aria-label="${esc(label)}">${list.map(([h, l, on, ic]) => `<a href="${h}"${on ? ' aria-current="page"' : ""}>${ic ? icon(ic) : ""}${esc(l)}</a>`).join("")}</nav>`;
const storyTabs = on => tabs("Formas de ler a História de Jesus", [["#/historia-de-jesus", "Em capítulos", on === "telas", "layers"], ["#/contando-a-historia", "Como livro", on === "livro", "book"]]);
/* Barra compacta: contagem + dois botões de ícone que abrem a busca e os filtros (economiza espaço) */
let FBAR_ID = 0;
const filterBar = (items, one, many, controls, after = "") => {
  const id = ++FBAR_ID, m = controls.match(/<div class="field fsearch">[\s\S]*?<\/div>/);
  const search = m ? m[0] : "", opts = m ? controls.replace(m[0], "") : controls;
  /* poucos filtros: no desktop busca e filtros ficam sempre visíveis, na mesma linha */
  const nF = (opts.match(/<select|class="seg/g) || []).length, inline = nF <= 3 ? " fbar-inline" : "";
  return `<div class="filters glass fbar${inline}" data-items="${items}" data-one="${one}" data-many="${many}" ${after ? `data-after="${after}"` : ""} role="search" aria-label="Busca e filtros">
    <div class="f-top"><span class="fcount" data-count aria-live="polite"></span>
      ${search ? `<button type="button" class="icon-btn ftog" data-ftog="s" aria-expanded="false" aria-controls="fs-${id}" aria-label="Buscar" title="Buscar">${icon("search")}</button>` : ""}
      ${opts.trim() ? `<button type="button" class="icon-btn ftog" data-ftog="o" aria-expanded="false" aria-controls="fo-${id}" aria-label="Filtros" title="Filtros">${icon("sliders")}<span class="ftog-n" hidden></span></button>` : ""}
      <button type="button" class="icon-btn fclear" data-fclear hidden aria-label="Limpar filtros" title="Limpar filtros">${icon("broom")}</button></div>
    ${search ? `<div class="f-panel f-search" id="fs-${id}" hidden>${search}</div>` : ""}
    ${opts.trim() ? `<div class="f-panel f-opts" id="fo-${id}" hidden>${opts}</div>` : ""}</div>`;
};
function toggleFPanel(btn, open) {
  const bar = btn.closest(".filters"), panel = $("#" + btn.getAttribute("aria-controls"));
  if (!panel) return;
  open = open ?? panel.hidden;
  panel.hidden = !open; btn.setAttribute("aria-expanded", String(open));
  if (open) { placeAll(panel); if (btn.dataset.ftog === "s") $("input", panel)?.focus(); }
  bar.classList.toggle("open", $$(".f-panel", bar).some(p => !p.hidden));
}
const fSearch = ph => `<div class="field fsearch">${icon("search")}<input type="search" data-f="q" placeholder="${esc(ph)}" aria-label="${esc(ph)}" autocomplete="off"></div>`;
const fSelect = (k, label, opts) => `<select class="select" data-f="${k}" aria-label="${esc(label)}"><option value="all">${esc(label)}</option>${opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("")}</select>`;
const fSeg = (k, label, opts) => seg("f-" + k, opts, "all", label, `data-f="${k}"`);
const TEST_OPTS = [["all", "Todos"], ["at", "Antigo"], ["nt", "Novo"]];
const bookOpts = () => BOOKS.map(b => [b.id, b.name]);
const refsBooks = refs => [...new Set((refs || []).map(r => parseRef(r)?.book?.id).filter(Boolean))].join(" ");
function applyFilters() {
  const main = $("#conteudo"), bar = $(".filters", main); if (!bar) return;
  const st = {};
  $$("[data-f]", bar).forEach(el => { st[el.dataset.f] = el.matches(".seg") ? el.querySelector('[aria-checked="true"]')?.dataset.v : el.value; });
  const q = fold((st.q || "").trim()), on = k => st[k] && st[k] !== "all";
  let n = 0;
  $$(bar.dataset.items, main).forEach(it => {
    const has = (k, v) => (" " + (it.dataset[k] || "") + " ").includes(" " + v + " ");
    const ok = (!on("t") || it.dataset.t === st.t) && (!on("c") || it.dataset.c === st.c || it.dataset.c2 === st.c) && (!on("p") || has("p", st.p)) &&
      (!on("b") || has("b", st.b)) && (!on("k") || has("k", st.k)) && (!q || (it.dataset.q || fold(it.textContent)).includes(q));
    it.hidden = !ok;
    if (ok && !it.closest("[data-panel][hidden]")) n++;
  });
  $$("[data-group]", main).forEach(g => { g.hidden = !$$(bar.dataset.items, g).some(x => !x.hidden); });
  const any = ["t", "c", "p", "b", "k"].some(on) || !!q;
  $("[data-fclear]", bar).hidden = !any;
  const nOpts = ["t", "c", "p", "b", "k"].filter(on).length, badge = $(".ftog-n", bar);
  if (badge) { badge.hidden = !nOpts; badge.textContent = nOpts; }
  $$("[data-ftog]", bar).forEach(b => b.classList.toggle("on", b.dataset.ftog === "s" ? !!q : nOpts > 0));
  $("[data-count]", bar).textContent = `${fmtNum(n)} ${n === 1 ? bar.dataset.one : bar.dataset.many}`;
  if (bar.dataset.after && typeof window[bar.dataset.after] === "function") window[bar.dataset.after](st);
}
function clearFilters() {
  const bar = $(".filters", $("#conteudo")); if (!bar) return;
  $$("[data-f]", bar).forEach(el => {
    if (el.matches(".seg")) { $$("button", el).forEach((b, i) => { b.setAttribute("aria-checked", String(i === 0)); b.tabIndex = i === 0 ? 0 : -1; }); placeInd(el); }
    else { el.value = el.tagName === "SELECT" ? "all" : ""; el._sync?.(); }
  });
  applyFilters();
}

V.books = view => {
  view = view === "az" ? "az" : "cat";
  const kw = b => DATA.bookIntros[b.id]?.keyword || "";
  const data = b => `data-t="${b.testament}" data-c="${b.cat}" data-q="${esc(fold(b.name + " " + b.abbr + " " + b.aliases.join(" ") + " " + kw(b)))}"`;
  const acts = b => `<div class="bact"><a class="btn sm" href="#/livro/${b.id}" aria-label="Introdução de ${esc(b.name)}">${icon("info")}Introdução</a><a class="btn sm primary" href="#/biblia/${b.id}/1" aria-label="Ler ${esc(b.name)}">${icon("book")}Ler</a></div>`;
  const card = b => {
    const I = DATA.bookIntros[b.id];
    return `<article class="bcard glass" ${data(b)}>
      <header><span class="babbr" aria-hidden="true">${esc(b.abbr)}</span><div><h3><a href="#/livro/${b.id}">${esc(b.name)}</a></h3><p class="bmeta">${b.chapters} ${b.chapters > 1 ? "capítulos" : "capítulo"}</p></div></header>
      ${I ? `<p class="bkey">${esc(I.keyword)}</p><p class="bmsg">${esc(plain(I.message))}</p>` : `<p class="bmsg muted">Introdução ainda não preparada.</p>`}${acts(b)}</article>`;
  };
  const byCat = ["at", "nt"].map(t => `<div data-group><h2 class="tgroup">${TEST[t]}</h2>` + DATA.categories.filter(c => c.testament === t).map(c =>
    `<section class="bgroup" data-group aria-labelledby="h-${c.id}"><h3 id="h-${c.id}" class="cat-title">${esc(c.name)} <span>${BOOKS.filter(b => b.cat === c.id).length} livros</span></h3><p class="muted small">${esc(c.desc)}</p>
     <div class="bgrid">${BOOKS.filter(b => b.cat === c.id).map(card).join("")}</div></section>`).join("") + `</div>`).join("");
  const az = [...BOOKS].sort((a, b) => fold(a.name.replace(/^\d/, "")).localeCompare(fold(b.name.replace(/^\d/, ""))) || a.name.localeCompare(b.name));
  const table = `<div class="tbl-wrap glass"><table class="books"><thead><tr><th scope="col">Livro</th><th scope="col">Abrev.</th><th scope="col" class="hide-sm">Testamento</th><th scope="col" class="hide-sm">Categoria</th><th scope="col" class="n">Cap.</th><th scope="col" class="hide-sm">Palavra central</th><th scope="col"><span class="sr-only">Ações</span></th></tr></thead><tbody>` +
    az.map(b => `<tr ${data(b)}><td><a class="tname" href="#/livro/${b.id}">${esc(b.name)}</a></td><td>${esc(b.abbr)}</td><td class="hide-sm">${b.testament === "at" ? "Antigo" : "Novo"}</td><td class="hide-sm">${esc(CAT[b.cat].name)}</td><td class="n">${b.chapters}</td><td class="hide-sm kwcell">${esc(kw(b) || "—")}</td><td>${acts(b)}</td></tr>`).join("") + `</tbody></table></div>`;
  return {
    title: "Livros da Bíblia", crumbs: [["Início", "#/"], ["Livros da Bíblia"]],
    html: `<header class="page-head"><p class="eyebrow">Livros da Bíblia</p><h1 tabindex="-1">Os 66 livros</h1>
      <p class="lede">Cada livro tem uma introdução (quem escreveu, quando, para quem, estrutura e mensagem) e o texto completo para leitura.</p>
      ${seg("books-view", [["cat", "Por categoria"], ["az", "Lista A–Z"]], view, "Organização da lista", 'data-param="view"')}</header>
      ${filterBar(".bcard, tbody tr", "livro", "livros", fSeg("t", "Testamento", TEST_OPTS) + fSelect("c", "Categoria", DATA.categories.map(c => [c.id, c.name])) + fSearch("Nome, abreviação ou palavra central"))}
      <div data-panels><div data-panel="cat" ${view !== "cat" ? "hidden" : ""}>${byCat}</div><div data-panel="az" ${view !== "az" ? "hidden" : ""}>${table}</div></div>`
  };
};

V.book = b => {
  const I = DATA.bookIntros[b.id], c = CAT[b.cat];
  const prevB = BOOKS[b.order - 1], nextB = BOOKS[b.order + 1];
  const base = [["Início", "#/"], ["Livros", "#/livros"], [b.name]];
  const head = `<header class="page-head book-head"><p class="eyebrow">${TEST[b.testament]} · ${esc(c.name)}</p><h1 tabindex="-1">${esc(b.name)}</h1>
    <div class="row"><a class="btn primary" href="#/biblia/${b.id}/1">${icon("book")}Ler ${esc(b.name)}</a><a class="btn" href="#capitulos" data-sec="capitulos">${icon("list")}Escolher capítulo</a></div></header>`;
  const pager = `<nav class="pager" aria-label="Outros livros">
    ${prevB ? `<a class="prev" href="#/livro/${prevB.id}" rel="prev"><small>Livro anterior</small><span>${esc(prevB.name)}</span></a>` : "<span></span>"}
    <a class="mid" href="#/livros"><small>Índice</small><span>Livros</span></a>
    ${nextB ? `<a class="next" href="#/livro/${nextB.id}" rel="next"><small>Próximo livro</small><span>${esc(nextB.name)}</span></a>` : "<span></span>"}</nav>`;
  const facts = [["Testamento", TEST[b.testament]], ["Categoria", c.name], ["Capítulos", b.chapters], ["Abreviação", b.abbr]];
  const factsHTML = `<dl class="facts">${facts.map(([k, v]) => `<div class="fact glass"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
  if (!I) {
    return { title: b.name, crumbs: base, toc: [{ id: "capitulos", label: "Capítulos" }],
      html: head + factsHTML + notice(`<p><strong>Introdução ainda não preparada.</strong> O texto de ${esc(b.name)} já pode ser lido.</p>`, "alert") + qcard("capitulos", "Capítulos", "list", chGrid(b), "wide") + pager };
  }
  const authorship = I.authorship.map(a => `<h3>${esc(a.label)}</h3>${chunk(a.text)}`).join("");
  const themes = `${I.themes.length ? `<p class="chips">${I.themes.map(t => THEME[t] ? `<a class="chip" href="#/temas/${t}">${esc(THEME[t].title)}</a>` : "").join("")}</p>` : ""}${chunk(I.themesText)}`;
  const structure = `<ol class="steps-h">${I.structure.map((s, i) => `<li><span class="sn">${i + 1}</span><div><p class="rng">${esc(s.range)}</p><h3>${esc(s.title)}</h3><p>${refHTML(s.ref)}</p></div></li>`).join("")}</ol>${I.structureNote ? `<p class="small muted" style="margin-top:12px">${inl(I.structureNote)}</p>` : ""}`;
  const keyv = `<div class="kv-grid">${I.keyVerses.map(k => `<article class="kv">${refHTML(k.ref)}${passagePreview(k.ref)}<p>${inl(k.why)}</p></article>`).join("")}</div>`;
  const conn = `<ul class="conn">${I.connections.map(k => `<li>${refHTML(k.ref)}<p>${inl(k.text)}</p></li>`).join("")}</ul>`;
  const S = [
    ["autoria", "Autoria", "info", authorship],
    ["data", "Data ou período", "clock", chunk(I.date)],
    ["destinatarios", "Destinatários", "users", chunk(I.audience)],
    ["genero", "Gênero literário", "glossary", chunk(I.genre)],
    ["proposito", "Propósito", "target", chunk(I.purpose)],
    ["contexto", "Contexto histórico e cultural", "compass", chunk(I.context)],
    ["personagens", "Personagens", "users", chunk(I.people)],
    ["lugares", "Lugares", "map", chunk(I.places)],
    ["temas", "Temas principais", "tag", themes],
    ["contribuicao", "Contribuição para a Bíblia", "layers", chunk(I.contribution)]
  ];
  const toc = [["resumo", "Resumo"], ...(DATA.jesus[b.id] ? [["jesus", "Jesus neste livro"]] : []), ...S.map(([id, l]) => [id, l]), ["estrutura", "Estrutura"], ["versiculos", "Versículos-chave"], ["conexoes", "Conexões"], ["licoes", "Lições"], ["capitulos", "Capítulos"]];
  return {
    title: `${b.name} — introdução`, crumbs: base,
    toc: toc.map(([id, label]) => ({ id, label })),
    html: head +
      `<section class="intro-hero glass" id="resumo" aria-label="Resumo do livro">
        <div class="ih-key"><p class="eyebrow">Palavra central</p><p class="keyword">${esc(I.keyword)}</p></div>
        <div class="ih-msg"><p class="eyebrow">Mensagem central</p><p class="message">${inl(I.message)}</p></div>
        <div class="ih-sum"><p class="eyebrow">Resumo</p>${chunk(I.summary, 240)}</div>
      </section>` + factsHTML +
      `<p class="small muted" style="margin:0 0 12px">Nome: ${inl(I.name)}</p>` + jesusCard(b) +
      `<div class="board">${S.map(([id, l, ic, h]) => qcard(id, l, ic, h)).join("")}</div>` +
      qcard("estrutura", "Estrutura do livro", "list", structure, "wide") +
      qcard("versiculos", "Versículos-chave", "book", keyv, "wide") +
      qcard("conexoes", "Conexões com outros livros", "link", conn, "wide") +
      qcard("licoes", "Lições para o leitor atual", "heart", chunk(I.lessons), "wide accent") +
      qcard("capitulos", "Capítulos", "list", chGrid(b), "wide") + pager
  };
};

function sourcesList(ids) {
  return `<ul class="lines">${ids.map(id => SRC[id]).map(s => `<li><strong class="small" style="color:var(--gold);text-transform:uppercase;letter-spacing:.05em">${esc(s.kind)}</strong><br>${esc(s.ref)}<br><span class="small muted">${esc(s.note)}</span></li>`).join("")}</ul>
    <p class="small muted">As obras foram usadas como referência de conhecimento geral; o guia não as cita literalmente. Todas as fontes estão reunidas em <a href="#/sobre?s=fontes">Guia e Fontes</a>.</p>`;
}

/* ---------- Texto bíblico ---------- */
/* Formata um versículo: SENHOR em versalete, [Pausa] discreto */
const verseHTML = t => esc(t).replace(/\bSENHOR\b/g, '<span class="sc">Senhor</span>').replace(/\[(Pausa)\]/g, '<span class="selah">$1</span>');
function verseRange(r) {
  if (!r || !r.ch || r.chEnd) return null;
  const vs = chText(r.book, r.ch); if (!vs || !r.v) return null;
  const a = r.v, z = Math.min(r.vEnd || r.v, vs.length);
  if (a > vs.length) return null;
  return vs.slice(a - 1, z).map((t, i) => (z > a ? `<sup>${a + i}</sup>` : "") + verseHTML(t)).join(" ");
}
/* Trecho breve do texto da NVI abaixo de um versículo-chave (até 3 versículos) */
function versePreview(ref) {
  const r = parseRef(ref); if (!r || !r.v || (r.vEnd && r.vEnd - r.v > 2)) return "";
  const h = verseRange(r); return h ? `<blockquote class="vq">${h}</blockquote>` : "";
}

V.reader = (b, n, vparam, trailId) => {
  const trail = TRAIL[trailId] && trailPos(TRAIL[trailId], b, n) >= 0 ? TRAIL[trailId] : null;
  saveLast(b, n);
  const vs = chText(b, n);
  const prev = neighbor(b, n, -1), next = neighbor(b, n, 1);
  let sel = [];
  if (vparam) { const [a, z] = String(vparam).split("-").map(Number); if (a) for (let i = a; i <= (z || a); i++) sel.push(i); }
  const mode = prefs.read || "flow";
  const head = `<div class="rbar glass" role="toolbar" aria-label="Navegação de leitura">
      <a class="icon-btn" ${prev ? `href="#/biblia/${prev[0].id}/${prev[1]}" aria-label="Capítulo anterior: ${esc(prev[0].name)} ${prev[1]}"` : 'aria-disabled="true" aria-label="Não há capítulo anterior"'}>${icon("left")}</a>
      <button class="rpick" type="button" id="readerPick" aria-haspopup="dialog">${esc(b.name)} ${n}<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <a class="icon-btn" ${next ? `href="#/biblia/${next[0].id}/${next[1]}" aria-label="Próximo capítulo: ${esc(next[0].name)} ${next[1]}"` : 'aria-disabled="true" aria-label="Não há próximo capítulo"'}>${icon("right")}</a>
      <span class="rbar-sp"></span>
      <button class="icon-btn" type="button" id="ttsBtn" aria-pressed="false" aria-label="Ouvir o capítulo" title="Ouvir o capítulo">${icon("play")}</button>
      <a class="icon-btn" href="#/trilhas" aria-label="Trilhas de leitura" title="Trilhas de leitura">${icon("list")}</a>
      <span class="rver" title="Nova Versão Internacional">NVI</span>
      ${seg("read-mode", [["flow", "Corrido"], ["lines", "Versículos"]], mode, "Disposição do texto")}
      <a class="btn sm" href="#/livro/${b.id}">${icon("info")}<span class="hide-xs">Sobre o livro</span></a>
    </div>`;
  if (!vs) {
    return { title: `${b.name} ${n}`, crumbs: [["Início", "#/"], ["Bíblia", "#/biblia"], [`${b.name} ${n}`]], reader: true,
      html: head + notice(`<p><strong>Texto bíblico indisponível.</strong> O arquivo <code>biblia-nvi.js</code> não foi encontrado na mesma pasta do guia. Ele é gerado a partir de BibliaNVI.json.</p>`, "alert") };
  }
  const invalid = sel.length && sel[0] > vs.length;
  const body = readerBody(b, n, vs, mode, sel), info = chapterInfo(b, n), tp = trail ? trailPos(trail, b, n) : -1;
  return {
    title: `${b.name} ${n} (NVI)`, crumbs: [["Início", "#/"], ["Bíblia", "#/biblia"], [b.name, `#/livro/${b.id}`], [`Capítulo ${n}`]], reader: true,
    html: head + (invalid ? notice(`<p>${esc(b.name)} ${n} tem ${vs.length} versículos; o versículo ${sel[0]} não existe nesse capítulo.</p>`, "alert") : "") +
      `<article class="rtext ${mode}" lang="pt-BR" aria-labelledby="rTitle">
        <h1 id="rTitle" tabindex="-1"><span class="rbook">${esc(b.name)}</span><span class="rnum">${n}</span></h1>
        ${n === 1 && DATA.bookIntros[b.id] ? `<aside class="rintro glass"><p class="eyebrow">Sobre ${esc(b.name)} · ${esc(DATA.bookIntros[b.id].keyword)}</p><p>${inl(DATA.bookIntros[b.id].message)}</p><a href="#/livro/${b.id}">Ler a introdução do livro →</a></aside>` : ""}
        ${trail ? `<p class="rtrail"><a href="#/trilhas">${icon("list")}Trilha: ${esc(trail.title)}</a><span>${tp + 1} de ${trail.chs.length}</span></p>` : ""}
        ${info.places.length ? `<button type="button" class="rplaces" data-places>${icon("map")}${info.places.length} ${info.places.length > 1 ? "lugares" : "lugar"} neste capítulo</button>` : ""}
        <div class="rbody" data-book="${b.id}" data-ch="${n}">${body}</div>
        ${readerEnd(b, n, trail)}
        <p class="rcopy">Nova Versão Internacional (NVI) · Biblica, Inc.${prefs.red !== false && ["mateus", "marcos", "lucas", "joao"].includes(b.id) ? " · Palavras de Jesus destacadas de forma aproximada." : ""}</p>
      </article>
      <nav class="rnav" aria-label="Capítulos">
        ${prev ? `<a class="rnav-btn" rel="prev" href="#/biblia/${prev[0].id}/${prev[1]}" aria-label="Capítulo anterior: ${esc(prev[0].name)} ${prev[1]}">${icon("left")}</a>` : "<span></span>"}
        ${next ? `<a class="rnav-btn" rel="next" href="#/biblia/${next[0].id}/${next[1]}" aria-label="Próximo capítulo: ${esc(next[0].name)} ${next[1]}">${icon("right")}</a>` : "<span></span>"}
      </nav>`
  };
};

const THEME_GROUPS = ["Deus", "Ser humano", "Salvação", "Povo de Deus", "Reino e esperança", "Vida diante de Deus"];
V.themes = () => {
  const groups = [...THEME_GROUPS, ...new Set(DATA.themes.map(t => t.group).filter(g => g && !THEME_GROUPS.includes(g)))];
  const card = t => `<a class="tcard glass" href="#/temas/${t.id}" data-c="${esc(t.group)}" data-b="${esc((t.books || []).join(" "))}" data-q="${esc(fold(t.title + " " + t.summary + " " + plain(t.intro || "")))}"><strong>${esc(t.title)}</strong><span>${esc(t.summary)}</span><small>${(t.passages || []).length} passagens · ${(t.books || []).length} livros</small></a>`;
  const list = groups.map(g => { const ts = DATA.themes.filter(t => (t.group || "Outros") === g); return ts.length ? `<section class="tgroup-sec" data-group id="g-${fold(g).replace(/\W+/g, "-")}"><h2 class="cat-title">${esc(g)} <span>${ts.length} temas</span></h2><div class="index-list">${ts.map(card).join("")}</div></section>` : ""; }).join("");
  return {
    title: "Temas Bíblicos", crumbs: [["Início", "#/"], ["Temas Bíblicos"]],
    toc: groups.filter(g => DATA.themes.some(t => t.group === g)).map(g => ({ id: "g-" + fold(g).replace(/\W+/g, "-"), label: g })),
    html: `<header class="page-head"><p class="eyebrow">Temas Bíblicos</p><h1 tabindex="-1">Índice de assuntos</h1>
      <p class="lede">${DATA.themes.length} temas que atravessam a Bíblia, com explicação, diferentes sentidos de cada conceito, passagens comentadas e os livros em que cada tema se destaca.</p></header>
      ${filterBar(".tcard", "tema", "temas", fSelect("c", "Grupo", groups.map(g => [g, g])) + fSelect("b", "Livro", bookOpts()) + fSearch("Buscar tema ou palavra"))}${list}`
  };
};

V.theme = t => {
  const terms = DATA.glossary.filter(g => (g.def || "").includes(`{{t:${t.id}|`) || (t.intro || "").includes(`{{g:${g.id}|`));
  const S = [
    ["introducao", "Introdução", "info", chunk(t.intro, 320), "wide"],
    ["usos", "Usos e sentidos", "glossary", `<dl class="def">${(t.usages || []).map(u => `<dt>${esc(u.label)}</dt><dd>${inl(u.text)}</dd>`).join("")}</dl>`, ""],
    ["livros", "Livros em que se destaca", "library", `<div class="mini-books">${(t.books || []).map(id => { const b = BOOK[id], I = DATA.bookIntros[id]; return `<a href="#/livro/${id}"><strong>${esc(b.name)}</strong>${I ? `<span>${esc(I.keyword)}</span>` : ""}</a>`; }).join("")}</div>
      ${(t.chapters || []).length ? `<h3>Leia na Bíblia</h3><p class="chips">${t.chapters.map(k => chLink(k)).join("")}</p>` : ""}`, ""],
    ["passagens", "Passagens relacionadas", "book", `<div class="kv-grid">${(t.passages || []).map(p => `<article class="kv">${refHTML(p.ref)}${passagePreview(p.ref, 2)}<p>${inl(p.context)}</p></article>`).join("")}</div>`, "wide"]
  ];
  if (t.application) S.push(["aplicacao", "Para a vida hoje", "heart", chunk(t.application), "wide accent"]);
  const rel = (t.related || []).filter(id => THEME[id]);
  S.push(["relacionados", "Veja também", "link", `${rel.length ? `<h3>Temas relacionados</h3><p class="chips">${rel.map(id => `<a class="chip" href="#/temas/${id}">${esc(THEME[id].title)}</a>`).join("")}</p>` : ""}
    ${terms.length ? `<h3>Termos do glossário</h3><p class="chips">${terms.map(g => `<a class="chip" href="#/glossario/${g.id}">${esc(g.term)}</a>`).join("")}</p>` : ""}
    <h3>Outros temas do grupo ${esc(t.group || "")}</h3><p class="chips">${DATA.themes.filter(x => x.group === t.group && x.id !== t.id).map(x => `<a class="chip" href="#/temas/${x.id}">${esc(x.title)}</a>`).join("")}</p>`, "wide"]);
  return {
    title: t.title, crumbs: [["Início", "#/"], ["Temas Bíblicos", "#/temas"], [t.title]],
    toc: S.map(([id, l]) => ({ id, label: l })),
    html: `<header class="page-head"><p class="eyebrow">Tema bíblico · ${esc(t.group || "")}</p><h1 tabindex="-1">${esc(t.title)}</h1><p class="lede">${esc(t.summary)}</p></header>
      <div class="board">${S.map(([id, l, ic, h, cls]) => qcard(id, l, ic, h, cls)).join("")}</div>`
  };
};

V.glossary = view => {
  view = view === "cat" ? "cat" : "az";
  const sorted = [...DATA.glossary].sort((a, b) => fold(a.term).localeCompare(fold(b.term)));
  const item = g => `<a class="gcard glass" href="#/glossario/${g.id}" data-c="${esc(g.cat)}" data-b="${esc(refsBooks(g.refs))}" data-q="${esc(fold(g.term + " " + g.cat + " " + plain(g.original || "") + " " + plain(g.def).slice(0, 400)))}"><strong>${esc(g.term)}</strong><span>${esc(plain(g.def).slice(0, 110))}…</span><small>${esc(g.cat)}</small></a>`;
  const letters = {}; sorted.forEach(g => (letters[fold(g.term)[0].toUpperCase()] ||= []).push(g));
  const cats = {}; sorted.forEach(g => (cats[g.cat] ||= []).push(g));
  const catNames = Object.keys(cats).sort((a, b) => a.localeCompare(b, "pt"));
  return {
    title: "Glossário", crumbs: [["Início", "#/"], ["Glossário"]],
    html: `<header class="page-head"><p class="eyebrow">Glossário</p><h1 tabindex="-1">Termos, conceitos e costumes</h1>
      <p class="lede">${DATA.glossary.length} termos com definições acessíveis: palavras hebraicas e gregas, conceitos, festas, instituições, grupos, lugares, moedas e medidas — com referências e ligações para o texto bíblico.</p>
      ${seg("gloss-view", [["az", "A–Z"], ["cat", "Por categoria"]], view, "Organização do glossário", 'data-param="view"')}</header>
      ${filterBar(".gcard", "termo", "termos", fSelect("c", "Categoria", catNames.map(c => [c, c])) + fSelect("b", "Livro", bookOpts()) + fSearch("Buscar termo, palavra original ou definição"))}
      <nav class="az" aria-label="Letras">${Object.keys(letters).map(l => `<a href="#/glossario" data-jump="L-${l}">${l}</a>`).join("")}</nav>
      <div data-panels>
      <div data-panel="az" ${view !== "az" ? "hidden" : ""}>${Object.entries(letters).map(([l, gs]) => `<section class="gsec" data-group><h2 class="letter" id="L-${l}">${l}</h2><div class="index-list">${gs.map(item).join("")}</div></section>`).join("")}</div>
      <div data-panel="cat" ${view !== "cat" ? "hidden" : ""}>${catNames.map(c => `<section class="gsec" data-group><h2 class="cat-title">${esc(c)} <span>${cats[c].length}</span></h2><div class="index-list">${cats[c].map(item).join("")}</div></section>`).join("")}</div></div>`
  };
};

V.term = g => {
  const refs = (g.refs || []);
  const see = (g.see || []).filter(id => GLOSS[id]);
  const themes = DATA.themes.filter(t => (t.intro || "").includes(`{{g:${g.id}|`) || (g.def || "").includes(`{{t:${t.id}|`));
  const sameCat = DATA.glossary.filter(x => x.cat === g.cat && x.id !== g.id).slice(0, 12);
  return {
    title: g.term, crumbs: [["Início", "#/"], ["Glossário", "#/glossario"], [g.term]],
    html: `<header class="page-head"><p class="eyebrow">Glossário · ${esc(g.cat)}</p><h1 tabindex="-1">${esc(g.term)}</h1>${g.original ? `<p class="orig">${inl(g.original)}</p>` : ""}</header>
      <div class="board">` +
      qcard("definicao", "Definição", "glossary", chunk(g.def, 320), "wide") +
      (refs.length ? qcard("referencias", "Na Bíblia", "book", `<div class="kv-grid">${refs.map(r => `<article class="kv">${refHTML(r)}${passagePreview(r, 2)}</article>`).join("")}</div>`, "wide") : "") +
      ((g.chapters || []).length ? qcard("capitulos", "Capítulos em que é central", "list", `<p class="chips">${g.chapters.map(k => chLink(k)).join("")}</p>`) : "") +
      (see.length || themes.length ? qcard("veja", "Veja também", "link", `${see.length ? `<p class="chips">${see.map(id => `<a class="chip" href="#/glossario/${id}">${esc(GLOSS[id].term)}</a>`).join("")}</p>` : ""}${themes.length ? `<h3>Temas</h3><p class="chips">${themes.map(t => `<a class="chip" href="#/temas/${t.id}">${esc(t.title)}</a>`).join("")}</p>` : ""}`) : "") +
      (sameCat.length ? qcard("categoria", `Outros termos: ${g.cat}`, "tag", `<p class="chips">${sameCat.map(x => `<a class="chip" href="#/glossario/${x.id}">${esc(x.term)}</a>`).join("")}</p>`) : "") +
      `</div><p style="margin-top:24px"><a class="btn" href="#/glossario">${icon("left")}Voltar ao glossário</a></p>`
  };
};

V.timeline = view => {
  view = view === "composicao" ? "composicao" : "eventos";
  const T = DATA.timeline, CERT = { exata: "Bem estabelecida", aprox: "Aproximada", debate: "Discutida", nd: "Sem datação" };
  const NT_P = ["jesus", "igreja-apostolica"], INTER = ["intertestamentario"];
  const pT = id => NT_P.includes(id) ? "nt" : INTER.includes(id) ? "inter" : "at";
  const books = ids => (ids || []).length ? `<p class="chips">${ids.map(id => `<a class="chip" href="#/livro/${id}">${esc(BOOK[id].name)}</a>`).join("")}</p>` : "";
  const refs = rs => (rs || []).length ? `<p class="tl-refs">${rs.map(r => refHTML(r)).join(" ")}</p>` : "";
  const events = T.periods.map(p => { const es = T.events.filter(e => e.period === p.id); return `<section class="tl-sec" data-group id="p-${p.id}" aria-labelledby="h-p-${p.id}">
      <div class="tl-head glass"><h2 id="h-p-${p.id}">${esc(p.name)}</h2><p class="tl-range">${esc(p.range || "")}</p>${p.desc ? chunk(p.desc, 320) : ""}</div>
      <ol class="tl">${es.map(e => `<li class="${e.certainty} tl-item" data-t="${pT(p.id)}" data-c="${e.certainty}" data-b="${esc([...(e.books || []), ...refsBooks(e.refs).split(" ")].filter(Boolean).join(" "))}" data-q="${esc(fold(e.title + " " + plain(e.text) + " " + e.date))}"><span class="tl-date">${esc(e.date)}</span><button type="button" class="cert ${e.certainty}" data-cert="${e.certainty}" aria-label="${CERT[e.certainty] || ""}: o que significa">${CERT[e.certainty] || ""}</button><h3>${esc(e.title)}</h3><p>${inl(e.text)}</p>${refs(e.refs)}${books(e.books)}</li>`).join("")}</ol></section>`; }).join("");
  const comp = DATA.categories.map(c => { const items = T.composition.filter(x => BOOK[x.book] && BOOK[x.book].cat === c.id); return items.length ? `<section class="tl-sec" data-group><h2 class="cat-title">${esc(c.name)} <span>${TEST[c.testament]}</span></h2>
      <div class="comp-grid">${items.map(x => `<article class="comp glass tl-item" data-t="${BOOK[x.book].testament}" data-c="${x.certainty}" data-b="${x.book}" data-q="${esc(fold(BOOK[x.book].name + " " + plain(x.text) + " " + x.date))}"><header><a href="#/livro/${x.book}"><strong>${esc(BOOK[x.book].name)}</strong></a><button type="button" class="cert ${x.certainty}" data-cert="${x.certainty}" aria-label="${CERT[x.certainty] || ""}: o que significa">${CERT[x.certainty] || ""}</button></header><p class="tl-date">${esc(x.date)}</p><p>${inl(x.text)}</p></article>`).join("")}</div></section>` : ""; }).join("");
  return {
    title: "Linha do Tempo", crumbs: [["Início", "#/"], ["Linha do Tempo"]],
    legend: { title: "Etiquetas de data", html: legendHTML("A etiqueta ao lado de cada data mostra o quanto ela é segura:", Object.entries(CERT_INFO).map(([k, [t, d]]) => [`<span class="cert ${k}">${t}</span>`, d])) },
    toc: view === "eventos" ? T.periods.map(p => ({ id: "p-" + p.id, label: p.name })) : [],
    html: `<header class="page-head"><p class="eyebrow">Linha do Tempo</p><h1 tabindex="-1">Períodos e acontecimentos</h1>
      <p class="lede">A ordem dos acontecimentos narrados não é a mesma da escrita dos livros. Alterne entre as duas perspectivas e toque em uma referência para ler o versículo.</p>
      <div class="toolbar">${seg("tl-view", [["eventos", "Acontecimentos"], ["composicao", "Composição dos livros"]], view, "Perspectiva da linha do tempo", 'data-param="view"')}
      <a class="btn" href="#/atlas">${icon("map")}Ver no Atlas</a></div></header>
      ${filterBar(".tl-item", "item", "itens", fSeg("t", "Época", [["all", "Todas"], ["at", "AT"], ["inter", "Entre"], ["nt", "NT"]]) + fSelect("c", "Datação", Object.entries(CERT)) + fSelect("b", "Livro", bookOpts()) + fSearch("Buscar acontecimento, pessoa ou data"))}
      <nav class="az periods" aria-label="Períodos">${T.periods.map(p => `<a href="#/linha-do-tempo" data-jump="p-${p.id}">${esc(p.name)}</a>`).join("")}</nav>
      <div data-panels><div data-panel="eventos" ${view !== "eventos" ? "hidden" : ""}>${events}</div><div data-panel="composicao" ${view !== "composicao" ? "hidden" : ""}>${comp}</div></div>`
  };
};

/* =====================================================================
   ATLAS
   ===================================================================== */
const ATL = (() => {
  const A = DATA.atlas, K = 24, C = Math.cos(33 * Math.PI / 180);
  const px = (lon, lat) => [+((lon - 10) * K * C).toFixed(2), +((43 - lat) * K).toFixed(2)];
  const box = v => { const [a, b, c, d] = v.box; const [x1, y1] = px(a, d), [x2, y2] = px(c, b); return [x1, y1, x2 - x1, y2 - y1]; };
  const place = Object.fromEntries(A.places.map(([id, name, lat, lon, tier, note]) => [id, { id, name, lat, lon, tier, note, xy: px(lon, lat) }]));
  const per = Object.fromEntries(A.periods.map(p => [p.id, p]));
  const events = A.events.map(([id, period, pl, title, ref, date, text]) => ({ id, period: per[period], place: place[pl], title, ref, date, text }));
  const ev = Object.fromEntries(events.map(e => [e.id, e]));
  const inBox = (p, v) => p.lon >= v.box[0] && p.lon <= v.box[2] && p.lat >= v.box[1] && p.lat <= v.box[3];
  return { A, px, box, place, events, ev, inBox, view: "mundo", vb: null, sel: null, filter: "all" };
})();

function atlasSVG() {
  const g = DATA.atlas.geo, P = (a) => ATL.px(a[0], a[1]).join(",");
  const poly = pts => "M" + pts.map(P).join("L") + "Z", line = pts => "M" + pts.map(P).join("L");
  const vb = ATL.box(DATA.atlas.views[0]);
  const routes = DATA.atlas.routes.map(r => `<path class="m-route ${r.testament}" data-route="${r.id}" d="${line(r.stops.map(s => [ATL.place[s].lon, ATL.place[s].lat]))}"><title>${esc(r.name)} (rota aproximada)</title></path>`).join("");
  const places = Object.values(ATL.place).map(p => {
    const n = ATL.events.filter(e => e.place === p).length;
    return `<g class="m-pl t${p.tier}" data-place="${p.id}" transform="translate(${p.xy[0]} ${p.xy[1]})" tabindex="0" role="button" aria-label="${esc(p.name)}: ${n} ${n > 1 ? "acontecimentos" : "acontecimento"}"><title>${esc(p.name)}</title><circle class="m-hit" r="1"/><circle class="m-ring" r="1"/><circle class="m-dot" r="1"/><text class="m-name" x="0" y="0">${esc(p.name)}</text></g>`;
  }).join("");
  return `<svg class="atlas-svg" id="atlasSvg" viewBox="${vb.join(" ")}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Mapa esquemático do mundo bíblico">
    <rect class="m-land" x="-200" y="-200" width="1400" height="1000"/>
    <g class="m-sea">${g.seas.map(s => `<path d="${poly(s)}"/>`).join("")}</g>
    <g class="m-isl">${g.islands.map(s => `<path d="${poly(s)}"/>`).join("")}</g>
    <g class="m-riv">${g.rivers.map(s => `<path d="${line(s)}"/>`).join("")}</g>
    <g class="m-lbl">${g.labels.map(([t, lon, lat, k]) => { const [x, y] = ATL.px(lon, lat); return `<text class="m-${k}" x="${x}" y="${y}">${esc(t)}</text>`; }).join("")}</g>
    <g class="m-routes">${routes}</g>
    <g class="m-places">${places}</g></svg>`;
}
/* ajusta tamanhos ao zoom: unidades do SVG por pixel de tela */
function atlasScale() {
  const svg = $("#atlasSvg"); if (!svg || !ATL.vb) return;
  const u = Math.max(ATL.vb[2] / Math.max(svg.clientWidth, 1), ATL.vb[3] / Math.max(svg.clientHeight, 1));
  const showMinor = ATL.vb[2] < 430; /* acontecimentos locais aparecem ao aproximar */
  svg.style.setProperty("--u", u);
  /* rótulos sem sobreposição: o selecionado primeiro, depois os principais */
  const placed = [], fs = 12.5 * u;
  const order = $$(".m-pl", svg).sort((a, b) => (b.classList.contains("sel") - a.classList.contains("sel")) || (a.classList.contains("t2") - b.classList.contains("t2")));
  order.forEach(g => {
    const sel = g.classList.contains("sel"), has = g.classList.contains("has");
    const minor = !showMinor && g.classList.contains("t2");
    g.querySelector(".m-dot").setAttribute("r", (sel ? 7 : minor ? 3.2 : 5) * u);
    g.querySelector(".m-ring").setAttribute("r", 7 * u);
    g.querySelector(".m-hit").setAttribute("r", 14 * u);
    g.style.display = (has || sel) && (!minor || sel) ? "" : "none";
    const t = g.querySelector(".m-name"), p = ATL.place[g.dataset.place];
    const [px, py] = p.xy, right = ATL.vb[0] + ATL.vb[2];
    const w = p.name.length * fs * .56, flip = px > right - w - 12 * u;
    t.setAttribute("x", (flip ? -8 : 8) * u); t.setAttribute("y", 4 * u); t.setAttribute("font-size", fs); t.setAttribute("text-anchor", flip ? "end" : "start");
    const box = flip ? [px - 8 * u - w, py - fs * .8, px - 8 * u, py + fs * .4] : [px + 8 * u, py - fs * .8, px + 8 * u + w, py + fs * .4];
    const wanted = (showMinor || g.classList.contains("t1") || sel) && (has || sel);
    const clash = placed.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
    const show = wanted && (sel || !clash);
    t.style.display = show ? "" : "none";
    if (show) placed.push(box);
  });
  $$(".m-lbl text", svg).forEach(t => { const k = t.getAttribute("class"); t.setAttribute("font-size", (k === "m-land" ? 13 : k === "m-sea-s" ? 10 : 11.5) * u); t.style.display = k === "m-sea-s" ? (ATL.vb[2] < 140 ? "" : "none") : ""; });
  const [vx, vy, vw, vh] = ATL.vb, inView = p => p.xy[0] >= vx && p.xy[0] <= vx + vw && p.xy[1] >= vy && p.xy[1] <= vy + vh;
  const shown = ATL.events.filter(e => atlasMatch(e) && inView(e.place) && (showMinor || e.place.tier === 1 || ATL.sel === e.id));
  const cnt = $("#atlasCount"); if (cnt) cnt.textContent = `${shown.length} ${shown.length === 1 ? "acontecimento visível" : "acontecimentos visíveis"}${showMinor ? "" : " · aproxime para ver mais"}`;
  const z = $("#atlasZoom"); if (z) z.value = Math.round(ATL.box(DATA.atlas.views[0])[2] / vw * 100);
  svg.querySelector(".m-routes").style.strokeWidth = 2 * u;
  svg.querySelector(".m-riv").style.strokeWidth = 1.4 * u;
  svg.querySelector(".m-sea").style.strokeWidth = .8 * u;
}
/* limites de navegação do mapa */
function clampVB(vb) {
  const W = ATL.box(DATA.atlas.views[0]), svg = $("#atlasSvg");
  const asp = svg ? svg.clientHeight / Math.max(svg.clientWidth, 1) : W[3] / W[2];
  let [x, y, w] = vb; w = Math.min(Math.max(w, 22), W[2] * 1.25); const h = w * asp;
  x = Math.min(Math.max(x, W[0] - w * .4), W[0] + W[2] - w * .6); y = Math.min(Math.max(y, W[1] - h * .4), W[1] + W[3] - h * .6);
  return [x, y, w, h];
}
function setVB(vb) { ATL.vb = clampVB(vb); $("#atlasSvg").setAttribute("viewBox", ATL.vb.join(" ")); atlasScale(); }
/* zoom em torno de um ponto (coordenadas do SVG); sem ponto, usa o centro */
function atlasZoom(f, cx, cy) {
  const [x, y, w, h] = ATL.vb; if (cx === undefined) { cx = x + w / 2; cy = y + h / 2; }
  const nw = w * f, nh = h * f;
  setVB([cx - (cx - x) * (nw / w), cy - (cy - y) * (nh / h), nw, nh]);
  ATL.view = "";
  $$('[data-seg="atlas-view"] button').forEach(b => { b.setAttribute("aria-checked", "false"); }); const ind = $('[data-seg="atlas-view"] .ind'); if (ind) ind.style.width = "0px";
}
function atlasBind() {
  const svg = $("#atlasSvg"); if (!svg || svg.dataset.bound) return; svg.dataset.bound = "1";
  const pts = new Map(); let last = null, moved = 0;
  const toSvg = (cx, cy) => { const m = svg.getScreenCTM().inverse(); return [m.a * cx + m.c * cy + m.e, m.b * cx + m.d * cy + m.f]; };
  const unit = () => Math.max(ATL.vb[2] / svg.clientWidth, ATL.vb[3] / svg.clientHeight);
  svg.addEventListener("pointerdown", e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; last = null; svg.classList.add("grabbing"); });
  svg.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) {
      const u = unit(), dx = (e.clientX - prev[0]) * u, dy = (e.clientY - prev[1]) * u;
      moved += Math.abs(e.clientX - prev[0]) + Math.abs(e.clientY - prev[1]);
      if (moved > 5) { ATL.dragged = true; ATL.view = ""; setVB([ATL.vb[0] - dx, ATL.vb[1] - dy, ATL.vb[2], ATL.vb[3]]); }
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mid = toSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      if (last) atlasZoom(last / d, mid[0], mid[1]);
      last = d; ATL.dragged = true;
    }
  });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) last = null; if (!pts.size) svg.classList.remove("grabbing"); };
  svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
  svg.addEventListener("wheel", e => { e.preventDefault(); const p = toSvg(e.clientX, e.clientY); atlasZoom(Math.pow(1.0018, e.deltaY), p[0], p[1]); }, { passive: false });
  svg.addEventListener("dblclick", e => { const p = toSvg(e.clientX, e.clientY); atlasZoom(1 / 1.8, p[0], p[1]); });
}
function atlasView(id, animate = true) {
  const v = DATA.atlas.views.find(x => x.id === id) || DATA.atlas.views[0];
  ATL.view = v.id;
  const svg = $("#atlasSvg"); if (!svg) return;
  const to = clampVB(ATL.box(v).map((n, i, a) => n)); { const b = ATL.box(v), asp = svg.clientHeight / Math.max(svg.clientWidth, 1); if (b[3] / b[2] > asp) { const w = b[3] / asp; to[0] = b[0] - (w - b[2]) / 2; to[2] = w; to[3] = b[3]; to[1] = b[1]; } else { const h = b[2] * asp; to[0] = b[0]; to[2] = b[2]; to[1] = b[1] - (h - b[3]) / 2; to[3] = h; } }
  const from = ATL.vb || to;
  const still = document.documentElement.dataset.still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seg = $('[data-seg="atlas-view"]');
  if (seg) { $$("button", seg).forEach(b => { const on = b.dataset.v === v.id; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; }); placeInd(seg); }
  if (!animate || still) { ATL.vb = to; svg.setAttribute("viewBox", to.join(" ")); atlasScale(); return; }
  const t0 = performance.now(), D = 500, ease = t => 1 - Math.pow(1 - t, 3);
  const step = now => { const k = ease(Math.min(1, (now - t0) / D)); ATL.vb = from.map((f, i) => f + (to[i] - f) * k); svg.setAttribute("viewBox", ATL.vb.join(" ")); atlasScale(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/* filtro do atlas: conjunto de acontecimentos visíveis (null = todos) */
const atlasMatch = e => !ATL.vis || ATL.vis.has(e.id);
function atlasAfterFilter(st) {
  ATL.vis = new Set($$(".atlas-list li[data-ev-item]").filter(li => !li.hidden).map(li => li.dataset.evItem));
  const places = new Set(ATL.events.filter(atlasMatch).map(e => e.place.id));
  $$(".m-pl").forEach(g => g.classList.toggle("has", places.has(g.dataset.place)));
  const t = st && st.t && st.t !== "all" ? st.t : null;
  $$(".m-route").forEach(r => r.classList.toggle("off", !!t && !r.classList.contains(t)));
  atlasScale();
}
/* anima a vista do mapa até um retângulo */
function animVB(to) {
  const svg = $("#atlasSvg"); if (!svg) return;
  to = clampVB(to);
  const from = ATL.vb || to, still = document.documentElement.dataset.still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) { setVB(to); return; }
  const t0 = performance.now(), D = 520, ease = t => 1 - Math.pow(1 - t, 3);
  const id = (ATL.anim = (ATL.anim || 0) + 1);
  const step = now => { if (id !== ATL.anim) return; const k = ease(Math.min(1, (now - t0) / D)); ATL.vb = from.map((f, i) => f + (to[i] - f) * k); svg.setAttribute("viewBox", ATL.vb.join(" ")); atlasScale(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/* centraliza o lugar, aproximando quando o ponto ainda não aparece no zoom atual */
function atlasFocus(p) {
  const [x, y, w, h] = ATL.vb; let nw = w;
  if (p.tier === 2 && w >= 430) nw = 180;
  const nh = h * nw / w, [cx, cy] = p.xy;
  const inside = cx > x + w * .2 && cx < x + w * .8 && cy > y + h * .2 && cy < y + h * .8;
  if (inside && nw === w) { atlasScale(); return; }
  ATL.view = ""; $$('[data-seg="atlas-view"] button').forEach(b => b.setAttribute("aria-checked", "false")); const ind = $('[data-seg="atlas-view"] .ind'); if (ind) ind.style.width = "0px";
  animVB([cx - nw / 2, cy - nh / 2, nw, nh]);
}
function atlasSelect(id, opts = {}) {
  const e = ATL.ev[id]; if (!e) return;
  ATL.sel = id;
  $$(".m-pl").forEach(g => g.classList.toggle("sel", g.dataset.place === e.place.id));
  $$(".atlas-list [data-ev]").forEach(b => b.setAttribute("aria-current", String(b.dataset.ev === id)));
  const here = ATL.events.filter(x => x.place === e.place), idx = here.indexOf(e);
  const r = parseRef(e.ref);
  $("#atlasCard").innerHTML = `<p class="eyebrow">${esc(e.period.name)} · ${esc(e.date)}</p><h2>${esc(e.title)}</h2>
    <p class="ac-place">${icon("map")}${esc(e.place.name)}${e.place.note ? ` <span class="small muted">— ${esc(e.place.note)}</span>` : ""}</p>
    <p>${inl(e.text)}</p>${passagePreview(e.ref, 4)}
    <div class="row"><a class="btn primary" href="${refUrl(r)}">${icon("book")}Ler ${esc(refLabel(r))}</a></div>
    ${here.length > 1 ? `<h3>Neste lugar · ${here.length} acontecimentos</h3><div class="here-list">${here.map(o => `<button type="button" data-ev="${o.id}" ${o.id === id ? 'aria-current="true"' : ""}><strong>${esc(o.title)}</strong><span>${esc(o.period.name)} · ${esc(o.ref)}</span></button>`).join("")}</div>` : ""}`;
  const mobile = matchMedia("(max-width:1023px)").matches, sheet = $("#atlasSheet");
  if (sheet) { $("#atlasSheetBody").innerHTML = $("#atlasCard").innerHTML; sheet.hidden = !mobile; if (mobile) $("#atlasSheetBody").scrollTop = 0; }
  const pop = $("#atlasPop");
  if (pop && !mobile) {
    pop.innerHTML = `<div class="ap-txt"><strong>${esc(e.title)}</strong><span>${esc(e.place.name)} · ${esc(refLabel(r))}</span></div>
      <div class="ap-act">${here.length > 1 ? `<button type="button" class="icon-btn" data-ev="${here[(idx - 1 + here.length) % here.length].id}" aria-label="Acontecimento anterior neste lugar">${icon("left")}</button><span class="ap-n">${idx + 1}/${here.length}</span><button type="button" class="icon-btn" data-ev="${here[(idx + 1) % here.length].id}" aria-label="Próximo acontecimento neste lugar">${icon("right")}</button>` : ""}
      <a class="btn sm primary" href="${refUrl(r)}">Ler</a><button type="button" class="btn sm" data-pop-details>Detalhes</button><button type="button" class="icon-btn" data-pop-close aria-label="Fechar resumo">${icon("x")}</button></div>`;
    pop.hidden = false;
  }
  if (!opts.noFocus) atlasFocus(e.place); else atlasScale();
  /* rola apenas a lista lateral até o item */
  const btn = $(`.atlas-list [data-ev="${id}"]`), list = $(".atlas-list");
  if (btn && list && !opts.fromList) { const top = btn.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop; if (top < list.scrollTop || top > list.scrollTop + list.clientHeight - 50) list.scrollTo({ top: top - list.clientHeight / 3, behavior: "smooth" }); }
  if (!opts.silent) setUrl(`#/atlas?e=${id}`);
  if (opts.scroll && matchMedia("(max-width:1023px)").matches) $(".atlas-map").scrollIntoView({ behavior: "smooth", block: "start" });
}

V.atlas = (sel) => {
  const A = DATA.atlas;
  const list = A.periods.map(p => `<div data-group><h3 class="ap">${esc(p.name)} <span>${p.testament === "at" ? "AT" : "NT"}</span></h3><ol>${ATL.events.filter(e => e.period === p).map(e => `<li data-ev-item="${e.id}" data-t="${p.testament}" data-p="${p.id}" data-q="${esc(fold(e.title + " " + e.place.name + " " + e.ref + " " + plain(e.text)))}"><button type="button" data-ev="${e.id}"><strong>${esc(e.title)}</strong><span>${esc(e.place.name)} · ${esc(e.ref)}</span></button></li>`).join("")}</ol></div>`).join("");
  return {
    title: "Atlas Bíblico", crumbs: [["Início", "#/"], ["Atlas Bíblico"]], atlas: sel || null,
    html: `<header class="page-head"><p class="eyebrow">Atlas Bíblico</p><h1 tabindex="-1">Atlas dos acontecimentos bíblicos</h1>
      <p class="lede">${ATL.events.length} acontecimentos no mapa, de Abraão às viagens de Paulo. Toque em um ponto para ver o que aconteceu ali e abrir o texto na Bíblia.</p></header>
      <div class="atlas">
        <div class="atlas-map glass">
          <div class="atlas-tools">${seg("atlas-view", A.views.map(v => [v.id, v.name]), "mundo", "Região do mapa")}
            <label class="atlas-sw"><span>Rotas</span><input class="switch" type="checkbox" id="atlasRoutes" role="switch" checked></label></div>
          <div class="atlas-canvas">${atlasSVG()}
            <div class="atlas-zoom" role="group" aria-label="Zoom do mapa"><button type="button" data-zoom="in" aria-label="Aproximar">+</button><button type="button" data-zoom="out" aria-label="Afastar">−</button><button type="button" data-zoom="reset" aria-label="Ver mapa inteiro">${icon("compass")}</button></div>
            <p class="atlas-count" id="atlasCount" aria-live="polite"></p>
            <div class="atlas-pop glass" id="atlasPop" role="status" hidden></div>
          </div>
          <div class="atlas-sheet glass" id="atlasSheet" role="region" aria-label="Acontecimento selecionado" hidden><button type="button" class="sheet-grab" data-sheet-close aria-label="Fechar"><span></span></button><div id="atlasSheetBody"></div></div>
          <p class="atlas-hint">Toque em um ponto para ver o acontecimento · arraste para mover · use a roda do mouse ou dois dedos para aproximar</p>
          <p class="atlas-note">Mapa esquemático: contornos simplificados e localizações aproximadas. Rotas são ilustrativas. <span class="leg"><i class="at"></i>Antigo Testamento <i class="nt"></i>Novo Testamento</span></p>
        </div>
        <aside class="atlas-side" aria-label="Acontecimentos">
          <div class="atlas-card glass" id="atlasCard" aria-live="polite"><p class="eyebrow">Como usar</p><h2>Escolha um acontecimento</h2><p>Toque em um ponto do mapa ou em um item da lista. O mapa se aproxima do lugar e mostra o texto bíblico correspondente.</p></div>
          ${filterBar(".atlas-list li[data-ev-item]", "acontecimento", "acontecimentos", fSeg("t", "Testamento", TEST_OPTS) + fSelect("p", "Período", A.periods.map(p => [p.id, p.name])) + fSearch("Buscar acontecimento ou lugar"), "atlasAfterFilter")}
          <div class="atlas-list">${list}</div>
        </aside>
      </div>`
  };
};

/* catálogo de fontes: agrupado por tipo, com onde cada uma é usada */
function sourcesCatalog() {
  const uses = id => {
    const books = BOOKS.filter(b => (DATA.bookIntros[b.id]?.sources || []).includes(id));
    const ppl = (DATA.people || []).filter(p => (p.sources || []).includes(id));
    return { books, ppl };
  };
  const kinds = [...new Set(DATA.sources.map(s => s.kind))];
  return kinds.map(k => `<section class="src-group"><h3>${esc(k)}</h3>${DATA.sources.filter(s => s.kind === k).map(s => { const u = uses(s.id); return `<article class="src glass" id="fonte-${s.id}"><p class="src-ref">${esc(s.ref)}</p><p class="small muted">${esc(s.note)}</p>
      ${u.books.length || u.ppl.length || s.id === "nvi" ? `<details class="src-use"><summary>Onde é usada · ${u.books.length} ${u.books.length === 1 ? "introdução" : "introduções"}${u.ppl.length ? ` · ${u.ppl.length} ${u.ppl.length === 1 ? "personagem" : "personagens"}` : ""}</summary>
        ${s.id === "nvi" ? "<p>Texto bíblico em todo o guia: leitor, buscas, versículos-chave e citações.</p>" : ""}
        ${u.books.length ? `<p class="chips">${u.books.map(b => `<a class="chip" href="#/livro/${b.id}">${esc(b.name)}</a>`).join("")}</p>` : ""}
        ${u.ppl.length ? `<p class="chips">${u.ppl.map(p => `<a class="chip" href="#/personagens/${p.id}?s=fontes">${esc(p.name)}</a>`).join("")}</p>` : ""}</details>` : `<p class="small muted">Obra de referência geral do guia.</p>`}</article>`; }).join("")}</section>`).join("") +
    `<p class="small muted">As obras foram usadas como referência de conhecimento geral; o guia não as cita literalmente.</p>`;
}
/* Sobre a Honra: propósito, missão, valores, como usar, privacidade e autoria */
V.aboutApp = () => {
  const vals = [
    ["book", "Fidelidade ao texto", "O texto bíblico é sempre o da NVI, exato e separado dos comentários."],
    ["layers", "Clareza sobre o que é o quê", "Fato bíblico, contexto histórico e interpretação aparecem identificados."],
    ["users", "Respeito às tradições", "Abordagem cristã sem presumir denominação; quando as leituras divergem, todas são apresentadas."],
    ["check", "Honestidade", "Nenhuma citação, fonte ou data inventada; o que é incerto é dito como incerto."],
    ["heart", "Leitura sem pressão", "Sem pontuações, metas ou sequências: a vontade de voltar vem do conteúdo."],
    ["target", "Privacidade", "Sem contas e sem coleta de dados; preferências ficam só no seu aparelho."]
  ];
  return {
    title: "Sobre a Honra", crumbs: [["Início", "#/"], ["Sobre a Honra"]],
    toc: [["proposito", "Propósito"], ["missao", "Missão"], ["valores", "Valores"], ["oferece", "O que o app oferece"], ["conteudo", "Como o conteúdo é feito"], ["privacidade", "Privacidade"], ["autor", "Quem fez"]].map(([id, label]) => ({ id, label })).concat(V.about().toc),
    html: `<header class="page-head"><p class="eyebrow">Sobre</p><h1 tabindex="-1">Sobre a Honra</h1><p class="lede">Por que este app existe, no que ele acredita e quem o fez.</p></header>
      <div class="board">
      ${qcard("proposito", "Propósito", "sparkle", "<p>Ajudar qualquer pessoa — de quem nunca abriu a Bíblia a quem a lê há anos — a conhecer Jesus mais de perto, lendo a Escritura como uma única história que converge para Ele.</p>")}
      ${qcard("missao", "Missão", "compass", "<p>Reunir, num só lugar, o texto da Bíblia e tudo o que ajuda a entendê-lo e vivê-lo: contexto, pessoas, lugares, tempo, estudos e reflexão — com linguagem clara, beleza e fidelidade.</p>")}
      ${qcard("valores", "Valores", "heart", `<ul class="about-vals">${vals.map(([ic, t, d]) => `<li>${icon(ic)}<span><strong>${t}</strong>${d}</span></li>`).join("")}</ul>`, "wide")}
      ${qcard("oferece", "O que o app oferece", "library", `<p>A Honra é organizada em módulos:</p><ul class="bul">${NAVG.filter(g => g[0] && g[0] !== "Sobre").map(([g]) => `<li><strong>${esc(g)}:</strong> ${esc(MOD_DESC[g] || "")}</li>`).join("")}</ul><p>Funciona no navegador e pode ser instalado como aplicativo, com leitura offline.</p>`, "wide")}
      ${qcard("conteudo", "Como o conteúdo é feito", "scroll", `<p>Introduções, estudos, narrativas e explicações são textos autorais, escritos com apoio de ferramentas de inteligência artificial e conferidos com validadores automáticos que checam cada referência no texto da NVI. As fontes consultadas estão em <a href="#/sobre?s=fontes">Guia e Fontes</a>.</p><p>Encontrou algo a corrigir? A revisão é contínua, e toda sugestão ajuda.</p>`)}
      ${qcard("privacidade", "Privacidade", "target", "<p>O app não tem contas, anúncios nem rastreamento. Última leitura, ajustes e buscas recentes ficam guardados apenas no seu aparelho e podem ser apagados limpando os dados do navegador.</p>")}
      ${qcard("autor", "Quem fez", "users", "<p>A Honra foi idealizada e produzida por <strong>Marcos Vinícius Cuba</strong>.</p>", "wide")}
      </div>
      <h2 class="about-guide">Guia e fontes</h2>${V.about().html}`
  };
};
V.about = () => {
  const KIND = { narrativa: "Resumo da narrativa", historia: "Informação histórica", teologia: "Interpretação teológica", leitura: "Orientação de leitura" };
  const S = [
    ["objetivo", "Objetivo", `<p>Este guia é exclusivamente de leitura, consulta e aprofundamento bíblico. Ele reúne o texto da Bíblia na NVI, introduções a cada livro, temas, glossário, linha do tempo e um atlas dos principais acontecimentos. O mapa do atlas é esquemático: contornos simplificados, localizações aproximadas (as discutidas são indicadas) e rotas apenas ilustrativas. Não há contas, registro de progresso nem coleta de dados.</p>`],
    ["criterios", "Critérios editoriais", `<ul class="bul">
      <li>Introduções, resumos e comentários são autorais, em português claro, com profundidade proporcional à complexidade do livro.</li>
      <li>O texto bíblico é sempre o da NVI e aparece separado dos comentários; o guia não apresenta paráfrases como se fossem o texto.</li>
      <li>A abordagem é cristã e respeitosa, sem presumir uma denominação. Quando tradições divergem, as leituras são identificadas.</li>
      <li>Autoria, datas e interpretações incertas são apresentadas como tais. O guia não inventa citações, fontes ou datas.</li>
      <li>Conteúdo ainda não preparado é identificado como tal, sem textos de exemplo.</li></ul>`],
    ["nvi", "Texto e edição da NVI", `<p>O texto bíblico exibido na tela Bíblia, nas buscas e nos versículos-chave é a <strong>Nova Versão Internacional (NVI)</strong> em português, publicada pela Biblica, Inc., a partir dos arquivos BibliaNVI fornecidos para este projeto (${fmtNum(VALID.verses)} versículos). Os arquivos não informam o ano da edição; registre aqui a edição exata antes de publicar o guia.</p>
      <p>A NVI é uma obra protegida por direitos autorais. Para uso público ou distribuição do guia com o texto completo, verifique as condições de licença junto à Biblica / editora responsável no Brasil.</p>`],
    ["distincoes", "Como o guia distingue os tipos de conteúdo", `<dl class="def">
      <dt>Texto bíblico</dt><dd>Apresentado na tela Bíblia e em citações marcadas com borda dourada, sempre da NVI. Referências aparecem como ${refHTML("Jo 1:1")} e abrem o texto.</dd>
      <dt>Resumo</dt><dd>Descreve o que o texto narra ou argumenta, em linguagem própria (na visão geral, o rótulo <span class="kind narrativa" style="margin:0">${KIND.narrativa}</span>).</dd>
      <dt>Contexto histórico</dt><dd>Informações sobre época, lugares, costumes, autoria e composição (<span class="kind historia" style="margin:0">${KIND.historia}</span>).</dd>
      <dt>Interpretação</dt><dd>Leituras teológicas e debates, sempre identificados (<span class="kind teologia" style="margin:0">${KIND.teologia}</span>; nas introduções, “Questões discutidas”).</dd>
      <dt>Aplicação</dt><dd>Reunida em “Lições para o leitor atual”, separada do sentido no contexto original.</dd></dl>`],
    ["fontes", "Fontes consultadas", sourcesCatalog()],
    ["creditos", "Recursos e créditos", `<dl class="def">
      <dt>Texto bíblico</dt><dd>Nova Versão Internacional (NVI) © Biblica, Inc., a partir dos arquivos BibliaNVI do projeto.</dd>
      <dt>Mapas do Atlas</dt><dd>Biblioteca Leaflet (licença BSD). Relevo e bases cartográficas © Esri (World Terrain Base, World Dark Gray Base, World Hillshade Dark), com dados de USGS, Esri, TANA, DeLorme, NPS, HERE, Garmin e OpenStreetMap. Coordenadas dos lugares bíblicos são aproximadas; identificações discutidas são indicadas.</dd>
      <dt>Tipografia</dt><dd>Inter e Newsreader, servidas pelo Google Fonts (licença SIL Open Font License).</dd>
      <dt>Leitura em voz alta</dt><dd>Vozes do próprio aparelho, pela interface de síntese de fala do navegador.</dd>
      <dt>Conteúdo do guia</dt><dd>Introduções, temas, glossário, linha do tempo, História de Jesus, Jesus nas Escrituras, obras de Jesus, orações, jornadas e personagens foram redigidos pelo guia a partir do texto bíblico e do conhecimento geral das obras de referência acima, sem citações literais dessas obras.</dd></dl>`],
    ["verificacao", "Verificação da navegação", `<p>${VALID.ok ? "Conferido" : "Atenção: divergência encontrada"} automaticamente ao abrir o guia: ${VALID.books} livros (${VALID.at} no Antigo Testamento e ${VALID.nt} no Novo), ${fmtNum(VALID.chaptersAT + VALID.chaptersNT)} capítulos (${fmtNum(VALID.chaptersAT)} + ${fmtNum(VALID.chaptersNT)}), identificadores únicos${TEXT ? ` e texto bíblico com ${fmtNum(VALID.verses)} versículos, ${VALID.textOk ? "com o número de capítulos de cada livro conferido" : "com divergência no número de capítulos"}` : "; o arquivo do texto bíblico não foi carregado"}.</p>`],
    ["preferencias", "Preferências e privacidade", `<p>O guia salva somente preferências visuais (aparência, tamanho do texto, largura, cor de destaque, disposição do texto, transparência e movimento), apenas neste navegador. A posição de leitura não é registrada. Nenhum dado é enviado a serviços externos. As fontes tipográficas são carregadas do Google Fonts quando há conexão; sem ela, são usadas fontes do sistema.</p>`]
  ];
  return {
    title: "Guia e Fontes", crumbs: null,
    toc: S.filter(x => !["objetivo", "preferencias"].includes(x[0])).map(([id, l]) => ({ id, label: l })),
    html: S.filter(x => !["objetivo", "preferencias"].includes(x[0])).map(([id, l, h]) => sec(id, l, h)).join("")
  };
};

V.off = () => ({
  title: "Tela indisponível", crumbs: [["Início", "#/"], ["Tela indisponível"]],
  html: `<header class="page-head"><h1 tabindex="-1">Tela indisponível</h1><p class="lede">Esta área foi desativada temporariamente pela equipe Honra.</p></header><p><a class="btn primary" href="#/">${icon("home")}Voltar ao Início</a></p>`
});
V.notFound = () => ({
  title: "Página não encontrada", crumbs: [["Início", "#/"], ["Página não encontrada"]],
  html: `<header class="page-head"><h1 tabindex="-1">Página não encontrada</h1><p class="lede">O endereço não corresponde a nenhuma área do guia. Verifique o link ou use um dos caminhos abaixo.</p></header>
    <div class="row"><a class="btn primary" href="#/">Ir para o início</a><a class="btn" href="#/livros">Ver todos os livros</a><a class="btn" href="#/busca">Buscar</a></div>`
});

/* =====================================================================
   TEXTO DE PASSAGENS (usado no modal, nas orações e nas coleções)
   ===================================================================== */
function passageParts(r, firstOnly = 6) {
  const parts = [];
  if (r.v && r.chEnd && r.vEnd) for (let c = r.ch; c <= r.chEnd; c++) { const vs = chText(r.book, c) || []; parts.push([c, c === r.ch ? r.v : 1, c === r.chEnd ? r.vEnd : vs.length]); }
  else if (r.v) parts.push([r.ch, r.v, r.vEnd || r.v]);
  else if (r.chEnd) for (let c = r.ch; c <= r.chEnd; c++) parts.push([c, 1, null]);
  else parts.push([r.ch, 1, firstOnly ? null : Infinity]);
  return parts;
}
/* devolve { html, text, cut } com os versículos numerados */
function passageText(ref, { limit = 60, firstOnly = 6 } = {}) {
  const r = typeof ref === "string" ? parseRef(ref) : ref;
  if (!r || !r.ch || r.invalid) return { html: "", text: "", cut: false };
  const parts = passageParts(r, firstOnly);
  let html = "", text = [], total = 0, cut = false;
  for (const [c, a, z0] of parts) {
    const vs = chText(r.book, c); if (!vs) continue;
    const z = z0 === null ? Math.min(firstOnly, vs.length) : Math.min(z0, vs.length);
    if (z0 === null && vs.length > firstOnly) cut = true;
    if (parts.length > 1) html += `<span class="rm-ch">Capítulo ${c}</span>`;
    for (let v = a; v <= z; v++) { if (total >= limit) { cut = true; break; } html += `<span class="rm-v"><sup>${v}</sup>${verseHTML(vs[v - 1])}</span> `; text.push(vs[v - 1]); total++; }
  }
  return { html, text: text.join(" "), cut, r };
}
const readUrl = r => `#/biblia/${r.book.id}/${r.ch}` + (r.v ? `?v=${r.v}${r.vEnd && !r.chEnd && r.vEnd !== r.v ? "-" + r.vEnd : ""}` : "");

/* =====================================================================
   DROPDOWN COM A IDENTIDADE VISUAL
   O <select> continua sendo a fonte do valor (e dispara "change");
   a lista aberta é desenhada pelo aplicativo.
   ===================================================================== */
const CHEV = '<svg class="i dd-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
function enhanceSelects(root = document) {
  $$("select.select:not([data-enh])", root).forEach(sel => {
    sel.dataset.enh = "1";
    // Telas React já entregam o <select> dentro de um .dd (o React continua dono do elemento)
    let wrap = sel.parentNode;
    if (!wrap.classList || !wrap.classList.contains("dd")) { wrap = document.createElement("div"); wrap.className = "dd" + (sel.classList.contains("grow") ? " grow" : ""); sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel); }
    sel.classList.add("dd-native"); sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true");
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "dd-btn";
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
    if (sel.id) { const lab = document.querySelector(`label[for="${sel.id}"]`); if (lab) { sel.dataset.lbl = lab.textContent.trim(); lab.htmlFor = ""; lab.addEventListener("click", e => { e.preventDefault(); btn.focus(); }); } }
    wrap.appendChild(btn);
    const sync = () => { const o = sel.options[sel.selectedIndex]; btn.innerHTML = `<span>${esc(o ? o.text : "")}</span>${CHEV}`; btn.setAttribute("aria-label", `${sel.getAttribute("aria-label") || sel.dataset.lbl || "Opções"}: ${o ? o.text : ""}`); btn.disabled = sel.disabled; wrap.classList.toggle("on", !!sel.dataset.f && sel.value !== "all"); };
    sync(); sel.addEventListener("change", sync); sel._sync = sync;
    btn.addEventListener("click", () => openDD(sel, btn));
    btn.addEventListener("keydown", e => { if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); openDD(sel, btn); } });
  });
}
window.HonraDD = { enhance: enhanceSelects };
let DD = null;
/* =====================================================================
   TOOLTIP DA MARCA: substitui o balão nativo do navegador (title) e explica
   os botões só de ícone. Aparece ao passar o mouse ou ao focar pelo teclado.
   ===================================================================== */
const TIP_SEL = "[title],[data-tip],.icon-btn[aria-label],#app-view button[aria-label]:not(:has(span:not(.sr-only)))";
let TIP = null, TIP_EL = null, TIP_T = 0;
function tipText(el) {
  if (el.hasAttribute("title")) { const t = el.getAttribute("title"); el.removeAttribute("title"); if (t) el.dataset.tip = t; }
  return (el.dataset.tip || el.getAttribute("aria-label") || "").trim();
}
function showTip(el) {
  const t = tipText(el); if (!t || el.closest("#acctMenu,.dd-pop,dialog[open] .sheet-head") && !el.matches(".icon-btn")) return;
  if (!TIP) { TIP = document.createElement("div"); TIP.className = "h-tip"; TIP.id = "honraTip"; TIP.setAttribute("role", "tooltip"); document.body.appendChild(TIP); }
  TIP.textContent = t; TIP.classList.remove("on", "below"); TIP.style.left = "0px"; TIP.style.top = "0px";
  const r = el.getBoundingClientRect(), w = TIP.offsetWidth, h = TIP.offsetHeight;
  let top = r.top - h - 8, below = false;
  if (top < 8) { top = r.bottom + 8; below = true; }
  const left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
  TIP.style.left = left + "px"; TIP.style.top = top + "px";
  TIP.style.setProperty("--ax", (r.left + r.width / 2 - left) + "px");
  TIP.classList.toggle("below", below); TIP_EL = el;
  el.setAttribute("aria-describedby", "honraTip");
  requestAnimationFrame(() => TIP && TIP.classList.add("on"));
}
function hideTip() { clearTimeout(TIP_T); if (TIP_EL) TIP_EL.removeAttribute("aria-describedby"); TIP_EL = null; TIP?.classList.remove("on"); }
const HOVER = matchMedia("(hover: hover) and (pointer: fine)");
document.addEventListener("mouseover", e => {
  if (!HOVER.matches) return;
  const el = e.target.closest?.(TIP_SEL); if (el === TIP_EL) return;
  hideTip(); if (el) TIP_T = setTimeout(() => showTip(el), 350);
});
document.addEventListener("mouseout", e => { if (TIP_EL && !TIP_EL.contains(e.relatedTarget)) hideTip(); else if (!TIP_EL) clearTimeout(TIP_T); });
document.addEventListener("focusin", e => { const el = e.target.closest?.(TIP_SEL); hideTip(); if (el && el.matches(":focus-visible")) showTip(el); });
document.addEventListener("focusout", hideTip);
["scroll", "pointerdown", "keydown", "hashchange", "honra:approute"].forEach(t => window.addEventListener(t, e => { if (t !== "keydown" || e.key === "Escape") hideTip(); }, { passive: true, capture: true }));
function closeDD(focusBtn = true) { if (!DD) return; const { pop, btn } = DD; pop.remove(); $(".dd-scrim")?.remove(); btn.setAttribute("aria-expanded", "false"); if (focusBtn) btn.focus(); DD = null; }
function openDD(sel, btn) {
  if (DD) { const same = DD.sel === sel; closeDD(false); if (same) return; }
  const opts = [...sel.options], many = opts.length > 10;
  const pop = document.createElement("div"); pop.className = "dd-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", sel.getAttribute("aria-label") || "Opções");
  pop.innerHTML = `${many ? `<div class="field dd-search">${icon("search")}<input type="search" placeholder="Filtrar" aria-label="Filtrar opções" autocomplete="off"></div>` : ""}<ul role="listbox" tabindex="-1">${opts.map((o, i) => `<li role="option" id="dd-${i}" data-i="${i}" aria-selected="${o.selected}">${esc(o.text)}${o.selected ? icon("check") : ""}</li>`).join("")}</ul>`;
  document.body.appendChild(pop);
  const sheet = matchMedia("(max-width:640px)").matches;
  if (sheet) { pop.classList.add("sheet"); const sc = document.createElement("div"); sc.className = "dd-scrim"; sc.addEventListener("click", () => closeDD()); document.body.appendChild(sc); }
  else {
    const b = btn.getBoundingClientRect(), w = Math.max(b.width, 220), left = Math.min(b.left, innerWidth - w - 8);
    const below = innerHeight - b.bottom, up = below < 260 && b.top > below;
    Object.assign(pop.style, { left: left + "px", width: w + "px", maxHeight: Math.min(380, (up ? b.top : below) - 16) + "px" });
    if (up) pop.style.bottom = (innerHeight - b.top + 6) + "px"; else pop.style.top = (b.bottom + 6) + "px";
  }
  btn.setAttribute("aria-expanded", "true");
  const ul = $("ul", pop), input = $("input", pop);
  let act = Math.max(0, sel.selectedIndex);
  const items = () => $$("li", ul).filter(li => !li.hidden);
  const mark = () => { $$("li", ul).forEach(li => li.classList.toggle("act", +li.dataset.i === act)); const a = $(`li[data-i="${act}"]`, ul); if (a) { a.scrollIntoView({ block: "nearest" }); ul.setAttribute("aria-activedescendant", a.id); } };
  const choose = i => { sel.selectedIndex = i; sel.dispatchEvent(new Event("change", { bubbles: true })); closeDD(); };
  ul.addEventListener("click", e => { const li = e.target.closest("li"); if (li) choose(+li.dataset.i); });
  const key = e => {
    const list = items(), pos = list.findIndex(li => +li.dataset.i === act);
    if (e.key === "ArrowDown") { e.preventDefault(); act = +(list[Math.min(pos + 1, list.length - 1)] || list[0]).dataset.i; mark(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); act = +(list[Math.max(pos - 1, 0)] || list[0]).dataset.i; mark(); }
    else if (e.key === "Home") { e.preventDefault(); act = +list[0].dataset.i; mark(); }
    else if (e.key === "End") { e.preventDefault(); act = +list[list.length - 1].dataset.i; mark(); }
    else if (e.key === "Enter") { e.preventDefault(); if (list.length) choose(act); }
    else if (e.key === "Escape" || e.key === "Tab") { e.preventDefault(); closeDD(); }
    else if (!input && e.key.length === 1) { const k = fold(e.key); const hit = list.find(li => fold(li.textContent).startsWith(k) && +li.dataset.i > act) || list.find(li => fold(li.textContent).startsWith(k)); if (hit) { act = +hit.dataset.i; mark(); } }
  };
  pop.addEventListener("keydown", key);
  if (input) input.addEventListener("input", () => { const q = fold(input.value.trim()); $$("li", ul).forEach(li => li.hidden = !!q && !fold(li.textContent).includes(q)); const f = items()[0]; if (f) { act = +f.dataset.i; mark(); } });
  DD = { pop, btn, sel };
  mark(); (input && !TOUCH ? input : ul).focus();
}
document.addEventListener("pointerdown", e => { if (DD && !e.target.closest(".dd-pop") && !e.target.closest(".dd-btn")) closeDD(false); });
window.addEventListener("resize", () => { if (DD && !DD.pop.classList.contains("sheet")) closeDD(false); });
document.addEventListener("scroll", e => { if (DD && !DD.pop.classList.contains("sheet") && !DD.pop.contains(e.target)) closeDD(false); }, true);

/* =====================================================================
   JANELA DE INFORMAÇÃO (legendas e explicações)
   ===================================================================== */
const CERT_INFO = {
  exata: ["Bem estabelecida", "A data é confirmada por fontes independentes da Bíblia — como registros assírios e babilônicos, crônicas oficiais ou sincronismos astronômicos — e a margem de erro é pequena, em geral de um ou dois anos. Ex.: a queda de Samaria (722/721 a.C.) e a destruição do templo em 70 d.C."],
  aprox: ["Aproximada", "A data é estimada a partir da cronologia bíblica combinada com dados históricos e arqueológicos. Os estudiosos concordam no essencial, mas a margem pode ser de alguns anos ou décadas. Por isso aparece com “c.” (cerca de)."],
  debate: ["Discutida", "Há propostas diferentes entre estudiosos, porque os dados permitem mais de uma leitura. Ex.: o êxodo é datado no século XV ou no XIII a.C. O guia mostra as principais posições sem escolher entre elas."],
  nd: ["Sem datação", "O próprio texto não oferece elementos para situar o acontecimento em uma data histórica — como nos relatos de origem de Gênesis 1–11. Cálculos tradicionais existem, mas não são considerados confiáveis para datar esses eventos."]
};
/* legenda da tela: lista de etiquetas e o que significam, aberta pelo botão do cabeçalho */
const legendHTML = (intro, rows) => `${intro ? `<p>${intro}</p>` : ""}<dl class="def legend-dl">${rows.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl>`;
let LEGEND = null;
function openInfo(title, html) { $("#infoTitle").textContent = title; $("#infoBody").innerHTML = html; $("#infoModal").showModal(); }

/* =====================================================================
   INSTALAR O APLICATIVO (PWA)
   ===================================================================== */
let INSTALL = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
/* O evento de instalação é guardado pela camada React (window.HonraBridge); aqui só refletimos o estado. */
const HB = () => window.HonraBridge || null;
/* iOS (Safari) ignora user-scalable=no: bloqueia a pinça para o app se comportar como nativo
   (o toque duplo já é desativado por touch-action no CSS) */
["gesturestart", "gesturechange", "gestureend"].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
window.addEventListener("honra:installable", () => { INSTALL = !!HB()?.canInstall?.(); updateInstallUI(); });
window.addEventListener("appinstalled", () => { INSTALL = null; updateInstallUI(); toast("Aplicativo instalado"); });
function updateInstallUI() {
  const row = $("#installRow"), hb = $("#installBtn"); if (!row) return;
  const can = !isStandalone() && (INSTALL || isIOS());
  row.hidden = isStandalone();
  $("#installAction").innerHTML = isStandalone() ? "" : INSTALL ? `<button type="button" class="btn sm primary" data-install>${icon("download")}Instalar</button>` : isIOS() ? `<span class="small muted">No Safari: ${icon("share")} Compartilhar → <strong>Adicionar à Tela de Início</strong></span>` : `<span class="small muted">Use o menu do navegador: <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong></span>`;
  if (hb) hb.hidden = !INSTALL || isStandalone();
}
async function doInstall() { if (isIOS() && !INSTALL) { HB()?.showIosHelp?.(); return; } const ok = await HB()?.install?.(); INSTALL = !!HB()?.canInstall?.(); updateInstallUI(); if (ok) toast("Instalando…"); }

/* =====================================================================
   JESUS EM CADA LIVRO
   ===================================================================== */
const JKIND = { citacao: ["Citação no NT", "O Novo Testamento cita ou aplica este texto a Jesus."], leitura: ["Leitura cristã", "Interpretação cristã tradicional, não feita explicitamente pelo Novo Testamento."], retrato: ["Retrato de Jesus", "O próprio livro apresenta Jesus diretamente."] };
const JLEGEND = () => ({ title: "Tipos de ligação com Jesus", html: legendHTML("Cada item mostra como o texto se liga a Jesus:", Object.keys(JKIND).map(k => [jBadge(k), esc(JKIND[k][1])])) });
const jBadge = k => `<button type="button" class="jbadge ${k}" data-jinfo="${k}" title="${esc(JKIND[k][1])}">${JKIND[k][0]}</button>`;
function jesusItems(id, compact = false) {
  const J = DATA.jesus[id]; if (!J) return "";
  return `<div class="jitems">${J.items.map(it => `<article class="jitem ${it.kind}">
    <header>${jBadge(it.kind)}<span class="jtype">${esc(it.type)}</span></header>
    <h3>${esc(it.title)}</h3>
    <p class="jref">${refHTML(it.ref)}${(it.links || []).length ? `<span class="jarrow" aria-hidden="true">→</span>${it.links.map(refHTML).join(" ")}` : ""}</p>
    ${compact ? "" : passagePreview(it.ref, 2)}
    <p>${inl(it.text)}</p></article>`).join("")}</div>`;
}
function jesusCard(b) {
  const J = DATA.jesus[b.id]; if (!J) return "";
  return qcard("jesus", `Jesus em ${b.name}`, "scroll", `<p class="jtitle">${esc(J.title)}</p>${chunk(J.summary)}${jesusItems(b.id)}
    <p><a href="#/jesus?b=${b.id}">Ver Jesus em todos os livros →</a></p>`, "wide jesus-card");
}
V.jesus = focus => {
  const books = BOOKS.filter(b => DATA.jesus[b.id]);
  const card = b => { const J = DATA.jesus[b.id]; return `<article class="jbook glass" id="jb-${b.id}" data-t="${b.testament}" data-c="${b.cat}" data-k="${[...new Set(J.items.map(i => i.kind))].join(" ")}" data-q="${esc(fold(b.name + " " + J.title + " " + plain(J.summary) + " " + J.items.map(i => i.title + " " + i.type + " " + plain(i.text)).join(" ")))}">
      <header><span class="babbr">${esc(b.abbr)}</span><div><h3><a href="#/livro/${b.id}?s=jesus">${esc(b.name)}</a></h3><p class="jtitle">${esc(J.title)}</p></div></header>
      <p class="jsum">${inl(J.summary)}</p>${jesusItems(b.id, true)}</article>`; };
  const groups = ["at", "nt"].map(t => `<section data-group><h2 class="tgroup">${TEST[t]}</h2>${DATA.categories.filter(c => c.testament === t).map(c => { const bs = books.filter(b => b.cat === c.id); return bs.length ? `<div data-group><h3 class="cat-title">${esc(c.name)} <span>${bs.length}</span></h3><div class="jlist">${bs.map(card).join("")}</div></div>` : ""; }).join("")}</section>`).join("");
  const nItems = books.reduce((s, b) => s + DATA.jesus[b.id].items.length, 0);
  return {
    title: "Jesus nas Escrituras", crumbs: [["Início", "#/"], ["Jesus nas Escrituras"]], focus, legend: JLEGEND(),
    html: `<header class="page-head jhero"><p class="eyebrow">Jesus em cada livro</p><h1 tabindex="-1">Jesus nas Escrituras</h1>
      <p class="lede">De Gênesis 3:15 ao Apocalipse, toda a Escritura converge para Cristo. Veja como cada um dos ${books.length} livros aponta para Jesus ou se cumpre nele — em ${nItems} promessas, profecias, figuras e retratos.</p></header>
      ${filterBar(".jbook", "livro", "livros", fSeg("t", "Testamento", TEST_OPTS) + fSelect("c", "Categoria", DATA.categories.map(c => [c.id, c.name])) + fSelect("k", "Tipo de ligação", Object.entries(JKIND).map(([k, v]) => [k, v[0]])) + fSearch("Buscar promessa, figura ou livro"))}${groups}`
  };
};

/* =====================================================================
   ORAÇÕES DA BÍBLIA
   ===================================================================== */
const PRAYER_GROUPS = ["Jesus", "Salmos", "Paulo", "Antigo Testamento", "Novo Testamento"];
V.prayers = () => {
  const P = DATA.prayers, tags = [...new Set(P.flatMap(p => p.tags || []))].sort((a, b) => a.localeCompare(b, "pt"));
  const card = p => `<a class="pcard glass" href="#/oracoes/${p.id}" data-c="${esc(p.group)}" data-p="${esc((p.tags || []).join(" "))}" data-b="${esc(parseRef(p.ref)?.book.id || "")}" data-q="${esc(fold(p.title + " " + p.who + " " + p.ref + " " + plain(p.summary) + " " + (p.tags || []).join(" ")))}">
      <span class="pref">${esc(p.ref)}</span><strong>${esc(p.title)}</strong><span class="pwho">${esc(p.who)}</span><span class="psum">${esc(plain(p.summary))}</span>
      <span class="ptags">${(p.tags || []).map(t => `<i>${esc(t)}</i>`).join("")}</span></a>`;
  const groups = PRAYER_GROUPS.map(g => { const ps = P.filter(p => p.group === g); return ps.length ? `<section data-group class="pgroup" id="pg-${fold(g).replace(/\W+/g, "-")}"><h2 class="cat-title">${esc(g)} <span>${ps.length} orações</span></h2><div class="pgrid">${ps.map(card).join("")}</div></section>` : ""; }).join("");
  const pn = P.find(p => /pai-nosso/.test(p.id)) || P[0];
  const pt = pn ? passageText(pn.ref) : null;
  return {
    title: "Orações e Salmos", crumbs: [["Início", "#/"], ["Orações e Salmos"]],
    toc: PRAYER_GROUPS.filter(g => P.some(p => p.group === g)).map(g => ({ id: "pg-" + fold(g).replace(/\W+/g, "-"), label: g })),
    html: `<header class="page-head"><p class="eyebrow">Ler a Bíblia</p><h1 tabindex="-1">Orações e Salmos</h1>
      <p class="lede">Ore com as próprias palavras da Escritura: o Pai-Nosso, a oração de Jesus em João 17, os Salmos, as orações de Paulo e de homens e mulheres de fé. Cada oração traz o texto, o contexto e um convite para orar hoje.</p></header>
      ${pn && pt.html ? `<a class="pfeature glass" href="#/oracoes/${pn.id}"><p class="eyebrow">${esc(pn.title)} · ${esc(pn.ref)}</p><p class="ptext">${pt.html}</p><span class="small">Abrir a oração →</span></a>` : ""}
      <div class="also">${["salmos-e-louvores", "oracao-e-jejum"].map(id => (DATA.studies || []).find(x => x.id === id)).filter(Boolean).map(x => `<a class="also-card glass" href="#/estudos/${x.id}"><span class="hp-ic">${icon(x.icon)}</span><span><small>Estudo</small><strong>${esc(x.title)}</strong><span>${esc(x.lead)}</span></span>${icon("right")}</a>`).join("")}</div>
      ${filterBar(".pcard", "oração", "orações", fSelect("c", "Grupo", PRAYER_GROUPS.map(g => [g, g])) + fSelect("p", "Tipo", tags.map(t => [t, t])) + fSearch("Buscar oração, pessoa ou palavra"), "", "p-multi")}${groups}`
  };
};
V.prayer = p => {
  const P = DATA.prayers, i = P.indexOf(p), prev = P[i - 1], next = P[i + 1];
  const t = passageText(p.ref, { limit: 200, firstOnly: 0 }), r = t.r;
  return {
    title: p.title, crumbs: [["Início", "#/"], ["Orações e Salmos", "#/oracoes"], [p.title]],
    html: `<header class="page-head"><p class="eyebrow">${esc(p.group)} · ${esc(p.who)}</p><h1 tabindex="-1">${esc(p.title)}</h1><p class="chips">${(p.tags || []).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</p></header>
      <article class="pray-text glass"><p class="eyebrow">${refHTML(p.ref)} · NVI</p><p class="ptext">${t.html}</p>
        <div class="row"><button type="button" class="btn" data-copy-text="${esc(t.text + "\n— " + refLabel(r) + " (NVI)")}">${icon("list")}Copiar</button><a class="btn" href="${readUrl(r)}">${icon("book")}Ler no capítulo</a></div></article>
      <div class="board">` +
      qcard("ocasiao", "Contexto", "info", chunk(p.occasion)) +
      qcard("sentido", "O que a oração expressa", "heart", chunk(p.summary)) +
      qcard("orar", "Para orar hoje", "pray", chunk(p.pray), "accent") +
      ((p.related || []).length || (p.themes || []).length ? qcard("relacionados", "Relacionados", "link", `${(p.related || []).length ? `<p class="chips">${p.related.map(refHTML).join(" ")}</p>` : ""}${(p.themes || []).length ? `<h3>Temas</h3><p class="chips">${p.themes.filter(x => THEME[x]).map(x => `<a class="chip" href="#/temas/${x}">${esc(THEME[x].title)}</a>`).join("")}</p>` : ""}<h3>Livro</h3><p><a href="#/livro/${r.book.id}">Introdução de ${esc(r.book.name)} →</a></p>`) : "") +
      `</div><nav class="pager" aria-label="Outras orações">${prev ? `<a class="prev" href="#/oracoes/${prev.id}" rel="prev"><small>Anterior</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}<a class="mid" href="#/oracoes"><small>Índice</small><span>Orações</span></a>${next ? `<a class="next" href="#/oracoes/${next.id}" rel="next"><small>Próxima</small><span>${esc(next.title)}</span></a>` : "<span></span>"}</nav>`
  };
};

/* =====================================================================
   EU SOU, PARÁBOLAS E MILAGRES
   ===================================================================== */
const collUrl = (k, id) => (k === "eusou" ? "#/eu-sou/eusou" : "#/" + k) + (id ? "/" + id : "");
const COLL = { eusou: ["Eu sou", "Os sete “Eu sou” de João"], parabolas: ["Parábolas", "As parábolas de Jesus"], milagres: ["Milagres", "Os milagres de Jesus"] };
const COLL_INTRO = {
  eusou: ["Os “Eu sou” de Jesus", "Sete declarações do Evangelho de João em que Jesus revela quem ele é por meio de imagens do dia a dia: pão, luz, porta, pastor, ressurreição, caminho e videira. Muitos leitores veem nelas um eco do nome de Deus revelado a Moisés ({{Êx 3:14}})."],
  parabolas: ["As parábolas de Jesus", "Histórias curtas tiradas da vida comum — sementes, ovelhas, moedas, banquetes — com que Jesus ensinou sobre o Reino de Deus, o perdão, a graça e a vida de quem o segue."],
  milagres: ["Os milagres de Jesus", "Sinais de poder sobre a doença, a natureza, os espíritos e a morte. Nos Evangelhos, eles revelam quem Jesus é e anunciam a chegada do Reino de Deus."]
};
V.collections = tab => {
  tab = COLL[tab] ? tab : "eusou";
  const C = DATA.collections;
  const card = (k, x) => `<a class="ccard glass" href="${collUrl(k, x.id)}" data-c="${esc(x.group)}" data-b="${esc([parseRef(x.ref)?.book.id, ...(x.parallels || []).map(r => parseRef(r)?.book.id)].filter(Boolean).join(" "))}" data-q="${esc(fold(x.title + " " + x.group + " " + x.ref + " " + plain(x.context) + " " + plain(x.reveals)))}">
      <span class="pref">${esc(x.ref)}</span><strong>${esc(x.title)}</strong><span class="psum">${esc(plain(x.reveals).slice(0, 150))}${plain(x.reveals).length > 150 ? "…" : ""}</span><span class="ptags"><i>${esc(x.group)}</i>${(x.parallels || []).length ? `<i>${x.parallels.length + 1} evangelhos</i>` : ""}</span></a>`;
  const panel = k => `<div data-panel="${k}" ${k !== tab ? "hidden" : ""}>${[...new Set(C[k].map(x => x.group))].map(g => `<section data-group><h2 class="cat-title">${esc(g)} <span>${C[k].filter(x => x.group === g).length}</span></h2><div class="pgrid">${C[k].filter(x => x.group === g).map(x => card(k, x)).join("")}</div></section>`).join("")}</div>`;
  const allGroups = [...new Set(Object.values(C).flat().map(x => x.group))];
  return {
    title: COLL_INTRO[tab][0], crumbs: [["Início", "#/"], [COLL_INTRO[tab][0]]],
    html: `<header class="page-head"><p class="eyebrow">Conhecer Jesus · ${C[tab].length} ${tab === "eusou" ? "declarações" : tab === "parabolas" ? "parábolas" : "milagres"}</p><h1 tabindex="-1">${esc(COLL_INTRO[tab][0])}</h1>
      <p class="lede">${inl(COLL_INTRO[tab][1])}</p></header>
      ${filterBar(".ccard", "item", "itens", fSelect("c", "Grupo", [...new Set(C[tab].map(x => x.group))].map(g => [g, g])) + fSelect("b", "Evangelho", ["mateus", "marcos", "lucas", "joao"].map(id => [id, BOOK[id].name])) + fSearch(tab === "parabolas" ? "Buscar parábola ou palavra" : tab === "milagres" ? "Buscar milagre, lugar ou palavra" : "Buscar declaração ou palavra"))}
      <div data-panels>${panel(tab)}</div>`
  };
};
V.collItem = (k, x) => {
  const arr = DATA.collections[k], i = arr.indexOf(x), prev = arr[i - 1], next = arr[i + 1];
  const t = passageText(x.ref, { limit: 80, firstOnly: 0 }), r = t.r;
  return {
    title: x.title, crumbs: [["Início", "#/"], [COLL_INTRO[k][0], collUrl(k)], [x.title]],
    html: `<header class="page-head"><p class="eyebrow">${esc(COLL[k][0])} · ${esc(x.group)}</p><h1 tabindex="-1">${esc(x.title)}</h1></header>
      <article class="pray-text glass"><p class="eyebrow">${refHTML(x.ref)} · NVI</p><p class="ptext">${t.html}</p>${t.cut ? `<p class="small muted">Trecho exibido parcialmente.</p>` : ""}
        <div class="row"><a class="btn" href="${readUrl(r)}">${icon("book")}Ler no capítulo</a>${(x.parallels || []).length ? `<span class="small muted">Paralelos: ${x.parallels.map(refHTML).join(" ")}</span>` : ""}</div></article>
      <div class="board">` +
      qcard("contexto", "Contexto", "info", chunk(x.context)) +
      (x.meaning ? qcard("sentido", "Sentido no contexto original", "glossary", chunk(x.meaning)) : "") +
      qcard("revela", "O que revela sobre Jesus", "cross", chunk(x.reveals), "accent") +
      ((x.related || []).length ? qcard("relacionados", "Passagens relacionadas", "link", `<div class="kv-grid">${x.related.map(rr => `<article class="kv">${refHTML(rr)}${passagePreview(rr, 2)}</article>`).join("")}</div>`, "wide") : "") +
      `</div><nav class="pager" aria-label="Outros itens">${prev ? `<a class="prev" href="${collUrl(k, prev.id)}" rel="prev"><small>Anterior</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}<a class="mid" href="${collUrl(k)}"><small>Coleção</small><span>${esc(COLL[k][0])}</span></a>${next ? `<a class="next" href="${collUrl(k, next.id)}" rel="next"><small>Próximo</small><span>${esc(next.title)}</span></a>` : "<span></span>"}</nav>`
  };
};

/* =====================================================================
   HISTÓRIA DE JESUS — capítulos em rolagem vertical, como um livro
   ===================================================================== */
const STORY_KIND = { citacao: ["Citação", "O Novo Testamento cita este texto explicitamente."], alusao: ["Alusão", "Eco claro do texto, sem citação formal."], leitura: ["Leitura cristã", "Interpretação cristã, não feita explicitamente pelo Novo Testamento."] };
const GOSP = [["mt", "Mateus"], ["mc", "Marcos"], ["lc", "Lucas"], ["jo", "João"]];
const storyList = () => [...DATA.story].sort((a, b) => a.n - b.n);
function tlLink(id) {
  const T = DATA.timeline; if (!id) return "";
  const p = T.periods.find(x => x.id === id) || T.periods.find(x => x.id === (T.events.find(e => e.id === id) || {}).period);
  return p ? `<a class="btn sm" href="#/linha-do-tempo?s=p-${p.id}">${icon("clock")}${esc(p.name)} na Linha do Tempo</a>` : "";
}
function storyBody(c) {
  const texts = (c.texts || []).length ? `<div class="st-texts">${c.texts.map(t => { const p = passageText(t.ref, { limit: 14 }); return `<article class="st-text glass"><p class="eyebrow">${esc(t.label)}</p><p class="st-ref">${refHTML(t.ref)}</p><p class="ptext">${p.html}</p>${p.cut ? `<p class="small muted">Trecho inicial · toque na referência para ler tudo.</p>` : ""}</article>`; }).join("")}</div>` : "";
  const eps = (c.episodes || []).map(e => {
    const cols = GOSP.filter(([k]) => e.refs && e.refs[k]);
    return `<article class="st-ep"><h3>${esc(e.title)}${cols.length > 1 ? ` <span class="st-par">${cols.length} evangelhos</span>` : ""}</h3>
      <div class="st-cols c${cols.length}">${cols.map(([k, name]) => { const p = passageText(e.refs[k], { limit: 25 }); return `<div class="st-col"><p class="st-gos"><strong>${name}</strong> ${refHTML(e.refs[k])}</p><p class="ptext">${p.html}</p></div>`; }).join("")}</div></article>`;
  }).join("");
  const seals = (c.prophecies || []).length ? `<div class="st-seals">${c.prophecies.map(p => `<article class="seal ${p.kind}"><header><span class="seal-badge">${icon("check")}Profecia cumprida</span><button type="button" class="seal-kind" data-skind="${p.kind}" title="${esc(STORY_KIND[p.kind][1])}">${STORY_KIND[p.kind][0]}</button></header>
      <h3>${esc(p.title)}</h3><p class="seal-refs">${refHTML(p.ot)}<span aria-hidden="true">→</span>${refHTML(p.nt)}</p><p>${inl(p.text)}</p></article>`).join("")}</div>` : "";
  const evs = (c.atlas || []).filter(id => ATL.ev[id]).map(id => ATL.ev[id]);
  const extraPlaces = (c.places || []).filter(pid => !evs.some(e => e.place.id === pid) && ATL.place[pid]);
  const atlas = evs.length || extraPlaces.length ? `<div class="st-atlas"><p class="eyebrow">${icon("map")}Lugares no Atlas</p><p class="chips">${evs.map(e => `<a class="chip" href="#/atlas?e=${e.id}">${esc(e.place.name)} · ${esc(e.title)}</a>`).join("")}${extraPlaces.map(pid => { const e = ATL.events.find(x => x.place.id === pid); return `<a class="chip" href="#/atlas${e ? "?e=" + e.id : ""}">${esc(ATL.place[pid].name)}</a>`; }).join("")}</p></div>` : "";
  return `<div class="board">${c.panels.map((p, j) => `<section class="qcard glass"><h2><span class="qi" aria-hidden="true">${j + 1}</span>${esc(p.title)}</h2>${chunk(p.text)}</section>`).join("")}</div>
    ${texts}${eps ? `<div class="st-eps"><p class="eyebrow">Nos Evangelhos</p>${eps}</div>` : ""}${seals}
    <div class="st-links">${atlas}${c.timeline ? `<div class="st-tl">${tlLink(c.timeline)}</div>` : ""}</div>`;
}
function storyChapter(c, i, all) {
  const prev = all[i - 1], next = all[i + 1];
  return `<section class="st-ch" id="cap-${c.id}" aria-labelledby="h-cap-${c.id}">
    <header class="st-head"><p class="st-n">Capítulo ${c.n}</p><h2 id="h-cap-${c.id}">${esc(c.title)}</h2><p class="st-sub">${esc(c.subtitle)}</p><p class="st-when">${icon("clock")}${esc(c.when)}</p></header>
    <p class="st-lead">${inl(c.lead)}</p>
    <div class="st-body" data-i="${i}" aria-busy="true"></div>
    <nav class="st-nav" aria-label="Capítulos">${prev ? `<a href="#/historia-de-jesus?s=cap-${prev.id}" data-sec="cap-${prev.id}" class="prev"><small>Capítulo anterior</small><span>${esc(prev.title)}</span></a>` : `<a href="#/historia-de-jesus?s=inicio" data-sec="inicio" class="prev"><small>Voltar</small><span>Início da história</span></a>`}
      ${next ? `<a href="#/historia-de-jesus?s=cap-${next.id}" data-sec="cap-${next.id}" class="next"><small>Próximo capítulo</small><span>${esc(next.title)}</span></a>` : `<a href="#/historia-de-jesus?s=inicio" data-sec="inicio" class="next"><small>Fim</small><span>Voltar ao início</span></a>`}</nav>
  </section>`;
}
/* Contando a História: a vida de Jesus como um livro; {{q:Ref}} vira citação exata da NVI */
function taleQuote(ref) {
  const r = parseRef(ref); if (!r || !r.ch) return "";
  const vs = chText(r.book, r.ch) || [], a = r.v || 1, z = Math.min(r.vEnd || r.v || a, vs.length);
  const body = vs.slice(a - 1, z).map((t, i) => (z > a ? `<sup>${a + i}</sup>` : "") + verseHTML(t)).join(" ");
  return `<blockquote class="tale-q">${body}<cite><a href="${refUrl(r)}">${esc(refLabel(r))}</a></cite></blockquote>`;
}
function taleParagraph(p) {
  return p.split(/({{q:[^}]+}})/).map(s => { const q = s.match(/^{{q:([^}]+)}}$/); return q ? taleQuote(q[1]) : s.trim() ? `<p>${inl(s.trim())}</p>` : ""; }).join("");
}
V.tale = () => {
  const N = DATA.narrative || [], ST = Object.fromEntries(DATA.story.map(s => [s.id, s]));
  return {
    title: "História de Jesus · Como livro", crumbs: [["Início", "#/"], ["História de Jesus", "#/historia-de-jesus"], ["Como livro"]], keepFocus: true, after: () => setFocus(document.documentElement.classList.contains("focus")),
    toc: N.map((n, i) => ({ id: "cap-" + n.id, label: `${i + 1}. ${n.title}` })),
    html: `<header class="page-head tale-head"><p class="eyebrow">A vida de Jesus · ${N.length} capítulos</p><div class="ph-title"><h1 tabindex="-1">História de Jesus</h1></div>
      <p class="lede">A história de Jesus contada do começo ao fim, como um livro. As citações em destaque trazem o texto exato da NVI, e cada capítulo indica onde ler os episódios na Bíblia.</p>${storyTabs("livro")}</header>
      <div class="tale">${N.map((n, i) => `<section class="sec tale-ch" id="cap-${n.id}" aria-labelledby="h-cap-${n.id}"><p class="tale-n">Capítulo ${i + 1}</p><h2 id="h-cap-${n.id}">${esc(n.title)}</h2>${ST[n.id]?.subtitle ? `<p class="tale-sub">${esc(ST[n.id].subtitle)}</p>` : ""}${n.paragraphs.map(taleParagraph).join("")}<p class="tale-more"><a href="#/historia-de-jesus?s=cap-${n.id}">Ver este capítulo com os Evangelhos lado a lado →</a></p></section>`).join("")}</div>`
  };
};
/* Versículos para a vida: grupos por necessidade, cada versículo com contexto */
function versesFilter() {
  const q = fold($("#vQ")?.value.trim() || ""), g = $("#vG")?.value || "all", active = !!q || g !== "all";
  $("#vRes").hidden = !active; $("#vHub").hidden = active; $(".vg-top") && ($(".vg-top").hidden = active);
  if (!active) return;
  let n = 0; $$("#vRes .vc").forEach(c => { const ok = (g === "all" || c.dataset.g === g) && (!q || c.dataset.q.includes(q)); c.hidden = !ok; if (ok) n++; });
  $(".vres-n").textContent = n ? `${n} ${n === 1 ? "versículo encontrado" : "versículos encontrados"}` : "Nenhum versículo encontrado. Tente outra palavra.";
}
function verseCard(it, g) {
  const r = parseRef(it.ref); if (!r) return "";
  const vs = chText(r.book, r.ch) || [], a = r.v, z = r.vEnd || r.v;
  const txt = vs.slice(a - 1, z).map((t, i) => (z > a ? `<sup>${a + i}</sup>` : "") + verseHTML(t)).join(" ");
  return `<article class="vc glass"${g ? ` data-g="${g.id}" data-q="${esc(fold(it.ref + " " + refLabel(r) + " " + vs.slice(a - 1, z).join(" ") + " " + it.context + " " + g.title))}"` : ""}><blockquote class="vc-q">${txt}</blockquote>${g ? `<a class="vc-grp" href="#/versiculos/${g.id}">${esc(g.title)}</a>` : ""}<p class="vc-ref">${esc(refLabel(r))}</p>
    <p class="vc-ctx">${icon("info")}<span>${inl(it.context)}</span></p>${it.note ? `<p class="vc-note">${icon("alert")}<span><strong>Leia no contexto:</strong> ${inl(it.note)}</span></p>` : ""}
    <div class="vc-act"><a class="btn sm" href="${refUrl(r)}">${icon("book")}Ler o capítulo</a><button type="button" class="btn sm" data-hv-share="${esc(it.ref)}">${icon("share")}Compartilhar</button></div></article>`;
}
V.verses = id => {
  const G = DATA.verses || [], base = [["Início", "#/"], ["Versículos para a vida", "#/versiculos"]];
  if (id) {
    const g = G.find(x => x.id === id); if (!g) return V.notFound();
    const i = G.indexOf(g), prev = G[i - 1], next = G[i + 1];
    return {
      title: g.title, crumbs: [...base, [g.title]],
      html: `<header class="page-head vg-head"><p class="eyebrow">Versículos para a vida · ${g.items.length} versículos</p><h1 tabindex="-1">${esc(g.title)}</h1><p class="lede">${esc(g.desc)}</p></header>
      <div class="vc-list">${g.items.map(it => verseCard(it)).join("")}</div>
      <nav class="pager" aria-label="Outros grupos">${prev ? `<a class="prev" href="#/versiculos/${prev.id}" rel="prev"><small>Anterior</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}<a class="mid" href="#/versiculos"><small>Índice</small><span>Todos os grupos</span></a>${next ? `<a class="next" href="#/versiculos/${next.id}" rel="next"><small>Próximo</small><span>${esc(next.title)}</span></a>` : "<span></span>"}</nav>`
    };
  }
  const card = g => `<a class="vg-card ucard glass" href="#/versiculos/${g.id}" data-q="${esc(fold(g.title + " " + g.desc))}"><span class="hp-ic">${icon(g.icon)}</span><strong>${esc(g.title)}</strong><span>${esc(g.desc)}</span><small>${g.items.length} versículos</small></a>`;
  const [top, ...rest] = G;
  return {
    title: "Versículos para a vida", crumbs: [["Início", "#/"], ["Versículos para a vida"]],
    html: `<header class="page-head vg-head"><p class="eyebrow">${G.reduce((s, g) => s + g.items.length, 0)} versículos · NVI</p><h1 tabindex="-1">Versículos para a vida</h1>
      <p class="lede">Encontre a palavra certa para o que você está vivendo. Cada versículo traz o texto da NVI e uma explicação curta de quem disse, para quem e em que situação.</p></header>
      ${top ? `<a class="vg-top glass" href="#/versiculos/${top.id}"><span class="hp-ic">${icon(top.icon)}</span><span><strong>${esc(top.title)}</strong><span>${esc(top.desc)}</span></span>${icon("right")}</a>` : ""}
      <div class="vsearch glass" role="search"><div class="field">${icon("search")}<input type="search" id="vQ" data-vsearch placeholder="Busque uma palavra, tema ou referência" aria-label="Buscar versículos" autocomplete="off"></div>
        <select class="select" data-vsearch aria-label="Tema" id="vG"><option value="all">Todos os temas</option>${G.map(g => `<option value="${g.id}">${esc(g.title)}</option>`).join("")}</select></div>
      <div id="vRes" hidden><p class="vres-n muted small" aria-live="polite"></p><div class="vc-list">${G.flatMap(g => g.items.map(it => verseCard(it, g))).join("")}</div></div>
      <div id="vHub"><h2 class="vg-h">O que você está vivendo?</h2><div class="vg-grid">${rest.map(card).join("")}</div></div>`
  };
};
/* Carta do Pai: frases com a referência que abre o texto da NVI no modal */
V.letter = () => {
  const L = DATA.letter; if (!L) return V.notFound();
  return {
    title: "Carta do Pai", crumbs: [["Início", "#/"], ["Carta do Pai"]], keepFocus: true, after: () => setFocus(document.documentElement.classList.contains("focus")),
    html: `<header class="page-head letter-head"><p class="eyebrow">Palavras do Pai para você</p><div class="ph-title"><h1 tabindex="-1">${esc(L.title)}</h1></div>
      <p class="lede">Uma carta escrita com frases inspiradas em versículos de toda a Bíblia. Toque na referência para ler o texto da NVI, ou compartilhe uma frase ou a carta inteira.</p>
      <p class="letter-acts"><button type="button" class="btn sm" data-lshare="all">${icon("share")}Compartilhar a carta</button></p></header>
      <article class="pai-letter glass"><p class="letter-open">${esc(L.opening)}</p>
      ${L.stanzas.map((s, i) => `<div class="letter-st">${s.map(([t, r], j) => `<p class="letter-l"><span class="ll-t">${esc(t)}</span> <span class="ll-r">${inl("{{" + r + "}}")}</span><button type="button" class="icon-btn ll-share" data-lshare="${i}.${j}" aria-label="Compartilhar esta frase" title="Compartilhar esta frase">${icon("share")}</button></p>`).join("")}</div>`).join("")}
      <p class="letter-close">${esc(L.closing)}</p></article>
      <p class="small muted letter-note">As frases parafraseiam o sentido dos versículos indicados; o texto bíblico exato está em cada referência.</p>`
  };
};
/* ---------- Estudos: formato único (resumo, seções, divergências, reflexão, ligações) ---------- */
const STUDY_MOD = { biblia: "Ler a Bíblia", jesus: "Conhecer Jesus", tempo: "Pessoas, lugares e tempo", vida: "Vida com Deus", estudar: "Estudar", conhecimento: "Conhecimento Bíblico" };
const studyCrumb = s => s.group === "vida" ? ["Vida com Deus", "#/vida-com-deus"] : ["conhecimento", "estudar"].includes(s.group) ? ["Conhecimento Bíblico", "#/conhecimento"] : s.id === "salmos-e-louvores" ? ["Orações e Salmos", "#/oracoes"] : [STUDY_MOD[s.group], (NAV.find(n => n[3] === "estudo-" + s.id) || [])[0]];
function studySiblings(s) { const g = s.group === "estudar" ? "conhecimento" : s.group; return (DATA.studies || []).filter(x => !STUDY_MOVED[x.id] && (x.group === g || (g === "conhecimento" && x.group === "estudar"))); }
function studyCard(s) { return `<a class="ucard glass scard" href="#/estudos/${s.id}" data-c="${s.group}" data-q="${esc(fold(s.title + " " + s.lead + " " + plain(s.summary || "")))}"><span class="hp-ic">${icon(s.icon)}</span><strong>${esc(s.title)}</strong><span>${esc(s.lead)}</span><small class="uc-meta">${s.minutes ? s.minutes + " min de leitura" : "Estudo"}</small></a>`; }
V.study = s => {
  const L = s.links || {}, sib = studySiblings(s), i = sib.indexOf(s), prev = sib[i - 1], next = sib[i + 1];
  const chips = [
    ...(L.studies || []).map(id => { const x = (DATA.studies || []).find(y => y.id === id); return x && `<a class="chip" href="#/estudos/${x.id}">${icon(x.icon)}${esc(x.title)}</a>`; }),
    ...(L.people || []).map(id => { const p = PERSON()[id]; return p && `<a class="chip" href="#/personagens/${p.id}">${icon("users")}${esc(p.name)}</a>`; }),
    ...(L.verses || []).map(id => { const g = (DATA.verses || []).find(v => v.id === id); return g && `<a class="chip" href="#/versiculos/${g.id}">${icon("heart")}${esc(g.title)}</a>`; }),
    ...(L.books || []).map(id => BOOK[id] && `<a class="chip" href="#/livro/${id}">${icon("book")}${esc(BOOK[id].name)}</a>`),
    ...(L.pages || []).map(p => { const n = NAV.find(x => x[0] === "#/" + p); return n && `<a class="chip" href="${n[0]}">${icon(n[1])}${esc(n[2])}</a>`; })
  ].filter(Boolean);
  const S = [
    ...s.sections.map((sec, k) => ["s" + (k + 1), sec.title, sec.paragraphs.map(taleParagraph).join("")]),
    ...(s.diverge?.length ? [["leituras", "Onde as leituras divergem", `<div class="st-diverge">${s.diverge.map(taleParagraph).join("")}</div>`]] : []),
    ...(chips.length ? [["ligacoes", "Continue explorando", `<p class="chips st-chips">${chips.join("")}</p>`]] : [])
  ];
  return {
    title: s.title, crumbs: [["Início", "#/"], studyCrumb(s), [s.title]],
    toc: [{ id: "resumo", label: "Em poucas palavras" }, ...S.map(([id, l]) => ({ id, label: l }))],
    html: `<header class="page-head"><p class="eyebrow">${esc(STUDY_MOD[s.group])}${s.minutes ? ` · ${s.minutes} min de leitura` : ""}</p><h1 tabindex="-1">${esc(s.title)}</h1><p class="lede">${esc(s.lead)}</p></header>
      <section class="sec st-sum glass" id="resumo" aria-label="Em poucas palavras"><p class="eyebrow">Em poucas palavras</p><p>${inl(s.summary)}</p></section>
      <div class="study">${S.map(([id, l, h]) => `<section class="sec st-part" id="${id}" aria-labelledby="h-${id}"><h2 id="h-${id}">${esc(l)}</h2>${h}</section>`).join("")}</div>
      <nav class="pager" aria-label="Outros estudos">${prev ? `<a class="prev" href="#/estudos/${prev.id}" rel="prev"><small>Anterior</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}<a class="mid" href="${studyCrumb(s)[1] || "#/mais"}"><small>Módulo</small><span>${esc(studyCrumb(s)[0])}</span></a>${next ? `<a class="next" href="#/estudos/${next.id}" rel="next"><small>Próximo</small><span>${esc(next.title)}</span></a>` : "<span></span>"}</nav>`
  };
};
V.studyIndex = g => {
  const list = (DATA.studies || []).filter(s => !STUDY_MOVED[s.id] && (g === "vida" ? s.group === "vida" : ["conhecimento", "estudar"].includes(s.group)));
  const vida = g === "vida";
  const extra = vida ? [["#/armadura-de-deus", "shield", "Armadura de Deus", "As seis peças de Efésios 6, cada uma com o texto, o contexto e a ligação com Jesus.", "Tela especial"], ["#/mandamentos", "tablets", "Os Dez Mandamentos e a Lei de Cristo", "As dez palavras do Sinai e o que Jesus ensinou sobre a Lei.", "Tela especial"]]
    : [["#/glossario", "glossary", "Glossário", "Palavras, costumes e lugares explicados.", "Consulta"], ["#/temas", "tag", "Temas Bíblicos", "Os grandes assuntos de Gênesis ao Apocalipse.", "Consulta"]];
  const xcard = ([h, ic, t, d, m]) => `<a class="ucard glass scard feature" href="${h}" data-c="${vida ? "tela" : "consulta"}" data-q="${esc(fold(t + " " + d))}"><span class="hp-ic">${icon(ic)}</span><strong>${esc(t)}</strong><span>${esc(d)}</span><small class="uc-meta">${m}</small></a>`;
  const meta = vida
    ? ["Vida com Deus", "Estudos práticos para seguir Jesus no dia a dia: oração, caráter, luta espiritual, provações e sabedoria."]
    : ["Conhecimento Bíblico", "Profetas, alianças, perguntas difíceis, nomes de Deus, o Espírito Santo, anjos e símbolos: o que a Bíblia diz, com contexto."];
  const opts = vida ? [["tela", "Telas especiais"], ["vida", "Estudos"]] : [["estudar", "Grandes assuntos"], ["conhecimento", "Conhecimento"], ["consulta", "Consulta rápida"]];
  return {
    title: meta[0], crumbs: [["Início", "#/"], [meta[0]]],
    html: `<header class="page-head"><p class="eyebrow">${list.length + extra.length} conteúdos</p><h1 tabindex="-1">${esc(meta[0])}</h1><p class="lede">${esc(meta[1])}</p></header>
      ${filterBar(".scard", "conteúdo", "conteúdos", fSelect("c", "Tipo", opts) + fSearch("Buscar estudo ou assunto"))}
      <div class="study-grid">${(vida ? extra.map(xcard).join("") + list.map(studyCard).join("") : list.map(studyCard).join("") + extra.map(xcard).join(""))}</div>`
  };
};
/* Armadura de Deus (Ef 6:10-18): seis peças, cada uma com o texto da NVI, contexto e ligação com Jesus */
const refChips = refs => (refs || []).length ? `<p class="chips">${refs.map(refHTML).join(" ")}</p>` : "";
const versesGrid = refs => `<div class="kv-grid">${refs.map(r => `<article class="kv">${refHTML(r)}${passagePreview(r, 3)}</article>`).join("")}</div>`;
V.armor = () => {
  const A = DATA.armor; if (!A) return V.notFound();
  const P = A.pieces, pt = passageText(A.passage, { limit: 40, firstOnly: 0 });
  const piece = p => { const t = passageText(p.ref, { limit: 4 }); return `<article class="sec armor-piece glass" id="peca-${p.id}" aria-labelledby="h-${p.id}" data-q="${esc(fold(p.name + " " + p.ref + " " + plain([p.soldier, p.meaning, p.jesus, p.daily].join(" ")) + " " + p.verses.join(" ")))}">
      <header class="ap-head"><span class="ap-n">${p.n}</span><span class="ap-ic">${icon(p.icon || "shield")}</span><div><h2 id="h-${p.id}">${esc(p.name)}</h2><p class="ap-ref">${refHTML(p.ref)}</p></div></header>
      <blockquote class="ap-text">${t.html}</blockquote>
      <div class="ap-grid"><section><h3>${icon("shield")}Para o soldado</h3><p>${inl(p.soldier)}</p></section><section><h3>${icon("scroll")}O que Paulo ensina</h3><p>${inl(p.meaning)}</p></section><section class="ap-jesus"><h3>${icon("cross")}Em Jesus</h3><p>${inl(p.jesus)}</p></section></div>
      ${(p.roots || []).length ? `<p class="ap-roots"><span>Raízes no Antigo Testamento</span>${p.roots.map(refHTML).join(" ")}</p>` : ""}
      <details class="ap-more"><summary>${icon("book")}Versículos ligados a esta peça <small>${p.verses.length}</small></summary>${versesGrid(p.verses)}</details>
      <p class="ap-daily">${icon("heart")}<span><strong>No dia a dia:</strong> ${inl(p.daily)}</span></p></article>`; };
  return {
    title: "Armadura de Deus", crumbs: [["Início", "#/"], ["Vida com Deus", "#/vida-com-deus"], ["Armadura de Deus"]],
    toc: [{ id: "texto", label: "O texto" }, { id: "contexto", label: "Contexto" }, ...P.map(p => ({ id: "peca-" + p.id, label: `${p.n}. ${p.name}` })), { id: "oracao", label: "Vestida em oração" }],
    html: `<header class="page-head armor-head"><p class="eyebrow">Vida com Deus · Efésios 6</p><h1 tabindex="-1">Armadura de Deus</h1><p class="lede">${inl(A.lead)}</p></header>
      <nav class="armor-strip" aria-label="As seis peças">${P.map(p => `<a href="#/armadura-de-deus?s=peca-${p.id}" data-sec="peca-${p.id}"><span class="as-ic">${icon(p.icon || "shield")}</span><strong>${esc(p.name)}</strong><small>${esc(p.ref)}</small></a>`).join("")}</nav>
      <section class="sec glass armor-passage" id="texto" aria-labelledby="h-texto"><p class="eyebrow" id="h-texto">${refHTML(A.passage)} · NVI</p><p class="ptext">${pt.html}</p></section>
      <section class="sec study" id="contexto" aria-labelledby="h-contexto"><h2 id="h-contexto">Contexto</h2>${A.context.map(taleParagraph).join("")}</section>
      ${filterBar(".armor-piece", "peça", "peças", fSearch("Buscar peça, versículo ou palavra"))}
      <div class="armor-list">${P.map(piece).join("")}</div>
      <section class="sec armor-pray glass" id="oracao" aria-labelledby="h-oracao"><h2 id="h-oracao">${icon("pray")}Vestida em oração</h2><p class="ap-ref">${refHTML(A.pray.ref)}</p><p>${inl(A.pray.text)}</p></section>
      <p class="armor-also"><a class="chip" href="#/estudos/fruto-do-espirito">${icon("seed")}Fruto do Espírito</a><a class="chip" href="#/estudos/provacoes-e-tentacoes">${icon("alert")}Provações e Tentações</a><a class="chip" href="#/mandamentos">${icon("tablets")}Os Dez Mandamentos</a></p>`
  };
};
/* Os Dez Mandamentos e o que Jesus ensinou sobre a Lei */
const LAW_TABLE = { deus: ["Amor a Deus", "Mandamentos 1 a 4"], proximo: ["Amor ao próximo", "Mandamentos 5 a 10"] };
V.law = () => {
  const L = DATA.law; if (!L) return V.notFound();
  const C = L.commandments, groups = [...new Set(L.teachings.map(t => t.group))];
  const cmd = c => { const t = passageText(c.ex, { limit: 6, firstOnly: 0 }); return `<article class="lw-item lw-cmd glass" id="m-${c.n}" data-c="${c.table}" data-q="${esc(fold(c.n + " " + c.title + " " + c.ex + " " + c.dt + " " + plain(c.meaning + " " + c.jesus) + " " + t.text))}">
      <div class="lw-a"><header><span class="lw-n">${c.n}</span><h3>${esc(c.title)}</h3></header>
      <blockquote class="lw-text">${t.html}</blockquote>
      <p class="lw-refs">${refHTML(c.ex)}${refHTML(c.dt)}</p></div>
      <div class="lw-b"><p>${inl(c.meaning)}</p></div>
      <div class="lw-jesus"><p class="eyebrow">${icon("cross")}Jesus e este mandamento</p><p>${inl(c.jesus)}</p>${refChips(c.nt)}</div></article>`; };
  const teach = x => { const t = passageText(x.ref, { limit: 4 }); return `<article class="lw-item lw-teach glass" data-c="jesus" data-q="${esc(fold(x.title + " " + x.ref + " " + x.group + " " + plain(x.text) + " " + t.text))}">
      <div class="lw-a"><p class="pref">${refHTML(x.ref)}</p><h3>${esc(x.title)}</h3><blockquote class="lw-text">${t.html}</blockquote></div><div class="lw-b"><p>${inl(x.text)}</p>${refChips(x.related)}</div></article>`; };
  const gt = passageText(L.greatest.ref, { limit: 6 });
  return {
    title: "Os Dez Mandamentos", crumbs: [["Início", "#/"], ["Vida com Deus", "#/vida-com-deus"], ["Os Dez Mandamentos"]],
    toc: [{ id: "contexto", label: "No monte Sinai" }, { id: "t-deus", label: "Amor a Deus (1–4)" }, { id: "t-proximo", label: "Amor ao próximo (5–10)" }, { id: "maior", label: "O maior mandamento" }, { id: "jesus-lei", label: "O que Jesus ensinou" }],
    html: `<header class="page-head law-head"><p class="eyebrow">Vida com Deus · Êxodo 20 e Deuteronômio 5</p><h1 tabindex="-1">Os Dez Mandamentos e a Lei de Cristo</h1><p class="lede">${inl(L.lead)}</p></header>
      <nav class="law-strip" aria-label="Os dez mandamentos">${C.map(c => `<a href="#/mandamentos?s=m-${c.n}" class="${c.table}"><span>${c.n}</span>${esc(c.title)}</a>`).join("")}</nav>
      <section class="sec study" id="contexto" aria-labelledby="h-contexto"><h2 id="h-contexto">No monte Sinai</h2>${L.context.map(taleParagraph).join("")}</section>
      ${filterBar(".lw-item", "item", "itens", fSeg("c", "Parte", [["all", "Tudo"], ["deus", "A Deus"], ["proximo", "Ao próximo"], ["jesus", "Jesus"]]) + fSearch("Buscar mandamento, ensino ou versículo"))}
      ${["deus", "proximo"].map(k => `<section class="sec lw-sec" id="t-${k}" data-group aria-labelledby="h-t-${k}"><h2 id="h-t-${k}" class="cat-title">${LAW_TABLE[k][0]} <span>${LAW_TABLE[k][1]}</span></h2><div class="lw-grid">${C.filter(c => c.table === k).map(cmd).join("")}</div></section>`).join("")}
      <section class="sec lw-great glass" id="maior" aria-labelledby="h-maior"><p class="eyebrow">${refHTML(L.greatest.ref)} · NVI</p><h2 id="h-maior">O maior mandamento</h2><blockquote class="lw-text big">${gt.html}</blockquote><p>${inl(L.greatest.text)}</p><p class="ap-roots"><span>Na Lei de Moisés</span>${L.greatest.roots.map(refHTML).join(" ")}</p></section>
      <section class="sec" id="jesus-lei" aria-labelledby="h-jesus-lei"><h2 id="h-jesus-lei">O que Jesus ensinou sobre a Lei</h2>
      ${groups.map(g => `<div class="lw-sec" data-group><h3 class="cat-title">${esc(g)} <span>${L.teachings.filter(t => t.group === g).length}</span></h3><div class="lw-grid">${L.teachings.filter(t => t.group === g).map(teach).join("")}</div></div>`).join("")}</section>
      <p class="armor-also"><a class="chip" href="#/estudos/ensinamentos-de-jesus">${icon("book")}Ensinamentos de Jesus</a><a class="chip" href="#/estudos/aliancas-de-deus">${icon("link")}Alianças de Deus</a><a class="chip" href="#/armadura-de-deus">${icon("shield")}Armadura de Deus</a></p>`
  };
};
/* Histórias que Transformam: 30 histórias em quatro momentos — a pergunta, a história, o mundo daquela época e o significado */
const STORIES = () => [...(DATA.stories || [])].sort((a, b) => a.n - b.n);
const themeKey = t => fold(t).replace(/\W+/g, "-");
V.stories = () => {
  const L = STORIES(); if (!L.length) return V.notFound();
  const themes = [...new Set(L.flatMap(x => x.themes || []))].sort((a, b) => a.localeCompare(b, "pt"));
  const card = x => `<a class="hs-card glass" href="#/historias/${x.id}" data-t="${x.testament}" data-k="${(x.themes || []).map(themeKey).join(" ")}" data-q="${esc(fold(x.title + " " + x.tagline + " " + x.question + " " + x.ref + " " + (x.themes || []).join(" ") + " " + plain(x.story.join(" "))))}">
      <span class="hs-top"><span class="hs-n">${x.n}</span><span><strong>${esc(x.title)}</strong><br><span class="hs-tag">${esc(x.tagline)}</span></span></span>
      <p class="hs-q">${esc(x.question)}</p>
      <span class="hs-meta"><i>${esc(x.ref)}</i>${(x.themes || []).map(t => `<i>${esc(t)}</i>`).join("")}</span></a>`;
  return {
    title: "Histórias que Transformam", crumbs: [["Início", "#/"], ["Histórias que Transformam"]],
    toc: [{ id: "hs-at", label: "Antigo Testamento" }, { id: "hs-nt", label: "Novo Testamento" }],
    html: `<header class="page-head"><p class="eyebrow">Ler a Bíblia · ${L.length} histórias</p><h1 tabindex="-1">Histórias que Transformam</h1>
      <p class="lede">As histórias mais marcantes da Bíblia, de Adão e Eva à conversão de Paulo. Cada uma começa com uma pergunta e segue em três passos: a história com os versículos, o mundo daquela época e o significado do texto.</p></header>
      ${filterBar(".hs-card", "história", "histórias", fSeg("t", "Testamento", TEST_OPTS) + fSelect("k", "Tema", themes.map(t => [themeKey(t), t])) + fSearch("Buscar história, pessoa ou tema"))}
      ${["at", "nt"].map(t => `<section class="sec" id="hs-${t}" data-group aria-labelledby="h-hs-${t}"><h2 id="h-hs-${t}" class="cat-title">${TEST[t]} <span>${L.filter(x => x.testament === t).length} histórias</span></h2><div class="hs-grid">${L.filter(x => x.testament === t).map(card).join("")}</div></section>`).join("")}`
  };
};
V.storyItem = x => {
  const L = STORIES(), i = L.indexOf(x), prev = L[i - 1], next = L[i + 1], P = PERSON();
  const r = parseRef(x.ref), kt = passageText(x.key, { limit: 4 });
  const people = (x.people || []).filter(id => P[id]);
  const parts = [["historia", "A história", `${kt.html ? `<blockquote class="hs-key">${kt.html}<cite>${esc(refLabel(kt.r))} · NVI</cite></blockquote>` : ""}${x.story.map(taleParagraph).join("")}
      <p class="hs-read">${refHTML(x.ref)}${r && r.ch ? `<a class="btn sm primary" href="#/biblia/${r.book.id}/${r.ch}">${icon("book")}Ler na Bíblia</a>` : ""}</p>`],
    ["mundo", "O mundo daquela época", x.world.map(taleParagraph).join("")],
    ["significado", "O significado", `${x.meaning.map(taleParagraph).join("")}${x.jesus ? `<div class="hs-jesus"><p class="eyebrow">${icon("cross")}Aponta para Jesus</p><p>${inl(x.jesus)}</p></div>` : ""}
      ${(x.related || []).length ? `<h3>Para ler também</h3>${versesGrid(x.related)}` : ""}
      ${people.length ? `<h3>Personagens</h3><p class="chips">${people.map(id => `<a class="chip" href="#/personagens/${id}">${icon("users")}${esc(P[id].name)}</a>`).join("")}</p>` : ""}`]];
  return {
    title: x.title, crumbs: [["Início", "#/"], ["Histórias que Transformam", "#/historias"], [x.title]],
    toc: [{ id: "pergunta", label: "A pergunta" }, ...parts.map(([id, l], k) => ({ id, label: `${k + 1}. ${l}` }))],
    html: `<header class="page-head hs-head sec" id="pergunta"><p class="eyebrow">Histórias que Transformam · ${x.n} de ${L.length} · ${TEST[x.testament]}</p><h1 tabindex="-1">${esc(x.title)}</h1><p class="lede">${esc(x.tagline)}</p>
      <p class="hs-question"><small>A pergunta</small>${esc(x.question)}</p>
      <nav class="hs-steps" aria-label="Passos da história">${parts.map(([id, l], k) => `<a href="#/historias/${x.id}?s=${id}" data-sec="${id}"><span>${k + 1}</span>${l}</a>`).join("")}</nav></header>
      ${parts.map(([id, l, h], k) => `<section class="sec hs-part glass" id="${id}" aria-labelledby="h-${id}"><h2 id="h-${id}"><span class="hs-sn">${k + 1}</span>${l}</h2>${h}</section>`).join("")}
      <nav class="pager" aria-label="Outras histórias">${prev ? `<a class="prev" href="#/historias/${prev.id}" rel="prev"><small>Anterior</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}<a class="mid" href="#/historias"><small>Índice</small><span>Histórias</span></a>${next ? `<a class="next" href="#/historias/${next.id}" rel="next"><small>Próxima</small><span>${esc(next.title)}</span></a>` : "<span></span>"}</nav>`
  };
};
V.story = () => {
  const all = storyList();
  return {
    title: "História de Jesus", crumbs: [["Início", "#/"], ["História de Jesus"]], story: true,
    legend: { title: "Profecias cumpridas", html: legendHTML("Cada selo de profecia indica como o Novo Testamento usa o texto antigo:", Object.values(STORY_KIND).map(([t, d]) => [`<strong>${t}</strong>`, esc(d)])) },
    toc: [{ id: "inicio", label: "Início" }, ...all.map(c => ({ id: "cap-" + c.id, label: `${c.n}. ${c.title}` }))],
    html: `      <section class="st-cover" id="inicio">
        <header class="page-head"><p class="eyebrow">Conhecer Jesus</p><h1 tabindex="-1">História de Jesus</h1>
        <p class="lede">Da eternidade à promessa de volta: a vida de Jesus contada em ${all.length} capítulos, com os quatro Evangelhos lado a lado, as profecias cumpridas e os lugares no mapa. Prefere uma leitura corrida? Use a aba “Como livro”.</p>${storyTabs("telas")}</header>
        ${all.length ? `<ol class="st-index">${all.map(c => `<li><a href="#/historia-de-jesus?s=cap-${c.id}" data-sec="cap-${c.id}"><span class="st-in">${c.n}</span><span><strong>${esc(c.title)}</strong><small>${esc(c.subtitle)}</small></span></a></li>`).join("")}</ol>
        <p><a class="btn primary" href="#/historia-de-jesus?s=cap-${all[0].id}" data-sec="cap-${all[0].id}">${icon("book")}Começar a leitura</a></p>` : notice("<p>Os capítulos ainda estão sendo preparados.</p>", "alert")}
      </section>${all.map((c, i) => storyChapter(c, i, all)).join("")}`
  };
};
let STORY_OBS = null;
function storyFill(el) {
  if (el.dataset.done) return;
  const c = storyList()[+el.dataset.i]; if (!c) return;
  const above = el.getBoundingClientRect().top < 0, before = el.offsetHeight;
  el.innerHTML = storyBody(c); el.dataset.done = "1"; el.style.minHeight = ""; el.removeAttribute("aria-busy");
  /* sem "scroll anchoring" no Safari: compensa o crescimento de conteúdo acima da tela */
  if (above) window.scrollBy(0, el.offsetHeight - before);
}
function storyEmpty(el) {
  if (!el.dataset.done) return;
  const above = el.getBoundingClientRect().top < 0, h = el.offsetHeight;
  el.style.minHeight = h + "px"; el.innerHTML = ""; delete el.dataset.done; el.setAttribute("aria-busy", "true");
  if (above) window.scrollBy(0, el.offsetHeight - h);
}
function storyLazy() {
  if (STORY_OBS) { STORY_OBS.forEach(o => o.disconnect()); STORY_OBS = null; }
  const bodies = $$(".st-body"); if (!bodies.length) return;
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) storyFill(e.target); }), { rootMargin: "900px 0px 900px 0px" });
  const far = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) storyEmpty(e.target); }), { rootMargin: "4000px 0px 4000px 0px" });
  bodies.forEach(b => { near.observe(b); far.observe(b); });
  STORY_OBS = [near, far];
}
/* barra de progresso da leitura (apenas visual, não é salva) */
function storyProgress() {
  const bar = $("#stBar"); if (!bar) return;
  const h = document.documentElement, max = h.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + "%";
  bar.parentNode.classList.toggle("off", max < innerHeight * .5 || document.documentElement.classList.contains("map-full"));
}
window.addEventListener("scroll", storyProgress, { passive: true });


/* =====================================================================
   ATLAS — JORNADAS COM MAPA REAL (Leaflet, carregado só nesta tela)
   ===================================================================== */
const JRN = Object.fromEntries((DATA.journeys || []).map(j => [j.id, j]));
const JZOOM = { abraao: 6, exodo: 7, davi: 10, exilio: 6, jesus: 10, paulo1: 7, paulo2: 6, paulo3: 6, roma: 6, igrejas: 8 };
let LEAF = null, LMAP = null;
const JV = { j: null, k: 0, layers: null };
function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (LEAF) return LEAF;
  LEAF = new Promise((ok, fail) => {
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css);
    const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    s.onload = () => ok(window.L); s.onerror = () => { LEAF = null; fail(new Error("leaflet")); };
    document.head.appendChild(s);
  });
  return LEAF;
}
/* mapa de relevo sem nomes modernos (claro) ou base escura sem rótulos */
function mapTiles(L) {
  const esri = s => `https://server.arcgisonline.com/ArcGIS/rest/services/${s}/MapServer/tile/{z}/{y}/{x}`;
  if (document.documentElement.dataset.theme !== "dark")
    return L.tileLayer(esri("World_Terrain_Base"), { maxZoom: 12, maxNativeZoom: 13, attribution: "Relevo © Esri — USGS, Esri, TANA, DeLorme, NPS" });
  return L.layerGroup([
    L.tileLayer(esri("Canvas/World_Dark_Gray_Base"), { maxZoom: 12, attribution: "© Esri, HERE, Garmin, OpenStreetMap" }),
    L.tileLayer(esri("Elevation/World_Hillshade_Dark"), { maxZoom: 12, opacity: .55 })
  ]);
}
function destroyMap() { if (LMAP) { LMAP.remove(); LMAP = null; } JV.layers = null; }
function makeMap(el, L) {
  destroyMap();
  LMAP = L.map(el, { zoomControl: false, minZoom: 3, maxZoom: 12, worldCopyJump: false });
  L.control.zoom({ position: "topright", zoomInTitle: "Aproximar", zoomOutTitle: "Afastar" }).addTo(LMAP);
  LMAP.attributionControl.setPrefix(false);
  LMAP._tiles = mapTiles(L).addTo(LMAP);
  return LMAP;
}
function mapThemeRefresh() { if (LMAP && window.L) { LMAP.removeLayer(LMAP._tiles); LMAP._tiles = mapTiles(window.L).addTo(LMAP); jvStyle(); } }
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const llOf = p => [p.lat, p.lon];
const still = () => document.documentElement.dataset.still || matchMedia("(prefers-reduced-motion: reduce)").matches;
function mapFail(el) { el.innerHTML = `<div class="map-fail">${icon("map")}<p><strong>Não foi possível carregar o mapa.</strong> Verifique a conexão com a internet. As etapas continuam disponíveis no painel.</p></div>`; }

/* miniatura do trajeto para os cartões */
function jMini(j) {
  const pts = j.steps.map(s => ATL.place[s[0]]).filter(Boolean);
  const lons = pts.map(p => p.lon), lats = pts.map(p => p.lat);
  const x0 = Math.min(...lons), x1 = Math.max(...lons), y0 = Math.min(...lats), y1 = Math.max(...lats);
  const w = Math.max(x1 - x0, .01), h = Math.max(y1 - y0, .01), s = Math.min(104 / w, 56 / h);
  const P = p => [8 + (p.lon - x0) * s + (104 - w * s) / 2, 8 + (y1 - p.lat) * s + (56 - h * s) / 2].map(n => n.toFixed(1));
  const xy = pts.map(P);
  return `<svg class="jmini" viewBox="0 0 120 72" aria-hidden="true"><polyline points="${xy.map(a => a.join(",")).join(" ")}"/>${xy.map((a, i) => `<circle cx="${a[0]}" cy="${a[1]}" r="${i === 0 || i === xy.length - 1 ? 3.2 : 2}" class="${i === 0 ? "s" : i === xy.length - 1 ? "e" : ""}"/>`).join("")}</svg>`;
}

V.atlas = sel => {
  if (sel) return V.atlasExplore(sel);
  const card = j => `<a class="jcard glass" href="#/atlas/${j.id}" data-t="${j.testament}" data-q="${esc(fold(j.title + " " + j.subtitle + " " + j.period + " " + j.steps.map(x => x.join(" ")).join(" ")))}">${jMini(j)}<div class="jc-body"><p class="eyebrow">${esc(j.period)}</p><h3>${esc(j.title)}</h3><p>${esc(j.subtitle)}</p><span class="jc-steps">${j.steps.length} etapas ${icon("right")}</span></div></a>`;
  const group = t => `<section class="jgroup" data-group><h2 class="cat-title">${TEST[t]} <span>${DATA.journeys.filter(j => j.testament === t).length} jornadas</span></h2><div class="jgrid">${DATA.journeys.filter(j => j.testament === t).map(card).join("")}</div></section>`;
  return {
    title: "Atlas Bíblico", crumbs: [["Início", "#/"], ["Atlas Bíblico"]],
    html: `<header class="page-head"><p class="eyebrow">Atlas Bíblico</p><h1 tabindex="-1">Jornadas pela Bíblia</h1>
      <p class="lede">Escolha uma jornada e percorra, etapa por etapa, os lugares onde a história aconteceu. O mapa acompanha cada passo e cada etapa leva ao texto bíblico.</p></header>
      ${filterBar(".jcard", "jornada", "jornadas", fSeg("t", "Testamento", TEST_OPTS) + fSearch("Buscar jornada, lugar ou pessoa"))}
      ${group("nt")}${group("at")}
      <a class="jexplore glass" href="#/atlas/explorar">${icon("map")}<div><strong>Explorar o mapa livre</strong><span>Todos os ${ATL.events.length} acontecimentos, lugar por lugar.</span></div>${icon("right")}</a>`
  };
};

V.journey = (j, k) => {
  k = Math.max(0, Math.min(k || 0, j.steps.length));
  return {
    title: j.title, crumbs: null, full: true,
    html: `<div class="jv${jvNoMap() ? " nomap" : ""}"><div class="jv-map" id="jvMap" role="region" aria-label="Mapa da jornada ${esc(j.title)}"><div class="map-loading">Carregando mapa…</div></div>
      <section class="jv-panel glass" id="jvPanel" aria-live="polite"></section></div>`,
    after: () => journeyInit(j, k)
  };
};

function journeyInit(j, k) {
  JV.j = j; JV.k = k;
  jvPanel();
  loadLeaflet().then(L => {
    const el = $("#jvMap"); if (!el || JV.j !== j) return;
    el.innerHTML = "";
    const map = makeMap(el, L);
    const pts = j.steps.map(s => ATL.place[s[0]]);
    map.fitBounds(L.latLngBounds(pts.map(llOf)).pad(.25)); /* o mapa precisa de posição antes dos marcadores */
    /* um marcador por lugar, com os números das etapas que passam por ele */
    const byPlace = new Map();
    pts.forEach((p, i) => { if (!byPlace.has(p.id)) byPlace.set(p.id, { p, nums: [] }); byPlace.get(p.id).nums.push(i + 1); });
    const markers = [...byPlace.values()].map(({ p, nums }) => {
      const m = L.marker(llOf(p), { icon: L.divIcon({ className: "jm", html: `<span>${nums[0]}${nums.length > 1 ? "<i>+</i>" : ""}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] }), title: `${p.name} — etapa${nums.length > 1 ? "s" : ""} ${nums.join(", ")}`, keyboard: true, riseOnHover: true }).addTo(map);
      m.on("click", () => { const next = nums.find(n => n > JV.k) || nums[0]; jvGo(next); });
      return { m, nums };
    });
    const path = pts.map(llOf).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1]);
    const full = L.polyline(pts.map(llOf), { weight: 2, dashArray: "5 8", opacity: .3, interactive: false }).addTo(map);
    const done = L.polyline([], { weight: 4, opacity: .95, interactive: false }).addTo(map);
    JV.layers = { markers, full, done, bounds: L.latLngBounds(path).pad(.25) };
    jvStyle();
    jvGo(JV.k, false, true);
  }).catch(() => { const el = $("#jvMap"); if (el) mapFail(el); });
}
function jvStyle() {
  if (!JV.layers) return;
  JV.layers.full.setStyle({ color: cssVar("--gold") || "#A8843C" });
  JV.layers.done.setStyle({ color: cssVar("--primary") || "#1E4A3A" });
}
function jvNoMap() { try { return localStorage.getItem("jvMode") === "text"; } catch { return false; } }
function jvSetMode(m) {
  try { localStorage.setItem("jvMode", m); } catch {}
  $(".jv")?.classList.toggle("nomap", m === "text");
  jvPanel();
  if (m !== "text" && LMAP) setTimeout(() => { LMAP.invalidateSize(); jvGo(JV.k, false); }, 30);
}
/* painel da etapa: k = 0 é a apresentação da jornada */
function jvPanel() {
  const j = JV.j, k = JV.k, n = j.steps.length, panel = $("#jvPanel"); if (!panel) return;
  const nm = jvNoMap();
  const head = `<div class="jp-top"><a class="jp-back" href="#/atlas">${icon("left")}Jornadas</a><span class="jp-tag">${j.testament === "at" ? "Antigo Testamento" : "Novo Testamento"}</span></div><div class="jp-mode" role="group" aria-label="Modo de visualização"><button type="button" data-jmode="map" aria-pressed="${!nm}">${icon("map")}Com mapa</button><button type="button" data-jmode="text" aria-pressed="${nm}">${icon("list")}Sem mapa</button></div>`;
  const list = `<details class="jp-list" ${k === 0 ? "open" : ""}><summary>Todas as etapas (${n})</summary><ol>${j.steps.map((s, i) => `<li><button type="button" data-jstep="${i + 1}" ${i + 1 === k ? 'aria-current="true"' : ""}><span class="n">${i + 1}</span><span><strong>${esc(s[1])}</strong><small>${esc(ATL.place[s[0]].name)} · ${esc(s[2])}</small></span></button></li>`).join("")}</ol></details>`;
  if (!k) {
    panel.innerHTML = head + `<p class="eyebrow">${esc(j.period)}</p><h1 tabindex="-1">${esc(j.title)}</h1><p class="jp-sub">${esc(j.subtitle)}</p><p>${inl(j.intro)}</p>
      <button type="button" class="btn primary jp-start" data-jstep="1">${icon("right")}Começar a jornada</button>${list}
      ${j.books?.length ? `<p class="jp-books small muted">Livros: ${j.books.map(b => `<a href="#/livro/${b}">${esc(BOOK[b].name)}</a>`).join(", ")}</p>` : ""}`;
    return;
  }
  const s = j.steps[k - 1], p = ATL.place[s[0]], r = parseRef(s[2]);
  panel.innerHTML = head + `<div class="jp-progress" role="progressbar" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${k}" aria-label="Etapa ${k} de ${n}"><i style="width:${(k / n * 100).toFixed(1)}%"></i></div>
    <p class="eyebrow">${esc(j.title)} · Etapa ${k} de ${n}</p><h1 tabindex="-1">${esc(s[1])}</h1>
    <p class="jp-place">${icon("map")}${esc(p.name)}${p.note ? ` <span class="small muted">— ${esc(p.note)}</span>` : ""}</p>
    <p>${inl(s[3])}</p>${passagePreview(s[2], nm ? 10 : 3)}
    <a class="btn jp-read" href="${refUrl(r)}">${icon("book")}Ler ${esc(refLabel(r))}</a>
    <div class="jp-nav"><button type="button" class="btn" data-jstep="${k - 1}">${icon("left")}${k === 1 ? "Início" : "Anterior"}</button>
    ${k < n ? `<button type="button" class="btn primary" data-jstep="${k + 1}">Próxima${icon("right")}</button>` : `<a class="btn primary" href="#/atlas">Outras jornadas${icon("right")}</a>`}</div>${list}`;
}
function jvGo(k, focus = true, first = false) {
  const j = JV.j; if (!j) return;
  k = Math.max(0, Math.min(k, j.steps.length));
  JV.k = k;
  jvPanel();
  setUrl(`#/atlas/${j.id}${k ? `?etapa=${k}` : ""}`);
  if (focus) { const h = $("#jvPanel h1"); h && h.focus({ preventScroll: true }); $("#jvPanel").scrollTop = 0; }
  if (!JV.layers || !LMAP) return;
  const { markers, done, bounds } = JV.layers;
  markers.forEach(({ m, nums }) => {
    const el = m.getElement(); if (!el) return;
    el.classList.toggle("cur", nums.includes(k));
    el.classList.toggle("done", !nums.includes(k) && nums.some(x => x < k));
    if (nums.includes(k)) { m.setZIndexOffset(1000); el.querySelector("span").firstChild.textContent = k; } else { m.setZIndexOffset(0); el.querySelector("span").firstChild.textContent = nums.find(x => x > k) || nums[0]; }
  });
  done.setLatLngs(j.steps.slice(0, k).map(s => llOf(ATL.place[s[0]])));
  const anim = !still() && !first;
  /* em telas largas o painel cobre a esquerda; no celular, a parte de baixo */
  const wide = matchMedia("(min-width:768px)").matches;
  const pad = wide ? { paddingTopLeft: [420, 20], paddingBottomRight: [20, 20] } : { paddingTopLeft: [20, 20], paddingBottomRight: [20, Math.round(innerHeight * .45)] };
  if (!k) { LMAP.fitBounds(bounds, { ...pad, animate: anim }); return; }
  const p = ATL.place[j.steps[k - 1][0]], z = Math.max(JZOOM[j.id] || 7, first ? 0 : 0);
  const pt = LMAP.project(llOf(p), z), off = wide ? [-200, 0] : [0, Math.round(innerHeight * .22)];
  const target = LMAP.unproject(pt.add(off), z);
  if (anim) LMAP.flyTo(target, z, { duration: .9 }); else LMAP.setView(target, z);
}

/* mapa livre: todos os acontecimentos por lugar */
V.atlasExplore = sel => ({
  title: "Explorar o mapa", crumbs: null, full: true,
  html: `<div class="jv"><div class="jv-map" id="jvMap" role="region" aria-label="Mapa dos acontecimentos bíblicos"><div class="map-loading">Carregando mapa…</div></div>
    <section class="jv-panel glass" id="jvPanel" aria-live="polite"></section></div>`,
  after: () => exploreInit(sel, parseHash().q.get("p"))
});
const EX = { t: "all", place: null, sel: null, markers: null };
function exploreList() {
  const panel = $("#jvPanel"); if (!panel) return;
  const head = `<div class="jp-top"><a class="jp-back" href="#/atlas">${icon("left")}Jornadas</a><span class="jp-tag">Mapa livre</span></div>`;
  const evs = ATL.events.filter(e => EX.t === "all" || e.period.testament === EX.t);
  if (!EX.place) {
    panel.innerHTML = head + `<h1 tabindex="-1">Explorar o mapa</h1><p class="jp-sub">${evs.length} acontecimentos. Toque em um ponto do mapa ou escolha abaixo.</p>
      ${seg("ex-t", [["all", "Todos"], ["at", "Antigo"], ["nt", "Novo"]], EX.t, "Testamento")}
      <ol class="ex-list">${evs.map(e => `<li><button type="button" data-exev="${e.id}"><strong>${esc(e.title)}</strong><small>${esc(e.place.name)} · ${esc(e.ref)}</small></button></li>`).join("")}</ol>`;
    placeAll(panel);
    return;
  }
  const p = ATL.place[EX.place], here = evs.filter(e => e.place === p);
  const routes = DATA.journeys.filter(j => j.steps.some(s => s[0] === p.id));
  panel.innerHTML = head + `<button type="button" class="jp-back plain" data-exback>${icon("left")}Todos os acontecimentos</button>
    <p class="eyebrow">${here.length} ${here.length === 1 ? "acontecimento" : "acontecimentos"}</p><h1 tabindex="-1">${esc(p.name)}</h1>${p.note ? `<p class="small muted">${esc(p.note)}</p>` : ""}
    ${here.map(e => { const r = parseRef(e.ref); return `<article class="ex-ev${e.id === EX.sel ? " on" : ""}" id="ex-${e.id}"><p class="eyebrow">${esc(e.period.name)} · ${esc(e.date)}</p><h2>${esc(e.title)}</h2><p>${inl(e.text)}</p>${e.id === EX.sel ? passagePreview(e.ref, 3) : ""}<a class="btn sm" href="${refUrl(r)}">${icon("book")}Ler ${esc(refLabel(r))}</a></article>`; }).join("")}
    ${routes.length ? `<h3 class="ex-h">Jornadas que passam por aqui</h3><p class="chips">${routes.map(j => `<a class="chip" href="#/atlas/${j.id}?etapa=${j.steps.findIndex(s => s[0] === p.id) + 1}">${esc(j.title)}</a>`).join("")}</p>` : ""}`;
  const on = $("#ex-" + EX.sel); if (on) on.scrollIntoView({ block: "nearest" }); else panel.scrollTop = 0;
}
function exploreInit(sel, pid) {
  EX.place = null; EX.sel = null; EX.t = "all";
  if (sel && ATL.ev[sel]) { EX.sel = sel; EX.place = ATL.ev[sel].place.id; }
  else if (pid && ATL.place[pid]) EX.place = pid;
  exploreList();
  loadLeaflet().then(L => {
    const el = $("#jvMap"); if (!el) return;
    el.innerHTML = "";
    const map = makeMap(el, L);
    EX.markers = [];
    const groups = new Map();
    ATL.events.forEach(e => { if (!groups.has(e.place.id)) groups.set(e.place.id, []); groups.get(e.place.id).push(e); });
    groups.forEach((evs, pid) => {
      const p = ATL.place[pid];
      const m = L.marker(llOf(p), { icon: L.divIcon({ className: "jm ex", html: `<span>${evs.length}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] }), title: `${p.name}: ${evs.length}`, riseOnHover: true }).addTo(map);
      m.bindTooltip(p.name, { direction: "top", offset: [0, -12] });
      m.on("click", () => exploreSelect(pid));
      EX.markers.push({ m, pid, evs });
    });
    map.fitBounds(L.latLngBounds([...groups.keys()].map(id => llOf(ATL.place[id]))).pad(.1));
    exploreFilter();
    if (EX.place) exploreSelect(EX.place, EX.sel, true);
  }).catch(() => { const el = $("#jvMap"); if (el) mapFail(el); });
}
function exploreFilter() {
  (EX.markers || []).forEach(({ m, evs }) => {
    const n = evs.filter(e => EX.t === "all" || e.period.testament === EX.t).length, el = m.getElement();
    if (el) { el.style.display = n ? "" : "none"; el.querySelector("span").textContent = n; }
  });
}
function exploreSelect(pid, evId, first) {
  EX.place = pid; EX.sel = evId || ATL.events.find(e => e.place.id === pid && (EX.t === "all" || e.period.testament === EX.t))?.id || null;
  (EX.markers || []).forEach(({ m, pid: id }) => m.getElement()?.classList.toggle("cur", id === pid));
  exploreList();
  if (EX.sel) setUrl(`#/atlas/explorar?e=${EX.sel}`);
  if (LMAP) {
    const p = ATL.place[pid], z = Math.max(LMAP.getZoom(), p.tier === 2 ? 8 : 6), wide = matchMedia("(min-width:768px)").matches;
    const target = LMAP.unproject(LMAP.project(llOf(p), z).add(wide ? [-200, 0] : [0, Math.round(innerHeight * .22)]), z);
    if (still() || first) LMAP.setView(target, z); else LMAP.flyTo(target, z, { duration: .8 });
  }
}


/* =====================================================================
   LEITOR AMPLIADO — seções, notas na margem, lugares, foco, áudio,
   fim de capítulo, palavras de Jesus, imagem, paralelos, trilhas
   ===================================================================== */
/* índice por capítulo, montado uma única vez a partir do conteúdo do guia */
let VIDX = null;
function readerIndex() {
  if (VIDX) return VIDX;
  VIDX = new Map();
  const slot = (b, c) => { const k = b.id + ":" + c; if (!VIDX.has(k)) VIDX.set(k, { parts: {}, heads: {}, notes: {}, places: [] }); return VIDX.get(k); };
  const at = (ref, fn) => { const r = parseRef(ref); if (r && r.ch && !r.invalid) fn(r, slot(r.book, r.ch)); };
  const note = (r, s, n) => { const v = r.v || 1; (s.notes[v] ||= []).some(x => x.key === n.key) || s.notes[v].push(n); };
  /* grandes divisões do livro (introduções) */
  Object.entries(DATA.bookIntros).forEach(([id, I]) => (I.structure || []).forEach(st => {
    const m = String(st.range).match(/^(\d+)(?::(\d+))?/); if (!m) return;
    const s = slot(BOOK[id], +m[1]); const v = m[2] ? +m[2] : 1; s.parts[v] ||= st.title;
  }));
  /* episódios: História de Jesus, obras de Jesus, jornadas */
  const head = (ref, title) => at(ref, (r, s) => { s.heads[r.v || 1] ||= title; });
  (DATA.story || []).forEach(c => (c.episodes || []).forEach(e => Object.values(e.refs || {}).forEach(ref => head(ref, e.title))));
  Object.entries(DATA.collections || {}).forEach(([k, list]) => list.forEach(x => {
    head(x.ref, x.title);
    const all = [x.ref, ...(x.parallels || [])];
    if (all.length > 1) all.forEach(ref => at(ref, (r, s) => note(r, s, { key: "par:" + x.id, kind: "par", title: x.title, refs: all, href: collUrl(k, x.id) })));
    at(x.ref, (r, s) => note(r, s, { key: "col:" + x.id, kind: "col", title: `${COLL[k][0]}: ${x.title}`, href: collUrl(k, x.id) }));
  }));
  (DATA.story || []).forEach(c => (c.episodes || []).forEach(e => { const refs = Object.values(e.refs || {}); if (refs.length > 1) refs.forEach(ref => at(ref, (r, s) => note(r, s, { key: "par:" + e.title, kind: "par", title: e.title, refs }))); }));
  /* lugares: atlas e jornadas */
  ATL.events.forEach(e => at(e.ref, (r, s) => { note(r, s, { key: "ev:" + e.id, kind: "place", title: `${e.place.name}: ${e.title}`, href: `#/atlas/explorar?e=${e.id}` }); s.places.some(p => p.name === e.place.name) || s.places.push({ name: e.place.name, href: `#/atlas/explorar?e=${e.id}` }); }));
  (DATA.journeys || []).forEach(j => j.steps.forEach((st, i) => at(st[2], (r, s) => { const p = ATL.place[st[0]]; s.heads[r.v || 1] ||= st[1]; note(r, s, { key: "j:" + j.id + i, kind: "journey", title: `Jornada: ${j.title} — etapa ${i + 1}`, href: `#/atlas/${j.id}?etapa=${i + 1}` }); s.places.some(x => x.name === p.name) || s.places.push({ name: p.name, href: `#/atlas/${j.id}?etapa=${i + 1}` }); })));
  /* orações e glossário */
  (DATA.prayers || []).forEach(p => at(p.ref, (r, s) => note(r, s, { key: "pr:" + p.id, kind: "pray", title: `Oração: ${p.title}`, href: `#/oracoes/${p.id}` })));
  DATA.glossary.forEach(g => (g.refs || []).forEach(ref => at(ref, (r, s) => note(r, s, { key: "g:" + g.id, kind: "term", title: g.term, href: `#/glossario/${g.id}`, sub: plain(g.def).slice(0, 140) + "…" }))));
  return VIDX;
}
const chapterInfo = (b, c) => readerIndex().get(b.id + ":" + c) || { parts: {}, heads: {}, notes: {}, places: [] };
function chapterTitle(b, c) { const s = chapterInfo(b, c); const k = Object.keys(s.heads).map(Number).sort((x, y) => x - y)[0]; const p = Object.keys(s.parts).map(Number).sort((x, y) => x - y)[0]; return (k !== undefined && s.heads[k]) || (p !== undefined && s.parts[p]) || ""; }

/* palavras de Jesus: destaque aproximado nos Evangelhos, por análise das falas introduzidas com o nome de Jesus */
const SPEECH = /(dizendo|disse|diz|respondeu|responde|perguntou|declarou|ordenou|falou|exclamou|clamou|bradou|advertiu|ensinou|dizia|replicou|acrescentou|chamou|explicou|continuou|afirmou|orou|repreendeu|contou|prosseguiu|insistiu|olhou|voltou-se)/;
/* quem falava na última fala do capítulo anterior (um discurso pode continuar no capítulo seguinte) */
const JS_END = new Map();
function jesusCarry(b, c) {
  if (c <= 1) return false;
  const k = b.id + ":" + (c - 1);
  if (!JS_END.has(k)) { jesusSegments(b, chText(b, c - 1) || [], c - 1); }
  return JS_END.get(k) || false;
}
function jesusSegments(b, vs, c) {
  if (!["mateus", "marcos", "lucas", "joao"].includes(b.id)) return null;
  let open = false, jesus = false, tail = "", last = c ? jesusCarry(b, c) : false;
  const out = vs.map(t => {
    const segs = []; let buf = "", inQ = open && jesus;
    for (const ch of t) {
      if (ch === "“" && !open) { segs.push([buf, false]); const narr = (tail + " " + buf).slice(-160); jesus = narr.trim() ? jesusSpeaks(narr) : last; open = true; buf = ch; inQ = jesus; continue; }
      if (ch === "”" && open) { buf += ch; segs.push([buf, inQ]); buf = ""; open = false; last = inQ; inQ = false; tail = ""; continue; }
      buf += ch;
    }
    segs.push([buf, open && inQ]);
    tail = open ? "" : (tail + " " + segs.filter(s => !s[1]).map(s => s[0]).join(" ")).slice(-160);
    return segs.filter(s => s[0]);
  });
  if (c) JS_END.set(b.id + ":" + c, open ? jesus : last);
  return out;
}
/* Jesus como sujeito da fala ("Jesus respondeu", "respondeu Jesus"), e não "disse a Jesus" */
const JS_SUBJ = new RegExp("(?<!\\b(?:a|à|ao|para|de|do|com|em|por|sobre|que|quem)\\s)\\bJesus\\b(?!\\s+amava)(?:,?\\s+[\\wÀ-ú-]+){0,6}?\\s+" + SPEECH.source, "i");
const JS_AFTER = new RegExp(SPEECH.source + "(?:-lhes|-lhe)?\\s+Jesus\\b", "i");
const JS_HE = new RegExp("\\b(?:[Ee]le|[Ee]ntão)\\b[^“”]{0,50}?" + SPEECH.source + "(?!ram|m\\b)", "i");
function jesusSpeaks(narr) {
  const parts = narr.split(/(?<=[.!?])\s+/), last = parts.pop() || "", prev = parts.slice(-1).join(" ");
  if (JS_SUBJ.test(last) || JS_AFTER.test(last)) return true;
  /* "Jesus subiu ao monte… e ele começou a ensiná-los, dizendo:" */
  const both = prev + " " + last;
  return JS_HE.test(last) && (JS_SUBJ.test(both) || /(?<!\b(?:a|à|ao|para|de|do|com|em|por|sobre|que)\s)\bJesus\b/.test(both)) && !/\b(?:eles|elas)\b/i.test(last);
}
const segHTML =segs => segs.map(([s, j]) => j ? `<span class="wj">${verseHTML(s)}</span>` : verseHTML(s)).join("");

const hashStr = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/* trilhas */
const TRAIL = Object.fromEntries((DATA.trails || []).map(t => [t.id, { ...t, chs: t.chapters.map(c => parseRef(c)).filter(Boolean) }]));
function trailPos(t, b, c) { return t.chs.findIndex(r => r.book === b && r.ch === c); }
const trailUrl = (t, i) => { const r = t.chs[i]; return `#/biblia/${r.book.id}/${r.ch}?trilha=${t.id}`; };

/* última leitura (guardada só neste aparelho) */
const LAST_KEY = "biblia.last";
function saveLast(b, c) { try { localStorage.setItem(LAST_KEY, JSON.stringify({ b: b.id, c })); } catch (e) { /* sem armazenamento */ } }
function loadLast() { try { const x = JSON.parse(localStorage.getItem(LAST_KEY) || "null"); return x && BOOK[x.b] && x.c >= 1 && x.c <= BOOK[x.b].chapters ? { b: BOOK[x.b], c: x.c } : null; } catch (e) { return null; } }

/* corpo do capítulo com divisões, títulos e marcas de nota */
function readerBody(b, n, vs, mode, sel) {
  const info = chapterInfo(b, n), red = prefs.red !== false ? jesusSegments(b, vs, n) : null;
  let html = "";
  vs.forEach((t, i) => {
    const v = i + 1;
    if (info.parts[v]) html += `<h2 class="rpart">${esc(info.parts[v])}</h2>`;
    if (info.heads[v] && info.heads[v] !== info.parts[v]) html += `<h3 class="rhead">${esc(info.heads[v])}</h3>`;
    const notes = info.notes[v];
    html += `<span class="v${sel.includes(v) ? " hl" : ""}" id="v${v}" data-v="${v}"><sup class="vn">${v}</sup>${red ? segHTML(red[i]) : verseHTML(t)}${notes ? `<button type="button" class="vmark" data-vn="${v}" aria-label="${notes.length} ${notes.length > 1 ? "notas" : "nota"} sobre o versículo ${v}">${icon(notes.some(x => x.kind === "place" || x.kind === "journey") ? "map" : notes.some(x => x.kind === "par") ? "link" : "glossary")}</button>` : ""}</span>${mode === "lines" ? "" : " "}`;
  });
  return html;
}
/* gaveta de notas de um versículo ou dos lugares do capítulo */
const NOTE_KIND = { par: ["link", "Passagens paralelas"], col: ["heart", "Obras de Jesus"], place: ["map", "Atlas"], journey: ["map", "Jornada"], pray: ["pray", "Oração"], term: ["glossary", "Glossário"] };
function openNotes(b, n, v) {
  const info = chapterInfo(b, n);
  let title, body;
  if (v === "places") {
    title = `Lugares em ${b.name} ${n}`;
    body = `<ul class="vd-list">${info.places.map(p => `<li><a href="${p.href}">${icon("map")}<span><strong>${esc(p.name)}</strong><small>Ver no Atlas</small></span></a></li>`).join("")}</ul>`;
  } else {
    const ns = info.notes[v] || [];
    title = `${b.name} ${n}:${v}`;
    body = ns.map(x => {
      const [ic, lab] = NOTE_KIND[x.kind] || ["info", ""];
      if (x.kind === "par") {
        const cols = x.refs.map(ref => { const r = parseRef(ref); return `<div class="par-col"><a class="ref" href="${refUrl(r)}">${esc(ref)}</a>${passagePreview(ref, 6)}</div>`; }).join("");
        return `<section class="vd-item"><p class="eyebrow">${icon(ic)}${lab}</p><h3>${esc(x.title)}</h3><div class="par-grid">${cols}</div>${x.href ? `<a class="small" href="${x.href}">Ver explicação →</a>` : ""}</section>`;
      }
      return `<a class="vd-item vd-link" href="${x.href}"><p class="eyebrow">${icon(ic)}${lab}</p><strong>${esc(x.title)}</strong>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</a>`;
    }).join("");
  }
  $("#vdTitle").textContent = title;
  $("#vdBody").innerHTML = body || `<p class="muted">Nada relacionado.</p>`;
  $("#vdrawer").showModal();
}

/* fim do capítulo: próximo capítulo, meditação e caminhos de continuidade */
function readerEnd(b, n, trail) {
  const next = neighbor(b, n, 1), info = chapterInfo(b, n);
  const story = (DATA.story || []).find(c => (c.episodes || []).some(e => Object.values(e.refs || {}).some(ref => { const r = parseRef(ref); return r && r.book === b && r.ch === n; })));
  let tr = "";
  if (trail) {
    const i = trailPos(trail, b, n);
    tr = i >= 0 && i < trail.chs.length - 1
      ? `<a class="rend-next primary" href="${trailUrl(trail, i + 1)}"><small>Próximo na trilha · ${i + 2} de ${trail.chs.length}</small><span>${esc(refLabel(trail.chs[i + 1]))}${chapterTitle(trail.chs[i + 1].book, trail.chs[i + 1].ch) ? ` — ${esc(chapterTitle(trail.chs[i + 1].book, trail.chs[i + 1].ch))}` : ""}</span>${icon("right")}</a>`
      : `<p class="rend-done">${icon("heart")}Você chegou ao fim da trilha “${esc(trail.title)}”. <a href="#/trilhas">Ver outras trilhas</a></p>`;
  }
  const nt = next ? chapterTitle(next[0], next[1]) : "";
  const nextLink = next ? `<a class="rend-next${trail ? "" : " primary"}" href="#/biblia/${next[0].id}/${next[1]}"><small>Próximo capítulo</small><span>${esc(next[0].name)} ${next[1]}${nt ? ` — ${esc(nt)}` : ""}</span>${icon("right")}</a>` : "";
  const journeys = [];
  (DATA.journeys || []).forEach(j => j.steps.forEach((st, i) => { const r = parseRef(st[2]); if (r && r.book === b && r.ch === n && !journeys.some(x => x.j === j)) journeys.push({ j, i }); }));
  const more = [
    ...journeys.map(({ j, i }) => `<a class="chip" href="#/atlas/${j.id}?etapa=${i + 1}">${icon("map")}Jornada: ${esc(j.title)}</a>`),
    story ? `<a class="chip" href="#/historia-de-jesus?s=cap-${story.id}">${icon("cross")}História de Jesus: ${esc(story.title)}</a>` : ""
  ].filter(Boolean).join("");
  return `<section class="rend glass" aria-label="Fim do capítulo">
    <p class="eyebrow">Você terminou ${esc(b.name)} ${n}</p>
    <div class="rend-links">${tr}${nextLink}</div>
    ${more ? `<p class="rend-more">${more}</p>` : ""}
  </section>`;
}

/* ---------- áudio: leitura em voz alta com destaque do versículo ---------- */
const TTS = { on: false, v: 1, voice: null };
/* vozes em português, das mais naturais para as mais robóticas */
function voiceScore(v) {
  let s = 0; const n = v.name;
  if (/natural|neural/i.test(n)) s += 120;
  if (/online/i.test(n)) s += 60;
  if (/premium|enhanced|aprimorad|superior/i.test(n)) s += 90;
  if (/google/i.test(n)) s += 40;
  if (/francisca|antonio|thalita|luciana|felipe|fernanda/i.test(n)) s += 15;
  if (/pt[-_]BR/i.test(v.lang)) s += 25;
  if (/compact|espeak|desktop/i.test(n)) s -= 40;
  return s;
}
function ptVoices() { return ("speechSynthesis" in window ? speechSynthesis.getVoices() : []).filter(v => /^pt/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)); }
function ttsVoice() { const vs = ptVoices(); return (prefs.voice && vs.find(v => v.voiceURI === prefs.voice)) || vs[0] || null; }
const ttsRate = () => +(prefs.rate || 1);
function ttsTip() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod|Macintosh/.test(ua) && "ontouchend" in document) return "No iPhone e iPad, baixe uma voz mais natural em Ajustes → Acessibilidade → Conteúdo Falado → Vozes → Português (Brasil), escolhendo uma versão “Aprimorada” ou “Premium”. Depois reabra o app.";
  if (/Android/.test(ua)) return "No Android, instale vozes de alta qualidade em Configurações → Acessibilidade → Saída de texto para voz → Mecanismo do Google → Instalar dados de voz → Português (Brasil).";
  if (/Edg\//.test(ua)) return "No Microsoft Edge, as vozes marcadas como “Natural” (Francisca, Antonio, Thalita) são as mais naturais.";
  return "Para vozes mais naturais no computador, abra o app no Microsoft Edge: ele traz vozes neurais em português, como Francisca e Antonio.";
}
function buildVoiceSettings() {
  const sel = $("#optVoice"); if (!sel) return;
  const vs = ptVoices(), cur = ttsVoice();
  sel.innerHTML = vs.length ? vs.map((v, i) => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? "selected" : ""}>${esc(v.name.replace(/\s*\(.*?\)\s*$/, "").replace(/^Microsoft\s+/, ""))}${/natural|neural|premium|enhanced|aprimorad/i.test(v.name) ? " · natural" : ""}${i === 0 ? " (recomendada)" : ""}</option>`).join("") : `<option value="">Nenhuma voz em português encontrada</option>`;
  sel.disabled = !vs.length;
  sel.onchange = () => { prefs.voice = sel.value; savePrefs(); };
  $('[data-slot="rate"]').innerHTML = seg("rate", [["0.85", "Devagar"], ["1", "Normal"], ["1.15", "Rápido"]], String(prefs.rate || 1), "Velocidade da leitura");
  $("#voiceTip").textContent = ttsTip();
  $("#voiceHint").textContent = cur ? (/natural|neural|premium|enhanced|aprimorad/i.test(cur.name) ? "Usando uma voz natural" : "A qualidade depende das vozes do aparelho") : "";
  $("#voiceTest").onclick = () => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance("Eu sou a ressurreição e a vida. Aquele que crê em mim, ainda que morra, viverá.");
    u.lang = "pt-BR"; u.rate = ttsRate(); const v = ttsVoice(); if (v) u.voice = v; speechSynthesis.speak(u);
  };
}
if ("speechSynthesis" in window) speechSynthesis.addEventListener?.("voiceschanged", () => { if ($("#settings")?.open) buildVoiceSettings(); });
function ttsStop() { TTS.on = false; if ("speechSynthesis" in window) speechSynthesis.cancel(); $$(".rbody .v.speaking").forEach(x => x.classList.remove("speaking")); const b = $("#ttsBtn"); if (b) { b.innerHTML = icon("play"); b.setAttribute("aria-label", "Ouvir o capítulo"); b.setAttribute("aria-pressed", "false"); } }
function ttsSpeak(v) {
  const body = $(".rbody"); if (!body || !TTS.on) return;
  const el = $("#v" + v, body); if (!el) { ttsStop(); return; }
  $$(".rbody .v.speaking").forEach(x => x.classList.remove("speaking"));
  el.classList.add("speaking"); el.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "center" });
  const txt = el.cloneNode(true); txt.querySelectorAll(".vn, .vmark").forEach(x => x.remove());
  const u = new SpeechSynthesisUtterance(txt.textContent.replace(/\bSenhor\b/g, "Senhor"));
  u.lang = "pt-BR"; u.rate = ttsRate(); const voice = ttsVoice(); if (voice) { u.voice = voice; u.lang = voice.lang; }
  u.onend = () => { if (TTS.on) ttsSpeak(v + 1); };
  u.onerror = () => ttsStop();
  TTS.v = v; speechSynthesis.speak(u);
}
function ttsToggle() {
  if (!("speechSynthesis" in window)) { toast("Seu navegador não oferece leitura em voz alta"); return; }
  if (TTS.on) { ttsStop(); return; }
  TTS.on = true; const b = $("#ttsBtn"); if (b) { b.innerHTML = icon("pause"); b.setAttribute("aria-label", "Parar a leitura"); b.setAttribute("aria-pressed", "true"); }
  const first = SELECTED.size ? Math.min(...SELECTED) : 1;
  speechSynthesis.cancel(); ttsSpeak(first);
}

/* ---------- modo foco e barras que se escondem ao rolar ---------- */
function setFocus(on) {
  document.documentElement.classList.toggle("focus", on);
  const b = $("#focusBtn"); if (b) { b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "Sair do modo foco" : "Modo foco"); b.innerHTML = icon(on ? "shrink" : "expand"); }
  $("#focusExit").hidden = !on;
}
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = scrollY, r = document.documentElement;
  if (!$(".rbody")) { r.classList.remove("bars-hidden"); lastY = y; return; }
  if (y > lastY + 8 && y > 160) r.classList.add("bars-hidden"); else if (y < lastY - 8 || y < 80) r.classList.remove("bars-hidden");
  lastY = y;
}, { passive: true });

/* ---------- deslizar para trocar de capítulo (celular) ---------- */
let touch0 = null;
document.addEventListener("touchstart", e => { touch0 = e.target.closest?.(".rtext") && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY, Date.now()] : null; }, { passive: true });
document.addEventListener("touchend", e => {
  if (!touch0 || getSelection().toString()) return;
  const t = e.changedTouches[0], dx = t.clientX - touch0[0], dy = t.clientY - touch0[1];
  if (Math.abs(dx) > 80 && Math.abs(dy) < 60 && Date.now() - touch0[2] < 600) { const a = $(dx < 0 ? ".rnav [rel=next]" : ".rnav [rel=prev]"); if (a) location.hash = a.getAttribute("href"); }
  touch0 = null;
}, { passive: true });

/* ---------- imagem do versículo para compartilhar ---------- */
function shareMenuFor(btn, payload, imageOk = true) {
  $(".share-menu")?.remove();
  const m = document.createElement("div"); m.className = "share-menu glass"; m.setAttribute("role", "menu"); m._payload = payload;
  m.innerHTML = (imageOk ? `<button type="button" role="menuitem" data-share-as="image">${icon("image")}Criar imagem</button>` : "") + `<button type="button" role="menuitem" data-share-as="text">${icon("copy")}Compartilhar texto</button>`;
  document.body.appendChild(m);
  const b = btn.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.left)) + "px";
  m.style.top = (b.bottom + h + 8 > innerHeight ? b.top - h - 6 : b.bottom + 6) + "px";
  if (!TOUCH) m.querySelector("button").focus();
}
function shareMenu(btn) {
  $(".share-menu")?.remove();
  const m = document.createElement("div"); m.className = "share-menu glass"; m.dataset.ref = btn.dataset.hvShare; m.setAttribute("role", "menu");
  m.innerHTML = `<button type="button" role="menuitem" data-share-as="image">${icon("image")}Criar imagem</button><button type="button" role="menuitem" data-share-as="text">${icon("copy")}Compartilhar texto</button>`;
  document.body.appendChild(m);
  const b = btn.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.left)) + "px";
  m.style.top = (b.bottom + h + 8 > innerHeight ? b.top - h - 6 : b.bottom + 6) + "px";
  m.querySelector("button").focus();
}
async function verseImage(info = selInfo()) {
  if (!info) return;
  try { await document.fonts?.ready; } catch (e) { /* segue com a fonte disponível */ }
  const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d"), dark = cssVar("--primary") || "#1E4A3A", gold = cssVar("--gold") || "#A8843C";
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#14231C"); g.addColorStop(1, dark.startsWith("#") && dark.length === 7 && parseInt(dark.slice(1), 16) < 0x808080 ? dark : "#1E4A3A");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = gold; x.globalAlpha = .35; x.lineWidth = 2; x.strokeRect(48, 48, W - 96, H - 96); x.globalAlpha = 1;
  const text = info.text.split("\n—")[0].replace(/\bSENHOR\b/g, "Senhor");
  let size = 64; const font = s => `${s}px Newsreader, Georgia, serif`;
  const wrap = s => { x.font = font(s); const words = text.split(/\s+/), lines = []; let line = ""; words.forEach(w => { const t = line ? line + " " + w : w; if (x.measureText(t).width > W - 220 && line) { lines.push(line); line = w; } else line = t; }); if (line) lines.push(line); return lines; };
  let lines = wrap(size); while (lines.length * size * 1.4 > H - 520 && size > 30) { size -= 4; lines = wrap(size); }
  const lh = size * 1.4, top = (H - lines.length * lh) / 2 - 40;
  x.fillStyle = gold; x.font = `700 ${Math.round(size * 1.6)}px Newsreader, Georgia, serif`; x.fillText("“", 100, top + 10);
  x.fillStyle = "#F5F0E3"; x.font = font(size); lines.forEach((l, i) => x.fillText(l, 110, top + lh * (i + 1)));
  x.fillStyle = gold; x.font = "600 34px Inter, sans-serif"; x.fillText(info.label.toUpperCase() + " · NVI", 110, top + lh * lines.length + 90);
  x.globalAlpha = .7; x.fillStyle = "#F5F0E3"; x.font = "500 30px Inter, sans-serif"; x.fillText("Honra · Conheça Jesus mais de perto", 110, H - 110); x.globalAlpha = 1;
  const blob = await new Promise(r => c.toBlob(r, "image/png"));
  const name = info.label.replace(/[^\wÀ-ú]+/g, "-") + ".png", file = new File([blob], name, { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: info.label }); return; } catch (e) { return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast("Imagem salva");
}

/* ---------- tela de trilhas ---------- */
V.trails = () => ({
  title: "Trilhas de leitura", crumbs: [["Início", "#/"], ["Bíblia", "#/biblia"], ["Trilhas de leitura"]],
  html: `<header class="page-head"><p class="eyebrow">Bíblia</p><h1 tabindex="-1">Trilhas de leitura</h1>
    <p class="lede">Sequências curtas de capítulos para quem não sabe por onde começar. Siga no seu ritmo: ao fim de cada capítulo, a trilha sugere o próximo.</p></header>
    ${filterBar(".trail", "trilha", "trilhas", fSelect("p", "Tamanho", [["curta", "Até 7 capítulos"], ["media", "8 a 14 capítulos"], ["longa", "15 ou mais"]]) + fSearch("Buscar trilha, livro ou assunto"))}
    <div class="trail-grid">${Object.values(TRAIL).map(t => `<article class="trail glass" data-p="${t.chs.length <= 7 ? "curta" : t.chs.length <= 14 ? "media" : "longa"}" data-q="${esc(fold(t.title + " " + t.desc + " " + t.chs.map(r => refLabel(r) + " " + chapterTitle(r.book, r.ch)).join(" ")))}"><p class="eyebrow">${t.chs.length} capítulos</p><h2>${esc(t.title)}</h2><p>${esc(t.desc)}</p>
      <ol>${t.chs.map((r, i) => `<li><a href="${trailUrl(t, i)}"><span>${i + 1}</span>${esc(refLabel(r))}${chapterTitle(r.book, r.ch) ? `<small>${esc(chapterTitle(r.book, r.ch))}</small>` : ""}</a></li>`).join("")}</ol>
      <a class="btn primary" href="${trailUrl(t, 0)}">${icon("book")}Começar</a></article>`).join("")}</div>`
});


/* =====================================================================
   PERSONAGENS DA BÍBLIA
   ===================================================================== */
const PEOPLE_GROUPS = ["Origens e patriarcas", "Libertadores e líderes", "Reis e rainhas", "Profetas", "Fé em tempos difíceis", "Jesus e seus seguidores", "Igreja primitiva"];
const DISCIPLES = "pedro andre tiago joao filipe filipe-apostolo bartolomeu tome mateus tiago-alfeu tadeu simao-zelote judas-iscariotes matias".split(" ");
const PERSON = () => Object.fromEntries((DATA.people || []).map(p => [p.id, p]));
const peopleOrdered = () => { const ids = "adao-eva abel enoque noe abraao sara isaque jaco jose-egito jo moises josue sansao rute samuel davi salomao ester elias eliseu isaias jeremias daniel jonas neemias jesus maria jose isabel joao-batista pedro andre tiago joao filipe bartolomeu tome mateus tiago-alfeu tadeu simao-zelote judas-iscariotes matias maria-betania marta lazaro paulo estevao timoteo".split(" "); const P = PERSON(); return ids.map(i => P[i]).filter(Boolean); };
const initials = n => n.replace(/\(.*?\)/g, "").split(/[\s,]+/).filter(w => w.length > 2 || /^[A-ZÁÉÍÓÚ]/.test(w)).filter(w => !/^(do|da|de|e|o|a)$/i.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join("");
const pAvatar = (p, big) => `<span class="pav${big ? " big" : ""} ${p.testament}" aria-hidden="true">${esc(initials(p.name))}</span>`;
/* rótulos dos três tipos de informação pedidos para as biografias */
const PKIND = { fato: ["narrativa", "Fato bíblico"], contexto: ["historia", "Contexto histórico"], interp: ["teologia", "Interpretação e aplicação"] };
const PLEGEND = () => ({ title: "Como ler as biografias", html: legendHTML("As biografias separam três tipos de informação:", [["fato", "O que as Escrituras registram, sempre com a referência."], ["contexto", "Informações de estudos históricos e culturais."], ["interp", "Ensinamentos tirados da história, que não são declarações literais da Bíblia."]].map(([k, d]) => [pkind(k), d])) });
const pkind = k => `<span class="kind ${PKIND[k][0]}">${PKIND[k][1]}</span>`;

V.people = () => {
  const list = peopleOrdered();
  if (!list.length) return { title: "Personagens da Bíblia", crumbs: [["Início", "#/"], ["Personagens"]], html: `<header class="page-head"><h1 tabindex="-1">Personagens da Bíblia</h1></header>` + notice("<p>As biografias ainda estão sendo preparadas.</p>", "alert") };
  const card = p => `<a class="pcard glass" href="#/personagens/${p.id}" data-t="${p.testament}" data-c="${esc(p.group)}"${DISCIPLES.includes(p.id) ? ` data-c2="Discípulos de Jesus"` : ""} data-b="${esc((p.books || []).join(" "))}" data-q="${esc(fold(p.name + " " + p.summary + " " + (p.meaning || "")))}">${pAvatar(p)}<span class="pc-body"><strong>${esc(p.name)}</strong><span>${esc(plain(p.summary).slice(0, 130))}${plain(p.summary).length > 130 ? "…" : ""}</span></span></a>`;
  const central = list.filter(p => p.central).sort((a, b) => a.central.rank - b.central.rank);
  const groups = PEOPLE_GROUPS.map(g => { const ps = list.filter(p => p.group === g); return ps.length ? `<section data-group class="pgroup"><h2 class="cat-title">${esc(g)} <span>${ps.length}</span></h2><div class="pgrid2">${ps.map(card).join("")}</div></section>` : ""; }).join("");
  return {
    title: "Personagens da Bíblia", crumbs: [["Início", "#/"], ["Personagens da Bíblia"]], legend: PLEGEND(),
    html: `<header class="page-head"><p class="eyebrow">Personagens da Bíblia</p><h1 tabindex="-1">Pessoas que caminharam com Deus</h1>
      <p class="lede">Reis, profetas, pastores, pescadores e pessoas comuns. A Bíblia não apresenta heróis perfeitos: Davi pecou, Pedro negou Jesus, Moisés teve medo e Paulo perseguiu cristãos. Suas histórias mostram fraqueza, arrependimento, transformação e a ação de Deus.</p></header>
      ${central.length ? `<section class="pcentral" aria-labelledby="h-pc"><div class="pc-head"><h2 id="h-pc">Os 10 mais centrais</h2><p class="small muted">Uma seleção didática: o papel de cada pessoa na história da criação, da aliança, da redenção e da igreja.</p></div>
        <ol class="pc-list">${central.map(p => `<li><a href="#/personagens/${p.id}"><span class="pc-rank">${p.central.rank}</span>${pAvatar(p)}<span><strong>${esc(p.name)}</strong><small>${esc(p.central.role)}</small></span></a></li>`).join("")}</ol></section>` : ""}
      ${filterBar(".pcard", "personagem", "personagens", fSeg("t", "Testamento", TEST_OPTS) + fSelect("c", "Grupo", [...PEOPLE_GROUPS, "Discípulos de Jesus"].map(g => [g, g])) + fSelect("b", "Livro", bookOpts()) + fSearch("Buscar personagem"))}
      ${groups}`
  };
};

V.person = p => {
  const L = peopleOrdered(), i = L.indexOf(p), prev = L[i - 1], next = L[i + 1], P = PERSON();
  const id = p.identity || {};
  const bio = `<ol class="pbio">${p.bio.map(b => `<li><h3>${esc(b.title)}</h3><p>${inl(b.text)}</p><p class="pb-refs">${b.refs.map(refHTML).join(" ")}</p></li>`).join("")}</ol>`;
  const traitList = arr => `<dl class="def">${arr.map(x => `<dt>${esc(x.label)}</dt><dd>${inl(x.text)}</dd>`).join("")}</dl>`;
  const moments = `<div class="kv-grid">${p.moments.map(m => `<article class="kv"><strong class="pm-t">${esc(m.title)}</strong>${refHTML(m.ref)}${passagePreview(m.ref, 2)}</article>`).join("")}</div>`;
  const places = (p.places || []).filter(x => ATL.place[x]);
  const S = [
    ["biografia", "Biografia", "clock", `${pkind("fato")}${bio}`, "wide"],
    ["contexto", "Contexto histórico", "compass", `${pkind("contexto")}${chunk(p.context)}`, ""],
    ["proposito", "Propósito na narrativa bíblica", "target", chunk(p.purpose), ""],
    ["personalidade", "Personalidade e virtudes", "heart", traitList(p.traits), ""],
    ["fraquezas", p.id === "jesus" ? "Tentado, mas sem pecado" : "Fraquezas, erros e conflitos", "alert", p.flaws?.length ? traitList(p.flaws) : chunk(p.flawsNote || ""), ""],
    ["deus", "Relacionamento com Deus", "cross", chunk(p.withGod), ""],
    ["momentos", "Momentos marcantes", "book", moments, "wide"],
    ["licoes", "Lições espirituais", "sparkle", `${pkind("interp")}${chunk(p.lessons)}`, ""],
    ["aplicacao", "Para a vida hoje", "users", `${pkind("interp")}${chunk(p.application)}`, "accent"],
    ["silencio", "O que a Bíblia não diz", "info", chunk(p.silence), ""],
    ["ler", "Para ler na Bíblia", "book", `<div class="kv-grid">${p.keyRefs.map(r => `<article class="kv">${refHTML(r)}${passagePreview(r, 3)}</article>`).join("")}</div>`, "wide"],
    ["conexoes", "Ligações", "link", `${(p.related || []).filter(x => P[x]).length ? `<h3>Personagens relacionados</h3><p class="chips">${p.related.filter(x => P[x]).map(x => `<a class="chip" href="#/personagens/${x}">${esc(P[x].name)}</a>`).join("")}</p>` : ""}
      ${(p.books || []).length ? `<h3>Livros onde aparece</h3><p class="chips">${p.books.filter(b => BOOK[b]).map(b => `<a class="chip" href="#/livro/${b}">${esc(BOOK[b].name)}</a>`).join("")}</p>` : ""}
      ${places.length ? `<h3>Lugares no Atlas</h3><p class="chips">${places.map(x => `<a class="chip" href="#/atlas/explorar?p=${x}">${icon("map")}${esc(ATL.place[x].name)}</a>`).join("")}</p>` : ""}`, "wide"]
  ];
  return {
    title: p.name, crumbs: [["Início", "#/"], ["Personagens", "#/personagens"], [p.name]], legend: PLEGEND(),
    toc: S.map(([sid, l]) => ({ id: sid, label: l })),
    html: `<header class="page-head person-head">${pAvatar(p, true)}<div><p class="eyebrow">${esc(p.group)} · ${TEST[p.testament]}${p.central ? ` · Central nº ${p.central.rank}` : ""}</p><h1 tabindex="-1">${esc(p.name)}</h1><p class="pmeaning">${inl(p.meaning)}</p></div></header>
      <section class="person-hero glass"><p class="eyebrow">Em poucas palavras</p><div class="ph-sum">${chunk(p.summary, 400)}</div>
        <dl class="pid">${[["users", "Família", id.family], ["map", "Origem", id.origin], ["clock", "Época", id.era], ["target", "Ocupação", id.occupation]].filter(x => x[2]).map(([ic, k, v]) => `<div>${icon(ic)}<dt>${k}</dt><dd>${inl(v)}</dd></div>`).join("")}</dl></section>
      <div class="board">${S.map(([sid, l, ic, h, cls]) => qcard(sid, l, ic, h, cls)).join("")}</div>
      <nav class="pager" aria-label="Outros personagens">${prev ? `<a class="prev" href="#/personagens/${prev.id}" rel="prev"><small>Anterior</small><span>${esc(prev.name)}</span></a>` : "<span></span>"}<a class="mid" href="#/personagens"><small>Índice</small><span>Personagens</span></a>${next ? `<a class="next" href="#/personagens/${next.id}" rel="next"><small>Próximo</small><span>${esc(next.name)}</span></a>` : "<span></span>"}</nav>`
  };
};

/* =====================================================================
   BUSCA
   ===================================================================== */
const INDEX = [];
(function buildIndex() {
  const add = (type, title, url, text, path, extra = "") => INDEX.push({ type, title, url, text: plain(text), path, f: fold(title + " " + extra), ft: fold(plain(text)) });
  BOOKS.forEach(b => {
    const I = DATA.bookIntros[b.id];
    add("Livros", b.name, `#/livro/${b.id}`, I ? I.summary : `${CAT[b.cat].name} · ${b.chapters} capítulos · introdução ainda não preparada`, TEST[b.testament], [b.abbr, ...b.aliases].join(" "));
    b._ft = I ? fold(plain(JSON.stringify(I))) : "";
  });
  Object.entries(DATA.bookIntros).forEach(([id, I]) => {
    const b = BOOK[id];
    [["autoria", "Autoria", I.authorship.map(a => a.text).join(" ")], ["data", "Data", I.date], ["contexto", "Contexto", I.context], ["proposito", "Propósito", I.purpose], ["personagens", "Personagens e lugares", I.people + " " + I.places], ["temas", "Temas", I.themesText], ["contribuicao", "Contribuição", I.contribution], ["licoes", "Lições", I.lessons]]
      .forEach(([s, l, t]) => add("Introduções de livros", `${b.name} · ${l}`, `#/livro/${id}?s=${s}`, t, `${b.name} › Introdução`));
  });
  DATA.themes.forEach(t => add("Temas", t.title, `#/temas/${t.id}`, `${t.summary} ${t.intro} ${(t.usages || []).map(u => u.label + ": " + u.text).join(" ")} ${(t.passages || []).map(p => p.context).join(" ")} ${t.application || ""}`, `Temas bíblicos · ${t.group || ""}`));
  Object.entries(DATA.jesus).forEach(([id, J]) => add("Jesus nas Escrituras", `${BOOK[id].name}: ${J.title}`, `#/livro/${id}?s=jesus`, J.summary + " " + J.items.map(i => i.title + ". " + i.text).join(" "), "Jesus nas Escrituras"));
  (DATA.people || []).forEach(p => add("Personagens", p.name, `#/personagens/${p.id}`, `${p.summary} ${p.meaning} ${p.bio.map(b => b.title + ". " + b.text).join(" ")}`, `Personagens · ${p.group}`));
  (DATA.trails || []).forEach(t => add("Trilhas", t.title, `#/trilhas`, `${t.desc} ${t.chapters.join(", ")}`, `Trilha de leitura · ${t.chapters.length} capítulos`));
  DATA.story.forEach(c => add("História de Jesus", `${c.n}. ${c.title}`, `#/historia-de-jesus?s=cap-${c.id}`, `${c.subtitle}. ${c.lead} ${c.panels.map(p => p.title + ". " + p.text).join(" ")}`, "História de Jesus"));
  (DATA.stories || []).forEach(x => add("Histórias", x.title, `#/historias/${x.id}`, `${x.tagline} ${x.question} ${x.story.join(" ")} ${x.meaning.join(" ")}`, `Histórias que Transformam · ${x.ref}`, (x.themes || []).join(" ")));
  DATA.prayers.forEach(p => add("Orações", p.title, `#/oracoes/${p.id}`, `${p.summary} ${p.occasion} ${p.pray}`, `Orações · ${p.who} · ${p.ref}`));
  Object.entries(DATA.collections).forEach(([k, arr]) => arr.forEach(x => add(COLL[k][0] === "Eu sou" ? "Eu sou" : COLL[k][0], x.title, collUrl(k, x.id), `${x.context} ${x.meaning || ""} ${x.reveals}`, `${COLL[k][0]} · ${x.ref}`)));
  (DATA.journeys || []).forEach(j => add("Atlas", `Jornada: ${j.title}`, `#/atlas/${j.id}`, `${j.subtitle}. ${j.intro} ${j.steps.map(s => s[1]).join(" · ")}`, `Atlas · ${j.steps.length} etapas`));
  DATA.atlas.events.forEach(([id, , pl, title, ref, date, text]) => add("Atlas", title, `#/atlas/explorar?e=${id}`, `${text} (${ref})`, `Atlas · ${ATL.place[pl].name} · ${date}`));
  DATA.glossary.forEach(g => add("Glossário", g.term, `#/glossario/${g.id}`, g.def, `Glossário · ${g.cat}`, plain(g.original || "")));
  DATA.overview.sections.forEach(s => add("Visão geral", s.title, `#/visao-geral?s=${s.id}`, s.blocks.map(b => b.text).join(" "), "Visão geral da Bíblia"));
  DATA.timeline.periods.forEach(p => p.desc && add("Linha do tempo", `${p.name} (${p.range || ""})`, `#/linha-do-tempo?s=p-${p.id}`, p.desc, "Linha do tempo · período"));
  DATA.timeline.events.forEach(e => add("Linha do tempo", `${e.title} (${e.date})`, `#/linha-do-tempo?s=p-${e.period}`, e.text, "Linha do tempo"));
  DATA.timeline.composition.forEach(e => add("Linha do tempo", `Composição de ${e.book ? BOOK[e.book].name : e.title} (${e.date})`, `#/linha-do-tempo?view=composicao`, e.text, "Linha do tempo · composição"));
})();
const TYPE_ORDER = ["Referência", "Livros", "Versículos", "Histórias", "História de Jesus", "Jesus nas Escrituras", "Orações", "Eu sou", "Parábolas", "Milagres", "Introduções de livros", "Personagens", "Temas", "Glossário", "Atlas", "Trilhas", "Visão geral", "Linha do tempo"];
/* Índice do texto bíblico, montado só na primeira busca */
let VF = null;
function verseIndex() {
  if (VF || !TEXT) return VF || [];
  VF = [];
  BOOKS.forEach(b => TEXT.books[b.order].forEach((c, ci) => c.forEach((t, vi) => VF.push([b, ci + 1, vi + 1, t, fold(t)]))));
  return VF;
}
const VERSE_LIMIT = 300;

/* encontra o termo apenas no início de palavras ("ex" não casa com "Gênesis") */
const isW = ch => /[a-z0-9]/.test(ch || "");
function findAt(f, t, from = 0) { let i = f.indexOf(t, from); while (i > -1 && isW(f[i - 1])) i = f.indexOf(t, i + 1); return i; }
const has = (f, t) => findAt(f, t) > -1;
function highlight(raw, terms, around = 0) {
  const f = fold(raw);
  let ranges = [];
  terms.forEach(t => { let i = findAt(f, t); while (i > -1) { ranges.push([i, i + t.length]); i = findAt(f, t, i + t.length); } });
  let start = 0, end = raw.length;
  if (around) {
    const first = ranges.length ? Math.min(...ranges.map(r => r[0])) : 0;
    start = Math.max(0, first - 70); end = Math.min(raw.length, start + around);
    if (start > 0) { const sp = raw.indexOf(" ", start); if (sp > -1 && sp < first) start = sp + 1; }
  }
  ranges = ranges.filter(r => r[0] >= start && r[1] <= end).sort((a, b) => a[0] - b[0]);
  let out = "", pos = start;
  ranges.forEach(([a, b]) => { if (a < pos) return; out += esc(raw.slice(pos, a)) + "<mark>" + esc(raw.slice(a, b)) + "</mark>"; pos = b; });
  out += esc(raw.slice(pos, end));
  return (start > 0 ? "… " : "") + out + (end < raw.length ? " …" : "");
}

function search(q) {
  q = String(q || "").trim();
  if (!q) return { q, groups: [], total: 0 };
  const fq = fold(q).replace(/\s+/g, " ");
  const terms = fq.split(" ").filter(t => t.length > 1 || fq.length === 1);
  const results = [];
  const ref = parseRef(q);
  if (ref && ref.ch) {
    const vs = !ref.invalid && chText(ref.book, ref.ch), vt = !ref.invalid && verseRange(ref);
    results.push({
      type: "Referência", title: refLabel(ref), url: ref.invalid ? `#/livro/${ref.book.id}` : refUrl(ref), score: 1000,
      preview: ref.invalid ? `${esc(ref.book.name)} tem ${ref.book.chapters} capítulos. Abra a página do livro para escolher outro.`
        : vt ? vt : vs ? `Ler ${esc(ref.book.name)} ${ref.ch} (${vs.length} versículos): ${verseHTML(vs[0])} …` : `Abrir ${esc(ref.book.name)} ${ref.ch}.`,
      path: `${TEST[ref.book.testament]} › ${ref.book.name}`
    });
  }
  const bookHit = lookupBook(q);
  /* referência com capítulo: mostra só a referência e o livro, sem ruído de palavras soltas */
  if (ref && ref.ch) {
    results.push({ type: "Livros", title: ref.book.name, url: `#/livro/${ref.book.id}`, score: 1, preview: esc(INDEX.find(e => e.url === `#/livro/${ref.book.id}`).text).slice(0, 220), path: TEST[ref.book.testament] });
    const groups = TYPE_ORDER.map(type => ({ type, items: results.filter(r => r.type === type) })).filter(g => g.items.length);
    return { q, groups, total: results.length, terms };
  }
  INDEX.forEach(e => {
    let score = 0;
    if (e.type === "Livros") {
      const b = BOOKS.find(x => `#/livro/${x.id}` === e.url);
      if (bookHit === b) score = 500;
      else if (terms.length && terms.every(t => has(e.f, t))) score = 200;
      else if (b._ft && terms.length && terms.every(t => has(b._ft, t))) score = 5;
      if (!score) return;
      results.push({ type: e.type, title: e.title, url: e.url, score, preview: highlight(e.text, terms, 170), path: e.path });
      return;
    }
    if (!terms.length) return;
    const inTitle = terms.every(t => has(e.f, t)), inText = terms.every(t => has(e.f, t) || has(e.ft, t));
    if (!inTitle && !inText) return;
    score = (inTitle ? 50 : 0) + terms.reduce((s, t) => s + (e.ft.split(t).length - 1), 0) + (e.f.startsWith(terms[0]) ? 20 : 0);
    results.push({ type: e.type, title: e.title, url: e.url, score, preview: highlight(e.text, terms, 170), path: e.path, titleHL: highlight(e.title, terms) });
  });
  /* versículos do texto bíblico (NVI) */
  let verseTotal = 0;
  if (terms.length && TEXT) {
    for (const [b, c, v, t, f] of verseIndex()) {
      if (!terms.every(x => has(f, x))) continue;
      if (++verseTotal <= VERSE_LIMIT) results.push({ type: "Versículos", title: `${b.name} ${c}:${v}`, url: `#/biblia/${b.id}/${c}?v=${v}`, score: 0, preview: highlight(t, terms).replace(/SENHOR/g, '<span class="sc">Senhor</span>'), path: `${TEST[b.testament]} · NVI` });
    }
  }
  const groups = TYPE_ORDER.map(type => ({ type, items: results.filter(r => r.type === type && !hrefOff(r.url)).sort((a, b) => b.score - a.score) })).filter(g => g.items.length);
  const vg = groups.find(g => g.type === "Versículos"); if (vg) vg.total = verseTotal;
  return { q, groups, total: results.length - Math.min(verseTotal, VERSE_LIMIT) + verseTotal, terms };
}

/* sugestões da busca vazia: buscas recentes (só neste aparelho), temas da vida, pessoas, referências e telas */
function recentSearches() { try { return JSON.parse(localStorage.getItem("recentQ") || "[]"); } catch { return []; } }
function rememberSearch(q) { q = String(q || "").trim(); if (q.length < 2) return; try { localStorage.setItem("recentQ", JSON.stringify([q, ...recentSearches().filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 6))); } catch {} }
function searchIdeas() {
  const chip = (h, t, ic) => `<a class="chip" href="${h}">${ic ? icon(ic) : ""}${esc(t)}</a>`, q = t => "#/busca?q=" + encodeURIComponent(t);
  const rec = recentSearches(), L0 = loadLast(), day = new Date().getDate();
  const ppl = (DATA.people || []).slice().sort((x, y) => ((x.id.length * 7 + day) % 11) - ((y.id.length * 7 + day) % 11)).slice(0, 6);
  const vg = (DATA.verses || []).filter(g => g.id !== "principais").slice(0, 8);
  const block = (t, h) => h ? `<section class="sidea"><h2 class="more-h">${t}</h2><p class="chips">${h}</p></section>` : "";
  return `<div class="sideas">${block("Buscas recentes", rec.map(x => chip(q(x), x, "clock")).join(""))}
    ${L0 ? block("Continuar", chip(`#/biblia/${L0.b.id}/${L0.c}`, `${L0.b.name} ${L0.c}`, "book")) : ""}
    ${block("O que você está vivendo?", vg.map(g => chip("#/versiculos/" + g.id, g.title, "heart")).join(""))}
    ${block("Pessoas da Bíblia", ppl.map(p => chip("#/personagens/" + p.id, p.name, "users")).join(""))}
    ${block("Passagens conhecidas", ["Salmo 23", "João 3:16", "Mateus 5", "1 Coríntios 13", "Romanos 8", "Isaías 53"].map(x => chip(q(x), x, "book")).join(""))}
    ${block("Palavras para explorar", ["graça", "aliança", "Reino de Deus", "perdão", "fé", "esperança"].map(x => chip(q(x), x, "search")).join(""))}</div>`;
}
V.search = q => {
  if (q) rememberSearch(q);
  const R = search(q);
  const form = `<form role="search" data-search action="#" style="position:relative;margin-bottom:28px"><label class="sr-only" for="pageQ">Buscar no guia</label>
    <div class="field big">${icon("search")}<input id="pageQ" type="search" value="${esc(q || "")}" placeholder="Busque um livro, capítulo, tema ou palavra" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="pageSuggest"></div>
    <div class="suggest" id="pageSuggest" role="listbox" aria-label="Sugestões" hidden></div></form>`;
  let body;
  if (!q) body = searchIdeas();
  else if (!R.total) body = `<div class="empty glass"><h2>Nenhum resultado para “${esc(q)}”</h2>
    <p>A busca percorre o texto bíblico da NVI, as introduções dos livros, a visão geral, os temas, o glossário e a linha do tempo. Todas as palavras digitadas precisam aparecer, no início de palavras.</p>
    <ul class="bul"><li>Confira a grafia ou tente uma palavra mais curta (por exemplo, “criação” em vez de “criacionismo”).</li><li>Para um capítulo, use a forma “livro capítulo”, como “Gn 2” ou “Romanos 5”.</li>
    <li>Explore o <a href="#/temas">índice de temas</a>, o <a href="#/glossario">glossário</a> ou a <a href="#/livros">lista de livros</a>.</li></ul></div>` + searchIdeas();
  else body = `<p class="muted small" role="status">${R.total} ${R.total > 1 ? "resultados" : "resultado"}, agrupados por tipo.</p>` + R.groups.map(g => `<section class="res-group" aria-label="${esc(g.type)}"><h2><span>${esc(g.type)}</span><span>${fmtNum(g.total || g.items.length)}</span></h2><ul class="res">${g.items.map((r, i) =>
    `<li ${i >= 40 ? "hidden" : ""}><a href="${r.url}"><span class="t">${r.titleHL || esc(r.title)}</span><span class="path">${esc(r.path)}</span><span class="p${r.type === "Versículos" || r.type === "Referência" ? " vtext" : ""}">${r.preview}</span></a></li>`).join("")}</ul>${g.items.length > 40 ? `<button class="btn" type="button" data-more>Mostrar mais</button>` : ""}${g.total > VERSE_LIMIT ? `<p class="small muted">Exibindo os primeiros ${VERSE_LIMIT} de ${fmtNum(g.total)} versículos. Acrescente palavras para refinar a busca.</p>` : ""}</section>`).join("");
  return { title: q ? `Busca: ${q}` : "Busca", crumbs: [["Início", "#/"], ["Busca"]], html: `<header class="page-head"><p class="eyebrow">Busca</p><h1 tabindex="-1">${q ? `Resultados para “${esc(q)}”` : "O que você procura?"}</h1>${q ? "" : `<p class="lede">Livros, capítulos, versículos, pessoas, lugares ou temas. Comece digitando ou toque numa sugestão.</p>`}</header>` + form + body };
};

/* Sugestões enquanto digita */
function suggestHTML(q) {
  const R = search(q);
  if (!q.trim()) return "";
  if (!R.total) return `<p class="small muted" style="padding:10px">Nenhum resultado para “${esc(q)}”. Pressione Enter para ver sugestões de caminhos.</p>`;
  let n = 0, h = "";
  for (const g of R.groups) {
    if (n >= 8) break;
    const items = g.items.slice(0, g.type === "Versículos" ? 3 : 2);
    h += `<h4>${esc(g.type)}</h4>` + items.map(r => (n++, `<a role="option" id="sg-${n}" href="${r.url}" aria-selected="false">${r.titleHL || esc(r.title)}<small>${g.type === "Versículos" || g.type === "Referência" ? r.preview.replace(/<(?!\/?mark)[^>]+>/g, "") : esc(r.path)}</small></a>`)).join("");
  }
  return h + `<a class="all" role="option" id="sg-all" href="#/busca?q=${encodeURIComponent(q)}" aria-selected="false">Ver todos os ${R.total} resultados</a>`;
}
function bindSearch(form) {
  if (form.dataset.bound) return; form.dataset.bound = "1";
  const input = $("input", form), box = $(".suggest", form);
  let sel = -1;
  const close = () => { box.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); sel = -1; };
  const opts = () => $$('[role="option"]', box);
  const mark = () => opts().forEach((o, i) => { o.setAttribute("aria-selected", i === sel); if (i === sel) { input.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); } });
  input.addEventListener("input", () => { const h = suggestHTML(input.value); box.innerHTML = h; box.hidden = !h; input.setAttribute("aria-expanded", String(!!h)); sel = -1; });
  input.addEventListener("keydown", e => {
    const o = opts();
    if (e.key === "ArrowDown" && !box.hidden) { e.preventDefault(); sel = (sel + 1) % o.length; mark(); }
    else if (e.key === "ArrowUp" && !box.hidden) { e.preventDefault(); sel = (sel - 1 + o.length) % o.length; mark(); }
    else if (e.key === "Escape") { if (!box.hidden) { e.preventDefault(); close(); } else input.blur(); }
    else if (e.key === "Enter" && sel > -1 && o[sel]) { e.preventDefault(); location.hash = o[sel].getAttribute("href"); close(); input.blur(); }
  });
  input.addEventListener("blur", () => setTimeout(() => { if (!form.contains(document.activeElement)) close(); }, 150));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const q = input.value.trim(); if (!q) return;
    const r = parseRef(q);
    close(); input.blur();
    /* Referência com capítulo → abre o capítulo diretamente (com o versículo destacado) */
    location.hash = r && r.ch && !r.invalid ? refUrl(r).slice(1) : `/busca?q=${encodeURIComponent(q)}`;
    if (form.closest(".top")) input.value = "";
  });
  box.addEventListener("click", e => { if (e.target.closest("a")) { close(); if (form.closest(".top")) input.value = ""; } });
}

/* =====================================================================
   NAVEGAÇÃO LATERAL
   ===================================================================== */
/* menu organizado por módulos */
const ST = (id, ic, l) => ["#/estudos/" + id, ic, l, "estudo-" + id];
const NAVG = [
  [null, [["#/", "home", "Início", "home"]]],
  ["Ler a Bíblia", [["#/biblia", "book", "Bíblia", "biblia"], ["#/livros", "library", "Livros da Bíblia", "livros"], ["#/historias", "sparkle", "Histórias que Transformam", "historias"], ["#/trilhas", "list", "Trilhas de leitura", "trilhas"], ["#/versiculos", "heart", "Versículos para a vida", "versiculos"], ["#/oracoes", "pray", "Orações e Salmos", "oracoes"], ["#/carta-do-pai", "scroll", "Carta do Pai", "carta-do-pai"]]],
  ["Conhecer Jesus", [["#/historia-de-jesus", "cross", "História de Jesus", "historia-de-jesus"], ["#/jesus", "scroll", "Jesus nas Escrituras", "jesus"], ST("ensinamentos-de-jesus", "book", "Ensinamentos de Jesus"), ["#/parabolas", "seed", "Parábolas", "obras-parabolas"], ["#/milagres", "fish", "Milagres", "obras-milagres"], ["#/eu-sou", "sparkle", "Os “Eu sou”", "obras-eusou"]]],
  ["Pessoas, lugares e tempo", [["#/personagens", "users", "Personagens", "personagens"], ["#/atlas", "map", "Atlas Bíblico", "atlas"], ["#/linha-do-tempo", "clock", "Linha do Tempo", "linha-do-tempo"], ST("grandes-acontecimentos", "layers", "Grandes Acontecimentos"), ST("vida-no-tempo-da-biblia", "compass", "Vida no tempo da Bíblia")]],
  ["Vida com Deus", [ST("seguindo-jesus", "users", "Seguindo Jesus"), ST("oracao-e-jejum", "pray", "Oração e Jejum"), ["#/armadura-de-deus", "shield", "Armadura de Deus", "armadura"], ["#/mandamentos", "tablets", "Os Dez Mandamentos", "mandamentos"], ST("fruto-do-espirito", "seed", "Fruto do Espírito"), ST("provacoes-e-tentacoes", "alert", "Provações e Tentações"), ST("sabedoria-para-o-dia-a-dia", "compass", "Sabedoria para o dia a dia")]],
  ["Estudar", [["#/visao-geral", "compass", "Visão Geral", "visao-geral"], ["#/temas", "tag", "Temas Bíblicos", "temas"], ["#/conhecimento", "library", "Conhecimento Bíblico", "conhecimento"], ["#/glossario", "glossary", "Glossário", "glossario"]]],
  ["Sobre", [["#/sobre-o-app", "info", "Sobre a Honra", "sobre-o-app"]]]
];
const NAV = NAVG.flatMap(g => g[1]);
/* Módulos e telas que a administração pode desativar (o React lê este catálogo no painel) */
const ACCT_SCREENS = [["/biblioteca", "library", "Biblioteca", "biblioteca"], ["/meu-espaco", "bookmark", "Meu Espaço", "meu-espaco"]];
window.HonraNav = () => [...NAVG.filter(g => g[0]), ["Sua conta", ACCT_SCREENS]].map(([group, items]) => ({ group, items: items.map(([href, , label, key]) => ({ key, label, href })) }));
const OFFCFG = () => (window.HonraBridge && window.HonraBridge.disabled) || { modules: [], screens: [] };
const navGroupOf = k => ACCT_SCREENS.some(x => x[3] === k) ? "Sua conta" : NAVG.find(g => g[0] && g[1].some(x => x[3] === k))?.[0];
/* desativada pela administração: some para todos (o painel de administração religa) */
const isOff = k => {
  if (!k || k === "home" || k === "mais") return false;
  const c = OFFCFG();
  return (c.screens || []).includes(k) || (c.modules || []).includes(navGroupOf(k));
};
/* link interno ("#/personagens/pedro") → tela desativada? */
const hrefOff = h => {
  if (!h || !h.startsWith("#/")) return false;
  const seg = h.slice(2).split(/[?/]/)[0]; if (!seg) return false;
  const it = NAV.find(x => x[0] === h) || NAV.find(x => x[0].slice(2).split(/[?/]/)[0] === seg);
  return isOff(navKey(it ? it[3] : seg));
};
/* esconde no conteúdo os cartões e itens de lista que levam a telas desativadas */
function hideOffLinks(root) {
  const c = OFFCFG(); if (!root || !((c.screens || []).length || (c.modules || []).length)) return;
  root.querySelectorAll('a[href^="#/"]').forEach(a => {
    if (!hrefOff(a.getAttribute("href"))) return;
    const box = a.closest("li") || (/card|path|tile|item|res|sug/.test(a.className) ? a : null);
    if (box) box.hidden = true;
  });
  root.querySelectorAll(".home-mod").forEach(m => { m.hidden = ![...m.querySelectorAll("li")].some(li => !li.hidden); });
}
function applyOff() {
  const side = $("#side"); if (!side) return;
  $$("[data-nav]", side).forEach(a => { a.closest("li").hidden = isOff(a.dataset.nav); });
  $$(".nav-main", side).forEach(ul => { const p = ul.previousElementSibling; if (p && p.classList.contains("nav-group")) p.hidden = !$$("li", ul).some(li => !li.hidden); });
}
window.addEventListener("honra:disabled", () => { applyOff(); renderAccount(); updateBottomNav(); if (!APP_PATH()) { STATE.key = null; route(); } });
/* conteúdo desenhado pelo guia (telas, sugestões da busca, filtros) também passa pelo filtro */
new MutationObserver(() => hideOffLinks(document.getElementById("conteudo"))).observe(document.getElementById("conteudo") || document.body, { childList: true, subtree: true });
const STUDY_GROUP = k => (DATA.studies || []).find(s => "estudo-" + s.id === k)?.group;
/* telas reunidas em uma só entrada do menu */
/* estudos que viraram telas próprias */
const STUDY_MOVED = { "armadura-de-deus": "#/armadura-de-deus", "leis-e-mandamentos": "#/mandamentos" };
const NAV_ALIAS = { "contando-a-historia": "historia-de-jesus", "estudo-salmos-e-louvores": "oracoes", "estudo-armadura-de-deus": "armadura", sobre: "sobre-o-app" };
const navKey = k => NAV_ALIAS[k] || (["conhecimento", "estudar"].includes(STUDY_GROUP(k)) ? "conhecimento" : k);
/* uma frase para cada tela, usada na tela "Mais" */
const NAV_DESC = {
  home: "Por onde começar e o versículo do dia.", biblia: "O texto completo da NVI, capítulo a capítulo.", livros: "Os 66 livros com introdução e contexto.",
  trilhas: "Roteiros curtos para ler no seu ritmo.", versiculos: "A palavra certa para o que você está vivendo.", oracoes: "Orações da Bíblia e os Salmos para orar hoje.",
  "carta-do-pai": "Palavras do Pai para você, costuradas com versículos.",
  "historia-de-jesus": "A vida de Jesus em capítulos, em telas ou como livro.", "contando-a-historia": "A vida de Jesus contada como um livro.",
  jesus: "Como cada livro aponta para Jesus.", "obras-eusou": "As sete declarações de Jesus em João.", "obras-parabolas": "As histórias que Jesus contou.",
  "obras-milagres": "Os sinais que Jesus realizou.", historias: "30 histórias da Bíblia contadas com contexto e sentido.",
  armadura: "As seis peças de Efésios 6, com contexto.", mandamentos: "Os Dez Mandamentos e o que Jesus ensinou sobre a Lei.", personagens: "Quem foram as pessoas da Bíblia.", atlas: "Jornadas bíblicas no mapa real.",
  "linha-do-tempo": "Quando cada acontecimento se deu.", "visao-geral": "A Bíblia inteira em um só olhar.", temas: "Os grandes temas de Gênesis a Apocalipse.",
  glossario: "Palavras e conceitos explicados.", sobre: "Como usar o app e as fontes consultadas.",
  "sobre-o-app": "Propósito, como usar, fontes e quem fez.", conhecimento: "Profetas, alianças, perguntas difíceis, nomes de Deus e mais.",
  "estudo-salmos-e-louvores": "Como ler e orar com os Salmos.", "estudo-ensinamentos-de-jesus": "O que Jesus ensinou, tema por tema.",
  "estudo-grandes-acontecimentos": "Os marcos que mudaram a história bíblica.", "estudo-vida-no-tempo-da-biblia": "Casa, comida, festas e costumes da época.",
  "estudo-seguindo-jesus": "Discipulado, igreja e comunhão.", "estudo-oracao-e-jejum": "O que a Bíblia ensina sobre orar e jejuar.",
  "estudo-fruto-do-espirito": "O caráter que o Espírito forma em nós.", "estudo-armadura-de-deus": "Firmeza na luta espiritual (Efésios 6).",
  "estudo-provacoes-e-tentacoes": "Atravessar dificuldades sem perder a fé.", "estudo-sabedoria-para-o-dia-a-dia": "Provérbios e ensinamentos práticos.",
  "estudo-perguntas-dificeis": "Respostas honestas a dúvidas comuns.", "estudo-profetas-e-suas-mensagens": "Quem foram e o que anunciaram.",
  "estudo-aliancas-de-deus": "As promessas que unem toda a Bíblia."
};
V.more = () => ({
  title: "Mais", crumbs: null,
  html: `<header class="page-head"><p class="eyebrow">Todas as telas</p><h1 tabindex="-1">Explore a Honra</h1><p class="lede">Tudo o que o app oferece, organizado por módulos.</p></header>
    ${filterBar(".mcard", "tela", "telas", fSearch("Buscar uma tela"))}
    ${NAVG.filter(g => g[0]).map(([t, items]) => [t, items.filter(x => !isOff(x[3]))]).filter(g => g[1].length).map(([t, items]) => `<section class="more-grp" data-group aria-label="${esc(t)}"><h2 class="more-h">${esc(t)}</h2><div class="more-grid">${items.map(([h, ic, l, k]) => `<a class="ucard glass mcard" href="${h}" data-q="${esc(fold(t + " " + l + " " + (NAV_DESC[k] || "")))}"><span class="hp-ic">${icon(ic)}</span><strong>${esc(l)}</strong><span>${esc(NAV_DESC[k] || "")}</span></a>`).join("")}</div></section>`).join("")}`
});
let sideTestament = "at";
function sideBooks(cur) {
  return DATA.categories.filter(c => c.testament === sideTestament).map(c => `<p class="cat-h">${esc(c.name)}</p><ul class="book-list">` +
    BOOKS.filter(b => b.cat === c.id).map(b => {
      const active = cur && cur.book === b;
      let h = `<li><a href="#/livro/${b.id}" class="${active ? "active" : ""}" ${active && !cur.ch ? 'aria-current="page"' : ""}>${esc(b.name)}<span>${b.chapters}</span></a>`;
      if (active) {
        h += `<div class="ch-mini" aria-label="Capítulos de ${esc(b.name)}">` + Array.from({ length: b.chapters }, (_, i) => i + 1).map(i =>
          `<a href="#/biblia/${b.id}/${i}" ${cur.ch === i ? 'aria-current="page"' : ""} aria-label="Ler ${esc(b.name)} ${i}">${i}</a>`).join("") + `</div>`;
      }
      return h + `</li>`;
    }).join("") + `</ul>`).join("");
}
let SIDE_KEY = null;
function renderSide(section, cur) {
  const side = $("#side");
  if (cur && cur.book) sideTestament = cur.book.testament;
  if (!side.dataset.built) {
    side.innerHTML = `<div class="side-top"><a class="side-brand" href="#/" aria-label="Honra — página inicial do guia"><img class="brand-logo logo-light" src="/brand/Logotipo-Honra-001.svg" alt="" width="133" height="30"><img class="brand-logo logo-dark" src="/brand/Logotipo-Honra-002.svg" alt="" width="133" height="30"></a><button class="icon-btn side-close" type="button" data-close-side aria-label="Fechar menu">${icon("x")}</button></div>
    <div id="sideAccount"></div>
    ${NAVG.map(([g, items]) => `${g ? `<p class="nav-group">${esc(g)}</p>` : ""}<ul class="nav-main">${items.map(([h, ic, l, k]) => `<li><a href="${h}" data-nav="${k}"><span class="nm-ic">${icon(ic)}</span><span class="nm-t"><span>${l}</span><small>${esc(NAV_DESC[k] || "")}</small></span></a></li>`).join("")}</ul>`).join("")}
    <div class="side-books"><p class="side-label" id="sideBooksLbl">Livros</p><div id="sideSeg"></div><div id="sideList"></div></div>`;
    side.dataset.built = "1";
  }
  renderAccount(); applyOff();
  const k = navKey(section);
  $$("[data-nav]", side).forEach(a => { if (a.dataset.nav === k && !APP_PATH()) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const key = sideTestament + "|" + (cur?.book?.id || "") + "|" + (cur?.ch || "");
  if (key !== SIDE_KEY) {
    SIDE_KEY = key;
    $("#sideSeg").innerHTML = seg("testament-side", [["at", "Antigo"], ["nt", "Novo"]], sideTestament, "Testamento na lista de livros");
    $("#sideList").innerHTML = sideBooks(cur);
    if (!isDrawer()) placeAll(side);
  }
  STATE.cur = cur;
  const a = $(".book-list a.active", side);
  if (a && !isDrawer()) { const top = a.offsetTop - side.clientHeight / 3; if (a.offsetTop < side.scrollTop || a.offsetTop > side.scrollTop + side.clientHeight - 60) side.scrollTop = top; }
}
/* modo gaveta: menu recolhível quando a tela é estreita ou a largura ampla (95%) está ativa */
const isDrawer = () => document.documentElement.classList.contains("drawer");
function updateDrawer() {
  const r = document.documentElement, narrow = innerWidth < 1024;
  r.classList.toggle("drawer", narrow);
  r.classList.toggle("side-closed", !narrow && prefs.side === "closed");
  const sb = $("#sideBtn");
  if (sb) {
    const open = prefs.side !== "closed";
    sb.setAttribute("aria-expanded", String(open));
    sb.setAttribute("aria-label", open ? "Recolher menu lateral" : "Expandir menu lateral");
    sb.dataset.tip = open ? "Recolher menu" : "Expandir menu";
  }
  updateBottomNav();
}
/* navegação inferior (celular) */
const BOTTOM = [["#/", "home", "Início", "home"], ["#/biblia", "book", "Bíblia", "biblia"], ["#/historia-de-jesus", "cross", "Jesus", "historia-de-jesus"]];
const ACCT = () => (window.HonraBridge && window.HonraBridge.account) || { logged: false };
/* Rota da área da conta (React) quando ela ocupa a área de conteúdo; null quando o guia está visível */
const APP_PATH = () => document.documentElement.classList.contains("app-mode") ? location.pathname : null;
/* Conta do usuário (preenchida pela camada React): cabeçalho, menu lateral e navegação inferior */
function renderAccount() {
  const a = ACCT();
  const acct = $("#acctBtn"), bell = $("#bellBtn");
  if (acct) {
    acct.href = a.logged ? "/perfil" : "/entrar";
    acct.setAttribute("aria-label", a.logged ? "Sua área: " + (a.name || "conta") : "Entrar ou criar conta");
    acct.title = a.logged ? "Sua conta" : "Entrar";
    if (a.logged) { acct.setAttribute("aria-haspopup", "menu"); acct.setAttribute("aria-expanded", String(!!$("#acctMenu") && !$("#acctMenu").hidden)); acct.setAttribute("aria-controls", "acctMenu"); }
    else { acct.removeAttribute("aria-haspopup"); acct.removeAttribute("aria-expanded"); acct.removeAttribute("aria-controls"); closeAcctMenu(); }
    acct.innerHTML = a.logged && a.avatar ? `<img src="${esc(a.avatar)}" alt="" width="28" height="28" class="acct-av">` : a.logged ? `<span class="acct-in" aria-hidden="true">${esc((a.name || "?").trim().slice(0, 1).toUpperCase())}</span>` : icon("user");
  }
  if (bell) { bell.hidden = !a.logged; bell.innerHTML = icon("bell") + (a.unread ? `<span class="bell-n" aria-hidden="true">${a.unread > 9 ? "9+" : a.unread}</span>` : ""); bell.setAttribute("aria-label", a.unread ? `Notificações (${a.unread} não lidas)` : "Notificações"); }
  const box = $("#sideAccount"); if (!box) return;
  /* logado: as telas da conta ficam no menu da foto do perfil (cabeçalho), não no menu lateral */
  if (a.logged) { box.innerHTML = ""; return; }
  const items = (a.logged
    ? [["/meu-espaco", "bookmark", "Meu Espaço", "Favoritos, anotações, marcações e histórico."], ["/biblioteca", "library", "Biblioteca", "Conteúdos publicados pela equipe Honra."], ["/notificacoes", "bell", "Notificações", a.unread ? a.unread + " não lidas" : "Avisos e lembretes."], ["/perfil", "user", "Perfil", "Sua foto, informações e progresso."], ["/configuracoes", "sliders", "Configurações", "Privacidade, notificações, senha e dados."]].concat(a.admin ? [["/admin", "shieldk", "Administração", "Conteúdos, usuários e plataforma."]] : [])
    : [["/entrar", "user", "Entrar ou criar conta", "Salve favoritos, anotações e seu progresso."], ["/biblioteca", "library", "Biblioteca", "Conteúdos publicados pela equipe Honra."]]).filter(x => !isOff(x[0].slice(1)));
  const P = APP_PATH();
  box.innerHTML = `<p class="nav-group">${a.logged ? "Sua conta" : "Conta"}</p><ul class="nav-main">${items.map(([h, ic, l, d]) => `<li><a href="${h}"${P && (P === h || P.startsWith(h + "/")) ? ' aria-current="page"' : ""}><span class="nm-ic">${icon(ic)}</span><span class="nm-t"><span>${esc(l)}</span><small>${esc(d)}</small></span></a></li>`).join("")}</ul>`;
}
let WAS_ADMIN = false;
window.addEventListener("honra:account", () => {
  renderAccount(); updateBottomNav(); applyOff(); if (!$("#acctMenu")?.hidden) renderAcctMenu();
  /* virou (ou deixou de ser) administrador: telas desativadas passam a aparecer (ou somem) */
  const adm = !!ACCT().admin; if (adm !== WAS_ADMIN) { WAS_ADMIN = adm; if (!APP_PATH() && (OFFCFG().screens.length || OFFCFG().modules.length)) { STATE.key = null; route(); } }
});
/* Menu "Sua conta": abre ao tocar na foto do perfil no cabeçalho */
const ACCT_ITEMS = a => [["/meu-espaco", "bookmark", "Meu Espaço"], ["/biblioteca", "library", "Biblioteca"], ["/notificacoes", "bell", "Notificações", a.unread || 0], ["/perfil", "user", "Perfil"], ["/configuracoes", "sliders", "Configurações"]].filter(x => !isOff(x[0].slice(1))).concat(a.admin ? [["/admin", "shieldk", "Administração"]] : []);
function renderAcctMenu() {
  let m = $("#acctMenu");
  if (!m) { m = document.createElement("div"); m.id = "acctMenu"; m.className = "acct-menu"; m.setAttribute("role", "menu"); m.setAttribute("aria-label", "Sua conta"); m.hidden = true; document.body.appendChild(m); }
  const a = ACCT(), P = APP_PATH();
  const av = a.avatar ? `<img src="${esc(a.avatar)}" alt="" width="40" height="40" class="am-av">` : `<span class="am-av am-in" aria-hidden="true">${esc((a.name || "?").trim().slice(0, 1).toUpperCase())}</span>`;
  m.innerHTML = `<div class="am-head">${av}<div class="am-id"><strong>${esc(a.name || "Sua conta")}</strong>${a.email ? `<small>${esc(a.email)}</small>` : ""}</div></div>
    <p class="am-label">Sua conta</p>
    ${ACCT_ITEMS(a).map(([h, ic, l, n]) => `<a role="menuitem" href="${h}"${P === h ? ' aria-current="page"' : ""}>${icon(ic)}<span>${esc(l)}</span>${n ? `<span class="am-n" aria-label="${n} não lidas">${n > 9 ? "9+" : n}</span>` : ""}</a>`).join("")}
    <hr><button type="button" role="menuitem" data-acct-out>${icon("logout")}<span>Sair da conta</span></button>`;
}
function openAcctMenu() {
  renderAcctMenu();
  const m = $("#acctMenu"); m.hidden = false;
  $("#acctBtn")?.setAttribute("aria-expanded", "true");
  if (!TOUCH) setTimeout(() => $("[role=menuitem]", m)?.focus(), 30);
}
function closeAcctMenu(focusBtn) {
  const m = $("#acctMenu"); if (!m || m.hidden) return;
  m.hidden = true; $("#acctBtn")?.setAttribute("aria-expanded", "false");
  if (focusBtn) $("#acctBtn")?.focus();
}
document.addEventListener("click", e => {
  const btn = e.target.closest("#acctBtn");
  if (btn && ACCT().logged) { e.preventDefault(); $("#acctMenu") && !$("#acctMenu").hidden ? closeAcctMenu() : openAcctMenu(); return; }
  const m = $("#acctMenu"); if (!m || m.hidden) return;
  if (e.target.closest("[data-acct-out]")) { e.preventDefault(); closeAcctMenu(); HB()?.signOut?.(); return; }
  if (e.target.closest("#acctMenu a") || !e.target.closest("#acctMenu")) closeAcctMenu();
}, true);
document.addEventListener("keydown", e => {
  const m = $("#acctMenu"); if (!m || m.hidden) return;
  if (e.key === "Escape") { e.preventDefault(); closeAcctMenu(true); return; }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    const items = $$("[role=menuitem]", m), i = items.indexOf(document.activeElement);
    e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
  }
});
window.addEventListener("hashchange", () => closeAcctMenu());
/* A área da conta trocou de tela (ou voltou ao guia): atualiza menus sem recarregar a página */
let WAS_APP = false;
window.addEventListener("honra:approute", () => {
  const app = !!APP_PATH();
  openSide(false);
  if (app) {
    $$("[data-nav]", $("#side")).forEach(a => a.removeAttribute("aria-current"));
    renderAccount(); updateBottomNav();
  } else if (WAS_APP) { STATE.key = null; route(); }
  WAS_APP = app;
});
function updateBottomNav(section) {
  const nav = $("#bottomNav"); if (!nav) return;
  if (section !== undefined) nav.dataset.section = section;
  const cur = nav.dataset.section || "";
  const grp = k => k === "vida-com-deus" ? NAVG.find(g => g[0] === "Vida com Deus") : NAVG.find(g => g[1].some(x => x[3] === navKey(k)));
  const on = k => k === navKey(cur) || (k !== "home" && grp(k) && grp(k) === grp(cur));
  const A = ACCT(), P = APP_PATH();
  const isOn = k => P ? false : on(k);
  const BOT = BOTTOM.filter(x => !isOff(x[3])), mine = A.logged && !isOff("meu-espaco");
  const acctOn = P && (A.logged ? P === (mine ? "/meu-espaco" : "/perfil") : P === "/entrar" || P === "/cadastro");
  const inMain = P ? acctOn : BOTTOM.some(x => on(x[3]));
  nav.style.gridTemplateColumns = `repeat(${BOT.length + 2},1fr)`;
  nav.innerHTML = BOT.map(([h, ic, l, k]) => `<a href="${h}" ${isOn(k) ? 'aria-current="page"' : ""}>${icon(ic)}<span>${l}</span></a>`).join("") +
    (mine ? `<a href="/meu-espaco"${acctOn ? ' aria-current="page"' : ""}>${icon("bookmark")}<span>Meu Espaço</span></a>` : A.logged ? `<a href="/perfil"${acctOn ? ' aria-current="page"' : ""}>${icon("user")}<span>Perfil</span></a>` : `<a href="/entrar"${acctOn ? ' aria-current="page"' : ""}>${icon("user")}<span>Entrar</span></a>`) +
    `<a href="#/mais" id="moreBtn" role="button" aria-controls="side" aria-expanded="${$("#side")?.classList.contains("open") ? "true" : "false"}" ${!inMain && (cur || P) ? 'class="on"' : ""}>${icon("menu")}<span>Mais</span></a>`;
}
function openSide(open) {
  const side = $("#side"), btn = $("#menuBtn");
  side.classList.toggle("open", open); $("#scrim").classList.toggle("on", open);
  btn.setAttribute("aria-expanded", String(open));
  $("#moreBtn")?.setAttribute("aria-expanded", String(open));
  if (open) { placeAll(side); if (!TOUCH) setTimeout(() => ($('[aria-current="page"]', side) || $("a", side)).focus(), 50); }
  else if (side.contains(document.activeElement)) btn.focus();
}

/* =====================================================================
   ROTEADOR
   ===================================================================== */
const STATE = { key: null, cur: null };
function parseHash() {
  const h = location.hash.replace(/^#/, "") || "/";
  const [p, qs = ""] = h.split("?");
  const parts = p.split("/").filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
  return { parts, q: new URLSearchParams(qs), path: p };
}
const pageKey = r => [r.path, r.q.get("v") || "", r.q.get("q") || ""].join("|");

function route() {
  const r = parseHash(), key = pageKey(r);
  if (key === STATE.key) { const s = r.q.get("s"); if (s) scrollToSec(s); if (r.parts[0] === "atlas" && JRN[r.parts[1]] && JV.j && (+r.q.get("etapa") || 0) !== JV.k) jvGo(+r.q.get("etapa") || 0); if (r.parts[1] === "explorar" && r.q.get("e") && r.q.get("e") !== EX.sel && ATL.ev[r.q.get("e")]) exploreSelect(ATL.ev[r.q.get("e")].place.id, r.q.get("e")); return; }
  STATE.key = key;
  const [a, b, c] = r.parts;
  let view, section = a || "home", cur = null;
  if (!a) view = V.home();
  else if (a === "visao-geral") view = V.overview();
  else if (a === "biblia") {
    /* leitor: #/biblia/livro/capítulo?v=versículo(s) */
    if (b === "at" || b === "nt") { location.replace(`#/testamento/${b}`); return; }
    const bk = BOOK[b];
    if (!bk) { const L0 = loadLast(); location.replace(`#/biblia/${(STATE.lastBook || L0?.b || BOOK.genesis).id}/${STATE.lastCh || L0?.c || 1}`); return; }
    const ch = +c;
    if (!(ch >= 1 && ch <= bk.chapters)) { location.replace(`#/biblia/${bk.id}/1`); return; }
    STATE.lastBook = bk; STATE.lastCh = ch; /* somente na memória desta visita */
    view = V.reader(bk, ch, r.q.get("v"), r.q.get("trilha")); cur = { book: bk, ch };
  }
  else if (a === "testamento") { view = V.testament(b); section = "livros"; }
  else if (a === "livros") view = V.books(r.q.get("view"));
  else if (a === "livro" && BOOK[b]) {
    const bk = BOOK[b]; section = "livros";
    if (c === undefined) { view = V.book(bk); cur = { book: bk }; }
    else if (/^\d+$/.test(c) && +c >= 1 && +c <= bk.chapters) { location.replace(`#/biblia/${bk.id}/${c}${r.q.get("v") ? "?v=" + r.q.get("v") : ""}`); return; }
    else view = { ...V.book(bk), html: notice(`<p>${esc(bk.name)} tem ${bk.chapters} ${bk.chapters > 1 ? "capítulos" : "capítulo"}; o capítulo “${esc(c)}” não existe. Escolha abaixo.</p>`, "alert") + V.book(bk).html };
  }
  else if (a === "temas") view = b ? (THEME[b] ? V.theme(THEME[b]) : V.notFound()) : V.themes();
  else if (a === "glossario") view = b ? (GLOSS[b] ? V.term(GLOSS[b]) : V.notFound()) : V.glossary(r.q.get("view"));
  else if (a === "linha-do-tempo") view = V.timeline(r.q.get("view"));
  else if (a === "atlas") { section = "atlas"; view = b === "explorar" ? V.atlasExplore(r.q.get("e")) : JRN[b] ? V.journey(JRN[b], +r.q.get("etapa") || 0) : V.atlas(r.q.get("e")); }
  else if (a === "jesus") view = V.jesus(r.q.get("b"));
  else if (a === "historia-de-jesus") view = V.story();
  else if (a === "contando-a-historia") view = V.tale();
  else if (a === "versiculos") view = V.verses(b);
  else if (a === "carta-do-pai") view = V.letter();
  else if (a === "armadura-de-deus") { section = "armadura"; view = V.armor(); }
  else if (a === "mandamentos") { section = "mandamentos"; view = V.law(); }
  else if (a === "estudos" && STUDY_MOVED[b]) { location.replace(STUDY_MOVED[b]); return; }
  else if (a === "sobre") { location.replace("#/sobre-o-app" + (r.q.get("s") ? "?s=" + r.q.get("s") : "")); return; }
  else if (a === "estudos") { const s = (DATA.studies || []).find(x => x.id === b); section = s ? "estudo-" + s.id : ""; view = s ? V.study(s) : V.notFound(); }
  else if (a === "vida-com-deus") { section = "vida-com-deus"; view = V.studyIndex("vida"); }
  else if (a === "conhecimento") view = V.studyIndex("conhecimento");
  else if (a === "sobre-o-app") view = V.aboutApp();
  else if (a === "mais") { section = "mais"; view = V.more(); }
  else if (a === "oracoes") { const p = b && DATA.prayers.find(x => x.id === b); view = b ? (p ? V.prayer(p) : V.notFound()) : V.prayers(); }
  else if (a === "personagens") { const pp = b && PERSON()[b]; view = b ? (pp ? V.person(pp) : V.notFound()) : V.people(); }
  else if (a === "parabolas" || a === "milagres") { section = "obras-" + a; const x = b && DATA.collections[a].find(y => y.id === b); view = b ? (x ? V.collItem(a, x) : V.notFound()) : V.collections(a); }
  else if (a === "historias") { section = "historias"; const st = b && (DATA.stories || []).find(y => y.id === b); view = b ? (st ? V.storyItem(st) : V.notFound()) : V.stories(); }
  else if (a === "eu-sou") { section = "obras-" + (COLL[b] ? b : "eusou"); const k = COLL[b] ? b : "eusou", x = c && DATA.collections[k].find(y => y.id === c); view = c ? (x ? V.collItem(k, x) : V.notFound()) : V.collections(k); }
  else if (a === "trilhas") { section = "trilhas"; view = V.trails(); }
  else if (a === "sobre") view = V.about();
  else if (a === "busca") view = V.search(r.q.get("q") || "");
  else { view = V.notFound(); section = ""; }
  if (isOff(navKey(section))) { view = V.off(); cur = null; }
  render(view, r, section, cur);
}

let observer;
function modNav(section) {
  const g = NAVG.find(g => g[0] && g[1].some(x => x[3] === section));
  if (!g || g[1].filter(x => !isOff(x[3])).length < 2) return "";
  return `<nav class="modnav" aria-label="${esc(g[0])}"><span class="modnav-t">${esc(g[0])}</span>${g[1].filter(x => !isOff(x[3])).map(([h, ic, l, k]) => `<a href="${h}" ${k === section ? 'aria-current="page"' : ""}>${icon(ic)}<span>${l}</span></a>`).join("")}</nav>`;
}
document.addEventListener("input", e => { if (e.target.matches("[data-vsearch]")) versesFilter(); });
document.addEventListener("change", e => { if (e.target.matches("[data-vsearch]")) versesFilter(); });
function render(view, r, section, cur) {
  const main = $("#conteudo"), hasToc = !!(view.toc && view.toc.length);
  document.title = view.title === "Início" ? "Honra — Conheça Jesus mais de perto" : `${view.title} · Honra`;
  destroyMap(); JV.j = null; ttsStop(); setFocus(document.documentElement.classList.contains("focus")); document.documentElement.classList.remove("bars-hidden");
  document.documentElement.classList.toggle("map-full", !!view.full);
  main.innerHTML = `<div class="page ${view.reader ? "reader" : ""}${view.full ? " full" : ""} fade">${view.crumbs ? crumbs(view.crumbs) : ""}${view.html}</div>`;
  $("#shell").classList.toggle("has-toc", hasToc);
  const tocList = hasToc ? `<ol>${view.toc.map(t => `<li><a href="#${r.path}?s=${t.id}" data-sec="${t.id}">${t.letter ? `<span class="l" aria-hidden="true">${t.letter}</span>` : ""}${esc(t.label)}</a></li>`).join("")}</ol>` : "";
  $("#toc").innerHTML = hasToc ? `<p class="toc-title" id="tocTitle">Nesta página</p><nav aria-labelledby="tocTitle">${tocList}</nav>` : "";
  $("#sheetNav").innerHTML = tocList;
  $("#fab").hidden = !hasToc;
  LEGEND = view.legend || null; $("#legendBtn").hidden = !LEGEND;
  renderSide(section, cur);
  updateBottomNav(section);
  openSide(false);
  $$("form[data-search]", main).forEach(bindSearch);
  clearSelection();
  enhanceSelects(main);
  storyLazy();
  storyProgress();
  if ($(".filters", main) && !("atlas" in view)) applyFilters();
  if (view.focus) setTimeout(() => { const el = document.getElementById("jb-" + view.focus); if (el) { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); } }, 0);
  if ("atlas" in view) { ATL.vb = null; ATL.sel = null; ATL.view = "mundo"; setTimeout(() => { atlasView("mundo", false); atlasBind(); applyFilters(); if (view.atlas) atlasSelect(view.atlas, { silent: true }); }, 0); }
  if (view.after) setTimeout(view.after, 0);
  placeAll(main);
  $("#live").textContent = view.title;
  window.dispatchEvent(new CustomEvent("honra:route", { detail: { path: r.path, hash: location.hash, title: view.title, book: cur && cur.book ? cur.book.id : null, bookName: cur && cur.book ? cur.book.name : null, ch: cur && cur.ch ? cur.ch : null, reader: !!view.reader } }));
  /* foco e rolagem */
  const s = r.q.get("s"), hl = $(".hl", main);
  if (s && document.getElementById(s)) scrollToSec(s, false);
  else if (hl) hl.scrollIntoView({ block: "center" });
  else window.scrollTo(0, 0);
  const h1 = $("h1", main);
  if (h1 && !STATE.first) h1.focus({ preventScroll: true });
  STATE.first = false;
  /* destaque da seção atual no índice */
  if (observer) observer.disconnect();
  if (hasToc) {
    observer = new IntersectionObserver(es => {
      const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) $$("[data-sec]").forEach(a => a.setAttribute("aria-current", String(a.dataset.sec === vis.target.id)));
    }, { rootMargin: "-80px 0px -65% 0px" });
    $$(".sec", main).forEach(el => observer.observe(el));
  }
}
function scrollToSec(id, smooth = true) {
  const el = document.getElementById(id); if (!el) return;
  const sb = $(".st-body", el); if (sb) storyFill(sb);
  if (sb) { /* História de Jesus: salto direto e realinhamento depois que os capítulos vizinhos se montam */
    el.scrollIntoView({ block: "start" });
    setTimeout(() => { const t = el.getBoundingClientRect().top - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 84); if (Math.abs(t) > 24) window.scrollBy(0, t); }, 350);
    const h2 = $("h2", el); if (h2) { h2.setAttribute("tabindex", "-1"); h2.focus({ preventScroll: true }); }
    return;
  }
  const still = document.documentElement.dataset.still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth && !still ? "smooth" : "auto", block: "start" });
  const h = $("h2", el); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
}
/* altera um parâmetro do endereço sem recarregar a página (compartilhável) */
function setUrl(hash) { history.replaceState(null, "", hash); STATE.key = pageKey(parseHash()); }

/* =====================================================================
   PREFERÊNCIAS VISUAIS
   ===================================================================== */
const PREF_KEY = "biblia.prefs";
const ACCENTS = [["green", "Verde"], ["teal", "Petróleo"], ["blue", "Azul"], ["indigo", "Índigo"], ["wine", "Vinho"], ["terracotta", "Terracota"], ["olive", "Oliva"]];
let prefs = {};
try { prefs = JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); } catch (e) { prefs = {}; }
const mqDark = matchMedia("(prefers-color-scheme: dark)");
function applyPrefs() {
  const r = document.documentElement, t = prefs.theme || "system";
  r.dataset.theme = t === "dark" || (t === "system" && mqDark.matches) ? "dark" : "light";
  r.dataset.size = prefs.size || "m"; r.dataset.accent = prefs.accent || "green"; r.dataset.redc = prefs.redc || "red";
  ["solid", "still", "serif"].forEach(k => prefs[k] ? r.dataset[k] = "1" : delete r.dataset[k]);
  r.dataset.width = prefs.width || "wide";
  updateDrawer();
  const dark = r.dataset.theme === "dark";
  $("#themeBtn").innerHTML = icon(dark ? "sun" : "moon");
  $("#themeBtn").setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
  if (typeof mapThemeRefresh === "function") mapThemeRefresh();
  $$('meta[name="theme-color"]').forEach(m => m.setAttribute("content", dark ? "#141A16" : "#F4F2E9"));
  requestAnimationFrame(() => placeAll(document));
}
function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { /* armazenamento indisponível: preferências valem só nesta visita */ } applyPrefs(); }
mqDark.addEventListener?.("change", () => { if (prefs.theme === "system") applyPrefs(); });
window.addEventListener("honra:prefs", () => { try { prefs = JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); } catch (e) { prefs = {}; } applyPrefs(); });
window.addEventListener("honra:toast", e => toast(e.detail));

const REDS = [["red", "Vermelho"], ["wine", "Vinho"], ["gold", "Dourado"], ["blue", "Azul"], ["green", "Verde"], ["purple", "Roxo"]];
function buildSettings() {
  updateInstallUI();
  $('[data-slot="theme"]').innerHTML = seg("theme", [["system", "Auto"], ["light", "Claro"], ["dark", "Escuro"]], prefs.theme || "system", "Aparência");
  $('[data-slot="size"]').innerHTML = seg("size", [["s", "<span style='font-size:.8em'>A</span>"], ["m", "A"], ["l", "<span style='font-size:1.15em'>A</span>"], ["xl", "<span style='font-size:1.3em'>A</span>"]], prefs.size || "m", "Tamanho do texto");
  $$('[data-seg="size"] button').forEach((b, i) => b.setAttribute("aria-label", ["Pequeno", "Médio", "Grande", "Muito grande"][i]));
  $('[data-slot="width"]').innerHTML = seg("width", [["wide", "Ampla"], ["comfort", "Leitura"]], prefs.width || "wide", "Largura do conteúdo");
  $('[data-slot="accent"]').innerHTML = `<div class="swatches" role="radiogroup" aria-label="Cor de destaque">${ACCENTS.map(([v, l]) => `<button type="button" role="radio" class="sw sw-${v}" data-accent="${v}" aria-checked="${(prefs.accent || "green") === v}" aria-label="${l}" title="${l}"></button>`).join("")}</div>`;
  $('[data-slot="redc"]').innerHTML = `<div class="swatches" role="radiogroup" aria-label="Cor das Palavras de Jesus">${REDS.map(([v, l]) => `<button type="button" role="radio" class="sw swr-${v}" data-redc="${v}" aria-checked="${(prefs.redc || "red") === v}" aria-label="${l}" title="${l}"></button>`).join("")}</div>`;
  const red = $("#optRed"); if (red) { red.checked = prefs.red !== false; $("#redColorRow").hidden = !red.checked; red.onchange = () => { prefs.red = red.checked; $("#redColorRow").hidden = !red.checked; savePrefs(); STATE.key = null; if ($(".rbody")) route(); }; }
  [["optSerif", "serif"], ["optSolid", "solid"], ["optStill", "still"]].forEach(([id, k]) => {
    const el = $("#" + id); el.checked = !!prefs[k];
    el.onchange = () => { prefs[k] = el.checked; savePrefs(); };
  });
  buildVoiceSettings();
}

/* =====================================================================
   EVENTOS
   ===================================================================== */
const SEG_ACTIONS = {
  "testament-side": v => { sideTestament = v; SIDE_KEY = null; $("#sideList").innerHTML = sideBooks(STATE.cur && STATE.cur.book && STATE.cur.book.testament === v ? STATE.cur : null); },
  theme: v => { prefs.theme = v; savePrefs(); },
  size: v => { prefs.size = v; savePrefs(); },
  accent: v => { prefs.accent = v; savePrefs(); },
  width: v => { prefs.width = v; savePrefs(); openSide(false); },
  "read-mode": v => { prefs.read = v; savePrefs(); const t = $(".rtext"); if (t) { t.classList.toggle("lines", v === "lines"); t.classList.toggle("flow", v !== "lines"); } },
  "home-test": () => {},
  rate: v => { prefs.rate = +v; savePrefs(); },
  "ex-t": v => { EX.t = v; EX.place = null; EX.sel = null; exploreFilter(); exploreList(); },
  "coll-tab": () => applyFilters(),
  "books-view": () => applyFilters(),
  "gloss-view": () => applyFilters(),
  "tl-view": () => applyFilters(),
  "pass-test": v => { PASS.t = v; PASS.filter = ""; renderPassage(); },
  "atlas-view": v => atlasView(v)
};
function selectSeg(btn, focus) {
  const s = btn.closest(".seg"), v = btn.dataset.v;
  $$("button", s).forEach(b => { const on = b === btn; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
  if (focus) btn.focus();
  placeInd(s);
  /* painéis alternáveis na própria página */
  const root = s.dataset.f ? null : s.closest(".page")?.querySelector("[data-panels]");
  if (root) $$("[data-panel]", root).forEach(p => p.hidden = p.dataset.panel !== v);
  if (s.dataset.href) setUrl(s.dataset.href + v);
  else if (s.dataset.param) { const r = parseHash(); r.q.set(s.dataset.param, v); setUrl(`#${r.path}?${r.q}`); }
  if (s.dataset.seg === "testament-page") { const cr = $(".crumbs li:last-child span"); if (cr) cr.textContent = TEST[v]; document.title = `${TEST[v]} · Honra`; }
  SEG_ACTIONS[s.dataset.seg]?.(v, s);
  if (s.closest(".filters")) applyFilters();
}

document.addEventListener("click", e => {
  const hs = e.target.closest("[data-hv-share]");
  if (hs) { shareMenu(hs); return; }
  const ls = e.target.closest("[data-lshare]");
  if (ls) { const L = DATA.letter, url = location.href.split("#")[0] + "#/carta-do-pai";
    if (ls.dataset.lshare === "all") { const t = [L.title, "", L.opening, ...L.stanzas.flatMap((s, i) => [...(i ? [""] : []), ...s.map(([x, r]) => `${x} (${r})`)]), "", L.closing].join("\n"); shareMenuFor(ls, { label: L.title, text: t, url }, false); }
    else { const [i, j] = ls.dataset.lshare.split(".").map(Number), [x, r] = L.stanzas[i][j]; shareMenuFor(ls, { label: r, text: `${x}\n— ${r}`, url }); }
    return; }
  const so = e.target.closest("[data-share-as]");
  if (so && so.closest(".share-menu")._payload) { const P = so.closest(".share-menu")._payload; $(".share-menu")?.remove();
    if (so.dataset.shareAs === "image") verseImage(P);
    else if (navigator.share) navigator.share({ title: P.label, text: P.text, url: P.url }).catch(() => {}); else copyText(P.text + "\n" + P.url).then(ok => toast(ok ? "Texto copiado" : "Não foi possível copiar"));
    return; }
  if (so) { const r = parseRef(so.closest(".share-menu").dataset.ref), vs = chText(r.book, r.ch), label = refLabel(r), url = location.href.split("#")[0] + refUrl(r), t = vs.slice(r.v - 1, r.vEnd || r.v).join(" ") + `\n— ${label} (NVI)`;
    $(".share-menu")?.remove();
    if (so.dataset.shareAs === "image") verseImage({ label, url, text: t });
    else if (navigator.share) navigator.share({ title: label, text: t, url }).catch(() => {}); else copyText(t + "\n" + url).then(ok => toast(ok ? "Versículo copiado" : "Não foi possível copiar"));
    return; }
  if (!e.target.closest(".share-menu")) $(".share-menu")?.remove();
  const vm = e.target.closest(".vmark"); if (vm) { const body = $(".rbody"); openNotes(BOOK[body.dataset.book], +body.dataset.ch, +vm.dataset.vn); return; }
  if (e.target.closest("[data-places]")) { const body = $(".rbody"); openNotes(BOOK[body.dataset.book], +body.dataset.ch, "places"); return; }
  if (e.target.closest("#ttsBtn")) { ttsToggle(); return; }
  if (e.target.closest("#focusBtn") || e.target.closest("#focusExit")) { setFocus(!document.documentElement.classList.contains("focus")); return; }
  if (e.target.closest("#vdrawer a")) { $("#vdrawer").close(); }
  const js = e.target.closest("[data-jstep]"); if (js) { jvGo(+js.dataset.jstep); return; }
  const jm = e.target.closest("[data-jmode]"); if (jm) { jvSetMode(jm.dataset.jmode); return; }
  const xe = e.target.closest("[data-exev]"); if (xe) { const ev = ATL.ev[xe.dataset.exev]; exploreSelect(ev.place.id, ev.id); return; }
  if (e.target.closest("[data-exback]")) { EX.place = null; EX.sel = null; (EX.markers || []).forEach(({ m }) => m.getElement()?.classList.remove("cur")); setUrl("#/atlas/explorar"); exploreList(); return; }
  const ra = e.target.closest("a.ref");
  if (ra && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { const r = parseRef(ra.textContent); if (r && r.ch && !r.invalid) { e.preventDefault(); openRefModal(r); return; } }
  if (e.target.closest("#rmGo")) { $("#refModal").close(); return; }
  if (e.target.closest("[data-rm-copy]")) { copyText(REFMODAL.text).then(ok => toast(ok ? "Texto copiado" : "Não foi possível copiar")); return; }
  if (e.target.closest("[data-fclear]")) { clearFilters(); return; }
  const ft = e.target.closest("[data-ftog]"); if (ft) { toggleFPanel(ft); return; }
  const ce = e.target.closest("[data-cert]"); if (ce) { const [t, d] = CERT_INFO[ce.dataset.cert]; openInfo(t, `<p class="cert-big"><span class="cert ${ce.dataset.cert}">${t}</span></p><p>${d}</p><h3>Todas as etiquetas</h3><dl class="def">${Object.entries(CERT_INFO).map(([k, [tt, dd]]) => `<dt><span class="cert ${k}">${tt}</span></dt><dd>${dd}</dd>`).join("")}</dl>`); return; }
  const sk = e.target.closest("[data-skind]"); if (sk) { const [t, d] = STORY_KIND[sk.dataset.skind]; openInfo(`Profecia cumprida · ${t}`, `<p>${d}</p><dl class="def">${Object.entries(STORY_KIND).map(([k, [tt, dd]]) => `<dt>${tt}</dt><dd>${dd}</dd>`).join("")}</dl>`); return; }
  const ji = e.target.closest("[data-jinfo]"); if (ji) { const [t, d] = JKIND[ji.dataset.jinfo]; openInfo(t, `<p>${d}</p><dl class="def">${Object.entries(JKIND).map(([k, [tt, dd]]) => `<dt>${jBadge(k)}</dt><dd>${dd}</dd>`).join("")}</dl>`); return; }
  const ct = e.target.closest("[data-copy-text]"); if (ct) { copyText(ct.dataset.copyText).then(ok => toast(ok ? "Texto copiado" : "Não foi possível copiar")); return; }
  if (e.target.closest("[data-install]") || e.target.closest("#installBtn")) { doInstall(); return; }
  if (e.target.closest("[data-sheet-close]")) { $("#atlasSheet").hidden = true; return; }
  if (e.target.closest("[data-pop-close]")) { $("#atlasPop").hidden = true; return; }
  if (e.target.closest("[data-pop-details]")) { const c = $("#atlasCard"); c.scrollIntoView({ behavior: "smooth", block: "nearest" }); c.setAttribute("tabindex", "-1"); c.focus({ preventScroll: true }); return; }
  const sb = e.target.closest(".seg button"); if (sb) { selectSeg(sb); return; }
  const rc = e.target.closest(".sw[data-redc]"); if (rc) { prefs.redc = rc.dataset.redc; savePrefs(); $$(".sw[data-redc]").forEach(b => b.setAttribute("aria-checked", String(b === rc))); return; }
  const ac = e.target.closest(".sw[data-accent]"); if (ac) { prefs.accent = ac.dataset.accent; savePrefs(); $$(".sw[data-accent]").forEach(b => b.setAttribute("aria-checked", String(b === ac))); return; }
  const vv = e.target.closest(".rbody .v"); if (vv && !getSelection().toString()) { toggleVerse(vv); return; }
  if (e.target.closest("#readerPick")) { openPassage(); return; }
  const evb = e.target.closest("[data-ev]"); if (evb) { atlasSelect(evb.dataset.ev, { scroll: !!evb.closest(".atlas-list") }); return; }
  const mp = e.target.closest(".m-pl"); if (mp) { if (!ATL.dragged) atlasPlace(mp.dataset.place); ATL.dragged = false; return; }
  const zb = e.target.closest("[data-zoom]"); if (zb) { const k = zb.dataset.zoom; if (k === "reset") atlasView("mundo"); else atlasZoom(k === "in" ? 1 / 1.6 : 1.6); return; }
  const jp = e.target.closest("[data-jump]"); if (jp) { e.preventDefault(); const t = document.getElementById(jp.dataset.jump); if (t) { const h = t.matches("h2,h3") ? t : $("h2", t) || t; h.setAttribute("tabindex", "-1"); t.scrollIntoView({ behavior: document.documentElement.dataset.still ? "auto" : "smooth", block: "start" }); h.focus({ preventScroll: true }); } return; }
  const pb = e.target.closest("[data-pass-book]"); if (pb) { PASS.book = BOOK[pb.dataset.passBook]; renderPassage(); return; }
  const pc = e.target.closest("[data-pass-ch]"); if (pc) { PASS.ch = +pc.dataset.passCh; renderPassage(); return; }
  if (e.target.closest("[data-pass-back]")) { if (PASS.ch) PASS.ch = 0; else PASS.book = null; renderPassage(); return; }
  if (e.target.closest("[data-side-close]")) { openSide(false); return; }
  /* Bíblia (menu inferior ou lateral): abre o seletor de livro em qualquer tamanho de tela */
  const bb = e.target.closest('#bottomNav a[href="#/biblia"], #side a[data-nav="biblia"]');
  if (bb && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); openSide(false); openPassage(); return; }
  const ps = e.target.closest("[data-pass-search]");
  if (ps) {
    const f = $("#passFind"), open = f.hidden;
    f.hidden = !open; ps.setAttribute("aria-expanded", String(open));
    if (open) $("#passFilter").focus(); else if (PASS.filter) { PASS.filter = ""; $("#passFilter").value = ""; renderPassage(true); }
    return;
  }
  const mb = e.target.closest("#moreBtn"); if (mb) { e.preventDefault(); openSide(!$("#side").classList.contains("open")); return; }
  if (e.target.closest("#passage a")) { $("#passage").close(); }
  const sa = e.target.closest("[data-sel]"); if (sa) { selAction(sa.dataset.sel); return; }
  const more = e.target.closest("[data-more]");
  if (more) { const box = more.parentElement; $$("li[hidden]", box).slice(0, 40).forEach(li => li.hidden = false); if (!$("li[hidden]", box)) more.remove(); return; }
  const t = e.target.closest("[data-try]");
  if (t) { const inp = $("#homeQ"); inp.value = t.dataset.try; inp.dispatchEvent(new Event("input")); inp.focus(); return; }
  const sl = e.target.closest("a[data-sec]");
  if (sl) { e.preventDefault(); const r = parseHash(); r.q.set("s", sl.dataset.sec); setUrl(`#${r.path}?${r.q}`); if ($("#sheet").open) $("#sheet").close(); scrollToSec(sl.dataset.sec); return; }
  if (e.target.closest("[data-close-side]") || e.target.id === "scrim") { openSide(false); return; }
  const dc = e.target.closest("dialog [data-close]"); if (dc) dc.closest("dialog").close();
  if (e.target.tagName === "DIALOG") e.target.close(); /* clique fora do painel */
});
document.addEventListener("keydown", e => {
  if (JV.j && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.altKey && !e.ctrlKey && !e.metaKey && !e.target.closest?.("input,select,textarea,dialog,.seg,.leaflet-container")) { e.preventDefault(); jvGo(JV.k + (e.key === "ArrowRight" ? 1 : -1)); return; }
  const sb = e.target.closest?.(".seg button");
  if (sb && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
    e.preventDefault();
    const bs = $$("button", sb.closest(".seg")), i = bs.indexOf(sb);
    const n = e.key === "Home" ? 0 : e.key === "End" ? bs.length - 1 : (i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1) + bs.length) % bs.length;
    selectSeg(bs[n], true); return;
  }
  if (e.key === "Escape" && $("#side").classList.contains("open")) { openSide(false); return; }
  if (e.key === "Escape" && SELECTED.size && !e.target.closest?.("dialog")) { clearSelection(); return; }
  if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && $(".rnav") && !e.altKey && !e.ctrlKey && !e.metaKey && !e.target.closest?.("input,select,textarea,dialog,.seg")) {
    const a = $(e.key === "ArrowLeft" ? ".rnav [rel=prev]" : ".rnav [rel=next]");
    if (a) { e.preventDefault(); location.hash = a.getAttribute("href"); }
    return;
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".rbody .v")) { e.preventDefault(); toggleVerse(e.target); return; }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".m-pl")) { e.preventDefault(); atlasPlace(e.target.dataset.place); return; }
  if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $("#topQ").focus(); }
});
document.addEventListener("change", e => {
  const p = e.target.closest("[data-pick]"); if (!p) return;
  if (p.dataset.pick === "book") location.hash = `/livro/${p.value}`;
  else { const b = $("#pkBook").value; location.hash = p.value ? `/biblia/${b}/${p.value}` : `/livro/${b}`; }
});
document.addEventListener("input", e => {
  if (e.target.id === "passFilter") { PASS.filter = e.target.value; renderPassage(true); return; }
  if (e.target.matches?.(".filters [data-f]")) applyFilters();
});
document.addEventListener("change", e => { if (e.target.id === "atlasRoutes") $("#atlasSvg")?.classList.toggle("no-routes", !e.target.checked); if (e.target.matches?.("select[data-f]")) applyFilters(); });
function atlasPlace(id) {
  const evs = ATL.events.filter(x => x.place.id === id && atlasMatch(x));
  if (!evs.length) return;
  const cur = evs.find(x => x.id === ATL.sel);
  atlasSelect((cur || evs[0]).id);
}

/* =====================================================================
   MODAL DE VERSÍCULO — referências abrem o texto sem sair da página
   ===================================================================== */
const REFMODAL = { text: "" };
function openRefModal(r) {
  const parts = [];
  if (r.v && r.chEnd && r.vEnd) for (let c = r.ch; c <= r.chEnd; c++) { const vs = chText(r.book, c) || []; parts.push([c, c === r.ch ? r.v : 1, c === r.chEnd ? r.vEnd : vs.length]); }
  else if (r.v) parts.push([r.ch, r.v, r.vEnd || r.v]);
  else parts.push([r.ch, 1, null]);
  let html = "", plainTxt = [], total = 0, cut = false;
  for (const [c, a, z0] of parts) {
    const vs = chText(r.book, c); if (!vs) continue;
    const z = z0 === null ? Math.min(6, vs.length) : Math.min(z0, vs.length);
    if (z0 === null && vs.length > 6) cut = true;
    if (parts.length > 1) html += `<p class="rm-ch">Capítulo ${c}</p>`;
    for (let v = a; v <= z; v++) { if (total >= 40) { cut = true; break; } html += `<span class="rm-v"><sup>${v}</sup>${verseHTML(vs[v - 1])}</span> `; plainTxt.push(vs[v - 1]); total++; }
  }
  const label = refLabel(r);
  REFMODAL.text = plainTxt.join(" ") + `\n— ${label} (NVI)`;
  $("#rmTitle").textContent = label;
  $("#rmBody").innerHTML = (html ? `<p class="rm-text">${html}</p>` : `<p class="muted">Texto não disponível.</p>`) + (cut ? `<p class="small muted">Trecho inicial. Abra o capítulo para ler o texto completo.</p>` : "");
  const go = $("#rmGo");
  go.href = `#/biblia/${r.book.id}/${r.ch}` + (r.v ? `?v=${r.v}${r.vEnd && !r.chEnd && r.vEnd !== r.v ? "-" + r.vEnd : ""}` : "");
  go.innerHTML = `${icon("book")}Ler ${esc(r.book.name)} ${r.ch} completo`;
  $("#refModal").showModal();
}

/* =====================================================================
   LEITOR — seleção de versículos e escolha de passagem
   ===================================================================== */
const SELECTED = new Set();
function toggleVerse(el) {
  const v = +el.dataset.v;
  SELECTED.has(v) ? SELECTED.delete(v) : SELECTED.add(v);
  el.classList.toggle("sel", SELECTED.has(v));
  el.setAttribute("aria-pressed", String(SELECTED.has(v)));
  updateSelbar();
}
function clearSelection() { SELECTED.clear(); $$(".rbody .v.sel").forEach(x => { x.classList.remove("sel"); x.setAttribute("aria-pressed", "false"); }); updateSelbar(); }
function rangesLabel(nums) {
  const a = [...nums].sort((x, y) => x - y), out = [];
  for (let i = 0; i < a.length; i++) { let j = i; while (a[j + 1] === a[j] + 1) j++; out.push(j > i ? `${a[i]}-${a[j]}` : `${a[i]}`); i = j; }
  return out.join(", ");
}
function selInfo() {
  const body = $(".rbody"); if (!body || !SELECTED.size) return null;
  const b = BOOK[body.dataset.book], c = +body.dataset.ch, nums = [...SELECTED].sort((x, y) => x - y), vs = chText(b, c);
  const label = `${b.name} ${c}:${rangesLabel(nums)}`;
  const first = nums[0], last = nums[nums.length - 1], contiguous = last - first + 1 === nums.length;
  const url = location.href.split("#")[0] + `#/biblia/${b.id}/${c}?v=${contiguous && last > first ? first + "-" + last : first}`;
  return { label, url, text: nums.map(n => vs[n - 1]).join(" ") + `\n— ${label} (NVI)` };
}
function updateSelbar() {
  const bar = $("#selbar"), info = selInfo();
  if (!bar.dataset.ready) { bar.querySelectorAll("[data-sel]").forEach(el => el.innerHTML = icon({ copy: "copy", link: "link", image: "image", share: "share", clear: "x", fav: "heart", mark: "roller", note: "pen" }[el.dataset.sel])); bar.dataset.ready = 1; }
  bar.hidden = !info;
  if (info) { $("#selLabel").textContent = info.label; bar.setAttribute("aria-label", "Ações para " + info.label); }
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (x) { ok = false; } ta.remove(); return ok;
  }
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200); }
async function selAction(kind) {
  if (kind === "clear") return clearSelection();
  const info = selInfo(); if (!info) return;
  if (kind === "fav" || kind === "mark" || kind === "note") {
    const body = $(".rbody"), nums = [...SELECTED].sort((x, y) => x - y);
    window.dispatchEvent(new CustomEvent("honra:verses", { detail: { action: kind, book: body.dataset.book, bookName: BOOK[body.dataset.book].name, ch: +body.dataset.ch, verses: nums, label: info.label, text: info.text, url: info.url } }));
    clearSelection(); return;
  }
  if (kind === "copy") toast(await copyText(info.text) ? "Versículos copiados" : "Não foi possível copiar");
  if (kind === "link") toast(await copyText(info.url) ? "Link copiado" : "Não foi possível copiar");
  if (kind === "image") { verseImage(); return; }
  if (kind === "share") {
    if (navigator.share) { try { await navigator.share({ title: info.label, text: info.text, url: info.url }); } catch (e) { /* compartilhamento cancelado */ } }
    else toast(await copyText(info.text + "\n" + info.url) ? "Texto e link copiados" : "Não foi possível copiar");
  }
}
const PASS = { t: "at", book: null, ch: 0, filter: "" };
function openPassage() {
  const body = $(".rbody"), cur = body ? BOOK[body.dataset.book] : null;
  PASS.t = cur ? cur.testament : "at"; PASS.book = null; PASS.ch = 0; PASS.filter = "";
  renderPassage(); $("#passage").showModal();
  requestAnimationFrame(() => placeAll($("#passage")));
}
function renderPassage(listOnly) {
  const body = $(".rbody"), curB = body ? body.dataset.book : null, curC = body ? +body.dataset.ch : 0;
  $("[data-pass-back]").hidden = !PASS.book;
  if (PASS.book && PASS.ch) {
    const b = PASS.book, c = PASS.ch, n = (chText(b, c) || []).length;
    $("#passTitle").textContent = `${b.name} ${c}`;
    $("#passBody").innerHTML = `<a class="btn primary pass-whole" href="#/biblia/${b.id}/${c}">${icon("book")}Ler o capítulo ${c} inteiro</a>
      <p class="cat-h">Ou vá direto a um versículo</p><div class="ch-grid">${Array.from({ length: n }, (_, i) => `<a href="#/biblia/${b.id}/${c}?v=${i + 1}">${i + 1}</a>`).join("")}</div>`;
    if (!TOUCH) $("#passBody .pass-whole").focus();
    return;
  }
  if (PASS.book) {
    const b = PASS.book;
    $("#passTitle").textContent = b.name;
    $("#passBody").innerHTML = `<p class="small muted" style="margin:0 0 12px">Escolha o capítulo · <a href="#/livro/${b.id}">Introdução do livro</a></p>
      <div class="ch-grid">${Array.from({ length: b.chapters }, (_, i) => `<button type="button" data-pass-ch="${i + 1}" ${b.id === curB && curC === i + 1 ? 'aria-current="page"' : ""}>${i + 1}</button>`).join("")}</div>`;
    if (!TOUCH) ($("#passBody [aria-current]") || $("#passBody .ch-grid button")).focus();
    return;
  }
  $("#passTitle").textContent = "Escolher livro";
  const f = fold(PASS.filter.trim());
  const list = BOOKS.filter(b => f ? (fold(b.name).includes(f) || fold(b.abbr).startsWith(f)) : (PASS.t === "az" || b.testament === PASS.t));
  const azKey = n => n.replace(/^(\d)\s*(.*)$/, "$2 $1"), azSort = (x, y) => azKey(x.name).localeCompare(azKey(y.name), "pt-BR");
  const bookBtn = b => `<button type="button" data-pass-book="${b.id}" class="${b.id === curB ? "on" : ""}"><span>${esc(b.name)}</span><small>${b.chapters}</small></button>`;
  const html = list.length && PASS.t === "az" && !f
    ? `<div class="pass-books">${list.slice().sort(azSort).map(bookBtn).join("")}</div>`
    : list.length
    ? DATA.categories.filter(c => list.some(b => b.cat === c.id)).map(c => `<p class="cat-h">${esc(c.name)}</p><div class="pass-books">${list.filter(b => b.cat === c.id).map(b => `<button type="button" data-pass-book="${b.id}" class="${b.id === curB ? "on" : ""}"><span>${esc(b.name)}</span><small>${b.chapters}</small></button>`).join("")}</div>`).join("")
    : `<p class="muted">Nenhum livro com “${esc(PASS.filter)}”.</p>`;
  if (listOnly && $("#passList")) { $("#passList").innerHTML = html; return; }
  const L0 = loadLast();
  $("#passBody").innerHTML = (L0 ? `<a class="pass-cont" href="#/biblia/${L0.b.id}/${L0.c}">${icon("book")}<span><small>Continuar leitura</small><strong>${esc(L0.b.name)} ${L0.c}</strong></span>${icon("right")}</a>` : "") + `<div class="pass-tools">${seg("pass-test", [["at", "Antigo"], ["nt", "Novo"], ["az", "A-Z"]], PASS.t, "Ordem dos livros")}
    <button type="button" class="icon-btn pass-sbtn" data-pass-search aria-controls="passFind" aria-expanded="${!!PASS.filter}" aria-label="Buscar livro" title="Buscar livro">${icon("search")}</button>
    <div class="field pass-find" id="passFind" ${PASS.filter ? "" : "hidden"}>${icon("search")}<input id="passFilter" type="search" placeholder="Buscar livro" autocomplete="off" aria-label="Buscar livro" value="${esc(PASS.filter)}"></div></div>
    <div id="passList">${html}</div>`;
  placeAll($("#passage"));
}

$("#menuBtn").addEventListener("click", () => openSide(!$("#side").classList.contains("open")));
$("#sideBtn").innerHTML = icon("panel");
$("#sideBtn").addEventListener("click", () => { prefs.side = prefs.side === "closed" ? "open" : "closed"; savePrefs(); });
$("#themeBtn").addEventListener("click", () => { prefs.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; savePrefs(); buildSettings(); });
$("#settingsBtn").addEventListener("click", () => { buildSettings(); $("#settings").showModal(); requestAnimationFrame(() => placeAll($("#settings"))); });
$("#fab").addEventListener("click", () => { $("#sheet").showModal(); });
window.addEventListener("resize", () => { updateDrawer(); placeAll(document); if (ATL.vb && $("#atlasSvg")) setVB(ATL.vb); if (!isDrawer()) openSide(false); });
window.addEventListener("hashchange", route);

/* ícones estáticos do cabeçalho */
$("#menuBtn").innerHTML = icon("menu");

$("#installBtn").innerHTML = icon("download");
$("#settingsBtn").innerHTML = icon("sliders");
$("#legendBtn").innerHTML = icon("legend");
$("#focusBtn").innerHTML = icon("expand");
$("#searchBtn").innerHTML = icon("search");
$("#legendBtn").addEventListener("click", () => { if (LEGEND) openInfo(LEGEND.title, LEGEND.html); });
$$("[data-icon]").forEach(el => el.outerHTML = icon(el.dataset.icon));
$$("dialog [data-close], [data-sel=clear]").forEach(b => b.innerHTML = icon("x"));
$("[data-rm-copy]").innerHTML = icon("list") + "Copiar";
$("[data-pass-back]").innerHTML = icon("left");
bindSearch($(".top-search"));

/* início */
STATE.first = true;
applyPrefs();
route();
document.fonts?.ready.then(() => placeAll(document));
if (!VALID.linksOk) console.warn("Há referências internas não reconhecidas (veja avisos acima).");
