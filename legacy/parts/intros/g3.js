/* Introduções: Jó, Salmos, Provérbios, Eclesiastes, Cânticos, Isaías, Jeremias, Lamentações */
Object.assign(DATA.bookIntros, {
  jo: {
    summary: "Jó é a história de um homem íntegro que perde bens, filhos e saúde sem saber que sua fidelidade está sendo posta à prova. Depois de um prólogo em prosa, o livro se torna um longo debate poético: três amigos insistem que o sofrimento é castigo pelo pecado, e Jó, que se sabe inocente, protesta e exige uma audiência com Deus. Um quarto interlocutor, Eliú, intervém, e por fim o próprio Senhor fala do meio da tempestade. O epílogo restaura a sorte de Jó e declara que os amigos não falaram de Deus corretamente.",
    keyword: "Sofrimento",
    message: "O sofrimento do justo não se explica por uma fórmula simples de retribuição, e a resposta final está em confiar no Deus soberano e sábio, mesmo sem entender todas as razões.",
    name: "O livro leva o nome de seu protagonista, em hebraico *’Iyyov*. A etimologia do nome é incerta; foram propostos sentidos como “onde está o pai?” ou uma relação com a raiz de “inimigo”, sem consenso. Na Bíblia hebraica, Jó está entre os Escritos, ao lado de Salmos e Provérbios.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro é anônimo. Uma tradição registrada no Talmude babilônico atribui sua redação a Moisés; outras tradições judaicas e cristãs propuseram autores do tempo de Salomão ou posteriores. O personagem Jó é mencionado ao lado de Noé e Daniel como exemplo de justiça ({{Ez 14:14}}) e, no Novo Testamento, como modelo de perseverança ({{Tg 5:11}})." },
      { label: "Questões discutidas", text: "Discute-se se Jó é figura histórica, personagem de uma história antiga reelaborada ou figura literária; o texto não permite decidir com segurança. Também se debate a relação entre a moldura em prosa ({{Jó 1-2}}; {{Jó 42:7-17}}) e os diálogos poéticos, e se os discursos de Eliú ({{Jó 32-37}}) e o poema sobre a sabedoria ({{Jó 28}}) fazem parte do plano original ou foram acrescentados. Muitos leitores defendem a unidade literária do livro tal como está." }
    ],
    date: "Muito incerta. O cenário da história é de tipo patriarcal (riqueza medida em rebanhos, o chefe de família oferecendo sacrifícios, longevidade de {{Jó 42:16}}), mas isso não indica a data de composição. As propostas vão do tempo de Salomão (séc. X a.C.) ao período pós-exílico (séc. VI–IV a.C.); o hebraico difícil, com vocabulário raro e influência aramaica, é usado como argumento em diferentes direções.",
    audience: "Leitores israelitas formados na tradição sapiencial, que conheciam a ideia de que Deus recompensa o justo e pune o ímpio. O livro se dirige especialmente a quem vive o choque entre essa convicção e a experiência de um sofrimento sem explicação.",
    context: "A história se passa fora de Israel, na terra de Uz ({{Jó 1:1}}), que {{Lm 4:21}} associa a Edom; outros a situam no norte da Arábia. Os amigos vêm de regiões vizinhas: Elifaz é de Temã, nome ligado a Edom ({{Jó 2:11}}). Esse cenário internacional combina com a sabedoria do Antigo Oriente Próximo, que também produziu textos sobre o sofredor justo (na Mesopotâmia e no Egito). Jó, porém, distingue-se por levar o questionamento até o próprio Deus de Israel, chamado pelo nome divino na moldura narrativa ({{g:nomes-divinos|nomes divinos}}).",
    genre: "Literatura sapiencial em forma de debate, emoldurada por narrativa em prosa. A parte poética reúne lamento, discursos de disputa, juramento de inocência ({{Jó 31}}), hino ({{Jó 28}}) e os discursos divinos sobre a criação. O leitor deve lembrar que muitas falas dos amigos são apresentadas como equivocadas ({{Jó 42:7}}): nem tudo o que o livro registra é aprovado por ele.",
    purpose: "Questionar a aplicação mecânica da doutrina da retribuição; mostrar que um justo pode sofrer sem que isso prove culpa; afirmar a legitimidade do lamento honesto diante de Deus; e conduzir o leitor da exigência de explicações à confiança no Criador, cuja sabedoria ultrapassa a compreensão humana.",
    themes: ["criacao"],
    themesText: "Os grandes temas são o sofrimento do inocente; a justiça de Deus e os limites da retribuição; a pergunta do acusador sobre se alguém serve a Deus “por nada” ({{Jó 1:9}}); o desejo de um mediador ou redentor ({{Jó 9:33}}; {{Jó 19:25}}); a sabedoria inacessível ao ser humano ({{Jó 28}}); e a {{t:criacao|criação}} como revelação da sabedoria e do poder de Deus, inclusive sobre forças que o homem não domina, como Beemote e Leviatã ({{Jó 40-41}}).",
    people: "Jó; sua esposa; os filhos e filhas de Jó; os três amigos — Elifaz de Temã, Bildade de Suá e Zofar de Naamá; Eliú, filho de Baraquel, o buzita ({{Jó 32:2}}); o acusador (em hebraico *ha-satan*, “o adversário”) na corte celeste; o Senhor.",
    places: "A terra de Uz; Temã, Suá e Naamá, de onde vêm os amigos; a corte celeste ({{Jó 1:6}}); o monte de cinzas onde Jó se assenta ({{Jó 2:8}}). Os discursos divinos percorrem o mar, as estrelas, o deserto e o mundo dos animais selvagens.",
    structure: [
      { range: "1–2", title: "Prólogo em prosa: a prova de Jó", ref: "Jó 1-2" },
      { range: "3–31", title: "Lamento de Jó, ciclos de diálogo com os amigos, hino à sabedoria e defesa final de Jó", ref: "Jó 3-31" },
      { range: "32–37", title: "Discursos de Eliú", ref: "Jó 32-37" },
      { range: "38:1–42:6", title: "Discursos do Senhor e resposta de Jó", ref: "Jó 38:1-42:6" },
      { range: "42:7-17", title: "Epílogo em prosa: o veredito divino e a restauração", ref: "Jó 42:7-17" }
    ],
    structureNote: "Os diálogos com os amigos seguem três ciclos de discursos ({{Jó 4-14}}; {{Jó 15-21}}; {{Jó 22-27}}); o terceiro ciclo é mais curto e fragmentado, e sua disposição original é discutida.",
    keyVerses: [
      { ref: "Jó 1:21", why: "Diante das perdas, Jó reconhece que tudo veio do Senhor e continua a bendizê-lo." },
      { ref: "Jó 19:25", why: "No auge da angústia, Jó afirma que seu redentor (*go’el*) vive e o defenderá; texto lido por cristãos à luz da ressurreição." },
      { ref: "Jó 28:28", why: "Resume a tradição sapiencial: a verdadeira sabedoria é temer ao Senhor e afastar-se do mal." },
      { ref: "Jó 38:4", why: "Deus responde com perguntas sobre a criação, deslocando Jó do centro da questão." },
      { ref: "Jó 42:5-6", why: "Jó passa de conhecer a Deus “por ouvir falar” a encontrá-lo, e retira suas palavras (paráfrase)." }
    ],
    contribution: "Jó impede que a sabedoria bíblica se reduza a uma regra automática de causa e efeito. Ao lado de Provérbios, mostra que a ordem moral do mundo é real, mas não transparente; ao lado dos Salmos de lamento, legitima a queixa sincera dentro da fé. Prepara a leitura de outros justos que sofrem, até o sofrimento de Cristo.",
    connections: [
      { ref: "Tg 5:11", text: "Tiago apresenta Jó como exemplo de perseverança e destaca a misericórdia do Senhor no desfecho." },
      { ref: "Jo 9:1-3", text: "Jesus rejeita a ideia de que a cegueira de um homem fosse castigo por pecado dele ou dos pais, na linha da crítica de Jó à retribuição simplista." },
      { ref: "1Co 3:19", text: "Paulo cita {{Jó 5:13}}, de um discurso de Elifaz, para falar da sabedoria deste mundo diante de Deus." },
      { ref: "Rm 11:33-36", text: "O louvor de Paulo à sabedoria insondável de Deus inclui uma alusão a {{Jó 41:11}}." },
      { ref: "Ez 14:14", text: "Jó é lembrado, com Noé e Daniel, como exemplo proverbial de justiça." }
    ],
    lessons: "Jó ensina que o sofrimento não deve ser interpretado apressadamente como castigo, nem pelo sofredor nem por quem o consola. Os amigos começam bem, sentando-se em silêncio com Jó ({{Jó 2:13}}), e erram quando transformam a teologia em acusação. O livro autoriza o leitor a levar a Deus perguntas honestas e mostra que a fé pode sobreviver sem receber todas as respostas.",
    sources: ["dillard", "fee", "nvi"]
  },

  salmos: {
    summary: "Salmos é a coleção de 150 orações e cânticos de Israel, usados no culto do templo e na devoção pessoal. Reúne louvores ao Criador e Rei, lamentos de indivíduos e da comunidade, ações de graças, confissões de pecado, poemas sobre a Lei e cânticos sobre o rei davídico. Organizado em cinco livros, começa com a bênção de quem medita na Lei ({{Sl 1}}) e termina com um convite a que tudo o que respira louve ao Senhor ({{Sl 150}}). Ao longo do livro, predomina o movimento do lamento para o louvor.",
    keyword: "Louvor",
    message: "Deus é o Rei soberano que ouve o clamor do seu povo, e por isso toda a vida, na alegria e na angústia, pode ser vivida como oração e louvor diante dele.",
    name: "O título hebraico é *Tehillim*, “louvores”. O nome em português vem do grego *Psalmoi*, termo usado na Septuaginta para cânticos acompanhados de instrumento de cordas; um manuscrito antigo dessa tradução usa *Psalterion*, de onde vem “Saltério”.",
    authorship: [
      { label: "Atribuição tradicional", text: "Os títulos do texto hebraico associam 73 salmos a Davi; outros a Asafe ({{Sl 50}}; {{Sl 73-83}}), aos filhos de Corá (por exemplo, {{Sl 42}}; {{Sl 84}}), a Salomão ({{Sl 72}}; {{Sl 127}}), a Moisés ({{Sl 90}}), a Hemã ({{Sl 88}}) e a Etã ({{Sl 89}}). Cerca de cinquenta não têm autor indicado. O Novo Testamento cita Davi como autor de vários salmos ({{Mc 12:36}}; {{At 2:25}})." },
      { label: "Questões discutidas", text: "A preposição hebraica dos títulos (*le-*) pode significar “de”, “para”, “dedicado a” ou “no estilo de”, o que deixa aberta a relação com o autor. Os títulos são antigos (já aparecem, com variações, na Septuaginta e em Qumran), mas muitos estudiosos os consideram acréscimos editoriais; outros os tomam como informação confiável. Há também diferença de numeração: a Septuaginta e a Vulgata unem {{Sl 9}} e {{Sl 10}}, bem como {{Sl 114}} e {{Sl 115}}, e dividem {{Sl 116}} e {{Sl 147}}, de modo que entre os salmos 10 e 147 sua numeração costuma ficar um número abaixo da hebraica. Em muitos salmos, a numeração dos versículos também difere conforme o título seja contado ou não como versículo 1." }
    ],
    date: "Os salmos foram compostos ao longo de vários séculos. A tradição liga o mais antigo a Moisés ({{Sl 90}}) e grande parte ao tempo de Davi (séc. X a.C.); outros refletem claramente o exílio ou o pós-exílio ({{Sl 126}}; {{Sl 137}}). A compilação final é geralmente situada no período persa ou no início do helenístico; os manuscritos de Qumran mostram que a ordem dos últimos livros ainda variava em alguns círculos.",
    audience: "O povo de Israel reunido para o culto, especialmente no templo de Jerusalém, e também o fiel em oração pessoal. Com o tempo, o Saltério tornou-se o livro de oração da sinagoga e da Igreja.",
    context: "Muitos salmos pressupõem o templo de Jerusalém, as festas de peregrinação e a monarquia davídica; alguns títulos remetem a episódios da vida de Davi, como a fuga de Absalão ({{Sl 3}}) e o pecado com Bate-Seba ({{Sl 51}}). Outros nascem da destruição de Jerusalém e do exílio na Babilônia ({{Sl 74}}; {{Sl 137}}). A poesia de Israel compartilha formas e imagens com a do Antigo Oriente Próximo (hinos cananeus e mesopotâmicos), mas as dirige ao único Senhor. Termos como *selá*, que aparece dezenas de vezes, provavelmente são indicações musicais ou litúrgicas de sentido incerto.",
    genre: "Poesia lírica, marcada pelo paralelismo (a segunda linha repete, contrasta ou desenvolve a primeira). Os estudiosos distinguem tipos: hinos de louvor, lamentos individuais e coletivos (o tipo mais frequente), ações de graças, salmos de confiança, salmos reais, salmos sapienciais e da Lei ({{Sl 1}}; {{Sl 19}}; {{Sl 119}}) e salmos imprecatórios. Alguns são acrósticos alfabéticos, como {{Sl 119}}. Por serem orações, os salmos falam a Deus e não apenas sobre Deus; isso orienta sua interpretação.",
    purpose: "Oferecer ao povo de Deus uma linguagem inspirada para louvar, lamentar, confessar, agradecer e esperar; ensinar a confiar no Senhor como Rei e refúgio; celebrar a aliança com Davi e sustentar a esperança no rei ungido; e formar a vida diante de Deus pela meditação na sua Lei.",
    themes: ["criacao", "imagem-de-deus", "pecado", "promessa", "descanso"],
    themesText: "O Senhor como Rei sobre a {{t:criacao|criação}} e as nações ({{Sl 93}}; {{Sl 96-99}}); o Criador louvado pela obra de suas mãos ({{Sl 8}}; {{Sl 19}}; {{Sl 104}}); a dignidade humana como governo delegado sobre a criação ({{Sl 8:4-8}}); o lamento e a confiança em meio à aflição ({{Sl 13}}; {{Sl 22}}); confissão e perdão ({{Sl 32}}; {{Sl 51}}); a Lei como caminho de vida ({{Sl 1}}; {{Sl 119}}); o rei ungido e a promessa a Davi ({{Sl 2}}; {{Sl 89}}; {{Sl 110}}); Sião como lugar da presença de Deus; e o “descanso” negado à geração rebelde do deserto ({{Sl 95:11}}).",
    people: "Davi; Asafe; os filhos de Corá; Salomão; Moisés; Hemã e Etã; o rei ungido; o justo e o ímpio como figuras recorrentes; personagens da história de Israel recordados em salmos históricos, como Abraão, Moisés, Arão e Fineias ({{Sl 105-106}}).",
    places: "Jerusalém e Sião, com o templo; o Egito e o mar Vermelho ({{Sl 106}}; {{Sl 136}}); o deserto, Massá e Meribá ({{Sl 95:8}}); o Líbano e o Hermom; os rios da Babilônia ({{Sl 137}}).",
    structure: [
      { range: "1–41", title: "Livro I: predominam salmos atribuídos a Davi", ref: "Sl 1-41" },
      { range: "42–72", title: "Livro II: salmos dos filhos de Corá, de Davi e de Salomão", ref: "Sl 42-72" },
      { range: "73–89", title: "Livro III: Asafe e Corá; a crise da aliança davídica", ref: "Sl 73-89" },
      { range: "90–106", title: "Livro IV: o Senhor reina; retorno a Moisés", ref: "Sl 90-106" },
      { range: "107–150", title: "Livro V: ação de graças, Lei, peregrinação e louvor final", ref: "Sl 107-150" }
    ],
    structureNote: "Cada um dos cinco livros termina com uma doxologia ({{Sl 41:13}}; {{Sl 72:18-19}}; {{Sl 89:52}}; {{Sl 106:48}}), e {{Sl 146-150}} formam o fecho de louvor do conjunto. Alguns estudiosos propõem que a sequência dos livros conta uma história, da instauração da monarquia davídica ({{Sl 2}}) à sua crise ({{Sl 89}}) e à afirmação de que o Senhor reina ({{Sl 93-99}}); a proposta é influente, mas discutida.",
    keyVerses: [
      { ref: "Sl 1:1-2", why: "Abre o Saltério apresentando a felicidade de quem se deleita na Lei do Senhor e medita nela." },
      { ref: "Sl 22:1", why: "Grito de abandono que Jesus faz seu na cruz ({{Mt 27:46}}); o salmo segue até o louvor e a esperança." },
      { ref: "Sl 51:10", why: "Pedido de um coração puro e de um espírito renovado; modelo de arrependimento." },
      { ref: "Sl 110:1", why: "O Senhor convida o rei a sentar-se à sua direita; um dos textos do AT mais usados no NT para falar de Cristo." },
      { ref: "Sl 150:6", why: "Conclusão do livro: tudo o que tem fôlego é chamado a louvar ao Senhor." }
    ],
    contribution: "Salmos é a resposta orante de Israel à revelação de Deus na criação, na Lei e na história. Dá forma poética às grandes linhas da fé bíblica — o reinado de Deus, a aliança, o pecado e o perdão, a promessa messiânica — e ensina que a relação com Deus inclui alegria e protesto. É o livro do AT mais citado no NT, especialmente para interpretar a morte, a ressurreição e a exaltação de Jesus.",
    connections: [
      { ref: "Lc 24:44", text: "Jesus ressuscitado inclui os Salmos entre as Escrituras que falam a respeito dele." },
      { ref: "At 2:25-36", text: "Pedro lê {{Sl 16}} e {{Sl 110}} como anúncio da ressurreição e da exaltação do Messias." },
      { ref: "Hb 2:6-9", text: "{{Sl 8:4-6}} é aplicado a Jesus, o homem em quem se cumpre o domínio prometido à humanidade." },
      { ref: "Hb 3:7-4:11", text: "A advertência de {{Sl 95}} e o tema do descanso são aplicados à comunidade cristã." },
      { ref: "Cl 3:16", text: "Os cristãos são exortados a ensinar e admoestar uns aos outros com salmos, hinos e cânticos espirituais." }
    ],
    lessons: "Os Salmos ensinam a orar com toda a vida: a alegria, a culpa, o medo, a raiva e a dúvida podem ser levados a Deus. Os lamentos mostram que a fé não exige fingimento, e os salmos imprecatórios, difíceis para o leitor cristão, entregam a Deus o desejo de justiça em vez de praticar vingança. Ler os Salmos em sequência também forma uma visão de Deus como Rei sobre a história e sobre a vida pessoal.",
    sources: ["dillard", "fee", "nvi"]
  },

  proverbios: {
    summary: "Provérbios reúne ensinamentos de sabedoria para a vida diária em Israel. Os nove primeiros capítulos trazem discursos de um pai ao filho e poemas em que a Sabedoria, personificada como mulher, convida os jovens a segui-la. Seguem-se coleções de ditos breves sobre fala, trabalho, dinheiro, família, amizade, justiça e governo. O livro termina com as palavras de Agur e do rei Lemuel e com o poema sobre a mulher de valor.",
    keyword: "Sabedoria",
    message: "O temor do Senhor é o princípio da sabedoria, e viver sabiamente é ordenar todas as áreas da vida segundo o caminho de Deus.",
    name: "O título hebraico vem das primeiras palavras, *Mishlê Shelomoh*, “provérbios de Salomão”. A palavra *mashal* tem sentido amplo: dito, comparação, sentença ou poema didático. O nome em português segue o latim *Proverbia*; na Septuaginta, o livro se chama *Paroimiai*.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro associa-se a Salomão ({{Pv 1:1}}; {{Pv 10:1}}; {{Pv 25:1}}), cuja sabedoria e produção de provérbios são lembradas em {{1Rs 4:29-34}}. O próprio livro, porém, indica outros autores e editores: “palavras dos sábios” ({{Pv 22:17}}; {{Pv 24:23}}), os homens de Ezequias que copiaram provérbios salomônicos ({{Pv 25:1}}), Agur ({{Pv 30:1}}) e o rei Lemuel, que transmite o ensino de sua mãe ({{Pv 31:1}})." },
      { label: "Questões discutidas", text: "A seção {{Pv 22:17-24:22}} tem paralelos notáveis com a *Instrução de Amenemope*, texto sapiencial egípcio; a maioria dos estudiosos entende que o autor israelita adaptou material egípcio, embora a direção e o grau da dependência sejam discutidos. Muitos datam {{Pv 1-9}} mais tarde que as coleções de ditos, enquanto outros defendem que o prólogo pode ser antigo. A origem de Agur e Lemuel é desconhecida; *massa* em {{Pv 30:1}} e {{Pv 31:1}} pode significar “oráculo” ou referir-se a um povo do norte da Arábia ({{Gn 25:14}})." }
    ],
    date: "O livro cresceu ao longo de séculos. As coleções salomônicas remontam, segundo a tradição, ao séc. X a.C.; a atividade dos homens de Ezequias situa-se por volta de 700 a.C. A forma final é incerta: muitos a situam no exílio ou no período persa.",
    audience: "Em primeiro lugar, jovens em formação, tratados como “meu filho” ({{Pv 1:8}}), possivelmente no contexto da família, da corte ou de escolas de escribas; mas o livro também se dirige aos simples e aos já sábios ({{Pv 1:4-5}}). O ensino é prático e voltado para a vida comum.",
    context: "A sabedoria era uma tradição internacional no Antigo Oriente Próximo: Egito e Mesopotâmia produziram instruções de pais a filhos e coleções de ditos. Israel participa dessa tradição, mas a fundamenta no temor do Senhor. O cenário é o da vida urbana e agrária: as portas e praças da cidade, onde se faziam negócios e julgamentos ({{Pv 1:20-21}}; {{Pv 31:23}}), a casa, o campo, o mercado e a corte do rei.",
    genre: "Literatura sapiencial: instruções, poemas e sobretudo ditos breves em paralelismo. Os provérbios descrevem como a vida costuma funcionar sob a ordem de Deus; não são promessas incondicionais nem leis para todos os casos. O próprio livro coloca lado a lado ditos que parecem opostos ({{Pv 26:4-5}}), mostrando que a sabedoria exige discernimento para aplicá-los.",
    purpose: "Formar pessoas sábias, justas e prudentes ({{Pv 1:2-6}}); ensinar a escolher o caminho da vida e evitar o da morte; aplicar o temor do Senhor ao trabalho, à fala, à sexualidade, ao uso do dinheiro e às relações sociais.",
    themes: ["criacao", "trabalho", "homem-mulher"],
    themesText: "O temor do Senhor como fundamento ({{Pv 1:7}}; {{Pv 9:10}}); os dois caminhos, do sábio e do tolo; a Sabedoria presente na {{t:criacao|criação}} ({{Pv 3:19-20}}; {{Pv 8:22-31}}); o {{t:trabalho|trabalho}} diligente em contraste com a preguiça ({{Pv 6:6-11}}; {{Pv 10:4}}); o poder da palavra; riqueza e pobreza; justiça para o pobre; fidelidade conjugal e o perigo do adultério ({{Pv 5}}; {{Pv 7}}); e a mulher de valor ({{Pv 31:10-31}}).",
    people: "Salomão; os homens de Ezequias; Agur, filho de Jaque; o rei Lemuel e sua mãe. Além deles, figuras-tipo: o pai e o filho, a Sabedoria e a Insensatez personificadas ({{Pv 9}}), a mulher adúltera, o tolo, o preguiçoso, o zombador, o justo e o ímpio, e a mulher de valor.",
    places: "Poucos lugares geográficos: Jerusalém está implícita como sede do rei. O livro se passa em espaços típicos — as ruas, praças e portas da cidade, a casa, o campo e a vinha ({{Pv 24:30-34}}).",
    structure: [
      { range: "1–9", title: "Prólogo: discursos do pai e poemas da Sabedoria", ref: "Pv 1-9" },
      { range: "10:1–22:16", title: "Primeira coleção de provérbios de Salomão", ref: "Pv 10:1-22:16" },
      { range: "22:17–24:34", title: "Palavras dos sábios", ref: "Pv 22:17-24:34" },
      { range: "25–29", title: "Provérbios de Salomão copiados pelos homens de Ezequias", ref: "Pv 25-29" },
      { range: "30–31", title: "Palavras de Agur e de Lemuel; a mulher de valor", ref: "Pv 30-31" }
    ],
    structureNote: "As divisões são marcadas por títulos no próprio texto. O livro começa e termina com figuras femininas: a Sabedoria que chama ({{Pv 1:20-33}}) e a mulher de valor que a encarna na vida cotidiana ({{Pv 31:10-31}}), poema escrito em acróstico alfabético.",
    keyVerses: [
      { ref: "Pv 1:7", why: "Lema do livro: o temor do Senhor é o princípio do conhecimento, e os tolos desprezam a instrução." },
      { ref: "Pv 3:5-6", why: "Convite a confiar no Senhor de todo o coração, e não no próprio entendimento." },
      { ref: "Pv 8:22-31", why: "A Sabedoria personificada está presente com Deus antes e durante a criação." },
      { ref: "Pv 16:9", why: "O ser humano planeja, mas é o Senhor quem dirige seus passos." },
      { ref: "Pv 31:30", why: "A beleza passa, mas a mulher que teme ao Senhor será elogiada; conclusão que retoma o lema do livro." }
    ],
    contribution: "Provérbios mostra que a fé de Israel alcança a vida comum: a forma de falar, trabalhar, negociar e conviver também é assunto do temor do Senhor. Junto com Jó e Eclesiastes, compõe a literatura sapiencial do AT; Provérbios apresenta a regra geral da ordem moral, que os outros dois livros submetem a exame.",
    connections: [
      { ref: "Mt 12:42", text: "Jesus afirma que nele está alguém maior do que Salomão, o sábio por excelência." },
      { ref: "1Co 1:24-30", text: "Paulo apresenta Cristo como sabedoria de Deus; com {{Cl 2:3}}, muitos intérpretes relacionam isso à Sabedoria de {{Pv 8}}." },
      { ref: "Hb 12:5-11", text: "A disciplina paterna de Deus é ensinada citando {{Pv 3:11-12}}." },
      { ref: "Rm 12:20", text: "Paulo cita {{Pv 25:21-22}} ao ensinar a vencer o mal com o bem." },
      { ref: "Tg 3:13-18", text: "Tiago contrasta a sabedoria do alto com a terrena, em linguagem próxima à de Provérbios." }
    ],
    lessons: "Provérbios ensina que a santidade se expressa em escolhas pequenas e repetidas: controlar a língua, trabalhar com diligência, ser honesto nos negócios, ouvir conselhos e guardar a fidelidade conjugal. Também previne contra o uso de um provérbio isolado como garantia de resultado: a sabedoria do livro pede discernimento, e Jó e Eclesiastes lembram que a vida nem sempre segue o padrão esperado.",
    sources: ["dillard", "fee", "nvi"]
  },

  eclesiastes: {
    summary: "Eclesiastes registra a reflexão de um sábio, chamado Coélet, sobre o sentido da vida “debaixo do sol”. Ele investiga sabedoria, prazer, trabalho, riqueza e poder e conclui repetidamente que tudo é *hevel* — vapor, sopro, algo passageiro e incompreensível. A morte iguala sábios e tolos, e a justiça nem sempre se cumpre nesta vida. Ainda assim, o livro recomenda receber com alegria o alimento, o trabalho e o amor como dons de Deus, e termina com o chamado a temer a Deus e guardar seus mandamentos.",
    keyword: "Vaidade",
    message: "A vida debaixo do sol é passageira e escapa ao controle humano; por isso, o sábio teme a Deus e desfruta com gratidão os dons de cada dia.",
    name: "O título hebraico é *Qohelet*, palavra ligada a *qahal*, “assembleia”, que designa alguém que reúne ou se dirige a uma assembleia; costuma ser traduzida por “mestre” ou “pregador”. O título português vem do grego *Ekklesiastes*, da mesma família de *ekklesia*. Na tradição judaica, é um dos cinco rolos (*Megilot*) e é lido na festa dos Tabernáculos.",
    authorship: [
      { label: "Atribuição tradicional", text: "As tradições judaica e cristã atribuíram o livro a Salomão, pois o autor se apresenta como “filho de Davi, rei em Jerusalém” ({{Ec 1:1}}; {{Ec 1:12}}) e descreve sabedoria, riqueza e obras que lembram o reinado salomônico ({{Ec 1:16}}; {{Ec 2:4-9}})." },
      { label: "Questões discutidas", text: "O nome de Salomão nunca aparece, e a identificação real se limita, na prática, aos dois primeiros capítulos. O hebraico apresenta traços considerados tardios, com aramaísmos e possíveis palavras persas (por exemplo, o termo traduzido por “jardins” ou “parques” em {{Ec 2:5}}). Por isso, muitos estudiosos, inclusive conservadores, entendem que um sábio posterior usou Salomão como persona literária; outros mantêm a autoria salomônica. O epílogo ({{Ec 12:9-14}}) fala de Coélet na terceira pessoa, o que sugere a mão de um editor." }
    ],
    date: "Discutida. Na visão tradicional, séc. X a.C. Muitos estudiosos situam a composição entre os séculos V e III a.C. (período persa ou início do helenístico), com base na linguagem. Fragmentos encontrados em Qumran mostram que o livro já circulava no séc. II a.C.",
    audience: "Leitores formados na tradição sapiencial de Israel, provavelmente jovens ({{Ec 11:9}}; {{Ec 12:1}}) e pessoas tentadas a buscar segurança na sabedoria, no sucesso ou na riqueza. O livro conversa também com quem já percebeu que a vida não se encaixa em fórmulas.",
    context: "Coélet observa a vida a partir de Jerusalém e de uma posição de privilégio: fala de construções, servos, tesouros, cantores e administração ({{Ec 2:4-8}}), mas também de opressão e injustiça nos tribunais ({{Ec 3:16}}; {{Ec 4:1}}). O livro dialoga com Gênesis — a humanidade feita do pó e o trabalho marcado pela fadiga ({{Ec 3:20}}; {{Ec 12:7}}) — e com a sabedoria tradicional de Provérbios. Fontes rabínicas registram debates antigos sobre sua inclusão entre os livros sagrados ({{g:canon|cânon}}).",
    genre: "Literatura sapiencial reflexiva, que combina autobiografia em primeira pessoa (com uma ficção régia em {{Ec 1:12-2:26}}), observações, provérbios ({{Ec 7}}; {{Ec 10}}) e poemas ({{Ec 1:4-11}}; {{Ec 3:1-8}}; {{Ec 12:1-7}}). O livro alterna afirmações aparentemente contraditórias, e o leitor deve acompanhar o argumento todo, sem isolar frases.",
    purpose: "Desmontar falsas seguranças: a sabedoria, o prazer, o trabalho e a riqueza não garantem ganho duradouro “debaixo do sol”. Levar o leitor a aceitar seus limites diante da morte e do mistério de Deus, a desfrutar os bons dons de cada dia e a viver no temor de Deus, que julgará todas as obras ({{Ec 12:13-14}}).",
    themes: ["criacao", "trabalho", "pecado", "homem-mulher"],
    themesText: "O caráter passageiro de tudo (*hevel*, cerca de 38 vezes); o proveito do {{t:trabalho|trabalho}} humano ({{Ec 1:3}}; {{Ec 2:18-23}}); a morte como destino comum ({{Ec 3:19-21}}; {{Ec 9:2-3}}); os tempos determinados por Deus ({{Ec 3:1-8}}); a eternidade posta no coração humano sem que se possa compreender toda a obra de Deus ({{Ec 3:11}}); a humanidade criada reta que buscou muitos desvios ({{Ec 7:29}}); a alegria como dom ({{Ec 2:24-25}}; {{Ec 5:18-20}}; {{Ec 9:7-10}}), incluindo a vida com a mulher amada ({{Ec 9:9}}); e o Criador lembrado na juventude ({{Ec 12:1}}).",
    people: "Coélet, apresentado como filho de Davi e rei em Jerusalém; o editor que fala dele no epílogo; figuras-tipo, como o sábio e o tolo, o rico, o rei e o oprimido.",
    places: "Jerusalém; o mundo “debaixo do sol” como cenário de observação; a casa de Deus ({{Ec 5:1}}); jardins, pomares e reservatórios construídos pelo rei ({{Ec 2:5-6}}).",
    structure: [
      { range: "1:1-11", title: "Título e poema: tudo é passageiro", ref: "Ec 1:1-11" },
      { range: "1:12–6:9", title: "A busca do rei: sabedoria, prazer, trabalho e riqueza", ref: "Ec 1:12-6:9" },
      { range: "6:10–11:6", title: "O que o ser humano não sabe: sabedoria limitada diante de Deus", ref: "Ec 6:10-11:6" },
      { range: "11:7–12:8", title: "Juventude, velhice e morte", ref: "Ec 11:7-12:8" },
      { range: "12:9-14", title: "Epílogo: temer a Deus e guardar seus mandamentos", ref: "Ec 12:9-14" }
    ],
    structureNote: "A estrutura do livro é muito discutida, e esta divisão é apenas uma proposta. O refrão “tudo é *hevel*” emoldura o conjunto ({{Ec 1:2}}; {{Ec 12:8}}).",
    keyVerses: [
      { ref: "Ec 1:2", why: "Tese inicial, que define o tom do livro: tudo é *hevel*, sopro passageiro." },
      { ref: "Ec 3:11", why: "Deus faz tudo apropriado a seu tempo e põe no coração humano a eternidade, sem que se compreenda toda a sua obra." },
      { ref: "Ec 5:18-19", why: "Comer, beber e alegrar-se no trabalho é apresentado como porção e dom de Deus." },
      { ref: "Ec 12:1", why: "Chamado a lembrar-se do Criador na juventude, antes da decadência da velhice." },
      { ref: "Ec 12:13-14", why: "Conclusão do epílogo: temer a Deus e guardar seus mandamentos, pois ele julgará todas as obras." }
    ],
    contribution: "Eclesiastes dá voz bíblica à pergunta sobre o sentido da vida diante da morte e dos limites humanos. Funciona como contrapeso à leitura otimista e mecânica da sabedoria e mostra que a fé pode olhar com franqueza para a fragilidade do mundo. Ao mesmo tempo, aponta para um juízo e um sentido que ultrapassam o que se vê “debaixo do sol”.",
    connections: [
      { ref: "Gn 3:17-19", text: "O trabalho penoso e o retorno ao pó, centrais em Eclesiastes, remetem à sentença do Éden." },
      { ref: "Rm 8:20-21", text: "Paulo fala da criação submetida à “futilidade”, palavra grega que a Septuaginta usa para traduzir *hevel*; muitos veem aqui um eco de Eclesiastes, agora com esperança de libertação." },
      { ref: "Lc 12:16-21", text: "A parábola do rico insensato retoma o tema da riqueza acumulada que outro desfrutará ({{Ec 2:18-21}})." },
      { ref: "Tg 4:13-15", text: "A vida é comparada a uma neblina passageira, e os planos humanos são submetidos à vontade do Senhor." },
      { ref: "1Co 15:58", text: "Em contraste com o trabalho “debaixo do sol”, Paulo afirma que o trabalho no Senhor não é vão, à luz da ressurreição." }
    ],
    lessons: "Eclesiastes convida o leitor a abandonar a ilusão de controle e a desconfiar de projetos que prometem sentido definitivo pelo sucesso, pelo conhecimento ou pelo consumo. Ensina a receber o presente — a refeição, o trabalho, a amizade, o casamento — como dom de Deus, sem idolatrá-lo. Também legitima a honestidade diante das injustiças e da morte, dentro de uma fé que teme a Deus.",
    sources: ["dillard", "fee", "nvi"]
  },

  canticos: {
    summary: "Cânticos é uma coleção de poemas de amor entre uma jovem e seu amado, em diálogo, com intervenções de um coro, as “filhas de Jerusalém”. Os poemas celebram o desejo, a beleza do corpo, a busca, a separação e o reencontro, usando imagens de jardins, vinhas, animais e perfumes. O amado é apresentado ora como rei, ora como pastor, e a jovem fala com voz própria e marcante. O livro culmina na afirmação de que o amor é forte como a morte.",
    keyword: "Amor",
    message: "O amor entre homem e mulher, com seu desejo e sua fidelidade, é um dom bom e poderoso, a ser celebrado e guardado.",
    name: "O título hebraico é *Shir ha-Shirim*, “Cântico dos cânticos”, forma de superlativo que significa “o mais belo dos cânticos”. O livro também é chamado “Cântico de Salomão” (a partir de {{Ct 1:1}}). Na tradição judaica, é um dos cinco rolos (*Megilot*) e é lido na Páscoa.",
    authorship: [
      { label: "Atribuição tradicional", text: "O título associa o livro a Salomão ({{Ct 1:1}}), a quem {{1Rs 4:32}} atribui mais de mil cânticos; Salomão também aparece em {{Ct 3:7-11}} e {{Ct 8:11-12}}. A tradição judaica e a cristã o consideraram autor." },
      { label: "Questões discutidas", text: "A expressão do título pode significar “de Salomão”, “para Salomão” ou “a respeito de Salomão”. Traços linguísticos (como certas formas gramaticais e possíveis palavras de origem persa ou grega, por exemplo em {{Ct 3:9}} e {{Ct 4:13}}) levam muitos a datar o texto mais tarde. Debate-se ainda se o livro é um poema unificado, um drama com dois ou três personagens (em uma leitura, Salomão, a jovem e um pastor rival) ou uma antologia de poemas de amor com temas comuns." }
    ],
    date: "Incerta. Na visão tradicional, séc. X a.C. Propostas críticas vão do período monárquico ao persa ou helenístico (séc. V–III a.C.); poemas mais antigos podem ter sido reunidos mais tarde.",
    audience: "Israelitas, provavelmente em contexto de celebração do amor e do casamento; o refrão dirigido às “filhas de Jerusalém” sugere também um propósito de instrução sobre o amor ({{Ct 2:7}}). Ao longo da história, judeus e cristãos o leram também como palavra sobre a relação entre Deus e seu povo.",
    context: "A poesia amorosa era conhecida no Antigo Oriente Próximo, especialmente no Egito, onde cânticos de amor usam imagens semelhantes (jardim, irmã como termo de afeto, perfumes). O livro reflete a paisagem de Israel e regiões vizinhas, a vida rural de pastores e vinhateiros e o luxo da corte. O nome de Deus não aparece de forma explícita; discute-se se a expressão em {{Ct 8:6}} contém uma forma abreviada do nome divino. Fontes rabínicas registram debates sobre a inclusão do livro no {{g:canon|cânon}}, e a Mishná atribui ao rabino Aqiba uma defesa enfática de sua santidade.",
    genre: "Poesia lírica de amor, com diálogos, descrições do corpo da pessoa amada (em {{Ct 4:1-7}} e {{Ct 5:10-16}}), cenas de busca e refrões. A linguagem é sensual e metafórica; muitas imagens só se entendem a partir do mundo cultural antigo.",
    purpose: "Na leitura literal, celebrar o amor humano, o desejo e a união como dons de Deus, e ensinar a esperar o tempo certo para o amor ({{Ct 2:7}}). Em leituras alegóricas, judaicas e cristãs, o livro expressa o amor de Deus por Israel, de Cristo pela Igreja ou pela alma do fiel.",
    themes: ["homem-mulher", "criacao"],
    themesText: "O amor mútuo entre {{t:homem-mulher|homem e mulher}} ({{Ct 2:16}}; {{Ct 6:3}}); o desejo e a beleza do corpo; a ausência e a busca ({{Ct 3:1-4}}; {{Ct 5:2-8}}); o jardim como imagem do amor e da intimidade ({{Ct 4:12-5:1}}), que muitos relacionam ao Éden; a natureza em florescimento como cenário do amor ({{Ct 2:10-13}}); e a força exclusiva e indomável do amor ({{Ct 8:6-7}}).",
    people: "A jovem, chamada sulamita ({{Ct 6:13}}); o amado; o rei Salomão; as filhas de Jerusalém; os irmãos da jovem ({{Ct 1:6}}; {{Ct 8:8-9}}); os guardas da cidade ({{Ct 3:3}}; {{Ct 5:7}}).",
    places: "Jerusalém; En-Gedi ({{Ct 1:14}}); a planície de Sarom ({{Ct 2:1}}); Gileade; o Líbano, Amana, Senir e Hermom ({{Ct 4:8}}); Tirza; Hesbom; Damasco; o monte Carmelo; Baal-Hamom ({{Ct 8:11}}); as tendas de Quedar ({{Ct 1:5}}).",
    structure: [
      { range: "1:1–2:7", title: "Título; desejo e primeiro encontro", ref: "Ct 1:1-2:7" },
      { range: "2:8–3:5", title: "O convite da primavera e a busca noturna", ref: "Ct 2:8-3:5" },
      { range: "3:6–5:1", title: "O cortejo real e a união no jardim", ref: "Ct 3:6-5:1" },
      { range: "5:2–8:4", title: "Ausência, procura e reencontro", ref: "Ct 5:2-8:4" },
      { range: "8:5-14", title: "Conclusão: o amor forte como a morte", ref: "Ct 8:5-14" }
    ],
    structureNote: "Não há consenso sobre a estrutura; esta divisão segue o refrão que pede às filhas de Jerusalém que não despertem o amor antes do tempo ({{Ct 2:7}}; {{Ct 3:5}}; {{Ct 8:4}}).",
    keyVerses: [
      { ref: "Ct 2:7", why: "Refrão que aconselha não despertar o amor antes do tempo; dá ao livro um tom de instrução." },
      { ref: "Ct 2:16", why: "Expressão da pertença mútua entre os amantes, repetida com variação em {{Ct 6:3}}." },
      { ref: "Ct 4:12", why: "A amada como jardim fechado: imagem de intimidade e exclusividade." },
      { ref: "Ct 8:6-7", why: "O ponto alto do livro: o amor é forte como a morte, e muitas águas não o apagam." }
    ],
    contribution: "Cânticos afirma, dentro das Escrituras, a bondade do amor humano e do desejo, prolongando a alegria da criação do homem e da mulher ({{Gn 2:23-25}}). Ao mesmo tempo, sua linguagem nupcial dialoga com a imagem bíblica de Deus como esposo do seu povo, o que explica as longas tradições de leitura espiritual do livro.",
    connections: [
      { ref: "Gn 2:23-25", text: "A alegria do encontro e a nudez sem vergonha no Éden ecoam no tom de Cânticos." },
      { ref: "Os 2:14-20", text: "Os profetas descrevem a relação de Deus com Israel como noivado e casamento, base das leituras alegóricas judaicas." },
      { ref: "Ef 5:25-32", text: "O casamento é apresentado como reflexo do amor de Cristo pela Igreja; texto central para as leituras cristãs de Cânticos." },
      { ref: "Ap 19:7-9", text: "A consumação da história é descrita como as bodas do Cordeiro." },
      { ref: "Hb 13:4", text: "O casamento deve ser honrado por todos e o leito conjugal mantido puro." }
    ],
    lessons: "Cânticos ensina que a sexualidade e o desejo não são vergonhosos em si, mas dons que pedem tempo certo, exclusividade e compromisso. Valoriza a palavra de afeto e admiração entre os amantes e a reciprocidade, com uma mulher que fala e toma iniciativa. Para muitos leitores, o livro também desperta o desejo por Deus, cujo amor é ainda mais forte que a morte.",
    sources: ["dillard", "fee", "nvi"]
  },

  isaias: {
    summary: "Isaías reúne as mensagens do profeta que atuou em Jerusalém na segunda metade do séc. VIII a.C. e textos que olham para o exílio e a restauração. A primeira parte denuncia o pecado de Judá e das nações, chama o rei Acaz à confiança e anuncia um rei da linhagem de Davi. A seção central narra a libertação de Jerusalém do cerco assírio no tempo de Ezequias. A segunda metade consola o povo exilado, anuncia o retorno, apresenta o Servo do Senhor que sofre pelos outros e termina com a visão de novos céus e nova terra.",
    keyword: "Salvação",
    message: "O Santo de Israel julga o orgulho e a injustiça de seu povo e das nações, mas é também o Redentor que salva, por meio do seu Servo, e cria um mundo novo.",
    name: "O livro leva o nome do profeta, em hebraico *Yesha‘yahu*, que significa “o Senhor salva” ou “salvação do Senhor”, tema que atravessa o livro.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro se apresenta como visão de Isaías, filho de Amoz ({{Is 1:1}}). A tradição judaica e cristã atribuiu a ele todo o livro. O Novo Testamento cita passagens de diferentes partes do livro em nome de Isaías ({{Jo 12:38-41}}, que cita {{Is 53:1}} e {{Is 6:10}})." },
      { label: "Questões discutidas", text: "Desde o fim do séc. XVIII, muitos estudiosos distinguem um “Segundo Isaías” ({{Is 40-55}}), situado no fim do exílio babilônico, e, desde o fim do séc. XIX, um “Terceiro Isaías” ({{Is 56-66}}), do período pós-exílico. Os argumentos incluem a menção de Ciro pelo nome ({{Is 44:28}}; {{Is 45:1}}), a mudança de cenário e diferenças de estilo. Estudiosos conservadores defendem a autoria essencial de Isaías, entendendo esses textos como profecia preditiva. Pesquisas recentes, de diversas linhas, destacam a unidade temática e redacional do livro tal como chegou até nós." }
    ],
    date: "O ministério de Isaías começa por volta de 740 a.C., ano da morte do rei Uzias ({{Is 6:1}}), e se estende ao menos até a invasão de Senaqueribe, em 701 a.C. ({{Is 36-37}}). Quem distingue várias partes situa {{Is 40-55}} por volta de 550–539 a.C. e {{Is 56-66}} após o retorno, a partir de 538 a.C. O Grande Rolo de Isaías de Qumran, com o livro inteiro, é datado aproximadamente do séc. II a.C.",
    audience: "Em primeiro lugar, Judá e Jerusalém no tempo dos reis Uzias, Jotão, Acaz e Ezequias. As seções sobre consolação e restauração dirigem-se ao povo exilado e à comunidade que reconstrói Jerusalém.",
    context: "O séc. VIII a.C. foi marcado pela expansão do império assírio. Isaías atuou durante a guerra siro-efraimita, quando Arã e Israel pressionaram Acaz (c. 734–732 a.C.; {{Is 7}}), viu a queda de Samaria (722 a.C.) e o cerco de Jerusalém por Senaqueribe (701 a.C.), narrado também em {{2Rs 18-20}}. A segunda parte do livro pressupõe a Babilônia como potência dominante, o exílio e a ascensão do persa Ciro, que permitiu o retorno dos judeus.",
    genre: "Profecia, em grande parte poética: oráculos de juízo e de salvação, ais, cântico da vinha ({{Is 5:1-7}}), oráculos contra as nações, textos de tom apocalíptico ({{Is 24-27}}), narrativa histórica ({{Is 36-39}}) e poemas do Servo. A linguagem profética usa imagens fortes e hipérboles e frequentemente sobrepõe o futuro próximo ao horizonte final.",
    purpose: "Chamar Judá ao arrependimento e à confiança no Senhor em vez de alianças políticas; anunciar o juízo sobre o pecado e sobre o orgulho das nações; consolar os exilados com a promessa de redenção; e revelar o plano de Deus de reunir um povo de todas as nações em uma Jerusalém renovada.",
    themes: ["criacao", "pecado", "promessa", "descanso"],
    themesText: "A santidade de Deus, chamado “o Santo de Israel” mais de vinte vezes; o {{t:pecado|pecado}} como rebelião, injustiça social e idolatria ({{Is 1}}; {{Is 5}}); fé versus alianças humanas ({{Is 7:9}}; {{Is 30:15}}); o rei messiânico da casa de Davi ({{Is 9:6-7}}; {{Is 11:1-9}}); o remanescente; o Senhor como único Deus e {{t:criacao|Criador}}, em contraste com os ídolos ({{Is 40:12-31}}; {{Is 44:9-20}}); o Servo do Senhor ({{Is 42:1-9}}; {{Is 49:1-6}}; {{Is 50:4-9}}; {{Is 52:13-53:12}}); a inclusão de estrangeiros que guardam o sábado ({{Is 56:3-7}}; {{Is 58:13-14}}); e novos céus e nova terra ({{Is 65:17}}).",
    people: "Isaías e seus filhos Sear-Jasube ({{Is 7:3}}) e Maer-Salal-Hás-Baz ({{Is 8:3}}); os reis Uzias, Jotão, Acaz e Ezequias; Rezim de Arã e Peca de Israel ({{Is 7:1}}); Senaqueribe e o comandante assírio ({{Is 36:2}}); Merodaque-Baladã da Babilônia ({{Is 39:1}}); Sebna e Eliaquim ({{Is 22:15-22}}); Ciro; o Servo do Senhor.",
    places: "Jerusalém e Sião; o templo ({{Is 6}}); Judá; Samaria e Efraim; Laquis ({{Is 36:2}}); Assíria e Babilônia; Egito e Etiópia; Moabe, Damasco, Tiro e Edom, alvo de oráculos ({{Is 13-23}}; {{Is 34}}).",
    structure: [
      { range: "1–12", title: "Juízo e esperança para Judá e Jerusalém; o livro de Emanuel", ref: "Is 1-12" },
      { range: "13–27", title: "Oráculos contra as nações e o “apocalipse de Isaías”", ref: "Is 13-27" },
      { range: "28–35", title: "Ais contra a política de alianças e visões de restauração", ref: "Is 28-35" },
      { range: "36–39", title: "Narrativa: Ezequias, a Assíria e a Babilônia", ref: "Is 36-39" },
      { range: "40–55", title: "Consolação: o retorno do exílio e o Servo do Senhor", ref: "Is 40-55" },
      { range: "56–66", title: "O povo restaurado, nova Jerusalém e nova criação", ref: "Is 56-66" }
    ],
    structureNote: "Os capítulos 36–39 funcionam como ponte: encerram a crise assíria e, com o anúncio do exílio babilônico ({{Is 39:5-7}}), preparam a mensagem de consolação que começa em {{Is 40:1}}.",
    keyVerses: [
      { ref: "Is 6:1-8", why: "A visão do Senhor santo no templo e o chamado do profeta definem o tom do livro." },
      { ref: "Is 7:14", why: "O sinal de Emanuel dado a Acaz; aplicado por Mateus ao nascimento de Jesus ({{Mt 1:23}})." },
      { ref: "Is 9:6-7", why: "Anúncio de um filho da linhagem de Davi cujo governo de paz e justiça não terá fim." },
      { ref: "Is 53:4-6", why: "O Servo carrega as dores e as transgressões de outros; texto central para a interpretação cristã da cruz." },
      { ref: "Is 65:17", why: "Promessa de novos céus e nova terra, retomada no final da Bíblia." }
    ],
    contribution: "Isaías é chamado às vezes de “quinto evangelho” pela quantidade de temas que o NT retoma: o Messias davídico, o Servo sofredor, o anúncio de boas-novas, a luz para as nações e a nova criação. O livro amplia a esperança de Israel até um horizonte universal e oferece algumas das mais altas afirmações bíblicas sobre a santidade e a unicidade de Deus.",
    connections: [
      { ref: "Mt 3:3", text: "A voz que clama no deserto ({{Is 40:3}}) é aplicada a João Batista." },
      { ref: "Lc 4:16-21", text: "Jesus lê {{Is 61:1-2}} na sinagoga de Nazaré e declara seu cumprimento." },
      { ref: "At 8:30-35", text: "Filipe parte de {{Is 53:7-8}} para anunciar Jesus ao etíope." },
      { ref: "1Pe 2:22-25", text: "Pedro descreve a paixão de Cristo com palavras e imagens de {{Is 53}}." },
      { ref: "Ap 21:1-5", text: "A visão final retoma os novos céus e a nova terra e o fim do choro de {{Is 65:17-19}}." }
    ],
    lessons: "Isaías desafia o leitor a reconhecer a santidade de Deus e, por isso, a levar a sério o pecado pessoal e social, incluindo a injustiça contra os pobres e a religião sem obediência ({{Is 1:10-17}}). Convida a confiar em Deus em tempos de crise, em vez de buscar segurança em poderes humanos, e sustenta a esperança de que Deus redime por meio do sofrimento e conduz a história à renovação de todas as coisas.",
    sources: ["dillard", "bright", "fee", "nvi"]
  },

  jeremias: {
    summary: "Jeremias reúne as mensagens e a história de um profeta que atuou em Judá nos últimos quarenta anos antes da destruição de Jerusalém. Chamado ainda jovem, ele denuncia a idolatria e a falsa confiança no templo, anuncia o juízo por meio da Babilônia e sofre rejeição, prisão e ameaças de morte. O livro intercala oráculos poéticos, sermões, ações simbólicas e narrativas, e registra também as queixas pessoais do profeta. Em meio à catástrofe, anuncia a restauração e uma nova aliança escrita no coração.",
    keyword: "Nova aliança",
    message: "Deus julga a infidelidade persistente de seu povo, mas promete reconstruí-lo e firmar com ele uma nova aliança, escrevendo sua lei no coração.",
    name: "O livro leva o nome do profeta, em hebraico *Yirmeyahu*. O sentido do nome é discutido: foram propostos “o Senhor exalta” e “o Senhor lança” ou “estabelece”.",
    authorship: [
      { label: "Atribuição tradicional", text: "Jeremias, filho do sacerdote Hilquias, de Anatote ({{Jr 1:1}}). O livro registra que ele ditou suas mensagens ao escriba Baruque, que as escreveu em um rolo; depois que o rei Jeoaquim o queimou, o rolo foi reescrito com acréscimos ({{Jr 36:4}}; {{Jr 36:32}})." },
      { label: "Questões discutidas", text: "O texto da Septuaginta é cerca de um oitavo mais curto que o hebraico e coloca os oráculos contra as nações em outra posição; manuscritos de Qumran atestam as duas formas, o que indica que o livro circulou em edições diferentes. Desde o início do séc. XX, muitos estudiosos distinguem oráculos poéticos, narrativas biográficas (às vezes atribuídas a Baruque) e sermões em prosa de estilo semelhante ao de Deuteronômio, e discutem quanto deles vem do próprio profeta. O capítulo 52 é quase idêntico a {{2Rs 24:18-25:30}}, e {{Jr 51:64}} marca o fim das palavras de Jeremias." }
    ],
    date: "O ministério começa no 13º ano de Josias, por volta de 627/626 a.C. ({{Jr 1:2}}), e continua após a queda de Jerusalém em 586 a.C., até a ida forçada do profeta ao Egito ({{Jr 43-44}}); alguns estudiosos entendem 627 como a data de nascimento e não do início da atuação. O apêndice final menciona a libertação do rei Joaquim na Babilônia, por volta de 561/560 a.C. ({{Jr 52:31}}), o que indica que a edição final é posterior.",
    audience: "O povo de Judá e Jerusalém, seus reis, sacerdotes e profetas, nos anos anteriores à destruição; depois, os exilados na Babilônia ({{Jr 29}}) e os judeus refugiados no Egito ({{Jr 44}}).",
    context: "Jeremias viveu a queda do império assírio, a reforma religiosa de Josias ({{2Rs 22-23}}), a morte desse rei em Megido (609 a.C.), a vitória babilônica em Carquemis (605 a.C.; {{Jr 46:2}}), as deportações de 597 e 586 a.C. e o assassinato do governador Gedalias ({{Jr 41}}). Na corte de Judá havia disputas entre os que buscavam apoio no Egito e os que aceitavam a submissão à Babilônia; Jeremias aconselhou a submissão, o que o fez ser visto como traidor ({{Jr 37:11-16}}; {{Jr 38:1-6}}).",
    genre: "Profecia, com oráculos poéticos, sermões em prosa ({{Jr 7}}), narrativas biográficas, cartas ({{Jr 29}}), ações simbólicas (o cinto em {{Jr 13}}, o jarro em {{Jr 19}}, a canga em {{Jr 27-28}}, a compra do campo em {{Jr 32}}) e lamentos pessoais conhecidos como “confissões” de Jeremias ({{Jr 11:18-12:6}}; {{Jr 15:10-21}}; {{Jr 20:7-18}}). O livro não segue ordem cronológica.",
    purpose: "Chamar Judá ao arrependimento; expor a falsa segurança no templo e nos profetas que anunciavam paz ({{Jr 7:1-15}}; {{Jr 28}}); explicar a destruição de Jerusalém como juízo justo de Deus; orientar os exilados a viver fielmente na Babilônia; e sustentar a esperança de restauração e de uma nova aliança.",
    themes: ["pecado", "promessa", "criacao", "descanso"],
    themesText: "A infidelidade de Judá, descrita como adultério e abandono da fonte de águas vivas ({{Jr 2:13}}); o {{t:pecado|pecado}} enraizado no coração ({{Jr 17:9}}); o juízo como desfazer da criação, quando a terra volta a ser {{g:tohu-bohu|sem forma e vazia}} ({{Jr 4:23-26}}); a fidelidade de Deus garantida pela ordem da criação ({{Jr 31:35-37}}); a guarda do sábado ({{Jr 17:19-27}}); o verdadeiro e o falso profeta; o sofrimento do mensageiro; os setenta anos de exílio ({{Jr 25:11-12}}; {{Jr 29:10}}); o Renovo justo da casa de Davi ({{Jr 23:5-6}}); e a {{t:promessa|promessa}} da nova aliança ({{Jr 31:31-34}}).",
    people: "Jeremias; Baruque, seu escriba; os reis Josias, Jeoacaz (Salum), Jeoaquim, Joaquim (Jeconias ou Conias) e Zedequias; o falso profeta Hananias ({{Jr 28}}); o sacerdote Pasur ({{Jr 20:1-6}}); Aicam, que protege Jeremias ({{Jr 26:24}}); Ebede-Meleque, o etíope ({{Jr 38:7-13}}); os recabitas ({{Jr 35}}); Gedalias e seu assassino Ismael; Nabucodonosor e Nebuzaradã.",
    places: "Anatote, cidade natal do profeta; Jerusalém e o templo; Siló, lembrada como exemplo de juízo ({{Jr 7:12}}); o vale de Ben-Hinom e Tofete ({{Jr 7:31}}); Mispá ({{Jr 40:6}}); Babilônia; Egito e Tafnes ({{Jr 43:7}}); Carquemis; as nações vizinhas dos oráculos ({{Jr 46-51}}).",
    structure: [
      { range: "1", title: "O chamado de Jeremias", ref: "Jr 1" },
      { range: "2–25", title: "Oráculos e sermões de juízo contra Judá e Jerusalém", ref: "Jr 2-25" },
      { range: "26–45", title: "Narrativas da vida do profeta e o livro da consolação (30–33)", ref: "Jr 26-45" },
      { range: "46–51", title: "Oráculos contra as nações, culminando na Babilônia", ref: "Jr 46-51" },
      { range: "52", title: "Apêndice histórico: a queda de Jerusalém", ref: "Jr 52" }
    ],
    structureNote: "Os capítulos 30–33, chamados “livro da consolação”, concentram as promessas de restauração no meio das narrativas de crise. A ordem segue a forma hebraica do livro; na Septuaginta, os oráculos contra as nações vêm após {{Jr 25:13}}.",
    keyVerses: [
      { ref: "Jr 1:5", why: "Deus conhecia e separava Jeremias antes do nascimento e o designou profeta às nações." },
      { ref: "Jr 7:4", why: "Advertência contra a confiança supersticiosa no templo, sem justiça nem obediência." },
      { ref: "Jr 17:9", why: "Diagnóstico profundo do pecado: o coração humano é enganoso e incurável por si mesmo." },
      { ref: "Jr 29:4-7", why: "Os exilados devem construir, plantar e buscar o bem da cidade onde vivem; contexto necessário para a promessa de {{Jr 29:11}}." },
      { ref: "Jr 31:31-34", why: "A promessa da nova aliança, com a lei no coração e o perdão dos pecados; citada em {{Hb 8:8-12}}." }
    ],
    contribution: "Jeremias explica teologicamente a maior catástrofe da história de Israel e, ao mesmo tempo, abre a esperança que a ultrapassa. Sua promessa de nova aliança é retomada por Jesus na Última Ceia e pela Carta aos Hebreus. A vida do profeta, rejeitado e sofredor por fidelidade à palavra de Deus, antecipa traços do ministério de Jesus, a ponto de alguns o confundirem com Jeremias ({{Mt 16:14}}).",
    connections: [
      { ref: "Lc 22:20", text: "Jesus apresenta o cálice como a nova aliança em seu sangue, retomando {{Jr 31:31}}." },
      { ref: "Hb 8:6-13", text: "A carta cita por extenso {{Jr 31:31-34}} para mostrar a superioridade da aliança mediada por Cristo." },
      { ref: "Mt 21:13", text: "Na purificação do templo, Jesus usa a expressão “covil de ladrões” de {{Jr 7:11}}." },
      { ref: "Mt 2:17-18", text: "O choro de Raquel ({{Jr 31:15}}) é relacionado à matança dos meninos de Belém." },
      { ref: "1Co 1:31", text: "Paulo resume {{Jr 9:23-24}}: quem se gloria, glorie-se no Senhor." }
    ],
    lessons: "Jeremias adverte contra a religião que se apoia em lugares, rituais ou slogans sem transformação de vida. Mostra que a fidelidade a Deus pode trazer sofrimento e que o fiel pode expressar suas queixas a Deus com franqueza. Ensina ainda a viver com esperança e responsabilidade em tempos de crise, buscando o bem da sociedade onde se está ({{Jr 29:7}}), e aponta para a necessidade de um coração renovado por Deus.",
    sources: ["dillard", "bright", "fee", "nvi"]
  },

  lamentacoes: {
    summary: "Lamentações é formado por cinco poemas de luto pela destruição de Jerusalém pelos babilônios em 586 a.C. Os poemas descrevem a cidade como viúva abandonada, a fome, a morte de crianças, o saque do templo e a humilhação do povo. Reconhecem que a catástrofe veio como juízo de Deus pelo pecado, mas também protestam e suplicam. No centro do livro, um sofredor afirma que as misericórdias do Senhor não acabam, e o livro termina com um pedido de restauração ainda sem resposta.",
    keyword: "Luto",
    message: "Diante do juízo e da ruína, o povo de Deus pode chorar, confessar seu pecado e apelar à fidelidade do Senhor, cujas misericórdias se renovam.",
    name: "Em hebraico, o livro é chamado pela primeira palavra, *’Ekhah*, “Ah, como!”, exclamação de lamento que abre os capítulos 1, 2 e 4. A tradição rabínica também o chama *Qinot*, “lamentos fúnebres”, de onde vêm o grego *Threnoi* e o título português. Na tradição judaica, é um dos cinco rolos (*Megilot*) e é lido no dia 9 de Av, que relembra a destruição do templo.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro é anônimo. A Septuaginta o introduz com uma nota que o atribui a Jeremias, e essa atribuição foi seguida por tradições judaicas e cristãs; em português, o livro é muitas vezes chamado “Lamentações de Jeremias”. Contribuiu para isso a lembrança de que Jeremias compôs lamentos pela morte de Josias ({{2Cr 35:25}}), em outra ocasião." },
      { label: "Questões discutidas", text: "Muitos estudiosos duvidam da autoria de Jeremias, apontando diferenças de estilo e de perspectiva, como a expectativa de socorro de uma nação estrangeira ({{Lm 4:17}}) e a estima pelo rei como ungido do Senhor ({{Lm 4:20}}), atitudes que Jeremias criticou. Discute-se também se os cinco poemas são de um único autor. Há amplo acordo de que refletem a experiência de testemunhas da queda de Jerusalém." }
    ],
    date: "Provavelmente pouco depois da destruição de Jerusalém, em 586 a.C., e antes do retorno do exílio (538 a.C.), já que o livro não menciona a reconstrução. Alguns poemas podem ter sido compostos alguns anos depois do outro, e a data exata de cada um é desconhecida.",
    audience: "Os sobreviventes da destruição de Jerusalém, especialmente os que permaneceram em Judá, e as comunidades que passaram a recordar a catástrofe em celebrações de luto e jejum ({{Zc 7:3-5}}).",
    context: "Após um cerco de cerca de um ano e meio, o exército de Nabucodonosor tomou Jerusalém, queimou o templo e o palácio, derrubou os muros e deportou parte da população ({{2Rs 25:1-21}}; {{Jr 52}}). Lamentações descreve o cotidiano dessa ruína: fome extrema, crianças morrendo nas ruas, sacerdotes e profetas desacreditados, e povos vizinhos, como Edom, celebrando a queda ({{Lm 4:21-22}}). O lamento por cidades destruídas também era um gênero conhecido na Mesopotâmia.",
    genre: "Poesia de lamento, combinando o canto fúnebre e o lamento coletivo. Os capítulos 1 a 4 são acrósticos alfabéticos; o capítulo 3 dedica três versos a cada letra, e o capítulo 5, embora não seja acróstico, tem 22 versos, o número de letras do alfabeto hebraico. Muitos versos seguem um ritmo desigual, típico do lamento fúnebre (*qinah*). A forma alfabética sugere uma dor expressa de forma completa e ordenada.",
    purpose: "Dar voz ao sofrimento do povo diante da destruição; reconhecer o pecado como causa do juízo ({{Lm 1:18}}); levar o protesto e a súplica a Deus; e manter viva a esperança na fidelidade do Senhor, mesmo quando a restauração ainda não é visível.",
    themes: ["pecado"],
    themesText: "O luto pela cidade e pelo templo; o juízo de Deus como cumprimento das advertências da aliança ({{Lm 2:17}}); a confissão do {{t:pecado|pecado}} ({{Lm 1:8}}; {{Lm 3:40-42}}; {{Lm 5:16}}); a culpa de profetas e sacerdotes ({{Lm 2:14}}; {{Lm 4:13}}); a esperança na misericórdia e na fidelidade do Senhor ({{Lm 3:21-33}}); e a súplica pela restauração ({{Lm 5:21}}).",
    people: "Sião personificada como viúva e como “filha” de Jerusalém; o homem que fala no capítulo 3, cuja identidade é discutida (um indivíduo, o próprio poeta ou uma personificação do povo); o ungido do Senhor, provavelmente o rei Zedequias ({{Lm 4:20}}); sacerdotes, profetas, anciãos, mães e crianças; os inimigos e Edom.",
    places: "Jerusalém e Sião; o templo; Judá; Edom e a terra de Uz ({{Lm 4:21}}); o Egito e a Assíria, a quem o povo recorreu em busca de alimento e apoio ({{Lm 5:6}}).",
    structure: [
      { range: "1", title: "Jerusalém, viúva desolada, sem quem a console", ref: "Lm 1" },
      { range: "2", title: "A ira do Senhor sobre Sião", ref: "Lm 2" },
      { range: "3", title: "O lamento do homem aflito e a esperança nas misericórdias do Senhor", ref: "Lm 3" },
      { range: "4", title: "Contraste entre a glória passada e a miséria presente", ref: "Lm 4" },
      { range: "5", title: "Oração da comunidade pela restauração", ref: "Lm 5" }
    ],
    structureNote: "Cada capítulo é um poema independente. O capítulo 3, o mais longo e intensificado em sua forma acróstica, ocupa o centro e traz a afirmação de esperança que equilibra o livro.",
    keyVerses: [
      { ref: "Lm 1:12", why: "Jerusalém interpela os que passam: haverá dor semelhante à sua? O livro dá voz direta à cidade ferida." },
      { ref: "Lm 2:17", why: "O desastre é interpretado como o cumprimento do que o Senhor havia anunciado." },
      { ref: "Lm 3:22-23", why: "No coração do livro: as misericórdias do Senhor não têm fim e se renovam a cada manhã; grande é sua fidelidade." },
      { ref: "Lm 3:31-33", why: "O Senhor não rejeita para sempre e não aflige por prazer; base da esperança em meio ao castigo." },
      { ref: "Lm 5:21-22", why: "O livro termina em súplica e incerteza, sem resolver a tensão entre a esperança e a dor." }
    ],
    contribution: "Lamentações oferece à Bíblia uma linguagem para o luto coletivo e para o sofrimento que se segue ao juízo. Mostra que reconhecer a justiça de Deus não impede chorar nem perguntar, e que a fé pode permanecer firme quando a resposta ainda não chegou. Junto com os salmos de lamento, ensina a orar a partir das ruínas.",
    connections: [
      { ref: "Dt 28:49-57", text: "As maldições da aliança, com cerco, fome e desespero, são vividas concretamente em Lamentações." },
      { ref: "Lc 19:41-44", text: "Jesus chora sobre Jerusalém e anuncia uma nova destruição da cidade." },
      { ref: "Mt 5:39", text: "Oferecer a face a quem fere, ensinado por Jesus, ecoa a atitude de paciência descrita em {{Lm 3:30}}." },
      { ref: "Ap 21:2-4", text: "A nova Jerusalém, onde Deus enxuga toda lágrima, responde ao choro da cidade que não tinha quem a consolasse ({{Lm 1:2}})." }
    ],
    lessons: "Lamentações ensina que o luto tem lugar na vida de fé e que a comunidade pode chorar suas perdas diante de Deus, sem respostas apressadas. Também convida a examinar a própria conduta à luz do sofrimento ({{Lm 3:40}}), sem transformar toda dor em castigo pessoal. A esperança do capítulo 3 não nega a ruína: ela nasce dentro dela, apoiada no caráter fiel de Deus.",
    sources: ["dillard", "bright", "fee", "nvi"]
  }
});
