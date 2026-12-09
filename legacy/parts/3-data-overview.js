
/* ---------- Visão geral da Bíblia ----------
   Cada bloco tem um tipo que indica a natureza da informação:
   narrativa (resumo do que o texto conta), historia (informação histórica),
   teologia (interpretação teológica), leitura (orientação de leitura). */
DATA.overview = {
  intro: "Um mapa para quem quer entender a Bíblia como um todo antes de mergulhar em um livro ou capítulo. Cada bloco indica se está resumindo a narrativa, apresentando informação histórica, oferecendo interpretação teológica ou orientando a leitura.",
  sections: [
    { id: "o-que-e", title: "O que é a Bíblia", blocks: [
      { kind: "historia", text: "A Bíblia é uma coleção de livros escritos ao longo de muitos séculos, em hebraico, aramaico (em trechos de Daniel e Esdras, por exemplo) e grego. Reúne narrativas, leis, poesia, sabedoria, profecia, evangelhos, cartas e apocalipse. A palavra vem do grego *ta biblia*, “os livros”." },
      { kind: "historia", text: "O número de livros varia entre tradições. A NVI segue o cânon protestante, com 66 livros: 39 no Antigo Testamento e 27 no Novo. Bíblias católicas incluem livros deuterocanônicos no Antigo Testamento, e igrejas ortodoxas reconhecem outros ainda. Veja {{g:canon|cânon}}." },
      { kind: "teologia", text: "Para judeus e cristãos, esses escritos não são apenas documentos antigos, mas Escritura: palavra de Deus transmitida por meio de autores humanos, com suas línguas, estilos e contextos. As tradições cristãs concordam nesse ponto central e diferem em temas como inspiração, interpretação autorizada e relação entre Escritura e tradição." }
    ]},
    { id: "organizacao", title: "Organização do Antigo e do Novo Testamento", blocks: [
      { kind: "historia", text: "Nas Bíblias cristãs, o Antigo Testamento segue a ordem: Pentateuco, livros históricos, poéticos e sapienciais, e proféticos. A Bíblia hebraica tem os mesmos livros (no caso protestante) em outra ordem e agrupamento: Torá (Lei), Neviim (Profetas) e Ketuvim (Escritos), sigla que forma a palavra *Tanakh*." },
      { kind: "historia", text: "O Novo Testamento reúne quatro evangelhos, Atos dos Apóstolos, cartas atribuídas a Paulo, cartas gerais e o Apocalipse. A ordem não é cronológica: as cartas de Paulo, por exemplo, foram escritas antes da forma final dos evangelhos, e entre elas a ordem segue, em linhas gerais, a extensão." },
      { kind: "leitura", text: "As divisões em capítulos foram introduzidas no século XIII (atribuídas a Estêvão Langton) e as de versículos no século XVI (para o Novo Testamento, na edição de Robert Estienne, 1551). São úteis para localizar trechos, mas nem sempre coincidem com as unidades do texto: o relato da criação, por exemplo, vai de {{Gn 1:1}} a {{Gn 2:3}}." }
    ]},
    { id: "narrativa", title: "A narrativa bíblica em panorama", blocks: [
      { kind: "narrativa", text: "**Criação e ruptura.** Deus cria um mundo bom e coloca o ser humano como sua imagem. A desconfiança e a desobediência rompem as relações, e a violência se espalha ({{Gn 1-11}})." },
      { kind: "narrativa", text: "**Promessa a Abraão.** Deus chama Abraão e promete descendência, terra e bênção para todas as famílias da terra ({{Gn 12:1-3}}). A promessa passa por Isaque, Jacó e seus doze filhos." },
      { kind: "narrativa", text: "**Êxodo e aliança.** Deus liberta Israel do Egito, faz aliança no Sinai e habita no meio do povo no tabernáculo. Depois de quarenta anos no deserto, Israel chega às portas de Canaã." },
      { kind: "narrativa", text: "**Terra, reis e profetas.** Israel se estabelece na terra, passa pelo período dos juízes e pede um rei. Davi recebe a promessa de uma dinastia duradoura ({{2Sm 7}}). O reino se divide; profetas denunciam a infidelidade e anunciam juízo e esperança." },
      { kind: "narrativa", text: "**Exílio e retorno.** O reino do norte cai diante da Assíria, e Judá, diante da Babilônia. Parte do povo retorna, reconstrói o templo e os muros de Jerusalém, aguardando o cumprimento das promessas." },
      { kind: "narrativa", text: "**Jesus.** Os evangelhos apresentam Jesus de Nazaré anunciando o reino de Deus, chamando discípulos, curando e ensinando. Ele é crucificado sob Pôncio Pilatos, e os discípulos testemunham sua ressurreição." },
      { kind: "narrativa", text: "**Igreja e consumação.** O Espírito é derramado, e a mensagem se espalha de Jerusalém a Roma. As cartas orientam comunidades nascentes. O Apocalipse aponta para a consumação: novos céus e nova terra, onde Deus habita com seu povo ({{Ap 21-22}})." },
      { kind: "teologia", text: "Muitos leitores cristãos resumem esse arco em quatro movimentos: criação, queda, redenção e consumação. É um esquema interpretativo útil, mas não um título dado pela própria Bíblia; outros enfatizam a aliança, o reino ou a presença de Deus como fio condutor." }
    ]},
    { id: "temas", title: "Grandes temas que atravessam os livros", blocks: [
      { kind: "teologia", text: "Alguns temas reaparecem de Gênesis ao Apocalipse e ajudam a ligar livros muito diferentes: {{t:criacao|criação}} e nova criação; aliança; reino de Deus; a presença de Deus (jardim, tabernáculo, templo, encarnação, nova Jerusalém); {{t:pecado|pecado}} e juízo; graça e perdão; {{t:promessa|promessa}} e cumprimento; justiça para os vulneráveis; e o povo de Deus como bênção para as nações." },
      { kind: "leitura", text: "Ao identificar um tema, verifique se ele está de fato no texto lido ou se foi trazido de outro lugar. O índice de {{p:temas|temas bíblicos}} deste guia mostra apenas as passagens em que cada tema aparece com clareza." }
    ]},
    { id: "generos", title: "Gêneros literários e leitura", blocks: [
      { kind: "leitura", text: "**Narrativa.** Conta acontecimentos com seleção e ordem intencionais. Nem tudo o que é narrado é aprovado: muitas histórias mostram as consequências de escolhas erradas." },
      { kind: "leitura", text: "**Lei.** Regula a vida de Israel sob a aliança do Sinai. Os cristãos divergem sobre como ela se aplica hoje; em geral, buscam os princípios por trás das normas e leem-nas à luz de Cristo." },
      { kind: "leitura", text: "**Poesia.** Trabalha com paralelismo, imagens e emoções. Salmos expressam louvor, lamento e confiança; não devem ser lidos como tratados técnicos." },
      { kind: "leitura", text: "**Sabedoria.** Provérbios descrevem como a vida geralmente funciona, não promessas sem exceção. Jó e Eclesiastes questionam respostas simplistas." },
      { kind: "leitura", text: "**Profecia.** Os profetas falam primeiro ao seu tempo, chamando ao arrependimento e anunciando juízo e restauração. Nem toda profecia é previsão do futuro distante." },
      { kind: "leitura", text: "**Evangelhos.** Relatos sobre Jesus com objetivo de testemunho e fé. Diferenças entre eles refletem perspectivas e públicos distintos." },
      { kind: "leitura", text: "**Cartas.** Respondem a situações concretas. Conhecer a ocasião ajuda a entender o argumento." },
      { kind: "leitura", text: "**Apocalíptico.** Linguagem simbólica (números, animais, cores) para revelar a realidade por trás da história e fortalecer a perseverança." }
    ]},
    { id: "contexto", title: "Contexto histórico e geográfico", blocks: [
      { kind: "historia", text: "Os acontecimentos do Antigo Testamento ocorrem no Antigo Oriente Próximo, entre a Mesopotâmia (atual Iraque) e o Egito, com Canaã no meio: uma faixa estreita de terra, rota de comércio e de exércitos. Impérios como Egito, Assíria, Babilônia e Pérsia moldaram a história de Israel." },
      { kind: "historia", text: "O Novo Testamento se passa no mundo greco-romano do século I. A Judeia estava sob domínio romano, com governantes locais como a dinastia de Herodes. O grego era língua comum no leste do Império, o que favoreceu a difusão da mensagem cristã." },
      { kind: "historia", text: "Datas antigas são, em geral, aproximadas. A {{p:linha-do-tempo|linha do tempo}} deste guia indica quando uma data é aproximada ou discutida e separa a ordem dos acontecimentos do período de composição dos livros." }
    ]},
    { id: "relacoes", title: "Relações entre Antigo e Novo Testamento", blocks: [
      { kind: "historia", text: "Os autores do Novo Testamento citam ou aludem ao Antigo Testamento centenas de vezes, muitas vezes a partir da tradução grega conhecida como Septuaginta." },
      { kind: "teologia", text: "Para a fé cristã, o Novo Testamento apresenta Jesus como cumprimento das promessas de Israel ({{Lc 24:27}}; {{Lc 24:44}}). Esse cumprimento é entendido de várias maneiras: profecia e realização, tipologia (pessoas e eventos que prefiguram outros), continuidade de temas e nova aplicação de textos antigos." },
      { kind: "leitura", text: "Ao ler um texto do Antigo Testamento, vale perguntar primeiro o que ele significava para seus primeiros leitores e só depois como o Novo Testamento o retoma. Assim se evita tanto ignorar a leitura cristã quanto apagar o sentido original." }
    ]},
    { id: "como-ler", title: "Como compreender uma passagem em seu contexto", blocks: [
      { kind: "leitura", text: "**1. Leia a unidade inteira.** Comece e termine onde o assunto começa e termina, não apenas no versículo." },
      { kind: "leitura", text: "**2. Identifique o gênero.** Narrativa, poesia, lei ou carta pedem leituras diferentes." },
      { kind: "leitura", text: "**3. Observe o contexto literário.** O que vem antes e depois? Qual é o argumento ou a história do livro?" },
      { kind: "leitura", text: "**4. Considere o contexto histórico.** Quem escreveu, para quem, em que situação, com quais costumes?" },
      { kind: "leitura", text: "**5. Compare com outras passagens.** Diferencie citação direta, tema semelhante e ligação feita por intérpretes." },
      { kind: "leitura", text: "**6. Só então aplique.** Pergunte o que permanece válido e como esse princípio se traduz na vida atual. Este guia separa sempre “o que o texto diz”, “o que significa em seu contexto” e “como pode ser aplicado hoje”." }
    ]}
  ]
};
