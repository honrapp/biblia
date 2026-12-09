/* A história de Jesus: capítulos 7 a 11 (a caminho de Jerusalém, última semana, cruz, ressurreição, ascensão) */
DATA.story.push(
  {
    id: "caminho", n: 7, title: "A caminho de Jerusalém",
    subtitle: "O monte da glória e a estrada para a cruz",
    when: "c. 29–30 ou 32–33 d.C. (meses finais do ministério)",
    lead: "Depois de reconhecido como o Cristo, Jesus muda o tom do ensino: começa a falar abertamente do sofrimento que o espera. A estrada da Galileia a Jerusalém passa por um monte de glória, por anúncios que os discípulos não conseguem entender e por um túmulo em Betânia.",
    panels: [
      { title: "A glória no monte",
        text: "Jesus leva Pedro, Tiago e João a um alto monte, e ali sua aparência se transforma. Moisés e Elias, representantes da Lei e dos Profetas, conversam com ele; Lucas diz que falavam sobre a “partida de Jesus, que estava para se cumprir em Jerusalém” ({{Lc 9:31}}). Uma nuvem os envolve e a voz do Pai declara: “Este é o meu Filho amado. Ouçam-no!” ({{Mc 9:7}}). A glória vista no monte não dispensa a cruz; ela a ilumina por antecipação." },
      { title: "Três anúncios, nenhuma compreensão",
        text: "Os três primeiros evangelhos registram que Jesus anunciou repetidas vezes que o {{g:filho-do-homem|Filho do homem}} seria entregue, morto e ressuscitaria ao terceiro dia. Pedro chega a repreendê-lo e ouve: “Para trás de mim, Satanás!” ({{Mc 8:33}}). Depois de cada anúncio os discípulos ficam tristes, com medo ou simplesmente não entendem ({{Lc 18:34}}), e logo discutem quem é o maior. Jesus responde que veio “para servir e dar a sua vida em resgate por muitos” ({{Mc 10:45}})." },
      { title: "O rosto voltado para Jerusalém",
        text: "Lucas marca a virada com uma frase decidida: Jesus “partiu resolutamente em direção a Jerusalém” ({{Lc 9:51}}). A viagem atravessa a Samaria, onde um povoado não o recebe, e chega a Jericó, onde um cego clama ao Filho de Davi e um chefe de publicanos, Zaqueu, desce de uma árvore para recebê-lo em casa. Mateus fala de dois cegos e Marcos e Lucas de um só; os relatos concordam no essencial: quem enxerga segue Jesus pelo caminho." },
      { title: "Lázaro, venha para fora!",
        text: "Em Betânia, a cerca de três quilômetros de Jerusalém, Lázaro adoece e morre. Jesus chega quando ele já está no sepulcro havia quatro dias, diz a Marta “Eu sou a ressurreição e a vida” ({{Jo 11:25}}), chora diante do túmulo e chama o amigo de volta. Em João, esse sinal precipita o fim: o {{g:sinedrio|Sinédrio}} se reúne, e Caifás afirma ser melhor que morra um homem pelo povo ({{Jo 11:50}}). Daquele dia em diante, resolveram tirar-lhe a vida." }
    ],
    episodes: [
      { title: "Primeiro anúncio da Paixão", refs: { mt: "Mt 16:21-28", mc: "Mc 8:31-38", lc: "Lc 9:22-27" } },
      { title: "A transfiguração", refs: { mt: "Mt 17:1-13", mc: "Mc 9:2-13", lc: "Lc 9:28-36" } },
      { title: "Segundo anúncio da Paixão", refs: { mt: "Mt 17:22-23", mc: "Mc 9:30-32", lc: "Lc 9:43-45" } },
      { title: "Rumo a Jerusalém, pela Samaria", refs: { lc: "Lc 9:51-56" } },
      { title: "Terceiro anúncio da Paixão", refs: { mt: "Mt 20:17-19", mc: "Mc 10:32-34", lc: "Lc 18:31-34" } },
      { title: "Servir e dar a vida em resgate", refs: { mt: "Mt 20:20-28", mc: "Mc 10:35-45" } },
      { title: "O cego de Jericó", refs: { mt: "Mt 20:29-34", mc: "Mc 10:46-52", lc: "Lc 18:35-43" } },
      { title: "Zaqueu", refs: { lc: "Lc 19:1-10" } },
      { title: "Lázaro adoece", refs: { jo: "Jo 11:1-16" } },
      { title: "Eu sou a ressurreição e a vida", refs: { jo: "Jo 11:17-27" } },
      { title: "Lázaro sai do sepulcro", refs: { jo: "Jo 11:28-44" } },
      { title: "O Sinédrio decide a morte de Jesus", refs: { jo: "Jo 11:45-53" } }
    ],
    prophecies: [
      { kind: "alusao", title: "O profeta a quem se deve ouvir", ot: "Dt 18:15", nt: "Lc 9:35",
        text: "Moisés prometeu um profeta como ele e ordenou: ouçam-no. No monte, a voz do Pai repete a mesma ordem diante de Moisés e Elias, apontando Jesus como aquele a quem se deve ouvir." },
      { kind: "alusao", title: "Elias vem primeiro", ot: "Ml 4:5", nt: "Mt 17:12",
        text: "Malaquias anunciou a vinda de Elias antes do dia do Senhor. Ao descer do monte, Jesus explica que Elias já veio, e os discípulos entendem que ele se referia a João Batista ({{Mt 17:13}})." },
      { kind: "leitura", title: "Um homem morre pelo povo", ot: "Is 53:8", nt: "Jo 11:51",
        text: "João vê nas palavras calculistas de Caifás uma profecia involuntária: Jesus morreria pela nação e para reunir os filhos de Deus dispersos. A leitura cristã associa esse morrer em favor de outros ao Servo de Isaías, ferido pela transgressão do seu povo." }
    ],
    places: ["galileia", "samaria", "jerico", "betania", "jerusalem"],
    atlas: ["lazaro"],
    timeline: "transfiguracao",
    meditation: "Quando a estrada de Jesus passa pela cruz, o que em mim ainda resiste, como Pedro, a segui-lo por esse caminho?"
  },

  {
    id: "semana", n: 8, title: "A última semana",
    subtitle: "Do grito de hosana ao tribunal",
    when: "Semana da Páscoa, c. 30 ou 33 d.C.",
    lead: "Os evangelhos dedicam uma parte enorme de suas páginas a poucos dias: a última semana de Jesus em Jerusalém, durante a festa da {{g:pascoa|Páscoa}}. Seguir esses dias um a um ajuda a perceber como a aclamação da multidão se transforma, em menos de uma semana, em condenação.",
    panels: [
      { title: "Domingo: o rei montado num jumentinho",
        text: "Jesus se aproxima pelo monte das Oliveiras e entra na cidade montado num jumentinho, como em {{Zc 9:9}}. A multidão estende mantos e ramos e grita {{g:hosana|hosana}}: “Bendito é o que vem em nome do Senhor!” ({{Mt 21:9}}). Lucas conta que, ao ver a cidade, Jesus chorou sobre ela ({{Lc 19:41}}). Toda Jerusalém pergunta quem é ele; à tarde, Jesus volta para Betânia. A tradição chama esse dia de Domingo de Ramos, com base em {{Jo 12:1}} e {{Jo 12:12}}." },
      { title: "Segunda: a figueira e o templo",
        text: "Marcos situa no dia seguinte a figueira sem frutos e a purificação do {{g:templo|templo}}: Jesus derruba as mesas dos cambistas e lembra que “a minha casa será chamada casa de oração para todos os povos” ({{Mc 11:17}}). Mateus e Lucas narram a purificação logo após a entrada, e João a coloca no início do ministério ({{Jo 2:13-22}}); há quem veja aí dois episódios e quem veja uma organização temática do mesmo fato. Em todos os relatos o gesto é profético e acirra a oposição das autoridades." },
      { title: "Terça e quarta: ensino no templo e a unção",
        text: "Jesus ensina diariamente no templo e enfrenta perguntas sobre sua autoridade, os impostos, a ressurreição e o maior mandamento. Elogia a viúva que deu tudo o que possuía para viver e anuncia que do templo não ficará pedra sobre pedra. Marcos e Mateus contam, dois dias antes da Páscoa, a unção em Betânia, que Jesus interpreta como preparo para o seu sepultamento; João situa a unção seis dias antes da Páscoa e identifica a mulher como Maria, irmã de Lázaro. Nesse meio-tempo, Judas combina a entrega com os chefes dos sacerdotes. A distribuição exata desses fatos entre terça e quarta é discutida." },
      { title: "Quinta à noite: a ceia e o Getsêmani",
        text: "Jesus celebra a refeição com os Doze, lava os pés dos discípulos ({{Jo 13:1-15}}), anuncia a traição e, partindo o pão e oferecendo o cálice, fala do seu corpo dado e da nova aliança no seu sangue: é a origem da {{g:ceia-do-senhor|Ceia do Senhor}}. Os três primeiros evangelhos apresentam a ceia como refeição pascal; João sugere que o cordeiro da Páscoa seria comido na noite seguinte ({{Jo 18:28}}), e há várias propostas para harmonizar as duas cronologias. Depois, no {{g:getsemani|Getsêmani}}, Jesus ora angustiado: “não seja feita a minha vontade, mas a tua” ({{Lc 22:42}}). Judas chega com uma multidão armada, Jesus é preso e os discípulos fogem." },
      { title: "Madrugada de sexta: os julgamentos",
        text: "Jesus é levado a Anás, depois a Caifás, o {{g:sumo-sacerdote|sumo sacerdote}}, e ao {{g:sinedrio|Sinédrio}}; ao ser interrogado, confessa ser o Cristo e fala do Filho do homem assentado à direita do Poderoso. No pátio, Pedro o nega três vezes e chora amargamente. Ao amanhecer, Jesus é entregue a Pilatos, o {{g:governador-romano|governador}}; Lucas acrescenta uma audiência diante de Herodes. Pilatos não encontra culpa nele, mas, pressionado pela multidão, solta Barrabás e entrega Jesus para ser crucificado." }
    ],
    episodes: [
      { title: "Entrada triunfal em Jerusalém", refs: { mt: "Mt 21:1-11", mc: "Mc 11:1-11", lc: "Lc 19:28-44", jo: "Jo 12:12-19" } },
      { title: "A figueira sem frutos", refs: { mt: "Mt 21:18-22", mc: "Mc 11:12-14" } },
      { title: "Purificação do templo", refs: { mt: "Mt 21:12-17", mc: "Mc 11:15-19", lc: "Lc 19:45-48", jo: "Jo 2:13-22" } },
      { title: "Com que autoridade?", refs: { mt: "Mt 21:23-27", mc: "Mc 11:27-33", lc: "Lc 20:1-8" } },
      { title: "O maior mandamento", refs: { mt: "Mt 22:34-40", mc: "Mc 12:28-34" } },
      { title: "A oferta da viúva", refs: { mc: "Mc 12:41-44", lc: "Lc 21:1-4" } },
      { title: "Não ficará pedra sobre pedra", refs: { mt: "Mt 24:1-14", mc: "Mc 13:1-13", lc: "Lc 21:5-19" } },
      { title: "A unção em Betânia", refs: { mt: "Mt 26:6-13", mc: "Mc 14:3-9", jo: "Jo 12:1-8" } },
      { title: "Judas combina a traição", refs: { mt: "Mt 26:14-16", mc: "Mc 14:10-11", lc: "Lc 22:3-6" } },
      { title: "O lava-pés", refs: { jo: "Jo 13:1-17" } },
      { title: "A última ceia", refs: { mt: "Mt 26:17-30", mc: "Mc 14:12-26", lc: "Lc 22:7-23", jo: "Jo 13:21-30" } },
      { title: "Um novo mandamento", refs: { jo: "Jo 13:31-35" } },
      { title: "Oração no Getsêmani", refs: { mt: "Mt 26:36-46", mc: "Mc 14:32-42", lc: "Lc 22:39-46", jo: "Jo 18:1" } },
      { title: "A prisão de Jesus", refs: { mt: "Mt 26:47-56", mc: "Mc 14:43-52", lc: "Lc 22:47-53", jo: "Jo 18:2-12" } },
      { title: "Diante do sumo sacerdote e do Sinédrio", refs: { mt: "Mt 26:57-68", mc: "Mc 14:53-65", lc: "Lc 22:63-71", jo: "Jo 18:12-24" } },
      { title: "Pedro nega Jesus", refs: { mt: "Mt 26:69-75", mc: "Mc 14:66-72", lc: "Lc 22:54-62", jo: "Jo 18:15-27" } },
      { title: "Diante de Pilatos", refs: { mt: "Mt 27:11-26", mc: "Mc 15:1-15", lc: "Lc 23:1-25", jo: "Jo 18:28-40" } }
    ],
    prophecies: [
      { kind: "citacao", title: "O rei humilde num jumentinho", ot: "Zc 9:9", nt: "Mt 21:5",
        text: "Mateus e João citam Zacarias para explicar a entrada: o rei de Sião vem humilde, montado num jumento. João admite que os discípulos só entenderam isso depois que Jesus foi glorificado ({{Jo 12:16}})." },
      { kind: "citacao", title: "Bendito o que vem em nome do Senhor", ot: "Sl 118:26", nt: "Mt 21:9",
        text: "A multidão saúda Jesus com as palavras de um salmo cantado pelos peregrinos nas festas. O mesmo salmo fala da pedra rejeitada que se tornou pedra angular, texto que Jesus aplica a si nesses dias ({{Mt 21:42}})." },
      { kind: "citacao", title: "Casa de oração para todos os povos", ot: "Is 56:7", nt: "Mc 11:17",
        text: "Ao purificar o templo, Jesus cita Isaías, que via a casa de Deus aberta também aos estrangeiros, e combina a citação com a denúncia de Jeremias contra o templo feito covil de ladrões ({{Jr 7:11}})." },
      { kind: "citacao", title: "Contado entre os transgressores", ot: "Is 53:12", nt: "Lc 22:37",
        text: "Na noite da ceia, Jesus aplica a si a última linha do quarto cântico do Servo: ele seria contado com os transgressores. Poucas horas depois, é preso como criminoso e crucificado entre dois deles." },
      { kind: "citacao", title: "O pastor ferido", ot: "Zc 13:7", nt: "Mt 26:31",
        text: "A caminho do monte das Oliveiras, Jesus avisa que os discípulos o abandonarão e cita Zacarias: ferido o pastor, as ovelhas se dispersam. Na prisão, todos fogem ({{Mc 14:50}})." },
      { kind: "alusao", title: "O Filho do homem sobre as nuvens", ot: "Dn 7:13", nt: "Mc 14:62",
        text: "Diante do sumo sacerdote, Jesus responde com a imagem de Daniel, do filho de homem que vem com as nuvens do céu, unida ao {{Sl 110:1}}. O tribunal entende a resposta como blasfêmia." }
    ],
    places: ["betania", "jerusalem"],
    atlas: ["entrada", "ceia"],
    timeline: "entrada",
    meditation: "Na semana em que a multidão passou do hosana ao grito de condenação, onde eu me reconheço: na multidão, em Pedro, em Judas, em Maria de Betânia?"
  },

  {
    id: "cruz", n: 9, title: "A cruz",
    subtitle: "Sete palavras, uma morte, um túmulo novo",
    when: "Sexta-feira da Páscoa, c. 30 ou 33 d.C.",
    lead: "Na manhã de sexta-feira, Jesus é açoitado, coroado de espinhos e levado para fora da cidade, ao lugar chamado {{g:golgota|Gólgota}}. Os evangelhos narram a {{g:crucificacao|crucificação}} com sobriedade, sem descrever a dor em detalhes, mas guardam com cuidado as palavras que Jesus disse na cruz.",
    panels: [
      { title: "O caminho da Caveira",
        text: "Os soldados vestem Jesus de púrpura, põem-lhe uma coroa de espinhos e zombam dele como rei dos judeus. Marcos, Mateus e Lucas contam que Simão de Cirene foi forçado a carregar a cruz; João diz que Jesus saiu levando a sua própria cruz, e os relatos podem descrever momentos diferentes do mesmo trajeto. Lucas registra que mulheres o seguiam chorando, e Jesus lhes fala do sofrimento que viria sobre Jerusalém. Sobre a cruz, uma placa em aramaico, latim e grego anunciava a acusação: o Rei dos Judeus." },
      { title: "Sete palavras",
        text: "Juntando os quatro evangelhos, a tradição cristã guarda sete frases de Jesus crucificado. Ele pede perdão para os que o crucificam, promete o paraíso a um dos criminosos, confia sua mãe ao discípulo amado e clama com as palavras do {{Sl 22:1}}. Por fim, diz que tem sede, declara “Está consumado!” e entrega o espírito ao Pai com as palavras do {{Sl 31:5}}. Nenhum evangelho traz as sete; cada um preserva algumas, e a ordem tradicional é uma reconstrução." },
      { title: "A morte",
        text: "Marcos situa a crucificação por volta das nove horas da manhã, e os três primeiros evangelhos falam de trevas do meio-dia às três da tarde; em João, o julgamento diante de Pilatos ainda está em curso por volta da hora sexta, que a NVI traduz como seis horas da manhã ({{Jo 19:14}}); a forma de contar as horas nesse texto é discutida. Jesus morre com um alto brado, e o véu do santuário se rasga de alto a baixo. Um centurião romano reconhece: “Verdadeiramente este era o Filho de Deus!” ({{Mt 27:54}}); em Lucas, ele diz que Jesus era justo. Mulheres que o seguiam desde a Galileia observam tudo de longe." },
      { title: "O sepultamento",
        text: "Era o Dia da Preparação, véspera do {{g:sabado|sábado}}. José de Arimateia, membro do Conselho e discípulo em segredo, pede o corpo a Pilatos; João acrescenta que Nicodemos trouxe mirra e aloés. Envolvem o corpo em linho e o colocam num sepulcro novo, cavado na rocha, num jardim perto do lugar da crucificação, segundo os costumes de {{g:sepultamento|sepultamento}} judaicos. Uma grande pedra fecha a entrada; Maria Madalena e a outra Maria veem onde ele foi posto, e Mateus conta que o túmulo foi lacrado e guardado." }
    ],
    texts: [
      { label: "1. “Pai, perdoa-lhes, pois não sabem o que estão fazendo”", ref: "Lc 23:34" },
      { label: "2. “Hoje você estará comigo no paraíso”", ref: "Lc 23:43" },
      { label: "3. “Aí está o seu filho… Aí está a sua mãe”", ref: "Jo 19:26-27" },
      { label: "4. “Meu Deus! Meu Deus! Por que me abandonaste?” (Mateus)", ref: "Mt 27:46" },
      { label: "4. “Meu Deus! Meu Deus! Por que me abandonaste?” (Marcos)", ref: "Mc 15:34" },
      { label: "5. “Tenho sede”", ref: "Jo 19:28" },
      { label: "6. “Está consumado!”", ref: "Jo 19:30" },
      { label: "7. “Pai, nas tuas mãos entrego o meu espírito”", ref: "Lc 23:46" }
    ],
    episodes: [
      { title: "Açoites e coroa de espinhos", refs: { mt: "Mt 27:27-31", mc: "Mc 15:16-20", jo: "Jo 19:1-16" } },
      { title: "A caminho do Gólgota", refs: { mt: "Mt 27:32", mc: "Mc 15:21", lc: "Lc 23:26-32", jo: "Jo 19:17" } },
      { title: "A crucificação", refs: { mt: "Mt 27:33-44", mc: "Mc 15:22-32", lc: "Lc 23:33-43", jo: "Jo 19:18-27" } },
      { title: "A morte de Jesus", refs: { mt: "Mt 27:45-56", mc: "Mc 15:33-41", lc: "Lc 23:44-49", jo: "Jo 19:28-37" } },
      { title: "O sepultamento", refs: { mt: "Mt 27:57-61", mc: "Mc 15:42-47", lc: "Lc 23:50-56", jo: "Jo 19:38-42" } },
      { title: "A guarda no sepulcro", refs: { mt: "Mt 27:62-66" } }
    ],
    prophecies: [
      { kind: "citacao", title: "O clamor do justo abandonado", ot: "Sl 22:1", nt: "Mt 27:46",
        text: "Jesus clama com o primeiro verso do Salmo 22, um lamento que termina em confiança e louvor. Mateus e Marcos conservam as palavras em aramaico antes de traduzi-las." },
      { kind: "citacao", title: "As roupas sorteadas", ot: "Sl 22:18", nt: "Jo 19:24",
        text: "João vê no sorteio da túnica sem costura o cumprimento literal do mesmo salmo: dividiram as roupas e tiraram sortes pelas vestes." },
      { kind: "citacao", title: "Nenhum osso quebrado", ot: "Êx 12:46", nt: "Jo 19:36",
        text: "Os soldados não quebram as pernas de Jesus, já morto. João lembra a regra do cordeiro pascal, cujos ossos não deviam ser quebrados, e o justo protegido de {{Sl 34:20}}." },
      { kind: "citacao", title: "Olharão para o traspassado", ot: "Zc 12:10", nt: "Jo 19:37",
        text: "A lança que fere o lado de Jesus faz João recordar Zacarias: olharão para aquele a quem traspassaram. O Apocalipse retoma a imagem ao anunciar a volta de Cristo ({{Ap 1:7}})." },
      { kind: "citacao", title: "Nas tuas mãos entrego o meu espírito", ot: "Sl 31:5", nt: "Lc 23:46",
        text: "A última palavra de Jesus em Lucas é a oração confiante de um salmo, dirigida agora ao Pai." },
      { kind: "alusao", title: "Vinagre para a sede", ot: "Sl 69:21", nt: "Jo 19:29",
        text: "João diz que Jesus falou de sua sede para que a Escritura se cumprisse; o salmista lamentava ter recebido vinagre para matar a sede." },
      { kind: "leitura", title: "Pelas suas feridas", ot: "Is 53:5", nt: "1Pe 2:24",
        text: "A primeira carta de Pedro lê a cruz à luz do Servo sofredor: ele levou nossos pecados no madeiro, e por suas feridas fomos curados. O mesmo capítulo de Isaías fala de um túmulo com os ricos ({{Is 53:9}}), que muitos associam a José de Arimateia." }
    ],
    places: ["jerusalem"],
    atlas: ["cruz"],
    timeline: "crucificacao",
    meditation: "Qual das sete palavras de Jesus na cruz eu mais preciso ouvir hoje, e por quê?"
  },

  {
    id: "ressurreicao", n: 10, title: "A ressurreição",
    subtitle: "O túmulo vazio e o Senhor vivo",
    when: "Domingo após a Páscoa, c. 30 ou 33 d.C., e os dias seguintes",
    lead: "No primeiro dia da semana, mulheres que tinham visto o sepultamento voltam ao túmulo com especiarias e o encontram aberto e vazio. A partir dali, os evangelhos narram encontros com Jesus vivo que transformam discípulos assustados em testemunhas da {{t:ressurreicao|ressurreição}}. As colunas de Marcos neste capítulo vêm do final longo do evangelho ({{Mc 16:9-20}}), que não aparece em alguns dos manuscritos mais antigos.",
    panels: [
      { title: "O túmulo vazio",
        text: "Todos os evangelhos concordam que mulheres foram as primeiras a chegar, que a pedra estava removida e que o corpo não estava lá. Os detalhes variam: Mateus fala de um anjo sentado sobre a pedra, Marcos de um jovem vestido de branco, Lucas de dois homens com roupas brilhantes e João de dois anjos dentro do sepulcro. A mensagem é a mesma: “Por que vocês estão procurando entre os mortos aquele que vive?” ({{Lc 24:5}}). Pedro e o discípulo amado correm até o túmulo e veem as faixas de linho deixadas ali." },
      { title: "Maria Madalena e as mulheres",
        text: "João conta que Maria Madalena ficou chorando junto ao sepulcro e confundiu Jesus com o jardineiro, até ouvi-lo chamar o seu nome. Ela leva aos discípulos a notícia: “Eu vi o Senhor!” ({{Jo 20:18}}). Em Mateus, Jesus encontra as mulheres no caminho e as envia aos seus irmãos. Os evangelhos registram com franqueza que, de início, os discípulos não acreditaram nelas ({{Lc 24:11}})." },
      { title: "No caminho de Emaús",
        text: "Na mesma tarde, dois discípulos caminham tristes de Jerusalém para Emaús, e Jesus se junta a eles sem ser reconhecido. Começando por Moisés e todos os profetas, explica-lhes o que as Escrituras diziam a seu respeito. Ao partir o pão à mesa, seus olhos se abrem; depois eles se lembram de como o coração lhes queimava enquanto ele falava no caminho ({{Lc 24:32}}). Voltam imediatamente a Jerusalém e ouvem que o Senhor também apareceu a Simão." },
      { title: "Portas trancadas e a dúvida de Tomé",
        text: "À noite, com as portas trancadas por medo, Jesus aparece no meio dos discípulos, mostra as mãos e o lado e diz: “Paz seja com vocês!” ({{Jo 20:19}}). Lucas acrescenta que ele comeu peixe diante deles, para mostrar que não era um espírito. Tomé, ausente, só creria se tocasse as marcas dos pregos; uma semana depois, diante de Jesus, confessa: “Senhor meu e Deus meu!” ({{Jo 20:28}}). Jesus responde com uma bem-aventurança para todos os que viriam depois: felizes os que não viram e creram." },
      { title: "Testemunhas",
        text: "João narra ainda um encontro à margem do mar de Tiberíades, onde Jesus prepara peixe para os discípulos e pergunta três vezes a Pedro se ele o ama, restaurando aquele que o negara três vezes. Paulo resume a tradição que recebeu: Cristo morreu, foi sepultado, ressuscitou ao terceiro dia e apareceu a Pedro, aos Doze, a mais de quinhentos irmãos de uma vez, a Tiago e a todos os apóstolos ({{1Co 15:3-8}}). Os relatos não se deixam reduzir a uma única sequência simples, mas convergem no mesmo anúncio: o crucificado está vivo." }
    ],
    texts: [
      { label: "A tradição recebida por Paulo", ref: "1Co 15:3-8" },
      { label: "Escritos para que vocês creiam", ref: "Jo 20:30-31" }
    ],
    episodes: [
      { title: "O túmulo vazio", refs: { mt: "Mt 28:1-10", mc: "Mc 16:1-8", lc: "Lc 24:1-12", jo: "Jo 20:1-10" } },
      { title: "Jesus aparece a Maria Madalena", refs: { mc: "Mc 16:9-11", jo: "Jo 20:11-18" } },
      { title: "O suborno dos guardas", refs: { mt: "Mt 28:11-15" } },
      { title: "O caminho de Emaús", refs: { mc: "Mc 16:12-13", lc: "Lc 24:13-35" } },
      { title: "Jesus aparece aos discípulos reunidos", refs: { mc: "Mc 16:14", lc: "Lc 24:36-43", jo: "Jo 20:19-23" } },
      { title: "Tomé", refs: { jo: "Jo 20:24-29" } },
      { title: "À margem do mar de Tiberíades", refs: { jo: "Jo 21:1-14" } },
      { title: "Você me ama?", refs: { jo: "Jo 21:15-19" } }
    ],
    prophecies: [
      { kind: "citacao", title: "O Santo não sofrerá decomposição", ot: "Sl 16:10", nt: "At 2:27",
        text: "No dia de Pentecostes, Pedro cita o Salmo 16 e argumenta que Davi morreu e foi sepultado; a promessa só se cumpre plenamente em Jesus, a quem Deus ressuscitou ({{At 2:29-32}})." },
      { kind: "citacao", title: "O sinal de Jonas", ot: "Jn 1:17", nt: "Mt 12:40",
        text: "Jesus mesmo usou a história de Jonas, três dias no ventre do peixe, como sinal do tempo que o Filho do homem passaria no coração da terra." },
      { kind: "leitura", title: "Ao terceiro dia, segundo as Escrituras", ot: "Os 6:2", nt: "1Co 15:4",
        text: "Paulo diz que Cristo ressuscitou ao terceiro dia segundo as Escrituras, sem citar um texto específico. Muitos intérpretes cristãos leem Oseias, que fala de restauração ao terceiro dia, nessa direção." },
      { kind: "leitura", title: "O Servo verá a luz", ot: "Is 53:11", nt: "Lc 24:46",
        text: "Jesus ressuscitado afirma que estava escrito que o Cristo sofreria e ressuscitaria. A leitura cristã encontra no Servo de Isaías, que depois do sofrimento verá a luz e prolongará seus dias, um dos textos dessa esperança." }
    ],
    places: ["jerusalem", "emaus", "galileia"],
    atlas: ["ressurreicao", "emaus"],
    timeline: "ressurreicao",
    meditation: "Como Maria junto ao túmulo e os discípulos de Emaús, onde tenho procurado entre os mortos aquele que vive?"
  },

  {
    id: "ascensao", n: 11, title: "Ascensão e promessa",
    subtitle: "O Senhor elevado, o Espírito derramado, a volta prometida",
    when: "Quarenta dias após a ressurreição e o Pentecostes seguinte (c. 30 ou 33 d.C.)",
    lead: "A história de Jesus não termina num túmulo vazio, mas numa missão. Antes de ser elevado aos céus, ele envia os discípulos a todas as nações, promete o {{g:espirito-santo|Espírito Santo}} e deixa uma esperança que a Igreja repete até hoje: ele voltará.",
    panels: [
      { title: "A Grande Comissão",
        text: "Num monte da Galileia, Jesus declara: “Foi-me dada toda a autoridade nos céus e na terra” ({{Mt 28:18}}), e envia os onze a fazer discípulos de todas as nações, batizando e ensinando. Lucas e João registram o envio em Jerusalém, com o anúncio do arrependimento para perdão de pecados e o sopro do Espírito. Mateus termina com uma promessa de presença: “E eu estarei sempre com vocês, até o fim dos tempos” ({{Mt 28:20}})." },
      { title: "A ascensão",
        text: "Atos conta que, durante quarenta dias, Jesus apareceu aos discípulos falando do Reino de Deus ({{At 1:3}}). Perto de Betânia, no monte das Oliveiras, ele os abençoa e é elevado às alturas, até que uma nuvem o encobre. Dois homens vestidos de branco anunciam: “Este mesmo Jesus, que dentre vocês foi elevado aos céus, voltará da mesma forma como o viram subir” ({{At 1:11}}). O chamado final mais longo de Marcos ({{Mc 16:9-20}}), ausente de alguns dos manuscritos mais antigos, também narra a ascensão." },
      { title: "Pentecostes",
        text: "Os discípulos voltam a Jerusalém e esperam em oração, com as mulheres, Maria, a mãe de Jesus, e os irmãos dele. No dia da festa de {{g:pentecostes|Pentecostes}}, um som como de vento forte enche a casa, línguas como de fogo pousam sobre cada um, e todos ficam cheios do Espírito Santo. Pedro, o mesmo que negara Jesus, anuncia à multidão que Deus o ressuscitou e o fez Senhor e Cristo; cerca de três mil pessoas são batizadas naquele dia." },
      { title: "Até que ele venha",
        text: "A ascensão não é ausência, mas entronização: Jesus está à direita de Deus e enviou o Espírito prometido ({{At 2:33}}). Ele mesmo havia dito que iria preparar lugar e voltaria para levar os seus ({{Jo 14:2-3}}). A Bíblia termina com essa promessa e com a resposta da Igreja: “Sim, venho em breve!” Amém. “Vem, Senhor Jesus!” ({{Ap 22:20}}), o antigo clamor {{g:maranata|maranata}}. Entre a ascensão e a {{g:parousia|volta de Cristo}}, a história de Jesus continua na vida dos que o seguem." }
    ],
    texts: [
      { label: "A ascensão segundo Atos", ref: "At 1:6-11" },
      { label: "Em oração, à espera da promessa", ref: "At 1:12-14" },
      { label: "O dia de Pentecostes", ref: "At 2:1-13" },
      { label: "O sermão de Pedro", ref: "At 2:22-36" },
      { label: "Que faremos?", ref: "At 2:37-41" },
      { label: "Voltarei e os levarei para mim", ref: "Jo 14:1-3" },
      { label: "Sim, venho em breve!", ref: "Ap 22:20" }
    ],
    episodes: [
      { title: "A Grande Comissão", refs: { mt: "Mt 28:16-20", mc: "Mc 16:15-18", lc: "Lc 24:44-49", jo: "Jo 20:21-23" } },
      { title: "A ascensão", refs: { mc: "Mc 16:19-20", lc: "Lc 24:50-53" } }
    ],
    prophecies: [
      { kind: "citacao", title: "Derramarei do meu Espírito", ot: "Jl 2:28", nt: "At 2:17",
        text: "Pedro explica o Pentecostes com a profecia de Joel: nos últimos dias, Deus derramaria do seu Espírito sobre todos os povos, filhos e filhas, jovens e velhos." },
      { kind: "citacao", title: "Senta-te à minha direita", ot: "Sl 110:1", nt: "At 2:34",
        text: "Para Pedro, o salmo em que o Senhor convida o rei a sentar-se à sua direita se cumpre na exaltação de Jesus, que subiu aos céus e agora reina." },
      { kind: "alusao", title: "Vindo com as nuvens", ot: "Dn 7:13", nt: "Mt 24:30",
        text: "Jesus descreveu sua vinda com a linguagem de Daniel, do filho de homem que vem com as nuvens do céu. Na ascensão, uma nuvem o encobre, e os anjos prometem que ele voltará da mesma forma." }
    ],
    places: ["galileia", "betania", "jerusalem"],
    atlas: ["pentecostes"],
    timeline: "ascensao",
    meditation: "Se Jesus prometeu estar comigo todos os dias e voltar, como essa esperança muda a maneira como vivo o tempo de espera?"
  }
);
