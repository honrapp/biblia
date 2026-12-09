/* Gera o guia bíblico (módulo preservado do app original) para public/legacy/.
   Uso: node legacy/build-legacy.mjs  (roda automaticamente antes de `npm run dev` e `npm run build`)
   - guia.css      estilos do guia + camada da marca Honra
   - guia-data.js  conteúdo (temas, glossário, estudos, introduções…)
   - guia-app.js   lógica do guia (rotas em #/…)
   O HTML do guia (legacy/parts/6-body.html) é injetado no index.html pelo plugin `honraGuide` do Vite. */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const P = join(here, "parts");
const C = join(P, "content");
const OUT = join(here, "..", "public", "legacy");
mkdirSync(OUT, { recursive: true });

const read = f => readFileSync(f, "utf8");
const sorted = (dir, re) => readdirSync(dir).filter(f => re.test(f)).sort().map(f => join(dir, f));

// CSS
// Em uma camada própria (`legacy`) para não competir com as utilidades do Tailwind da área do usuário
writeFileSync(
  join(OUT, "guia.css"),
  "@layer legacy, theme, base, components, utilities;\n@layer legacy {\n" + read(join(P, "5-style.css")) + "\n" + read(join(P, "8-honra.css")) + "\n}\n",
);

// Dados: mesma ordem do build original
const parts = [];
parts.push(read(join(P, "1-data-base.js")), read(join(P, "2-data-ref.js")), read(join(P, "3-data-overview.js")));
parts.push("\n/* ---------- Conteúdo ampliado (temas, glossário, linha do tempo, atlas) ---------- */\n");
parts.push(read(join(C, "themes.js")));
parts.push("\nDATA.glossary = [];\n");
for (const f of sorted(C, /^glossary-.*\.js$/)) parts.push(read(f), "\n");
for (const f of ["timeline.js", "atlas.js", "journeys.js", "trails.js"]) parts.push(read(join(C, f)), "\n");
parts.push("\n/* ---------- Jesus em cada livro, orações e coleções ---------- */\nDATA.jesus = {};\nDATA.prayers = [];\nDATA.collections = { eusou: [], parabolas: [], milagres: [] };\nDATA.story = [];\nDATA.people = [];\nDATA.narrative = [];\nDATA.verses = [];\nDATA.studies = [];\n");
const ordered = [
  ...sorted(C, /^jesus-.*\.js$/), join(C, "prayers.js"), ...sorted(C, /^collections-.*\.js$/), ...sorted(C, /^story-.*\.js$/),
  ...sorted(C, /^people-.*\.js$/), ...sorted(C, /^narrative-.*\.js$/), ...sorted(C, /^verses-.*\.js$/), join(C, "carta.js"),
  ...sorted(C, /^studies-.*\.js$/), join(C, "armor.js"), join(C, "law.js"), join(C, "stories-at.js"), join(C, "stories-nt.js"),
];
for (const f of ordered) if (existsSync(f)) parts.push(read(f), "\n");
parts.push("\n/* ---------- Introduções dos livros ---------- */\nDATA.bookIntros = {};\n");
for (const f of sorted(join(P, "intros"), /^g.*\.js$/)) parts.push(read(f), "\n");
writeFileSync(join(OUT, "guia-data.js"), parts.join(""));

// Lógica
writeFileSync(join(OUT, "guia-app.js"), read(join(P, "7-app.js")));

console.log("guia gerado em public/legacy/");
