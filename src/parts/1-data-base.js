/* =====================================================================
   DADOS — separados da lógica de apresentação.
   Convenções de marcação nos textos:
     {{Gn 1:26-28}}      → referência bíblica (link interno)
     {{g:id|rótulo}}      → termo do glossário
     {{t:id|rótulo}}      → tema bíblico
     *texto*              → itálico (transliterações)
     linha em branco      → novo parágrafo
   ===================================================================== */

const DATA = {};

/* ---------- Categorias literárias ---------- */
DATA.categories = [
  { id: "pentateuco",   testament: "at", name: "Pentateuco",            desc: "Os cinco livros da Lei (Torá): origens, aliança no Sinai e preparação para a entrada em Canaã." },
  { id: "historicos",   testament: "at", name: "Livros históricos",     desc: "A história de Israel da conquista de Canaã ao retorno do exílio." },
  { id: "poeticos",     testament: "at", name: "Poéticos e sapienciais", desc: "Oração, poesia e sabedoria para a vida diante de Deus." },
  { id: "prof-maiores", testament: "at", name: "Profetas maiores",      desc: "Livros proféticos mais extensos — “maiores” refere-se ao tamanho, não à importância." },
  { id: "prof-menores", testament: "at", name: "Profetas menores",      desc: "Doze livros proféticos mais breves, reunidos na tradição judaica como “os Doze”." },
  { id: "evangelhos",   testament: "nt", name: "Evangelhos",            desc: "Quatro relatos da vida, ensino, morte e ressurreição de Jesus." },
  { id: "historico-nt", testament: "nt", name: "Histórico",             desc: "A expansão da igreja de Jerusalém até Roma." },
  { id: "paulinas",     testament: "nt", name: "Cartas paulinas",       desc: "Cartas atribuídas ao apóstolo Paulo, dirigidas a igrejas e a pessoas." },
  { id: "gerais",       testament: "nt", name: "Cartas gerais",         desc: "Cartas de outros autores, em geral dirigidas a círculos amplos de leitores." },
  { id: "profetico-nt", testament: "nt", name: "Profecia apocalíptica", desc: "Revelação em linguagem simbólica sobre o governo de Deus e a consumação da história." }
];

/* ---------- Livros (cânon protestante de 66 livros, ordem da NVI) ----------
   [id, nome, abreviação, capítulos, categoria, apelidos de busca] */
