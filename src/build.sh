#!/bin/sh
# Monta o index.html (arquivo único) a partir das partes em src/parts.
# Uso: sh src/build.sh
P="$(dirname "$0")/parts"
OUT="$(dirname "$0")/../index.html"
{
  cat "$P/0-head.html" "$P/5-style.css" "$P/6-body.html"
  cat "$P/1-data-base.js" "$P/2-data-ref.js" "$P/3-data-overview.js"
  printf '\n/* ---------- Conteúdo ampliado (temas, glossário, linha do tempo, atlas) ---------- */\n'
  cat "$P/content/themes.js"
  printf '\nDATA.glossary = [];\n'
  for f in "$P"/content/glossary-*.js; do cat "$f"; printf '\n'; done
  cat "$P/content/timeline.js" "$P/content/atlas.js"
  printf '\n/* ---------- Introduções dos livros ---------- */\nDATA.bookIntros = {};\n'
  for f in "$P"/intros/g*.js; do cat "$f"; printf '\n'; done
  printf '</script>\n<script>\n'
  cat "$P/7-app.js"
  printf '</script>\n</body>\n</html>\n'
} > "$OUT"
echo "index.html gerado"
