/* Gera biblia-nvi.js (texto bíblico usado pelo leitor) a partir de BibliaNVI.json.
   Uso: node legacy/tools/gerar-texto.js */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "..");
const d = JSON.parse(fs.readFileSync(path.join(root, "data", "BibliaNVI.json"), "utf8").replace(/^﻿/, ""));
/* remove espaços deixados por marcas de nota de rodapé antes da pontuação */
const clean = s => String(s).replace(/\s+([,.;:!?”’)])/g, "$1").replace(/([“‘(])\s+/g, "$1").replace(/\s{2,}/g, " ").trim();
const books = d.map(b => b.chapters.map(c => c.map(clean)));
const out = "/* Texto bíblico: Nova Versão Internacional (NVI), Biblica, Inc. Fonte: BibliaNVI.json (pasta do projeto).\n   Gerado para o leitor. Estrutura: NVI.books[livro][capítulo][versículo], na ordem de DATA.books. */\nwindow.NVI = " +
  JSON.stringify({ version: "NVI", name: "Nova Versão Internacional", publisher: "Biblica", abbrevs: d.map(b => b.abbrev), books }) + ";\n";
fs.writeFileSync(path.join(root, "public", "biblia-nvi.js"), out);
console.log("biblia-nvi.js gerado (" + (out.length / 1048576).toFixed(2) + " MB)");