DATA.books = [
  ["genesis","Gênesis","Gn",50,"pentateuco",["gen","ge"]],
  ["exodo","Êxodo","Êx",40,"pentateuco",["ex","exo"]],
  ["levitico","Levítico","Lv",27,"pentateuco",["lev"]],
  ["numeros","Números","Nm",36,"pentateuco",["num"]],
  ["deuteronomio","Deuteronômio","Dt",34,"pentateuco",["deut"]],
  ["josue","Josué","Js",24,"historicos",["jos"]],
  ["juizes","Juízes","Jz",21,"historicos",["jui"]],
  ["rute","Rute","Rt",4,"historicos",[]],
  ["1samuel","1Samuel","1Sm",31,"historicos",["1sam","isamuel","primeirosamuel"]],
  ["2samuel","2Samuel","2Sm",24,"historicos",["2sam","iisamuel","segundosamuel"]],
  ["1reis","1Reis","1Rs",22,"historicos",["1re","ireis","primeiroreis"]],
  ["2reis","2Reis","2Rs",25,"historicos",["2re","iireis","segundoreis"]],
  ["1cronicas","1Crônicas","1Cr",29,"historicos",["1cro","icronicas","primeirocronicas"]],
  ["2cronicas","2Crônicas","2Cr",36,"historicos",["2cro","iicronicas","segundocronicas"]],
  ["esdras","Esdras","Ed",10,"historicos",["esd"]],
  ["neemias","Neemias","Ne",13,"historicos",["nee"]],
  ["ester","Ester","Et",10,"historicos",["est"]],
  ["jo","Jó","Jó",42,"poeticos",["job"]],
  ["salmos","Salmos","Sl",150,"poeticos",["salmo","sal","slm"]],
  ["proverbios","Provérbios","Pv",31,"poeticos",["prov","pr"]],
  ["eclesiastes","Eclesiastes","Ec",12,"poeticos",["ecl","coelet"]],
  ["canticos","Cânticos","Ct",8,"poeticos",["cantares","cantico","canticodoscanticos","cantaresdesalomao","cantares de salomao"]],
  ["isaias","Isaías","Is",66,"prof-maiores",["isa"]],
  ["jeremias","Jeremias","Jr",52,"prof-maiores",["jer"]],
  ["lamentacoes","Lamentações","Lm",5,"prof-maiores",["lam"]],
  ["ezequiel","Ezequiel","Ez",48,"prof-maiores",["eze"]],
  ["daniel","Daniel","Dn",12,"prof-maiores",["dan"]],
  ["oseias","Oseias","Os",14,"prof-menores",["ose"]],
  ["joel","Joel","Jl",3,"prof-menores",[]],
  ["amos","Amós","Am",9,"prof-menores",[]],
  ["obadias","Obadias","Ob",1,"prof-menores",["abdias"]],
  ["jonas","Jonas","Jn",4,"prof-menores",["jon"]],
  ["miqueias","Miqueias","Mq",7,"prof-menores",["miq"]],
  ["naum","Naum","Na",3,"prof-menores",[]],
  ["habacuque","Habacuque","Hc",3,"prof-menores",["hab"]],
  ["sofonias","Sofonias","Sf",3,"prof-menores",["sof"]],
  ["ageu","Ageu","Ag",2,"prof-menores",[]],
  ["zacarias","Zacarias","Zc",14,"prof-menores",["zac"]],
  ["malaquias","Malaquias","Ml",4,"prof-menores",["mal"]],
  ["mateus","Mateus","Mt",28,"evangelhos",["mat"]],
  ["marcos","Marcos","Mc",16,"evangelhos",["mar","mr"]],
  ["lucas","Lucas","Lc",24,"evangelhos",["luc"]],
  ["joao","João","Jo",21,"evangelhos",["joa"]],
  ["atos","Atos","At",28,"historico-nt",["atosdosapostolos"]],
  ["romanos","Romanos","Rm",16,"paulinas",["rom"]],
  ["1corintios","1Coríntios","1Co",16,"paulinas",["1cor","icorintios","primeiracorintios"]],
  ["2corintios","2Coríntios","2Co",13,"paulinas",["2cor","iicorintios","segundacorintios"]],
  ["galatas","Gálatas","Gl",6,"paulinas",["gal"]],
  ["efesios","Efésios","Ef",6,"paulinas",["efe"]],
  ["filipenses","Filipenses","Fp",4,"paulinas",["fil","flp"]],
  ["colossenses","Colossenses","Cl",4,"paulinas",["col"]],
  ["1tessalonicenses","1Tessalonicenses","1Ts",5,"paulinas",["1tes","itessalonicenses"]],
  ["2tessalonicenses","2Tessalonicenses","2Ts",3,"paulinas",["2tes","iitessalonicenses"]],
  ["1timoteo","1Timóteo","1Tm",6,"paulinas",["1tim","itimoteo"]],
  ["2timoteo","2Timóteo","2Tm",4,"paulinas",["2tim","iitimoteo"]],
  ["tito","Tito","Tt",3,"paulinas",["tit"]],
  ["filemom","Filemom","Fm",1,"paulinas",["filemon","flm"]],
  ["hebreus","Hebreus","Hb",13,"gerais",["heb"]],
  ["tiago","Tiago","Tg",5,"gerais",["tia"]],
  ["1pedro","1Pedro","1Pe",5,"gerais",["1ped","ipedro"]],
  ["2pedro","2Pedro","2Pe",3,"gerais",["2ped","iipedro"]],
  ["1joao","1João","1Jo",5,"gerais",["1joa","ijoao"]],
  ["2joao","2João","2Jo",1,"gerais",["2joa","iijoao"]],
  ["3joao","3João","3Jo",1,"gerais",["3joa","iiijoao"]],
  ["judas","Judas","Jd",1,"gerais",["jud"]],
  ["apocalipse","Apocalipse","Ap",22,"profetico-nt",["apo","revelacao"]]
];

