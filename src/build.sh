#!/bin/sh
# Monta o index.html (arquivo único) e o sw.js a partir das partes em src/parts.
# Uso: sh src/build.sh
P="$(dirname "$0")/parts"
ROOT="$(dirname "$0")/.."
OUT="$ROOT/index.html"
{
  cat "$P/0-head.html" "$P/5-style.css" "$P/6-body.html"
  cat "$P/1-data-base.js" "$P/2-data-ref.js" "$P/3-data-overview.js"
  printf '\n/* ---------- Conteúdo ampliado (temas, glossário, linha do tempo, atlas) ---------- */\n'
  cat "$P/content/themes.js"
  printf '\nDATA.glossary = [];\n'
  for f in "$P"/content/glossary-*.js; do cat "$f"; printf '\n'; done
  cat "$P/content/timeline.js" "$P/content/atlas.js" "$P/content/journeys.js" "$P/content/trails.js"
  printf '\n/* ---------- Jesus em cada livro, orações e coleções ---------- */\nDATA.jesus = {};\nDATA.prayers = [];\nDATA.collections = { eusou: [], parabolas: [], milagres: [] };\nDATA.story = [];\nDATA.people = [];\nDATA.narrative = [];\nDATA.verses = [];\nDATA.studies = [];\n'
  for f in "$P"/content/jesus-*.js "$P"/content/prayers.js "$P"/content/collections-*.js "$P"/content/story-*.js "$P"/content/people-*.js "$P"/content/narrative-*.js "$P"/content/verses-*.js "$P"/content/carta.js "$P"/content/studies-*.js "$P"/content/armor.js "$P"/content/law.js "$P"/content/stories-at.js "$P"/content/stories-nt.js; do [ -f "$f" ] && { cat "$f"; printf '\n'; }; done
  printf '\n/* ---------- Introduções dos livros ---------- */\nDATA.bookIntros = {};\n'
  for f in "$P"/intros/g*.js; do cat "$f"; printf '\n'; done
  printf '</script>\n<script>\n'
  cat "$P/7-app.js"
  printf '</script>\n</body>\n</html>\n'
} > "$OUT"
# versão do cache offline = data e hora do build
V="$(date +%Y%m%d%H%M%S)"
sed "s/__VERSION__/$V/" "$P/sw.js" > "$ROOT/sw.js"
echo "index.html e sw.js gerados (versão $V)"
