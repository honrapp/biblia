# Raízes

**Conheça Jesus mais de perto.**

Biblioteca bíblica digital em português do Brasil para ler a Bíblia (NVI) e aprofundar-se na Palavra: introdução a cada um dos 66 livros, temas bíblicos, glossário, linha do tempo e atlas dos principais acontecimentos.

## Como abrir

Abra `index.html` diretamente no navegador. O arquivo `biblia-nvi.js` precisa estar na mesma pasta: ele contém o texto bíblico usado pelo leitor. Não é necessário servidor, instalação ou login.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Aplicação completa (gerada a partir de `src/`) |
| `biblia-nvi.js` | Texto bíblico, gerado de `BibliaNVI.json` |
| `manifest.webmanifest`, `sw.js`, `icons/` | Aplicativo instalável (PWA) e leitura offline; `sw.js` é gerado pelo build |
| `src/parts/content/story-*.js` | História de Jesus (11 capítulos) |
| `src/parts/content/jesus-*.js` | Jesus nas Escrituras: Jesus em cada livro (66 livros) |
| `src/parts/content/prayers.js` | Orações da Bíblia |
| `src/parts/content/collections-*.js` | “Eu sou”, parábolas e milagres |
| `src/parts/` | Fontes: HTML, CSS, lógica (`7-app.js`) e dados |
| `src/parts/intros/` | Introduções dos 66 livros |
| `src/parts/content/` | Temas, glossário, linha do tempo e atlas |
| `src/tools/` | Validadores de conteúdo e gerador do texto |
| `arquivo/` | Estudos de Gênesis 1–3 da primeira versão (fora do site) |

## Atualizar

```sh
node src/tools/gerar-texto.js   # quando BibliaNVI.json mudar
sh src/build.sh                 # gera index.html a partir de src/
```

Validação do conteúdo (referências conferidas no texto da NVI):

```sh
node src/tools/validate-data.js themes src/parts/content/themes.js
node src/tools/validate-data.js glossary src/parts/content/glossary-1.js src/parts/content/glossary-2.js
node src/tools/validate-data.js timeline src/parts/content/timeline.js
node src/tools/check-verses.js
```

## Direitos autorais

O texto bíblico é da Nova Versão Internacional (NVI), © Biblica, Inc. Verifique as condições de licença antes de distribuir publicamente o texto completo.