/* Totais esperados para validação da navegação */
DATA.expected = { books: 66, at: 39, nt: 27, chaptersAT: 929, chaptersNT: 260 };

/* ---------- Fontes ----------
   Obras de referência consultadas como conhecimento geral. Não há citações
   literais dessas obras no guia. */
DATA.sources = [
  { id: "nvi", kind: "Tradução de referência", ref: "Bíblia Sagrada — Nova Versão Internacional (NVI). Biblica, Inc.", note: "Tradução usada como referência para nomes, abreviações e divisão de capítulos e versículos. Este guia não reproduz o texto bíblico: indica as referências para que o leitor consulte a NVI diretamente." },
  { id: "bhs", kind: "Texto original", ref: "Biblia Hebraica Stuttgartensia. Stuttgart: Deutsche Bibelgesellschaft.", note: "Texto hebraico de referência para os termos transliterados (por exemplo, bará, tselem, ʿezer)." },
  { id: "wenham", kind: "Comentário", ref: "WENHAM, Gordon J. Genesis 1–15. Word Biblical Commentary, v. 1. Waco: Word Books, 1987.", note: "Estrutura literária de Gênesis 1–3, paralelos com o santuário e discussão das fórmulas toledot." },
  { id: "hamilton", kind: "Comentário", ref: "HAMILTON, Victor P. The Book of Genesis: Chapters 1–17. NICOT. Grand Rapids: Eerdmans, 1990.", note: "Questões lexicais do hebraico e panorama de interpretações." },
  { id: "kidner", kind: "Comentário", ref: "KIDNER, Derek. Gênesis: introdução e comentário. Série Cultura Bíblica. São Paulo: Vida Nova.", note: "Comentário breve, de orientação evangélica, útil para leitura devocional e pastoral." },
  { id: "waltke", kind: "Comentário", ref: "WALTKE, Bruce K.; FREDRICKS, Cathi J. Genesis: A Commentary. Grand Rapids: Zondervan, 2001.", note: "Leitura literária e teológica de Gênesis como narrativa." },
  { id: "walton", kind: "Comentário", ref: "WALTON, John H. Genesis. NIV Application Commentary. Grand Rapids: Zondervan, 2001.", note: "Contexto do Antigo Oriente Próximo e distinção entre sentido original e aplicação." },
  { id: "walton-lost", kind: "Estudo", ref: "WALTON, John H. The Lost World of Genesis One. Downers Grove: IVP Academic, 2009.", note: "Proposta do “templo cósmico” para Gênesis 1 (uma entre várias leituras)." },
  { id: "westermann", kind: "Comentário", ref: "WESTERMANN, Claus. Genesis 1–11: A Commentary. Minneapolis: Augsburg, 1984.", note: "Comentário crítico de referência; discussão histórico-crítica das fontes." },
  { id: "fee", kind: "Hermenêutica", ref: "FEE, Gordon D.; STUART, Douglas. Entendes o que lês? São Paulo: Vida Nova.", note: "Princípios de leitura por gênero literário e distinção entre exegese e aplicação." },
  { id: "dillard", kind: "Introdução", ref: "DILLARD, Raymond B.; LONGMAN III, Tremper. Introdução ao Antigo Testamento. São Paulo: Vida Nova.", note: "Questões de autoria, data e composição dos livros do Antigo Testamento." },
  { id: "carson", kind: "Introdução", ref: "CARSON, D. A.; MOO, Douglas J. Introdução ao Novo Testamento. São Paulo: Vida Nova.", note: "Questões de autoria, data e destinatários dos livros do Novo Testamento." },
  { id: "bright", kind: "História", ref: "BRIGHT, John. História de Israel. São Paulo: Paulus.", note: "Panorama histórico de Israel; datas aproximadas e debates sobre os períodos antigos." }
];
