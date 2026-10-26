/* Introduções: Mateus, Marcos, Lucas, João, Atos, Romanos, 1Coríntios */
Object.assign(DATA.bookIntros, {
  mateus: {
    summary: "Mateus apresenta Jesus como o Messias de Israel, filho de Davi e filho de Abraão, em quem se cumprem as Escrituras. Depois da genealogia e dos relatos de nascimento, o livro alterna narrativas de ação e cinco grandes blocos de ensino, entre eles o Sermão do Monte. Jesus anuncia o reino dos céus, é rejeitado pelas lideranças de Jerusalém, morre crucificado e ressuscita. O livro termina com o envio dos discípulos a todas as nações e a promessa da presença contínua de Jesus.",
    keyword: "Reino dos céus",
    message: "Jesus é o Messias prometido a Israel, o mestre que interpreta a Lei com autoridade e o Senhor ressuscitado que envia seus discípulos a todas as nações.",
    name: "O título “Segundo Mateus” (em grego, *kata Maththaion*) foi acrescentado aos manuscritos quando os evangelhos passaram a circular juntos, provavelmente no séc. II. Mateus é o cobrador de impostos chamado por Jesus em {{Mt 9:9}} e listado entre os Doze em {{Mt 10:3}}; nos relatos paralelos de {{Mc 2:14}} e {{Lc 5:27}}, o mesmo episódio fala de Levi.",
    authorship: [
      { label: "Atribuição tradicional", text: "A tradição antiga atribui o livro ao apóstolo Mateus. Papias (início do séc. II), citado por Eusébio, afirma, em paráfrase, que Mateus organizou os ditos (*logia*) em língua ou estilo hebraico e que cada um os interpretou como pôde. Ireneu (c. 180) diz que Mateus publicou um evangelho entre os hebreus em sua própria língua. O texto do evangelho, porém, não traz o nome do autor." },
      { label: "Questões discutidas", text: "O Mateus grego não tem cara de tradução, e o sentido exato da nota de Papias é debatido. A maioria dos estudiosos aceita a prioridade de Marcos: Mateus e Lucas teriam usado Marcos e uma coleção de ditos chamada “Q” (hipótese das duas fontes). Há alternativas: a hipótese de Farrer dispensa Q e propõe que Lucas usou Mateus; a hipótese de Griesbach coloca Mateus em primeiro lugar. Muitos pesquisadores veem o autor como um cristão de origem judaica anônimo; outros mantêm a autoria apostólica, total ou indireta. O guia não toma posição definitiva." }
    ],
    date: "Discutida. Muitos estudiosos propõem c. 80–90 d.C., lendo {{Mt 22:7}} como alusão à destruição de Jerusalém em 70 d.C. Outros, sobretudo conservadores, defendem uma data anterior a 70 (anos 50–60), apontando textos que pressupõem o templo em funcionamento ({{Mt 5:23-24}}; {{Mt 17:24-27}}).",
    audience: "Provavelmente comunidades cristãs de forte herança judaica, familiarizadas com a Lei, as tradições dos fariseus e as Escrituras de Israel. Antioquia da Síria é uma localização frequentemente sugerida, mas não comprovada.",
    context: "A narrativa se passa na Palestina do séc. I, sob Herodes, o Grande, e depois sob Herodes Antipas na Galileia e o governo romano direto na Judeia (Pilatos). O próprio evangelho reflete a fase em que seguidores de Jesus e lideranças de sinagogas disputavam a interpretação legítima da herança de Israel, o que ajuda a entender a dureza das controvérsias com escribas e fariseus ({{Mt 23}}). Moeda, impostos, festas e práticas de pureza aparecem sem explicação, o que sugere leitores que as conheciam.",
    genre: "Evangelho: narrativa sobre a vida, o ensino, a morte e a ressurreição de Jesus. Muitos estudiosos o aproximam das biografias antigas (*bioi*), centradas em uma pessoa e em seu caráter. Mateus inclui genealogia, parábolas, discursos, relatos de milagres e citações do Antigo Testamento introduzidas por fórmulas de cumprimento.",
    purpose: "Mostrar que Jesus cumpre as promessas e a história de Israel; formar discípulos que pratiquem a justiça ensinada por ele; explicar por que o Messias foi rejeitado por parte de seu povo; e fundamentar a missão a todas as nações ({{Mt 28:19}}).",
    themes: ["promessa","pecado","descanso","homem-mulher"],
    themesText: "O {{t:promessa|cumprimento das promessas}} é marcado por cerca de dez citações com fórmula (“para se cumprir o que fora dito...”), como {{Mt 1:22-23}}, {{Mt 2:15}} e {{Mt 4:14-16}}. O reino dos céus — expressão quase exclusiva de Mateus — é anunciado e explicado em parábolas ({{Mt 13}}). Jesus é o mestre que cumpre a Lei ({{Mt 5:17-20}}) e oferece descanso aos cansados ({{Mt 11:28-30}}), logo antes das disputas sobre o sábado ({{Mt 12:1-14}}). Sobre o casamento, Jesus remete ao princípio da criação ({{Mt 19:4-6}}). Outros temas: a igreja (*ekklesia*, só em {{Mt 16:18}} e {{Mt 18:17}} entre os evangelhos), o perdão ({{Mt 1:21}}; {{Mt 18:21-35}}), o juízo e a inclusão das nações, antecipada nos magos ({{Mt 2:1-12}}) e na mulher cananeia ({{Mt 15:21-28}}).",
    people: "Jesus; Maria e José; os magos; Herodes, o Grande; João Batista; os Doze, com destaque para Pedro; Herodes Antipas; fariseus, saduceus e escribas; Caifás; Judas Iscariotes; Pilatos; Maria Madalena e as outras mulheres no túmulo.",
    places: "Belém; Egito; Nazaré; Galileia (Cafarnaum e o mar da Galileia); região de Tiro e Sidom; Cesareia de Filipe; Jericó; Jerusalém (templo, monte das Oliveiras, Getsêmani, Gólgota); um monte na Galileia ({{Mt 28:16}}).",
    structure: [
      { range: "1:1–4:16", title: "Origem e preparação do Messias: genealogia, nascimento, João Batista, batismo e tentação", ref: "Mt 1:1-4:16" },
      { range: "4:17–11:1", title: "O reino anunciado na Galileia: Sermão do Monte, milagres e envio dos Doze", ref: "Mt 4:17-11:1" },
      { range: "11:2–16:20", title: "Reações a Jesus: rejeição, parábolas do reino e confissão de Pedro", ref: "Mt 11:2-16:20" },
      { range: "16:21–20:34", title: "Caminho da cruz: anúncios da paixão e discurso sobre a comunidade", ref: "Mt 16:21-20:34" },
      { range: "21:1–25:46", title: "Jerusalém: entrada, controvérsias no templo e discurso sobre o fim", ref: "Mt 21:1-25:46" },
      { range: "26:1–28:20", title: "Paixão, ressurreição e envio às nações", ref: "Mt 26:1-28:20" }
    ],
    structureNote: "Cinco discursos ({{Mt 5-7}}; {{Mt 10}}; {{Mt 13}}; {{Mt 18}}; {{Mt 24-25}}) terminam com uma fórmula semelhante (“quando Jesus acabou de dizer...”, {{Mt 7:28}}; {{Mt 26:1}}). Outros leem o livro em três partes, a partir da expressão “Daí em diante Jesus começou” em {{Mt 4:17}} e {{Mt 16:21}}.",
    keyVerses: [
      { ref: "Mt 1:23", why: "Jesus é “Deus conosco” (citando {{Is 7:14}}); a promessa de presença reaparece no último versículo do livro ({{Mt 28:20}})." },
      { ref: "Mt 5:17", why: "Jesus declara que veio cumprir a Lei e os Profetas, e não aboli-los; chave para ler seu ensino." },
      { ref: "Mt 16:16-18", why: "Pedro confessa Jesus como Messias e Filho de Deus; Jesus fala de edificar sua igreja." },
      { ref: "Mt 28:18-20", why: "O Ressuscitado, com toda a autoridade, envia os discípulos a fazer discípulos de todas as nações." }
    ],
    contribution: "Mateus é a principal ponte entre os dois Testamentos: lê a história de Jesus como continuação e cumprimento da história de Israel. Ao reunir o ensino de Jesus em discursos organizados, tornou-se, desde os primeiros séculos, o evangelho mais usado na catequese e na liturgia, e é a fonte do Sermão do Monte e da forma mais conhecida do Pai-Nosso ({{Mt 6:9-13}}).",
    connections: [
      { ref: "Is 7:14", text: "Citado em {{Mt 1:23}} para apresentar o nascimento de Jesus como sinal de Deus presente com seu povo." },
      { ref: "Os 11:1", text: "A saída de Israel do Egito é aplicada a Jesus ({{Mt 2:15}}), que revive a história do povo." },
      { ref: "Dt 8:3", text: "Na tentação, Jesus responde com textos de Deuteronômio ({{Mt 4:4}}; {{Mt 4:7}}; {{Mt 4:10}}), sendo fiel onde Israel falhou no deserto." },
      { ref: "Dn 7:13-14", text: "A autoridade dada ao Filho do Homem ecoa em {{Mt 26:64}} e na declaração de {{Mt 28:18}}." },
      { ref: "Lc 6:20-49", text: "O “Sermão da Planície” de Lucas tem paralelos com o Sermão do Monte, em forma mais breve." }
    ],
    lessons: "Mateus chama o leitor a uma justiça que vai além da aparência ({{Mt 5:20}}) e a um discipulado que une ouvir e praticar ({{Mt 7:24-27}}). Também lembra que a comunidade cristã vive do perdão recebido e oferecido, e que a missão às nações se apoia na presença do Senhor, não na força dos discípulos, alguns dos quais ainda duvidavam ({{Mt 28:17}}).",
    sources: ["carson","fee","nvi"]
  },

  marcos: {
    summary: "Marcos é o evangelho mais curto e, para a maioria dos estudiosos, o mais antigo. Em ritmo rápido, mostra Jesus anunciando o reino de Deus, curando, expulsando demônios e entrando em conflito com as autoridades na Galileia. A confissão de Pedro em Cesareia de Filipe marca a virada: Jesus passa a ensinar que o Filho do Homem deve sofrer, e o caminho para Jerusalém se torna lição de discipulado. O livro culmina na cruz e no túmulo vazio, terminando de forma abrupta em {{Mc 16:8}} nos manuscritos mais antigos.",
    keyword: "Filho de Deus",
    message: "Jesus é o Messias e Filho de Deus que revela seu poder e sua identidade sobretudo ao servir e dar a vida na cruz, e quem o segue é chamado a tomar o mesmo caminho.",
    name: "O título “Segundo Marcos” foi dado pela tradição; o texto não nomeia o autor. Marcos (*Marcus*) era um nome latino comum. A tradição o identifica com João Marcos, de Jerusalém ({{At 12:12}}), companheiro de Barnabé e de Paulo ({{At 13:13}}; {{At 15:37-39}}), mencionado também em {{Cl 4:10}}, {{2Tm 4:11}} e {{1Pe 5:13}}.",
    authorship: [
      { label: "Atribuição tradicional", text: "Papias, citado por Eusébio, transmite o que ouviu de “o presbítero”: em paráfrase, Marcos foi intérprete de Pedro e registrou com cuidado, mas não em ordem, o que lembrava dos ditos e feitos do Senhor. Ireneu (c. 180) afirma que Marcos, discípulo e intérprete de Pedro, transmitiu por escrito a pregação do apóstolo." },
      { label: "Questões discutidas", text: "A ligação com Pedro é aceita por muitos e considerada tardia ou apologética por outros; a identificação do autor com o João Marcos de Atos também é discutida. A maioria dos estudiosos considera Marcos o primeiro evangelho escrito, usado por Mateus e Lucas (veja a introdução a Mateus). Outra questão é o final: {{Mc 16:9-20}} não aparece nos dois manuscritos completos mais antigos (Códices Sinaítico e Vaticano, séc. IV), há também um “final curto” em alguns manuscritos, e o vocabulário difere do resto do livro. Muitos pensam que o texto original terminava em {{Mc 16:8}} — por intenção do autor ou por perda do final —, enquanto outros defendem a autenticidade do final longo. A NVI sinaliza o trecho em nota." }
    ],
    date: "Provavelmente entre c. 65 e 70 d.C., segundo a maioria. Ireneu situa a redação após a morte de Pedro (tradicionalmente sob Nero, c. 64–67). O discurso de {{Mc 13}}, com a advertência “quem lê, entenda” ({{Mc 13:14}}), é lido por uns como anterior e por outros como posterior à guerra judaica (66–70). Alguns propõem datas mais antigas, nos anos 50.",
    audience: "Cristãos em grande parte não judeus. Marcos explica costumes judaicos de pureza ({{Mc 7:3-4}}), traduz expressões aramaicas ({{Mc 5:41}}; {{Mc 7:34}}; {{Mc 15:34}}) e usa termos latinos transliterados (como “centurião”, {{Mc 15:39}}). A tradição aponta Roma; a Síria e a Galileia são alternativas propostas.",
    context: "Se escrito em Roma por volta de 65–70, Marcos se dirige a uma igreja que acabara de passar pela perseguição de Nero (após o incêndio de 64), o que daria peso especial aos chamados ao sofrimento ({{Mc 8:34-38}}; {{Mc 13:9-13}}). A narrativa se passa na Galileia rural, nas regiões gentílicas ao redor (Decápolis, Tiro e Sidom) e, por fim, em Jerusalém, onde o templo e suas autoridades sacerdotais concentram a oposição.",
    genre: "Evangelho. O livro chama sua mensagem de “evangelho” (*euangelion*, “boa notícia”) já em {{Mc 1:1}}. A narrativa é episódica e vívida, com uso frequente de “logo” (*euthys*), presente histórico e “intercalações” (uma história dentro de outra, como em {{Mc 5:21-43}} e {{Mc 11:12-25}}), recurso em que os dois relatos se interpretam mutuamente.",
    purpose: "Anunciar quem é Jesus — Messias e Filho de Deus ({{Mc 1:1}}) — e mostrar que essa identidade só é entendida plenamente à luz da cruz; fortalecer discípulos sob pressão; e corrigir expectativas de um messianismo de glória sem sofrimento.",
    themes: ["promessa","descanso","homem-mulher"],
    themesText: "O livro abre com o cumprimento das Escrituras ({{Mc 1:2-3}}, combinando {{Ml 3:1}} e {{Is 40:3}}). A autoridade de Jesus aparece sobre doenças, demônios, a natureza e o pecado ({{Mc 2:5-12}}). Jesus afirma que o {{g:sabado|sábado}} foi feito por causa do ser humano ({{Mc 2:27}}) e, sobre o divórcio, retorna à criação do homem e da mulher ({{Mc 10:6-9}}). O chamado “segredo messiânico” — ordens de silêncio sobre a identidade de Jesus ({{Mc 1:34}}; {{Mc 8:30}}; {{Mc 9:9}}), expressão associada ao estudioso William Wrede (1901) — recebe interpretações variadas. Destacam-se ainda a incompreensão dos discípulos, os três anúncios da paixão ({{Mc 8:31}}; {{Mc 9:31}}; {{Mc 10:33-34}}) e a confissão de um centurião romano diante da cruz ({{Mc 15:39}}).",
    people: "Jesus; João Batista; Simão Pedro, André, Tiago e João; Levi; os Doze; Jairo e a mulher com hemorragia; a mulher sirofenícia; Herodes Antipas e Herodias; Bartimeu; o sumo sacerdote; Pilatos; Barrabás; Simão de Cirene; o centurião; José de Arimateia; Maria Madalena, Maria, mãe de Tiago, e Salomé.",
    places: "Deserto e rio Jordão; Galileia (Nazaré, Cafarnaum, mar da Galileia); região dos gerasenos e Decápolis; região de Tiro e Sidom; Betsaida; Cesareia de Filipe; Jericó; Betânia; Jerusalém (templo, monte das Oliveiras, Getsêmani, Gólgota).",
    structure: [
      { range: "1:1–13", title: "Prólogo: João Batista, batismo e tentação de Jesus", ref: "Mc 1:1-13" },
      { range: "1:14–8:21", title: "Ministério na Galileia e arredores: autoridade, conflitos e incompreensão", ref: "Mc 1:14-8:21" },
      { range: "8:22–10:52", title: "No caminho: confissão de Pedro, anúncios da paixão e ensino sobre discipulado", ref: "Mc 8:22-10:52" },
      { range: "11:1–13:37", title: "Em Jerusalém: entrada, templo, controvérsias e discurso sobre o futuro", ref: "Mc 11:1-13:37" },
      { range: "14:1–16:8", title: "Paixão, morte, sepultamento e túmulo vazio", ref: "Mc 14:1-16:8" },
      { range: "16:9–20", title: "Final longo (ausente dos manuscritos mais antigos)", ref: "Mc 16:9-20" }
    ],
    structureNote: "A seção central é emoldurada por duas curas de cegos ({{Mc 8:22-26}}, em duas etapas, e {{Mc 10:46-52}}), que muitos leem como imagem do lento “abrir de olhos” dos discípulos sobre quem Jesus é.",
    keyVerses: [
      { ref: "Mc 1:1", why: "Título do livro: o início da boa notícia sobre Jesus, o Messias (alguns manuscritos acrescentam “Filho de Deus”)." },
      { ref: "Mc 1:15", why: "Resumo da pregação de Jesus: o tempo se cumpriu, o reino está próximo; arrependimento e fé." },
      { ref: "Mc 8:29", why: "Pedro reconhece Jesus como o Messias; ponto de virada da narrativa." },
      { ref: "Mc 10:45", why: "O Filho do Homem veio servir e dar a vida em resgate por muitos; síntese da missão de Jesus." },
      { ref: "Mc 15:39", why: "Diante da morte de Jesus, um centurião o reconhece como Filho de Deus." }
    ],
    contribution: "Marcos oferece o retrato mais direto e menos adornado de Jesus em ação, e, se a prioridade de Marcos estiver correta, deu forma ao próprio gênero evangelho, servindo de base para Mateus e Lucas. Sua contribuição teológica central é unir a identidade de Jesus como Filho de Deus ao caminho da cruz, de modo que poder e serviço sofredor não podem ser separados.",
    connections: [
      { ref: "Is 40:3", text: "A voz no deserto ({{Mc 1:3}}) apresenta João Batista como preparador de um novo êxodo." },
      { ref: "Is 53:10-12", text: "Muitos intérpretes ouvem no “resgate por muitos” ({{Mc 10:45}}) um eco do Servo sofredor." },
      { ref: "Sl 22:1", text: "Jesus clama na cruz com as palavras iniciais deste salmo, em aramaico ({{Mc 15:34}})." },
      { ref: "Dn 7:13", text: "Diante do sumo sacerdote, Jesus fala do Filho do Homem vindo com as nuvens ({{Mc 14:62}})." },
      { ref: "1Pe 5:13", text: "Pedro chama Marcos de “meu filho”, base para a tradição que liga o evangelho à pregação de Pedro." }
    ],
    lessons: "Marcos mostra discípulos que seguem Jesus, mas entendem pouco, fogem e falham — e a quem, ainda assim, a mensagem da ressurreição é enviada, com menção especial a Pedro ({{Mc 16:7}}). O livro convida o leitor a reconhecer Jesus não apenas nos milagres, mas no serviço e na cruz, e a viver uma grandeza medida pelo serviço ({{Mc 10:42-44}}).",
    sources: ["carson","fee","nvi"]
  },

  lucas: {
    summary: "Lucas é o primeiro de dois volumes (Lucas–Atos) dedicados a Teófilo. Começa com um prefácio sobre o método do autor e com relatos paralelos do nascimento de João Batista e de Jesus. Narra o ministério de Jesus na Galileia, uma longa viagem a Jerusalém repleta de parábolas e ensino, e a paixão, a ressurreição e a ascensão. Ao longo do livro, Jesus se aproxima de pobres, pecadores, mulheres, samaritanos e excluídos, e a salvação é anunciada a todos os povos.",
    keyword: "Salvação",
    message: "Jesus é o Salvador anunciado pelas Escrituras, que veio buscar e salvar o perdido, e cuja salvação, iniciada em Israel, se estende a todas as nações.",
    name: "O título “Segundo Lucas” vem da tradição antiga; o papiro P75, geralmente datado por volta de 200 d.C., já traz essa designação. Lucas é identificado como o “médico amado” e companheiro de Paulo mencionado em {{Cl 4:14}}, {{Fm 1:24}} e {{2Tm 4:11}}.",
    authorship: [
      { label: "Atribuição tradicional", text: "Ireneu (c. 180) afirma que Lucas, companheiro de Paulo, registrou em livro o evangelho pregado por ele; o Fragmento Muratoriano (de data discutida, frequentemente situado no fim do séc. II) também atribui o evangelho e Atos a Lucas, o médico. O mesmo autor escreveu Atos, como mostram a dedicatória a Teófilo ({{Lc 1:3}}; {{At 1:1}}) e a continuidade de estilo e temas." },
      { label: "Questões discutidas", text: "O autor diz não ter sido testemunha ocular, mas ter investigado as tradições ({{Lc 1:1-4}}). A autoria por um companheiro de Paulo é apoiada pelas passagens de Atos narradas em primeira pessoa do plural (“nós”) e questionada por quem vê diferenças entre o Paulo de Atos e o das cartas. O antigo argumento do “vocabulário médico” é hoje considerado fraco. Sobre as fontes, a maioria entende que Lucas usou Marcos, material comum com Mateus (“Q”, se existiu) e material próprio, às vezes chamado “L”." }
    ],
    date: "Depende da data de Atos, escrito depois. Há três posições principais: início dos anos 60 (se Atos foi escrito antes da morte de Paulo); c. 80–90 d.C., a mais comum, que lê {{Lc 21:20}} à luz do cerco de Jerusalém em 70; e, para uma minoria, o início do séc. II.",
    audience: "Teófilo, chamado de “excelentíssimo” ({{Lc 1:3}}), tratamento usado para pessoas de posição social elevada ({{At 23:26}}; {{At 26:25}}); o nome significa “amigo de Deus”, o que levou alguns a vê-lo como figura simbólica, embora a maioria o considere uma pessoa real. Em sentido mais amplo, leitores de fala grega, provavelmente em sua maioria não judeus, já instruídos na fé ({{Lc 1:4}}).",
    context: "Lucas situa a história de Jesus no quadro do Império Romano: o recenseamento de César Augusto ({{Lc 2:1-2}}) e o décimo quinto ano de Tibério ({{Lc 3:1}}, c. 28–29 d.C.). A relação entre o recenseamento e o governo de Quirino na Síria é um conhecido problema histórico, com várias propostas de solução. O evangelho começa e termina no templo de Jerusalém ({{Lc 1:9}}; {{Lc 24:53}}) e dá atenção a samaritanos, coletores de impostos, soldados e outros grupos à margem da piedade judaica oficial.",
    genre: "Evangelho com prefácio no estilo dos historiadores gregos ({{Lc 1:1-4}}). Lucas escreve um grego mais literário que Marcos e, nos capítulos 1–2, imita o estilo da Septuaginta. Inclui hinos (o *Magnificat*, {{Lc 1:46-55}}; o *Benedictus*, {{Lc 1:68-79}}; o *Nunc dimittis*, {{Lc 2:29-32}}) e muitas parábolas exclusivas.",
    purpose: "Oferecer a Teófilo uma exposição ordenada para que tenha segurança sobre o que lhe foi ensinado ({{Lc 1:4}}); mostrar que Jesus cumpre o plano de Deus anunciado nas Escrituras ({{Lc 24:44-47}}); e preparar o relato de Atos, em que a mensagem parte de Jerusalém para as nações.",
    themes: ["promessa","pecado"],
    themesText: "Os cânticos iniciais celebram a fidelidade de Deus à {{t:promessa|promessa}} feita a Abraão ({{Lc 1:54-55}}; {{Lc 1:72-73}}). O perdão de pecados e o arrependimento aparecem em encontros e parábolas, sobretudo em {{Lc 15}} e na história de Zaqueu ({{Lc 19:1-10}}). Outros temas marcantes: a salvação para todos os povos ({{Lc 2:30-32}}; {{Lc 3:6}}), com a genealogia de Jesus remontando a Adão ({{Lc 3:38}}); a inversão de posições entre ricos e pobres ({{Lc 1:52-53}}; {{Lc 6:20-26}}); o papel das mulheres ({{Lc 8:1-3}}; {{Lc 10:38-42}}); o Espírito Santo ({{Lc 4:18}}); a oração de Jesus ({{Lc 3:21}}; {{Lc 6:12}}; {{Lc 11:1-13}}); e a alegria.",
    people: "Teófilo; Zacarias e Isabel; João Batista; Maria e José; Simeão e Ana; Jesus; os Doze; Maria Madalena, Joana e Susana; Marta e Maria; Zaqueu; Herodes Antipas; Pilatos; Cleopas e o outro discípulo de Emaús. Nas parábolas, personagens como o bom samaritano, o filho pródigo, o rico e Lázaro.",
    places: "Jerusalém e o templo; Nazaré; Belém; Galileia (Cafarnaum, Naim); Samaria e aldeias samaritanas ({{Lc 9:52}}; {{Lc 17:11}}); Jericó; Betânia; Emaús.",
    structure: [
      { range: "1:1–2:52", title: "Prefácio e infância: anúncios e nascimentos de João e de Jesus", ref: "Lc 1:1-2:52" },
      { range: "3:1–4:13", title: "Preparação: ministério de João, batismo, genealogia e tentação", ref: "Lc 3:1-4:13" },
      { range: "4:14–9:50", title: "Ministério na Galileia, a partir do discurso em Nazaré", ref: "Lc 4:14-9:50" },
      { range: "9:51–19:27", title: "Viagem a Jerusalém: parábolas e ensino sobre o discipulado", ref: "Lc 9:51-19:27" },
      { range: "19:28–24:53", title: "Em Jerusalém: entrada, paixão, ressurreição e ascensão", ref: "Lc 19:28-24:53" }
    ],
    structureNote: "Em {{Lc 9:51}}, Jesus decide firmemente ir a Jerusalém; a longa seção de viagem que se segue reúne grande parte do material exclusivo de Lucas.",
    keyVerses: [
      { ref: "Lc 1:1-4", why: "O prefácio expõe o método e a finalidade da obra: investigação cuidadosa e narrativa ordenada." },
      { ref: "Lc 4:18-19", why: "Em Nazaré, Jesus lê {{Is 61:1-2}} e o aplica a si; funciona como programa de seu ministério." },
      { ref: "Lc 19:10", why: "Resume a missão: o Filho do Homem veio buscar e salvar o que estava perdido." },
      { ref: "Lc 24:46-47", why: "O Ressuscitado mostra que as Escrituras anunciavam sua morte, ressurreição e o perdão pregado a todas as nações." }
    ],
    contribution: "Lucas é o evangelho de maior extensão e, com Atos, forma cerca de um quarto do Novo Testamento. Preserva tradições que não aparecem nos outros evangelhos, como as narrativas da infância centradas em Maria, as parábolas do bom samaritano e do filho pródigo e o encontro de Emaús. Ao ligar a história de Jesus à da igreja, mostra que a missão às nações é continuação da obra de Jesus pelo Espírito.",
    connections: [
      { ref: "1Sm 2:1-10", text: "O cântico de Ana é amplamente reconhecido como modelo do cântico de Maria ({{Lc 1:46-55}})." },
      { ref: "Ml 4:5-6", text: "O anjo descreve João Batista com linguagem desta profecia sobre Elias ({{Lc 1:17}})." },
      { ref: "Is 61:1-2", text: "Texto lido por Jesus na sinagoga de Nazaré ({{Lc 4:18-19}})." },
      { ref: "At 1:1-11", text: "Atos retoma o relato da ascensão e continua a obra dedicada a Teófilo." },
      { ref: "Mc 1-16", text: "Marcos é, segundo a maioria, uma das principais fontes de Lucas; a comparação ajuda a perceber suas ênfases." }
    ],
    lessons: "Lucas ensina que ninguém está longe demais para ser procurado por Deus e que a alegria do céu está no retorno de quem estava perdido ({{Lc 15:7}}). Desafia o leitor quanto ao uso dos bens e ao cuidado com os pobres, e apresenta a oração como prática constante do próprio Jesus, não como recurso apenas para momentos de crise.",
    sources: ["carson","fee","nvi"]
  },

  joao: {
    summary: "João apresenta Jesus como a Palavra eterna que se fez carne e revelou o Pai. A primeira metade relata sinais — como a água transformada em vinho, a cura do cego de nascença e a ressurreição de Lázaro — acompanhados de diálogos e discursos que provocam fé ou rejeição. A segunda metade concentra-se na última noite com os discípulos, com longo discurso de despedida e oração, e depois na paixão e ressurreição. O livro declara abertamente sua finalidade: levar o leitor a crer que Jesus é o Messias, o Filho de Deus, e a ter vida em seu nome ({{Jo 20:31}}).",
    keyword: "Crer e ter vida",
    message: "Jesus, a Palavra eterna feita carne, revela o Pai, e quem crê nele recebe a vida eterna.",
    name: "O título “Segundo João” vem da tradição. O texto não nomeia o autor, mas atribui seu testemunho ao “discípulo a quem Jesus amava” ({{Jo 13:23}}; {{Jo 19:26}}; {{Jo 21:7}}), de quem se diz que escreveu estas coisas ({{Jo 21:24}}).",
    authorship: [
      { label: "Atribuição tradicional", text: "A tradição identifica o discípulo amado com o apóstolo João, filho de Zebedeu. Ireneu (c. 180) afirma que João, o discípulo que se reclinou junto ao peito do Senhor, publicou o evangelho quando vivia em Éfeso; Ireneu diz ter ouvido Policarpo, que teria conhecido João. Clemente de Alexandria, citado por Eusébio, descreve-o como um evangelho “espiritual”, escrito depois dos outros." },
      { label: "Questões discutidas", text: "Papias menciona também um “João, o presbítero”, e alguns o consideram o autor ou a figura por trás do livro. Outras propostas identificam o discípulo amado com Lázaro ou o veem como figura ideal. Muitos estudiosos falam de redação em etapas ou de uma “comunidade joanina”, e {{Jo 21}} é com frequência visto como epílogo acrescentado ({{Jo 20:30-31}} soa como conclusão). O relato da mulher adúltera ({{Jo 7:53-8:11}}) não aparece nos manuscritos mais antigos, o que a NVI indica. Discute-se ainda se João conhecia os sinóticos e qual o valor histórico de suas diferenças, embora detalhes topográficos de Jerusalém ({{Jo 5:2}}; {{Jo 9:7}}) sejam frequentemente apontados como indício de conhecimento local." }
    ],
    date: "Mais comumente c. 90–100 d.C. Um limite é dado pelo papiro P52, com trechos de {{Jo 18}}, geralmente datado da primeira metade do séc. II, embora essa datação paleográfica seja discutida. Uma minoria propõe data anterior a 70, apoiando-se, entre outros pontos, no presente verbal de {{Jo 5:2}}.",
    audience: "Debatida. {{Jo 20:31}} tem uma variante textual que pode ser lida como “para que venham a crer” ou “para que continuem crendo”: a primeira favorece um propósito evangelístico, a segunda, o fortalecimento de quem já crê. A tradição liga o livro às igrejas da Ásia Menor, em torno de Éfeso.",
    context: "A narrativa acompanha as festas judaicas — várias Páscoas ({{Jo 2:13}}; {{Jo 6:4}}; {{Jo 11:55}}), a festa das Cabanas ({{Jo 7:2}}) e a da Dedicação ({{Jo 10:22}}) —, apresentando Jesus como cumprimento do que elas celebram. O ministério se divide entre Galileia, Judeia e Samaria, com várias idas a Jerusalém. As referências à expulsão da sinagoga ({{Jo 9:22}}; {{Jo 12:42}}; {{Jo 16:2}}) são lidas por muitos como reflexo das tensões entre seguidores de Jesus e sinagogas no fim do séc. I; por isso, a expressão “os judeus” no livro designa geralmente as autoridades opositoras, e não o povo judeu como um todo, ponto importante para evitar leituras antijudaicas.",
    genre: "Evangelho, com características próprias: prólogo de tom poético ({{Jo 1:1-18}}), poucos milagres narrados e chamados de “sinais”, longos diálogos e discursos, ironia e mal-entendidos (como com Nicodemos e a samaritana), e vocabulário simbólico recorrente (luz e trevas, vida, verdade, glória, testemunho).",
    purpose: "Declarado em {{Jo 20:30-31}}: registrar sinais para que o leitor creia que Jesus é o Messias, o Filho de Deus, e tenha vida em seu nome. Secundariamente, preparar os discípulos para viver no mundo depois da partida de Jesus, guiados pelo Espírito ({{Jo 14:16-17}}; {{Jo 16:7-15}}).",
    themes: ["criacao","pecado"],
    themesText: "O prólogo ecoa {{Gn 1:1}}: tudo foi feito por meio da Palavra ({{Jo 1:3}}), ligando Jesus à {{t:criacao|criação}}. O {{t:pecado|pecado}} aparece como cegueira, escravidão e incredulidade ({{Jo 8:34}}; {{Jo 9:39-41}}; {{Jo 16:8-9}}), e Jesus como o Cordeiro que tira o pecado do mundo ({{Jo 1:29}}). Costuma-se contar sete sinais, de {{Jo 2:1-11}} a {{Jo 11:1-44}}, e sete declarações “Eu sou” com imagens: pão da vida ({{Jo 6:35}}), luz do mundo ({{Jo 8:12}}), porta ({{Jo 10:9}}), bom pastor ({{Jo 10:11}}), ressurreição e vida ({{Jo 11:25}}), caminho, verdade e vida ({{Jo 14:6}}) e videira verdadeira ({{Jo 15:1}}). Outros temas: a vida eterna já presente, o amor mútuo ({{Jo 13:34-35}}), a unidade ({{Jo 17:21}}) e o Espírito como Consolador.",
    people: "João Batista; André, Simão Pedro, Filipe e Natanael; Nicodemos; a mulher samaritana; o cego de nascença; Lázaro, Marta e Maria; Tomé; Judas Iscariotes; Anás e Caifás; Pilatos; a mãe de Jesus; Maria Madalena; o discípulo amado.",
    places: "Betânia, além do Jordão ({{Jo 1:28}}); Caná da Galileia; Cafarnaum; Sicar e o poço de Jacó, em Samaria ({{Jo 4:5-6}}); Jerusalém (templo, tanque de Betesda, tanque de Siloé, pórtico de Salomão, Gólgota); Betânia, perto de Jerusalém; o mar de Tiberíades ({{Jo 6:1}}; {{Jo 21:1}}).",
    structure: [
      { range: "1:1–18", title: "Prólogo: a Palavra eterna feita carne", ref: "Jo 1:1-18" },
      { range: "1:19–12:50", title: "Livro dos sinais: Jesus se revela ao mundo e é recebido ou rejeitado", ref: "Jo 1:19-12:50" },
      { range: "13:1–17:26", title: "Última ceia: lava-pés, discurso de despedida e oração", ref: "Jo 13:1-17:26" },
      { range: "18:1–20:31", title: "Paixão e ressurreição; propósito do livro", ref: "Jo 18:1-20:31" },
      { range: "21:1–25", title: "Epílogo: aparição na Galileia, restauração de Pedro e o discípulo amado", ref: "Jo 21:1-25" }
    ],
    structureNote: "Muitos estudiosos chamam as duas grandes partes de “livro dos sinais” e “livro da glória”, pois, a partir de {{Jo 13:1}}, chega a “hora” de Jesus, anunciada desde {{Jo 2:4}}.",
    keyVerses: [
      { ref: "Jo 1:14", why: "A Palavra se fez carne e habitou entre nós; centro da fé na encarnação." },
      { ref: "Jo 3:16", why: "O amor de Deus pelo mundo se manifesta na doação do Filho, para que quem crê tenha vida eterna." },
      { ref: "Jo 11:25-26", why: "Diante da morte de Lázaro, Jesus se declara a ressurreição e a vida." },
      { ref: "Jo 14:6", why: "Jesus se apresenta como o caminho, a verdade e a vida, o acesso ao Pai." },
      { ref: "Jo 20:31", why: "Declaração do propósito do livro: crer e ter vida no nome de Jesus." }
    ],
    contribution: "João oferece a reflexão mais explícita do Novo Testamento sobre a identidade de Jesus em relação ao Pai, base para o desenvolvimento posterior da doutrina da encarnação e da Trindade. Complementa os sinóticos com episódios próprios (Caná, Nicodemos, a samaritana, Lázaro, o lava-pés) e com uma cronologia diferente em pontos importantes, como a purificação do templo no início do ministério ({{Jo 2:13-22}}) e a crucificação no dia da preparação da Páscoa ({{Jo 19:14}}), diferenças que os estudiosos explicam de formas variadas.",
    connections: [
      { ref: "Gn 1:1-3", text: "“No princípio” e o tema da luz conectam o prólogo de João ao primeiro relato da criação." },
      { ref: "Êx 34:6", text: "Muitos intérpretes relacionam o “cheio de graça e de verdade” ({{Jo 1:14}}; {{Jo 1:17}}) à revelação de Deus a Moisés." },
      { ref: "Nm 21:8-9", text: "A serpente levantada no deserto serve de imagem para a cruz ({{Jo 3:14-15}})." },
      { ref: "Êx 12:46", text: "Jesus morre como o cordeiro pascal, sem ter ossos quebrados ({{Jo 19:36}})." },
      { ref: "1Jo 1:1-4", text: "A primeira carta de João retoma a linguagem do prólogo: vida, testemunho e comunhão." }
    ],
    lessons: "João convida a uma fé pessoal, que passa por perguntas, dúvidas e mal-entendidos, como mostram Nicodemos, a samaritana e Tomé. Apresenta o amor mútuo e o serviço humilde, à imagem do lava-pés, como sinal visível dos discípulos, e lembra que a vida eterna não é só futura, mas começa no relacionamento presente com Deus por meio de Jesus ({{Jo 17:3}}).",
    sources: ["carson","fee","nvi"]
  },

  atos: {
    summary: "Atos continua o Evangelho de Lucas. Começa com a ascensão de Jesus e a vinda do Espírito Santo no Pentecostes e narra a expansão da mensagem cristã a partir de Jerusalém, passando pela Judeia e Samaria, até chegar a Roma. A primeira parte acompanha sobretudo Pedro e a igreja de Jerusalém, incluindo a conversão de Cornélio; a segunda, as viagens missionárias de Paulo, sua prisão e sua chegada a Roma. O livro termina com Paulo pregando abertamente, em prisão domiciliar, durante dois anos.",
    keyword: "Testemunho",
    message: "Pelo poder do Espírito Santo, os discípulos testemunham de Jesus ressuscitado, e a boa notícia avança de Jerusalém até os confins da terra, incluindo judeus e gentios num só povo.",
    name: "O título “Atos dos Apóstolos” (*Praxeis apostolōn*) aparece na tradição a partir do séc. II e remete a um tipo de escrito antigo sobre os “feitos” de figuras notáveis. O título é aproximado: o livro trata pouco da maioria dos Doze e concentra-se em Pedro e Paulo; por isso, alguns descrevem informalmente o livro como “Atos do Espírito Santo”.",
    authorship: [
      { label: "Atribuição tradicional", text: "O mesmo autor do Evangelho de Lucas, como indica a referência ao “primeiro livro” dedicado a Teófilo ({{At 1:1}}). A tradição, desde Ireneu e o Fragmento Muratoriano, identifica-o com Lucas, companheiro de Paulo (veja a introdução a Lucas)." },
      { label: "Questões discutidas", text: "As passagens em primeira pessoa do plural ({{At 16:10-17}}; {{At 20:5-15}}; {{At 21:1-18}}; {{At 27:1-28:16}}) são entendidas como memória de um participante, como uso de um diário de viagem ou como recurso literário. Debate-se a confiabilidade histórica do livro: muitos detalhes sobre cidades, títulos de autoridades e rotas são confirmados por fontes externas, mas há questões de harmonização com as cartas de Paulo, como a relação entre {{Gl 2:1-10}} e {{At 11:27-30}} ou {{At 15}}. Os discursos são lidos por alguns como resumos fiéis e por outros como composições do autor, segundo a prática dos historiadores antigos. Há ainda o chamado “texto ocidental”, representado sobretudo pelo Códice de Beza, cerca de 8–10% mais longo que o texto adotado nas edições críticas." }
    ],
    date: "Discutida. Uma posição propõe c. 62 d.C., pois o livro termina com Paulo vivo em Roma ({{At 28:30-31}}) e não menciona sua morte nem a destruição de Jerusalém. A posição mais comum situa Atos em c. 80–90, depois do Evangelho de Lucas. Uma minoria propõe o início do séc. II. Os acontecimentos narrados vão de c. 30 a c. 62 d.C.",
    audience: "Teófilo ({{At 1:1}}) e, por meio dele, leitores cristãos — de origem judaica e gentílica — que precisavam compreender como uma mensagem nascida em Israel chegou às nações e qual a relação entre a igreja, o judaísmo e as autoridades romanas.",
    context: "O livro se passa no Mediterrâneo oriental sob o Império Romano, com suas estradas, rotas marítimas, colônias romanas e sinagogas da diáspora, que servem de ponto de partida para a pregação de Paulo. Aparecem autoridades conhecidas por outras fontes, como Herodes Agripa I ({{At 12}}), o procônsul Gálio ({{At 18:12}}) — cuja menção, comparada a uma inscrição encontrada em Delfos, permite situar a estada de Paulo em Corinto por volta de 50–52 d.C. —, os governadores Félix e Festo e o rei Agripa II. As acusações contra Paulo costumam terminar com autoridades romanas sem encontrar crime digno de morte ({{At 26:31-32}}).",
    genre: "Narrativa histórica, comparável à historiografia antiga, com discursos que ocupam parte considerável do livro (Pedro em {{At 2}}, Estêvão em {{At 7}}, Paulo em {{At 13}}, {{At 17}} e {{At 22-26}}). Por ser narrativa, a interpretação exige distinguir o que o livro descreve do que apresenta como norma para todas as igrejas — questão importante, por exemplo, nos debates sobre o batismo no Espírito e a organização da igreja.",
    purpose: "Mostrar que a expansão da igreja é obra de Deus pelo Espírito, em continuidade com a missão de Jesus; explicar como os gentios passaram a fazer parte do povo de Deus sem precisar se tornar judeus ({{At 15}}); e apresentar o cristianismo como herdeiro legítimo da esperança de Israel ({{At 26:6-7}}), não como ameaça à ordem pública.",
    themes: ["promessa","criacao","pecado"],
    themesText: "O Espírito é a “promessa do Pai” ({{At 1:4}}; {{At 2:33}}), e a {{t:promessa|promessa}} alcança “vocês”, “os seus filhos” e “todos os que estão longe” ({{At 2:39}}). Em Listra e em Atenas, diante de ouvintes não judeus, Paulo parte de Deus como {{t:criacao|criador}} do céu, da terra e de todos os povos ({{At 14:15}}; {{At 17:24-26}}). O chamado ao arrependimento e o perdão dos pecados acompanham a pregação ({{At 2:38}}; {{At 13:38}}). Destacam-se ainda: a ressurreição de Jesus como centro do testemunho; a oração e a vida comunitária ({{At 2:42-47}}; {{At 4:32-35}}); o sofrimento das testemunhas; e a inclusão progressiva de samaritanos, um eunuco etíope, Cornélio e os gentios.",
    people: "Pedro e João; Tiago, irmão do Senhor ({{At 15:13}}); Estêvão e Filipe; Saulo/Paulo; Barnabé; Cornélio; Silas e Timóteo; Lídia; Priscila e Áquila; Apolo; Gamaliel; Herodes Agripa I; Gálio; Félix, Festo, Agripa II e Berenice.",
    places: "Jerusalém; Samaria; o caminho para Gaza; Damasco; Jope e Cesareia; Antioquia da Síria, onde os discípulos foram chamados de cristãos pela primeira vez ({{At 11:26}}); Chipre; Antioquia da Pisídia, Icônio, Listra e Derbe; Filipos, Tessalônica e Bereia; Atenas; Corinto; Éfeso; Malta; Roma.",
    structure: [
      { range: "1:1–2:47", title: "Ascensão, Pentecostes e a primeira comunidade", ref: "At 1:1-2:47" },
      { range: "3:1–8:3", title: "Testemunho em Jerusalém: Pedro, João e Estêvão", ref: "At 3:1-8:3" },
      { range: "8:4–12:25", title: "Judeia e Samaria: Filipe, conversão de Saulo, Cornélio e Antioquia", ref: "At 8:4-12:25" },
      { range: "13:1–15:35", title: "Primeira viagem de Paulo e Barnabé; concílio de Jerusalém", ref: "At 13:1-15:35" },
      { range: "15:36–21:16", title: "Segunda e terceira viagens: Macedônia, Acaia e Éfeso", ref: "At 15:36-21:16" },
      { range: "21:17–28:31", title: "Prisão de Paulo, defesas e viagem a Roma", ref: "At 21:17-28:31" }
    ],
    structureNote: "{{At 1:8}} funciona como roteiro geográfico do livro. Breves resumos sobre o crescimento da palavra ou da igreja ({{At 6:7}}; {{At 9:31}}; {{At 12:24}}; {{At 16:5}}; {{At 19:20}}) marcam transições entre seções.",
    keyVerses: [
      { ref: "At 1:8", why: "Programa do livro: o Espírito capacita os discípulos a testemunhar em Jerusalém, Judeia, Samaria e até os confins da terra." },
      { ref: "At 2:38-39", why: "Resposta à primeira pregação: arrependimento, batismo, perdão e dom do Espírito, prometido também aos que estão longe." },
      { ref: "At 10:34-35", why: "Na casa de Cornélio, Pedro reconhece que Deus não faz acepção de pessoas; virada rumo aos gentios." },
      { ref: "At 15:11", why: "No concílio de Jerusalém, Pedro afirma que judeus e gentios são salvos da mesma forma, pela graça do Senhor Jesus." },
      { ref: "At 28:31", why: "Final aberto: Paulo, mesmo preso, anuncia o reino de Deus com toda a liberdade e sem impedimento." }
    ],
    contribution: "Atos é a única narrativa do Novo Testamento sobre as primeiras décadas da igreja e oferece o quadro histórico em que se leem as cartas de Paulo. Mostra a transição de um movimento judaico em Jerusalém para comunidades de judeus e gentios espalhadas pelo império, e fundamenta teologicamente essa abertura como cumprimento das Escrituras de Israel.",
    connections: [
      { ref: "Lc 24:46-49", text: "O fim de Lucas anuncia o programa de Atos: pregação às nações a partir de Jerusalém e a promessa do Pai." },
      { ref: "Jl 2:28-32", text: "Pedro interpreta o Pentecostes como cumprimento da profecia sobre o Espírito derramado ({{At 2:17-21}})." },
      { ref: "Am 9:11-12", text: "Tiago usa este texto no concílio para apoiar a inclusão dos gentios ({{At 15:16-17}})." },
      { ref: "Is 49:6", text: "Paulo e Barnabé aplicam à sua missão a vocação do Servo como luz para os gentios ({{At 13:47}})." },
      { ref: "Gl 1:13-2:10", text: "O relato do próprio Paulo sobre sua conversão e suas visitas a Jerusalém complementa — e às vezes desafia — o de Atos." }
    ],
    lessons: "Atos mostra uma igreja que cresce em meio a conflitos internos ({{At 6:1-7}}; {{At 15}}), perseguição e erros, e que precisa discernir, pela oração e pela Escritura, como Deus a conduz para além de suas fronteiras culturais. Lembra ao leitor atual que o testemunho cristão depende do Espírito e não de condições favoráveis, e que a comunhão entre pessoas de origens diferentes é parte da mensagem.",
    sources: ["carson","fee","nvi"]
  },

  romanos: {
    summary: "Romanos é a carta mais longa e sistemática de Paulo. Escrita a uma igreja que ele ainda não visitara, expõe o evangelho como poder de Deus para a salvação de todo o que crê, judeu ou grego. Paulo mostra que toda a humanidade está sob o pecado, que Deus justifica pela fé em Jesus Cristo, e que os que estão em Cristo recebem nova vida pelo Espírito. Trata ainda da fidelidade de Deus a Israel (capítulos 9–11) e das consequências práticas do evangelho para a vida em comunidade.",
    keyword: "Justiça de Deus",
    message: "No evangelho, Deus revela sua justiça, salvando pela fé em Jesus Cristo judeus e gentios igualmente culpados, e formando um só povo que vive pelo Espírito.",
    name: "O título vem dos destinatários: os cristãos em Roma ({{Rm 1:7}}). Como as demais cartas de Paulo, recebeu o nome da igreja a que foi enviada.",
    authorship: [
      { label: "Atribuição tradicional", text: "A carta se apresenta como de Paulo ({{Rm 1:1}}), e sua autoria é praticamente inconteste, inclusive na pesquisa crítica. Tércio, que a escreveu sob ditado, envia saudações em {{Rm 16:22}}." },
      { label: "Questões discutidas", text: "O debate concentra-se na integridade do texto. Alguns manuscritos antigos apresentam formas mais curtas e colocam a doxologia final ({{Rm 16:25-27}}) em posições diferentes, e alguns estudiosos propuseram que o capítulo 16, com sua longa lista de nomes, teria sido originalmente enviado a Éfeso. A maioria, porém, considera os dezesseis capítulos parte da carta enviada a Roma." }
    ],
    date: "Por volta de 56–57 d.C. (com propostas entre 55 e 58), provavelmente durante os três meses que Paulo passou na Grécia ({{At 20:2-3}}), antes de levar a coleta a Jerusalém ({{Rm 15:25-26}}).",
    audience: "As igrejas domésticas de Roma ({{Rm 16:5}}), formadas por cristãos de origem judaica e gentílica, com maioria provavelmente gentílica ({{Rm 11:13}}). Paulo não fundou essa igreja e ainda não a havia visitado ({{Rm 1:13}}).",
    context: "Paulo escreve provavelmente de Corinto: recomenda Febe, de Cencreia, porto da cidade ({{Rm 16:1-2}}), e envia saudações de Gaio e de Erasto ({{Rm 16:23}}). O historiador romano Suetônio menciona a expulsão de judeus de Roma pelo imperador Cláudio, geralmente datada de c. 49 d.C. (cf. {{At 18:2}}); muitos estudiosos supõem que a volta desses judeus, após a morte de Cláudio (54), teria gerado tensões entre grupos na igreja, o que ajudaria a explicar os capítulos 14–15 — hipótese plausível, mas não comprovada. Paulo planejava visitar Roma a caminho da Espanha ({{Rm 15:24}}; {{Rm 15:28}}).",
    genre: "Carta, com abertura, ação de graças, corpo, exortações e saudações. Usa recursos da retórica antiga, como a diatribe: diálogo com um interlocutor imaginário que levanta objeções ({{Rm 2:1-5}}; {{Rm 3:1-8}}; {{Rm 6:1-2}}). É mais extensa e argumentativa que as demais cartas, mas continua sendo uma carta ocasional, e não um tratado completo de doutrina.",
    purpose: "O propósito é debatido e provavelmente múltiplo: apresentar o evangelho de Paulo a uma igreja que não o conhecia pessoalmente; obter apoio para a missão na Espanha; promover a unidade entre cristãos judeus e gentios; e, talvez, preparar a defesa que Paulo faria em Jerusalém ao entregar a coleta ({{Rm 15:30-31}}).",
    themes: ["pecado","criacao","imagem-de-deus","promessa"],
    themesText: "Paulo mostra o alcance universal do {{t:pecado|pecado}} ({{Rm 1:18-3:20}}) e o compara à obra de Cristo, contrastando {{g:adam|Adão}} e Cristo ({{Rm 5:12-21}}). A {{t:criacao|criação}} revela o poder de Deus ({{Rm 1:20}}) e geme aguardando a libertação ({{Rm 8:19-22}}). Os que Deus chamou são destinados a ser conformes à imagem de seu Filho ({{Rm 8:29}}). A {{t:promessa|promessa}} a Abraão é recebida pela fé ({{Rm 4:13-16}}). A justificação é tema central e objeto de leituras confessionais distintas: tradições luteranas e reformadas enfatizam a justiça de Cristo imputada ao crente; a tradição católica, desde o Concílio de Trento, entende a justificação também como renovação interior; e a chamada “nova perspectiva sobre Paulo” (associada a E. P. Sanders, J. D. G. Dunn e N. T. Wright) relê “obras da lei” em relação às marcas de identidade judaica. Também são debatidos o sentido de “fé em Jesus Cristo” ou “fidelidade de Jesus Cristo” ({{Rm 3:22}}), a identidade do “eu” de {{Rm 7:7-25}} e o alcance de “todo o Israel será salvo” ({{Rm 11:26}}).",
    people: "Paulo; Febe; Priscila e Áquila; Andrônico e Júnia ou Júnias ({{Rm 16:7}}, cuja forma do nome e sentido são debatidos); Tércio; Gaio; Erasto. Do Antigo Testamento: Adão, Abraão e Sara, Davi, Isaque, Rebeca, Jacó e Esaú, Moisés, Faraó, Elias.",
    places: "Roma; Corinto e seu porto, Cencreia; Jerusalém; Macedônia e Acaia ({{Rm 15:26}}); o Ilírico ({{Rm 15:19}}); Espanha.",
    structure: [
      { range: "1:1–17", title: "Saudação, planos de Paulo e tema da carta", ref: "Rm 1:1-17" },
      { range: "1:18–3:20", title: "Gentios e judeus sob o pecado", ref: "Rm 1:18-3:20" },
      { range: "3:21–5:21", title: "A justiça de Deus pela fé: Abraão, paz com Deus, Adão e Cristo", ref: "Rm 3:21-5:21" },
      { range: "6:1–8:39", title: "Nova vida: liberdade do pecado, a lei e a vida no Espírito", ref: "Rm 6:1-8:39" },
      { range: "9:1–11:36", title: "A fidelidade de Deus a Israel e o lugar dos gentios", ref: "Rm 9:1-11:36" },
      { range: "12:1–16:27", title: "Vida transformada, fortes e fracos, planos de viagem e saudações", ref: "Rm 12:1-16:27" }
    ],
    structureNote: "{{Rm 1:16-17}} enuncia o tema desenvolvido nos capítulos seguintes. A parte exortativa ({{Rm 12-15}}) começa com “portanto” ({{Rm 12:1}}), ligando a ética às misericórdias de Deus expostas antes.",
    keyVerses: [
      { ref: "Rm 1:16-17", why: "Tema da carta: o evangelho como poder de Deus para todo o que crê, revelando a justiça de Deus (citando {{Hc 2:4}})." },
      { ref: "Rm 3:21-26", why: "Núcleo da exposição: a justiça de Deus manifestada por meio da fé, mediante a redenção em Cristo." },
      { ref: "Rm 5:8", why: "O amor de Deus se demonstra em que Cristo morreu por nós quando ainda éramos pecadores." },
      { ref: "Rm 8:1", why: "Não há condenação para os que estão em Cristo; abre o capítulo sobre a vida no Espírito." },
      { ref: "Rm 12:1-2", why: "Transição para a vida prática: o corpo oferecido a Deus e a mente renovada." }
    ],
    contribution: "Romanos é a exposição mais extensa do evangelho no Novo Testamento e moldou profundamente a teologia cristã: foi decisiva para Agostinho, para Lutero e a Reforma, e para Wesley. Articula a relação entre Lei e graça, Israel e as nações, Adão e Cristo, e liga a salvação individual ao plano de Deus para toda a criação.",
    connections: [
      { ref: "Hc 2:4", text: "Paulo cita o profeta para fundamentar que o justo viverá pela fé ({{Rm 1:17}})." },
      { ref: "Gn 15:6", text: "A fé de Abraão, creditada como justiça, é o exemplo central de {{Rm 4}}." },
      { ref: "Gn 3", text: "A transgressão de Adão está por trás da comparação entre Adão e Cristo ({{Rm 5:12-21}})." },
      { ref: "Gl 2:15-21", text: "Gálatas trata, em tom mais polêmico, da justificação pela fé e das obras da lei." },
      { ref: "Is 52:7", text: "Os pés dos que anunciam boas notícias são lembrados ao falar da missão ({{Rm 10:15}})." }
    ],
    lessons: "Romanos convida o leitor a reconhecer que ninguém se salva por mérito próprio e que a graça não é licença para continuar no pecado ({{Rm 6:1-2}}). Também ensina que a fé verdadeira gera comunidade: acolher o irmão de convicções diferentes ({{Rm 14:1}}; {{Rm 15:7}}), amar sem hipocrisia e não se deixar vencer pelo mal ({{Rm 12:9}}; {{Rm 12:21}}).",
    sources: ["carson","fee","nvi"]
  },

  "1corintios": {
    summary: "Primeira Coríntios é uma carta pastoral de Paulo a uma igreja que ele fundara, marcada por divisões, problemas morais e confusões sobre a vida cristã. Paulo responde a notícias que recebeu e a perguntas enviadas pelos próprios coríntios. Trata de facções em torno de líderes, de um caso de imoralidade, de processos judiciais entre irmãos, de casamento e celibato, de alimentos sacrificados a ídolos, do culto e da Ceia do Senhor, dos dons espirituais e da ressurreição dos mortos. No centro de tudo está a mensagem da cruz e o amor que edifica a comunidade.",
    keyword: "Cruz e unidade",
    message: "A mensagem do Cristo crucificado e ressuscitado transforma o modo de pensar e de viver da comunidade, chamando-a à unidade, à santidade e ao amor que edifica.",
    name: "O título se refere aos destinatários, a igreja de Deus em Corinto ({{1Co 1:2}}), e à ordem das cartas no Novo Testamento. A própria carta menciona uma correspondência anterior, hoje perdida ({{1Co 5:9}}), de modo que esta não é a primeira carta de Paulo aos coríntios.",
    authorship: [
      { label: "Atribuição tradicional", text: "A carta é de Paulo, e o irmão Sóstenes aparece como coremetente ({{1Co 1:1}}); alguns o identificam com o chefe da sinagoga de Corinto mencionado em {{At 18:17}}, identificação possível, mas incerta. A autoria paulina é aceita praticamente por todos; Clemente de Roma, por volta de 95 d.C., já cita a carta." },
      { label: "Questões discutidas", text: "Alguns propuseram que a carta reúne fragmentos de mais de uma correspondência, mas a maioria a lê como unidade. Discute-se se {{1Co 14:34-35}} é original, pois alguns manuscritos colocam esses versículos depois de {{1Co 14:40}}. Também se debate quais frases são lemas dos coríntios citados por Paulo (como “tudo me é permitido”, {{1Co 6:12}}, ou em {{1Co 7:1}} e {{1Co 8:1}}), o que afeta a interpretação." }
    ],
    date: "Por volta de 53–55 d.C., escrita de Éfeso ({{1Co 16:8}}), durante a longa estada de Paulo ali ({{At 19}}), alguns anos depois da fundação da igreja (c. 50–52, {{At 18:1-18}}).",
    audience: "A igreja de Corinto, majoritariamente de origem gentílica ({{1Co 12:2}}), com alguns judeus ({{At 18:8}}). O grupo era socialmente misto, com poucos de posição elevada ({{1Co 1:26}}) e diferenças de status que apareciam até na Ceia ({{1Co 11:20-22}}).",
    context: "Corinto, destruída pelos romanos em 146 a.C., foi refundada como colônia romana por Júlio César em 44 a.C. e era capital da província da Acaia. Situada num istmo entre dois portos (Lequeu e Cencreia), era próspera, cosmopolita e competitiva, sede dos Jogos Ístmicos (cf. {{1Co 9:24-27}}). A fama de imoralidade da cidade é real em fontes antigas, mas a conhecida história de mil prostitutas sagradas no templo de Afrodite refere-se à cidade grega anterior e é vista com reservas. Paulo escreve depois de ouvir “alguns da casa de Cloe” ({{1Co 1:11}}), de receber uma carta da igreja ({{1Co 7:1}}) e a visita de Estéfanas, Fortunato e Acaico ({{1Co 16:17}}).",
    genre: "Carta pastoral, em resposta a situações concretas. A expressão “quanto a...” (em grego *peri de*) introduz assuntos levantados pelos coríntios ({{1Co 7:1}}; {{1Co 7:25}}; {{1Co 8:1}}; {{1Co 12:1}}; {{1Co 16:1}}). Contém tradições recebidas e transmitidas, como a da Ceia ({{1Co 11:23-26}}) e a do evangelho da ressurreição ({{1Co 15:3-7}}), além do poema sobre o amor ({{1Co 13}}). Por ser ocasional, cada instrução precisa ser lida à luz do problema que responde.",
    purpose: "Corrigir divisões e uma visão de “sabedoria” e status moldada pela cultura da cidade, à luz da cruz; orientar sobre conduta sexual, casamento, liberdade e consciência; ordenar o culto para edificação de todos; reafirmar a ressurreição corporal; e organizar a coleta para os cristãos de Jerusalém ({{1Co 16:1-4}}).",
    themes: ["homem-mulher","imagem-de-deus","criacao","pecado","trabalho"],
    themesText: "Paulo cita {{Gn 2:24}} para tratar da união sexual ({{1Co 6:16}}) e dedica o capítulo 7 ao casamento e ao celibato, com reciprocidade notável entre marido e mulher ({{1Co 7:3-4}}). Em {{1Co 11:2-16}}, sobre cobrir a cabeça no culto, recorre à criação e à {{g:imagem|imagem}} de Deus ({{1Co 11:7-12}}); esse texto e {{1Co 14:34-35}} são lidos de modos diferentes nas tradições cristãs, inclusive nos debates atuais sobre o ministério de mulheres. O tema da {{t:criacao|criação}} aparece em {{1Co 8:6}} e {{1Co 10:26}}, e a esperança de trazer a imagem do homem celestial em {{1Co 15:49}}. Outros temas: a sabedoria da cruz ({{1Co 1:18-25}}), a igreja como templo e corpo de Cristo ({{1Co 3:16}}; {{1Co 12:27}}), a liberdade limitada pelo amor ({{1Co 8:9-13}}), a Ceia, os dons e o {{t:trabalho|trabalho}} no Senhor, que não é inútil ({{1Co 15:58}}).",
    people: "Paulo e Sóstenes; Apolo; Cefas (Pedro); os da casa de Cloe; Crispo e Gaio ({{1Co 1:14}}); Estéfanas, Fortunato e Acaico; Timóteo ({{1Co 4:17}}; {{1Co 16:10}}); Priscila e Áquila ({{1Co 16:19}}). Do Antigo Testamento: Adão e Moisés, além da geração do deserto ({{1Co 10:1-11}}).",
    places: "Corinto; Éfeso ({{1Co 15:32}}; {{1Co 16:8}}); Macedônia e Acaia; Galácia ({{1Co 16:1}}); Jerusalém, destino da coleta ({{1Co 16:3}}); as igrejas da Ásia ({{1Co 16:19}}).",
    structure: [
      { range: "1:1–4:21", title: "Divisões na igreja e a sabedoria da cruz", ref: "1Co 1:1-4:21" },
      { range: "5:1–6:20", title: "Imoralidade, processos entre irmãos e o corpo como templo", ref: "1Co 5:1-6:20" },
      { range: "7:1–11:1", title: "Casamento e celibato; alimentos sacrificados a ídolos e liberdade", ref: "1Co 7:1-11:1" },
      { range: "11:2–14:40", title: "O culto: cobertura da cabeça, Ceia do Senhor e dons espirituais", ref: "1Co 11:2-14:40" },
      { range: "15:1–58", title: "A ressurreição de Cristo e dos mortos", ref: "1Co 15:1-58" },
      { range: "16:1–24", title: "Coleta, planos de viagem e saudações", ref: "1Co 16:1-24" }
    ],
    structureNote: "Os capítulos 1–6 respondem principalmente a notícias recebidas; a partir de {{1Co 7:1}}, Paulo passa às questões da carta dos coríntios, marcadas pela fórmula “quanto a...”.",
    keyVerses: [
      { ref: "1Co 1:18", why: "A mensagem da cruz parece loucura para alguns, mas é poder de Deus para os que são salvos; chave da carta." },
      { ref: "1Co 11:23-26", why: "Tradição mais antiga registrada da instituição da Ceia do Senhor." },
      { ref: "1Co 12:12-13", why: "A igreja como um só corpo, com muitos membros, unidos pelo mesmo Espírito." },
      { ref: "1Co 13:13", why: "Fé, esperança e amor permanecem, e o maior deles é o amor." },
      { ref: "1Co 15:3-5", why: "Resumo antigo do evangelho: Cristo morreu pelos pecados, foi sepultado, ressuscitou e apareceu." }
    ],
    contribution: "Primeira Coríntios mostra como o evangelho se aplica a questões concretas de uma igreja urbana e diversa: sexualidade, dinheiro, status, culto, consciência. Contém o mais antigo relato escrito das aparições do Ressuscitado ({{1Co 15:3-8}}) e da Ceia, além da reflexão mais extensa do Novo Testamento sobre a ressurreição do corpo e sobre os dons espirituais.",
    connections: [
      { ref: "Gn 2:7", text: "Paulo cita a criação do primeiro homem como ser vivente ao contrastar Adão e Cristo ({{1Co 15:45}})." },
      { ref: "Êx 14-17", text: "Nuvem, mar, maná e água da rocha servem de advertência à igreja ({{1Co 10:1-11}})." },
      { ref: "Is 25:8", text: "A vitória sobre a morte, com {{Os 13:14}}, encerra o argumento sobre a ressurreição ({{1Co 15:54-55}})." },
      { ref: "Lc 22:19-20", text: "O relato de Lucas sobre a Ceia é muito próximo da tradição transmitida por Paulo." },
      { ref: "2Co 2:1-4", text: "A segunda carta mostra a continuação do relacionamento, com uma visita penosa e uma carta escrita com lágrimas." }
    ],
    lessons: "A carta lembra que dons e conhecimento sem amor não têm valor ({{1Co 13:1-3}}) e que a liberdade cristã deve considerar a consciência do outro. Mostra que divisões em torno de líderes, desigualdades sociais e busca de prestígio são problemas espirituais, e oferece como esperança a ressurreição, que dá sentido ao trabalho e ao sofrimento presentes.",
    sources: ["carson","fee","nvi"]
  }
});
