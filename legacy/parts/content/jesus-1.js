/* Jesus em cada livro — Pentateuco e livros históricos (Gênesis a Ester)
   kind "citacao": o NT cita, alude claramente ou aplica o texto a Jesus.
   kind "leitura": leitura cristã/tipológica tradicional, sem aplicação explícita no NT. */
Object.assign(DATA.jesus, {
  genesis: {
    title: "A semente prometida",
    summary: "Gênesis abre a história que o Novo Testamento vê chegar ao ápice em Jesus: a criação, a queda e uma {{t:promessa|promessa}} de bênção que passa por Abraão, Isaque, Jacó e Judá. O evangelho de Mateus começa apresentando Jesus como “filho de Davi, filho de Abraão” ({{Mt 1:1}}), e Paulo chama Adão de “um tipo daquele que haveria de vir” ({{Rm 5:14}}).",
    items: [
      {
        kind: "leitura", type: "Promessa", title: "O descendente da mulher",
        ref: "Gn 3:15", links: ["Rm 16:20", "Ap 12:9", "Gl 4:4"],
        text: "Depois da queda, Deus anuncia inimizade entre a serpente e a descendência da mulher, e um golpe na cabeça da serpente. Desde Ireneu de Lyon (séc. II), a tradição cristã lê aqui o {{g:protoevangelho|protoevangelho}}, o primeiro anúncio da vitória de Cristo sobre o mal. O Novo Testamento não cita o versículo diretamente, mas o ecoa quando promete que Deus esmagará Satanás debaixo dos pés dos fiéis ({{Rm 16:20}}) e quando identifica Satanás com a “antiga serpente” ({{Ap 12:9}})."
      },
      {
        kind: "citacao", type: "Promessa", title: "Bênção para todas as nações",
        ref: "Gn 22:18", links: ["Gl 3:8", "Gl 3:16", "Gl 3:14"],
        text: "A promessa de que por meio de Abraão e de sua descendência todos os povos seriam abençoados ({{Gn 12:3}}; {{Gn 22:18}}) é lida por Paulo como o evangelho anunciado de antemão ({{Gl 3:8}}). Em {{Gl 3:16}}, ele argumenta que o “descendente” da promessa é, em última instância, Cristo, por meio de quem a bênção chega também aos gentios ({{Gl 3:14}}). Veja o tema {{t:nacoes|as nações}}."
      },
      {
        kind: "citacao", type: "Personagem", title: "Melquisedeque, rei e sacerdote",
        ref: "Gn 14:18", links: ["Hb 7:1-3", "Hb 6:20"],
        text: "O misterioso rei de Salém, “sacerdote do Deus Altíssimo”, abençoa Abrão e recebe dele o dízimo. A carta aos Hebreus retoma o episódio (com {{Sl 110:4}}) para apresentar Jesus como {{g:sumo-sacerdote|sumo sacerdote}} “segundo a ordem de Melquisedeque” ({{Hb 6:20}}), um sacerdócio que não depende da linhagem de Levi. Hebreus explora até o silêncio do texto sobre a genealogia de Melquisedeque ({{Hb 7:3}})."
      },
      {
        kind: "citacao", type: "Profecia", title: "O leão de Judá",
        ref: "Gn 49:9-10", links: ["Ap 5:5", "Hb 7:14"],
        text: "Na bênção de Jacó, Judá é comparado a um leão, e dele não se apartará o cetro “até que venha aquele a quem ele pertence”. O Apocalipse chama o Cristo vitorioso de “o Leão da tribo de Judá” ({{Ap 5:5}}), em clara alusão a esse texto, e Hebreus lembra que Jesus descendeu de Judá ({{Hb 7:14}}). O sentido exato de {{Gn 49:10}} é difícil no hebraico, e a leitura messiânica do versículo já existia no judaísmo antigo."
      }
    ]
  },

  exodo: {
    title: "O Cordeiro e o novo êxodo",
    summary: "O Novo Testamento usa a libertação do Egito como uma das principais chaves para entender a obra de Jesus. A Páscoa, o maná, a água da rocha e o tabernáculo reaparecem nos evangelhos e nas cartas aplicados a Cristo, e Lucas chega a chamar a morte de Jesus em Jerusalém de sua “partida” (no grego, *exodos*; {{Lc 9:31}}). Veja o tema {{t:exodo-redencao|êxodo e redenção}}.",
    items: [
      {
        kind: "citacao", type: "Instituição", title: "O cordeiro pascal",
        ref: "Êx 12:46", links: ["1Co 5:7", "Jo 19:36", "Jo 1:29"],
        text: "Na primeira {{g:pascoa|Páscoa}}, o sangue de um cordeiro protege as casas israelitas, e nenhum osso do animal pode ser quebrado. Paulo afirma: “Cristo, nosso Cordeiro pascal, foi sacrificado” ({{1Co 5:7}}). João situa a morte de Jesus no contexto da Páscoa e vê na preservação de seus ossos o cumprimento da Escritura ({{Jo 19:36}}), aludindo a esta norma ({{Nm 9:12}}; também {{Sl 34:20}})."
      },
      {
        kind: "citacao", type: "Figura", title: "O pão do céu",
        ref: "Êx 16:15", links: ["Jo 6:31-35", "Jo 6:49-51"],
        text: "No deserto, Deus alimenta Israel com o {{g:mana|maná}}. Em João 6, a multidão lembra esse pão dado no deserto, e Jesus responde que o verdadeiro pão do céu vem do Pai e declara: “Eu sou o pão da vida” ({{Jo 6:35}}). O contraste é intencional: os que comeram o maná morreram, mas quem recebe o pão que é Jesus terá a vida eterna ({{Jo 6:49-51}})."
      },
      {
        kind: "citacao", type: "Figura", title: "A rocha que dava água",
        ref: "Êx 17:6", links: ["1Co 10:4", "Jo 7:37-38"],
        text: "Em Horebe, Moisés bate na rocha e dela sai água para o povo sedento. Paulo faz uma leitura explicitamente cristológica do episódio: os israelitas “bebiam da rocha espiritual que os acompanhava, e essa rocha era Cristo” ({{1Co 10:4}}). O convite de Jesus aos sedentos em {{Jo 7:37-38}} é frequentemente lido à luz desse mesmo pano de fundo."
      },
      {
        kind: "citacao", type: "Instituição", title: "Deus habitando no meio do povo",
        ref: "Êx 25:8-9", links: ["Jo 1:14", "Hb 8:5", "Hb 9:11-12"],
        text: "O {{g:tabernaculo|tabernáculo}} é o lugar onde Deus promete habitar no meio de Israel. João diz que a Palavra se fez carne e “viveu entre nós” ({{Jo 1:14}}); o verbo grego evoca o armar de uma tenda e é ligado pelos intérpretes ao tabernáculo e à glória que o enchia ({{Êx 40:34}}). Hebreus cita {{Êx 25:40}} para mostrar que o santuário terreno era cópia e sombra ({{Hb 8:5}}) do santuário em que Cristo entrou com o próprio sangue ({{Hb 9:11-12}})."
      }
    ]
  },

  levitico: {
    title: "O sacrifício e o sacerdote perfeitos",
    summary: "Levítico regula sacrifícios, sacerdócio e pureza para que um povo pecador possa conviver com o Deus santo. A carta aos Hebreus é o principal texto do Novo Testamento que relê esse sistema à luz de Cristo, apresentado ao mesmo tempo como sacerdote e sacrifício. Veja os temas {{t:sacrificio|sacrifício}} e {{t:santidade-de-deus|santidade de Deus}}.",
    items: [
      {
        kind: "citacao", type: "Instituição", title: "O Dia da Expiação",
        ref: "Lv 16:15-16", links: ["Hb 9:7", "Hb 9:11-12", "Hb 9:24-26"],
        text: "Uma vez por ano, no {{g:dia-da-expiacao|Dia da Expiação}}, o {{g:sumo-sacerdote|sumo sacerdote}} entrava no {{g:santo-dos-santos|Lugar Santíssimo}} com sangue e o aspergia sobre a tampa da arca, o {{g:propiciatorio|propiciatório}}. Hebreus descreve esse rito ({{Hb 9:7}}) e afirma que Cristo entrou no santuário celestial “pelo seu próprio sangue” e “de uma vez por todas” ({{Hb 9:12}}). A repetição anual do rito é usada como contraste com o sacrifício único de Jesus ({{Hb 9:25-26}})."
      },
      {
        kind: "citacao", type: "Figura", title: "Fora do acampamento",
        ref: "Lv 16:27", links: ["Hb 13:11-12"],
        text: "Os corpos dos animais cujo sangue era levado ao Lugar Santíssimo eram queimados fora do acampamento. Hebreus vê aí uma figura da crucificação: “Jesus também sofreu fora das portas da cidade, para santificar o povo por meio do seu próprio sangue” ({{Hb 13:12}}). O autor tira disso um chamado para que os leitores saiam até ele, levando a sua desonra ({{Hb 13:13}})."
      },
      {
        kind: "citacao", type: "Tema", title: "Amar o próximo",
        ref: "Lv 19:18", links: ["Mt 22:39-40", "Lc 10:27-37", "Gl 5:14"],
        text: "No meio de leis sobre a vida comunitária, Levítico ordena: “ame cada um o seu próximo como a si mesmo”. Jesus cita esse mandamento ao lado do de {{Dt 6:5}} como o resumo de “toda a Lei e os Profetas” ({{Mt 22:39-40}}) e, na parábola do bom samaritano, amplia quem deve ser considerado próximo ({{Lc 10:27-37}}). Aqui a ligação não é uma figura de Cristo, mas o modo como ele interpreta e cumpre a {{t:lei|Lei}}."
      },
      {
        kind: "leitura", type: "Instituição", title: "As primícias da colheita",
        ref: "Lv 23:10-11", links: ["1Co 15:20", "1Co 15:23"],
        text: "Na festa das primícias, o primeiro feixe da colheita era apresentado a Deus no dia seguinte ao sábado, como garantia da colheita inteira. Paulo chama Cristo ressuscitado de “primícias” dos que morreram ({{1Co 15:20}}), mas não cita Levítico. Muitos intérpretes cristãos ligam as duas passagens, observando que a ressurreição também ocorreu no dia seguinte ao sábado; trata-se de uma leitura tipológica, não de uma afirmação explícita do Novo Testamento."
      }
    ]
  },

  numeros: {
    title: "Olhar para o que foi levantado",
    summary: "Números narra a peregrinação de Israel no deserto, marcada por murmuração, juízo e a fidelidade persistente de Deus. Jesus e os autores do Novo Testamento retomam alguns episódios do livro para explicar a cruz e a purificação que Cristo oferece. Paulo lembra que essas coisas “foram escritas como advertência para nós” ({{1Co 10:11}}).",
    items: [
      {
        kind: "citacao", type: "Figura", title: "A serpente de bronze",
        ref: "Nm 21:8-9", links: ["Jo 3:14-15"],
        text: "Picado por serpentes, o povo é curado ao olhar para a serpente de bronze erguida num poste. O próprio Jesus usa a cena para falar de sua morte: “Da mesma forma como Moisés levantou a serpente no deserto, assim também é necessário que o Filho do homem seja levantado” ({{Jo 3:14}}). Em João, ser “levantado” aponta para a cruz ({{Jo 12:32-33}}), e a cura vem a quem crê, assim como vinha a quem olhava."
      },
      {
        kind: "citacao", type: "Instituição", title: "As cinzas da novilha",
        ref: "Nm 19:9", links: ["Hb 9:13-14"],
        text: "As cinzas de uma novilha vermelha, misturadas à água, purificavam quem havia se tornado impuro pelo contato com a morte. Hebreus menciona expressamente essas cinzas e argumenta do menor para o maior: se elas tornavam alguém exteriormente puro, “quanto mais o sangue de Cristo” purificará a consciência ({{Hb 9:13-14}})."
      },
      {
        kind: "leitura", type: "Profecia", title: "A estrela que surge de Jacó",
        ref: "Nm 24:17", links: ["Mt 2:2", "Ap 22:16"],
        text: "O vidente estrangeiro Balaão anuncia: “Uma estrela surgirá de Jacó; um cetro se levantará de Israel”. No judaísmo antigo o texto era lido de forma messiânica, e a tradição cristã o relacionou à estrela dos magos ({{Mt 2:2}}) e a Jesus como a “Estrela da Manhã” ({{Ap 22:16}}). Nenhuma dessas passagens, porém, cita Números diretamente; a ligação é uma leitura cristã antiga."
      }
    ]
  },

  deuteronomio: {
    title: "O profeta como Moisés",
    summary: "Deuteronômio reúne os discursos finais de Moisés, chamando Israel a amar a Deus e a guardar a {{t:alianca|aliança}} na terra prometida. É um dos livros do Antigo Testamento mais citados no Novo: Jesus responde às tentações com palavras dele, e os apóstolos o usam para explicar quem Jesus é e o que fez na cruz.",
    items: [
      {
        kind: "citacao", type: "Profecia", title: "Um profeta como Moisés",
        ref: "Dt 18:15", links: ["At 3:22", "At 7:37", "Jo 6:14"],
        text: "Moisés promete que Deus levantaria “um profeta como eu” e ordena: “ouçam-no”. Pedro ({{At 3:22}}) e Estêvão ({{At 7:37}}) aplicam a promessa diretamente a Jesus. A expectativa aparece também nos evangelhos ({{Jo 6:14}}), e muitos veem um eco do “ouçam-no” na voz ouvida na transfiguração ({{Mt 17:5}})."
      },
      {
        kind: "citacao", type: "Tema", title: "O Filho que vence no deserto",
        ref: "Dt 8:3", links: ["Mt 4:4", "Mt 4:7", "Mt 4:10"],
        text: "Nas três respostas ao tentador, Jesus cita Deuteronômio ({{Dt 8:3}}; {{Dt 6:16}}; {{Dt 6:13}}). Os textos vêm justamente da reflexão de Moisés sobre os quarenta anos em que Israel foi provado no deserto. Muitos intérpretes observam que, nos quarenta dias no deserto, Jesus se mostra o Filho fiel onde o povo havia fracassado; a correspondência é sugerida pelo próprio relato, embora não seja comentada pelo evangelista."
      },
      {
        kind: "citacao", type: "Tema", title: "O pendurado no madeiro",
        ref: "Dt 21:23", links: ["Gl 3:13", "At 5:30"],
        text: "A lei declarava que o corpo de um executado exposto num madeiro estava “debaixo da maldição de Deus”. Paulo cita o texto para explicar a cruz: “Cristo nos redimiu da maldição da Lei quando se tornou maldição em nosso lugar” ({{Gl 3:13}}). A linguagem do “madeiro” aparece também na pregação apostólica em Atos ({{At 5:30}})."
      },
      {
        kind: "citacao", type: "Tema", title: "A palavra que está perto",
        ref: "Dt 30:12-14", links: ["Rm 10:6-8"],
        text: "Moisés diz que o mandamento não está fora de alcance, nem no céu nem além do mar, mas “em sua boca e em seu coração”. Paulo relê essas palavras em {{Rm 10:6-8}}, inserindo comentários: ninguém precisa subir ao céu para fazer Cristo descer nem descer ao abismo para trazê-lo dentre os mortos. A palavra próxima passa a ser a mensagem da fé em Cristo, que se confessa com a boca e se crê no coração."
      }
    ]
  },

  josue: {
    title: "O descanso que ainda resta",
    summary: "Josué narra a entrada de Israel em Canaã e a distribuição da terra prometida. O nome Josué (“o SENHOR salva”) corresponde, em grego, a *Iēsous*, o mesmo nome de Jesus, e a carta aos Hebreus contrasta os dois. O livro também traz Raabe, uma estrangeira que entra na genealogia de Jesus.",
    items: [
      {
        kind: "citacao", type: "Tema", title: "Um descanso maior",
        ref: "Js 21:44", links: ["Hb 4:8-9", "Mt 11:28"],
        text: "O livro afirma que o SENHOR deu a Israel descanso de todos os lados. Hebreus, porém, argumenta que esse não era o descanso definitivo: “se Josué lhes tivesse dado descanso, Deus não teria falado posteriormente a respeito de outro dia” ({{Hb 4:8}}). O descanso pleno é o que se recebe pela fé, no qual se entra por meio de Cristo; muitos leitores ligam a isso o convite de Jesus em {{Mt 11:28}}."
      },
      {
        kind: "citacao", type: "Personagem", title: "Raabe, antepassada de Jesus",
        ref: "Js 2:18", links: ["Mt 1:5", "Hb 11:31", "Tg 2:25"],
        text: "Raabe, uma prostituta cananeia, protege os espiões e é salva com sua família. O Novo Testamento a elogia pela fé ({{Hb 11:31}}; {{Tg 2:25}}) e Mateus a inclui na genealogia de Jesus como mãe de Boaz ({{Mt 1:5}}). Já a leitura do cordão vermelho na janela como figura do sangue de Cristo é posterior: aparece na Primeira Carta de Clemente (fim do séc. I) e foi difundida pelos Pais da Igreja, mas o Novo Testamento não a faz."
      },
      {
        kind: "leitura", type: "Personagem", title: "O comandante do exército do SENHOR",
        ref: "Js 5:13-15", links: ["Jo 1:18", "Ap 19:11-16"],
        text: "Perto de Jericó, Josué encontra um homem com uma espada que se apresenta como comandante do exército do SENHOR e ordena que ele tire as sandálias, como ocorrera com Moisés na sarça ({{Êx 3:5}}). Muitos Pais da Igreja viram nessa figura uma aparição do Filho antes da encarnação. O texto não identifica o personagem, e outros intérpretes o entendem como um anjo; trata-se de uma leitura cristã possível, não de uma afirmação do Novo Testamento."
      }
    ]
  },

  juizes: {
    title: "Libertadores imperfeitos",
    summary: "Juízes descreve um ciclo repetido de infidelidade, opressão, clamor e libertação por meio de líderes levantados por Deus. Nenhum desses libertadores resolve o problema de fundo, e o livro termina lamentando a falta de um rei. O Novo Testamento menciona alguns juízes como exemplos de fé, mas não os aplica diretamente a Jesus; as ligações abaixo são leituras cristãs.",
    items: [
      {
        kind: "leitura", type: "Tema", title: "O Deus que levanta salvadores",
        ref: "Jz 2:16", links: ["At 13:20-23", "Hb 11:32-34"],
        text: "Sempre que o povo clamava, o SENHOR levantava um juiz que o libertava, mas depois da morte do juiz tudo recomeçava ({{Jz 2:18-19}}). Paulo, em Antioquia da Pisídia, resume a história dos juízes como etapa de um caminho que leva a Davi e, por fim, ao “Salvador Jesus” ({{At 13:20-23}}). A leitura cristã vê nos {{g:juizes-funcao|juízes}} libertadores temporários que fazem desejar um salvador definitivo."
      },
      {
        kind: "leitura", type: "Personagem", title: "Sansão, o nazireu",
        ref: "Jz 13:5", links: ["Hb 11:32", "Mt 2:23"],
        text: "O nascimento de Sansão é anunciado por um anjo, e o menino é consagrado como {{g:nazireu|nazireu}} para iniciar a libertação de Israel. Na morte, de braços estendidos entre as colunas, ele derrota mais inimigos do que em vida ({{Jz 16:30}}), e alguns Pais da Igreja viram nisso uma figura da cruz. A comparação tem limites evidentes, pois Sansão é marcado por fraquezas morais. A tentativa de ligar o “nazireu” ao título “Nazareno” de {{Mt 2:23}} é discutida pelos estudiosos e não é segura."
      },
      {
        kind: "leitura", type: "Tema", title: "Quando não havia rei",
        ref: "Jz 21:25", links: ["Lc 1:32-33", "Mt 21:9"],
        text: "O livro termina com a constatação: “não havia rei em Israel; cada um fazia o que lhe parecia certo”. No contexto, isso prepara a monarquia de Davi. Lida no conjunto da Bíblia, a frase expressa a necessidade de um governo justo que só o descendente de Davi anunciado em {{Lc 1:32-33}} exerce plenamente. Veja o tema {{t:reino|o reino}}."
      }
    ]
  },

  rute: {
    title: "O resgatador da família",
    summary: "Rute conta como uma viúva moabita encontra lugar no povo de Deus por meio da lealdade a Noemi e da generosidade de Boaz. O livro termina com uma genealogia que leva a Davi, e Mateus inclui Rute entre os antepassados de Jesus. A figura de Boaz como resgatador é uma leitura cristã tradicional.",
    items: [
      {
        kind: "citacao", type: "Personagem", title: "Uma estrangeira na linhagem de Davi",
        ref: "Rt 4:17", links: ["Mt 1:5-6", "Lc 3:32"],
        text: "O filho de Rute e Boaz, Obede, é avô de Davi ({{Rt 4:17}}; {{Rt 4:21-22}}). Mateus registra Rute na genealogia de Jesus ({{Mt 1:5}}), algo incomum, já que poucas mulheres são citadas e ela é moabita. Muitos intérpretes veem nessa inclusão um sinal de que a família do Messias está aberta às {{t:nacoes|nações}}, como sugere a confissão de Rute em {{Rt 1:16}}."
      },
      {
        kind: "leitura", type: "Figura", title: "Boaz, o resgatador",
        ref: "Rt 4:9-10", links: ["Gl 4:4-5", "Tt 2:14", "Ef 5:25"],
        text: "Como {{g:goel|resgatador}} (*go'el*), Boaz assume publicamente a terra da família e casa-se com Rute para preservar o nome do falecido, num costume próximo ao {{g:levirato|levirato}}. A tradição cristã vê nele uma figura de Cristo, que redime a um custo próprio e toma para si um povo como noiva ({{Ef 5:25}}). O Novo Testamento usa a linguagem da redenção para falar de Jesus ({{Gl 4:4-5}}; {{Tt 2:14}}), mas não menciona Boaz nesse sentido."
      }
    ]
  },

  "1samuel": {
    title: "O rei ungido segundo o coração de Deus",
    summary: "1Samuel narra a passagem dos juízes à monarquia, a rejeição de Saul e a {{g:uncao|unção}} de Davi. A palavra “ungido” (*mashiach*, de onde vem {{g:messias|Messias}}) aparece com destaque no livro. O Novo Testamento liga Jesus a Davi como seu descendente e também usa episódios da vida de Davi para explicar a autoridade de Jesus.",
    items: [
      {
        kind: "citacao", type: "Personagem", title: "Um homem segundo o coração de Deus",
        ref: "1Sm 13:14", links: ["At 13:22-23", "Rm 1:3"],
        text: "Ao rejeitar Saul, Samuel anuncia que o SENHOR procurou “um homem segundo o seu coração”. Paulo retoma a frase sobre Davi e conclui: “Da descendência desse homem Deus trouxe a Israel o Salvador Jesus, como prometera” ({{At 13:22-23}}). A unção de Davi em Belém ({{1Sm 16:13}}) forma o pano de fundo do nascimento de Jesus na “cidade de Davi” ({{Lc 2:11}})."
      },
      {
        kind: "citacao", type: "Personagem", title: "Davi e os pães da Presença",
        ref: "1Sm 21:6", links: ["Mc 2:25-26", "Mt 12:3-8"],
        text: "Em fuga, Davi e seus homens comem os pães consagrados, reservados aos sacerdotes. Jesus cita o episódio para defender os discípulos acusados de violar o sábado ({{Mc 2:25-26}}). Em Mateus, o argumento culmina numa afirmação sobre o próprio Jesus: “aqui está o que é maior do que o templo” ({{Mt 12:6}}) e o Filho do homem é Senhor do sábado ({{Mt 12:8}})."
      },
      {
        kind: "leitura", type: "Tema", title: "O cântico de Ana",
        ref: "1Sm 2:10", links: ["Lc 1:46-55", "Lc 1:69"],
        text: "Ana celebra o Deus que levanta o pobre do pó e termina pedindo que ele exalte “a força do seu ungido”, numa época em que Israel ainda não tinha rei. O cântico de Maria em Lucas ({{Lc 1:46-55}}) tem tantos paralelos com o de Ana que os estudiosos o consideram inspirado nele. A leitura cristã vê no “ungido” de Ana uma esperança que se cumpre plenamente em Jesus; o Novo Testamento sugere a ligação, mas não cita o versículo."
      }
    ]
  },

  "2samuel": {
    title: "O Filho de Davi",
    summary: "O centro teológico de 2Samuel é a promessa de Deus a Davi de uma dinastia e de um trono estabelecidos para sempre ({{2Sm 7:16}}). Essa {{t:alianca|aliança}} sustenta a esperança messiânica posterior e é aplicada pelo Novo Testamento a Jesus, chamado “filho de Davi” nos evangelhos ({{Mt 21:9}}).",
    items: [
      {
        kind: "citacao", type: "Promessa", title: "Eu serei seu pai",
        ref: "2Sm 7:12-14", links: ["Hb 1:5", "Lc 1:32-33", "At 13:23"],
        text: "Deus promete levantar um descendente de Davi cujo trono será firmado para sempre e diz: “Eu serei seu pai, e ele será meu filho”. No contexto imediato, a promessa se refere a Salomão, inclusive com a possibilidade de erro e punição ({{2Sm 7:14}}). Hebreus cita essas palavras a respeito de Jesus ({{Hb 1:5}}), e o anjo anuncia a Maria que Deus dará ao filho dela “o trono de seu pai Davi” e um reino sem fim ({{Lc 1:32-33}})."
      },
      {
        kind: "citacao", type: "Figura", title: "O rei pastor",
        ref: "2Sm 5:2", links: ["Mt 2:6", "Jo 10:11"],
        text: "Ao reconhecer Davi como rei, as tribos lembram a palavra do SENHOR: “Você pastoreará Israel, o meu povo”. Mateus, ao narrar o nascimento de Jesus em Belém, cita {{Mq 5:2}} e completa a citação com essa linguagem de 2Samuel: o líder que, “como pastor, conduzirá Israel, o meu povo” ({{Mt 2:6}}). Jesus se apresenta depois como o bom pastor ({{Jo 10:11}})."
      },
      {
        kind: "leitura", type: "Figura", title: "O rei rejeitado no monte das Oliveiras",
        ref: "2Sm 15:30", links: ["Lc 22:39-44", "Lc 19:41"],
        text: "Traído por Absalão e por seu conselheiro Aitofel, Davi sobe o monte das Oliveiras chorando e de pés descalços. Agostinho e outros Pais da Igreja viram nisso uma figura de Jesus, que também sofre no monte das Oliveiras e é traído por alguém próximo ({{Lc 22:39-44}}); o fim de Aitofel ({{2Sm 17:23}}) foi comparado ao de Judas ({{Mt 27:5}}). É uma leitura tipológica tradicional; os evangelhos não fazem a comparação."
      }
    ]
  },

  "1reis": {
    title: "Alguém maior do que Salomão",
    summary: "1Reis narra o auge da monarquia com Salomão e o templo, a divisão do reino e o ministério do profeta Elias. Jesus se refere diretamente a Salomão e a Elias para explicar quem ele é e a quem sua missão se dirige. Veja o tema {{t:presenca|presença de Deus}}.",
    items: [
      {
        kind: "citacao", type: "Personagem", title: "Maior do que Salomão",
        ref: "1Rs 10:1", links: ["Mt 12:42", "Cl 2:3"],
        text: "A rainha de Sabá viaja de longe para testar e ouvir a sabedoria de Salomão. Jesus cita o episódio e afirma: “agora está aqui o que é maior do que Salomão” ({{Mt 12:42}}). Paulo, em outra linguagem, diz que em Cristo estão escondidos todos os tesouros da sabedoria ({{Cl 2:3}}). Veja o tema {{t:sabedoria|sabedoria}}."
      },
      {
        kind: "citacao", type: "Instituição", title: "O templo e o corpo de Jesus",
        ref: "1Rs 8:27", links: ["Jo 2:19-21", "Jo 1:14"],
        text: "Na dedicação do {{g:templo|templo}}, Salomão pergunta se Deus pode realmente habitar na terra, já que nem os céus o contêm. O Novo Testamento responde de modo inesperado: Jesus fala do templo de seu corpo ({{Jo 2:19-21}}), e a Palavra se fez carne e habitou entre nós ({{Jo 1:14}}). João não cita 1Reis, mas aplica explicitamente a figura do templo a Jesus."
      },
      {
        kind: "citacao", type: "Tema", title: "Elias e a viúva de Sarepta",
        ref: "1Rs 17:9", links: ["Lc 4:25-26", "Lc 7:11-16"],
        text: "Durante a fome, Elias é enviado a uma viúva estrangeira em Sarepta, e depois devolve a vida ao filho dela ({{1Rs 17:22-23}}). Na sinagoga de Nazaré, Jesus cita esse episódio para mostrar que a graça de Deus alcança também os de fora ({{Lc 4:25-26}}). Lucas narra em seguida Jesus ressuscitando o filho de uma viúva em Naim e o devolvendo à mãe, e a multidão o chama de “grande profeta” ({{Lc 7:15-16}})."
      }
    ]
  },

  "2reis": {
    title: "Graça para os de fora e esperança no exílio",
    summary: "2Reis acompanha os ministérios de Eliseu e a decadência dos reinos de Israel e Judá até o {{g:exilio|exílio}} na Babilônia. Jesus cita a cura de Naamã para falar do alcance de sua missão, e alguns milagres de Eliseu antecipam, em pequena escala, sinais realizados por Jesus. O livro termina com um descendente de Davi vivo no exílio.",
    items: [
      {
        kind: "citacao", type: "Tema", title: "Naamã, o sírio",
        ref: "2Rs 5:14", links: ["Lc 4:27"],
        text: "Naamã, comandante de um exército inimigo, é curado da {{g:lepra|lepra}} ao mergulhar sete vezes no Jordão por ordem de Eliseu. Jesus menciona o caso em Nazaré: havia muitos leprosos em Israel, mas “somente Naamã, o sírio” foi purificado ({{Lc 4:27}}). A observação provoca a ira dos ouvintes, porque anuncia que a {{t:graca-fe|graça}} de Deus não se limita a Israel."
      },
      {
        kind: "leitura", type: "Figura", title: "Pães de cevada que sobraram",
        ref: "2Rs 4:42-44", links: ["Jo 6:9-13", "Mc 6:41-44"],
        text: "Eliseu manda servir vinte pães de cevada a cem homens, e, conforme a palavra do SENHOR, todos comem e ainda sobra. As multiplicações de pães feitas por Jesus têm traços semelhantes: pães de cevada em João ({{Jo 6:9}}), a objeção sobre a quantidade e as sobras recolhidas. Muitos comentaristas veem aqui um paralelo intencional que apresenta Jesus como profeta maior do que Eliseu, mas os evangelhos não citam o episódio."
      },
      {
        kind: "leitura", type: "Tema", title: "A lâmpada de Davi no exílio",
        ref: "2Rs 25:27-30", links: ["Mt 1:11-12", "Lc 1:69"],
        text: "O livro não termina com a destruição de Jerusalém, mas com o rei Joaquim, descendente de Davi, liberto da prisão e comendo à mesa do rei da Babilônia. Muitos intérpretes leem esse final como sinal discreto de que a promessa a Davi não foi anulada. Mateus registra Jeconias, outro nome de Joaquim, na genealogia de Jesus, atravessando o exílio ({{Mt 1:11-12}})."
      }
    ]
  },

  "1cronicas": {
    title: "A linhagem e o trono de Davi",
    summary: "1Crônicas reconta a história de Israel para a comunidade que voltou do exílio, com grande atenção às genealogias, a Davi e ao culto. Suas ligações com Jesus estão sobretudo na repetição da promessa davídica e nas listas que o Novo Testamento retoma nas genealogias de Mateus e Lucas.",
    items: [
      {
        kind: "citacao", type: "Promessa", title: "Um reino estabelecido para sempre",
        ref: "1Cr 17:11-14", links: ["Hb 1:5", "Lc 1:32-33"],
        text: "O cronista repete a promessa de {{2Sm 7:12-16}}, com uma nuance: Deus estabelecerá o descendente de Davi “do meu povo e do meu reino para sempre” ({{1Cr 17:14}}), destacando que o reino é de Deus. A frase “Eu serei seu pai, e ele será meu filho” ({{1Cr 17:13}}) é a que Hebreus aplica a Jesus ({{Hb 1:5}}). Diferentemente de 2Samuel, Crônicas omite a menção ao castigo do filho, o que acentua o caráter ideal do rei prometido."
      },
      {
        kind: "leitura", type: "Tema", title: "Genealogias que chegam a Jesus",
        ref: "1Cr 3:17-19", links: ["Mt 1:12-13", "Lc 3:27", "Lc 3:38"],
        text: "Os primeiros nove capítulos traçam a história de Adão ({{1Cr 1:1}}) até os descendentes de Davi depois do exílio, incluindo Sealtiel e Zorobabel. Esses nomes reaparecem nas genealogias de Jesus em Mateus e Lucas ({{Mt 1:12}}; {{Lc 3:27}}), e Lucas também remonta até Adão ({{Lc 3:38}}). Os evangelistas não citam Crônicas, mas compartilham a convicção de que a história de Israel desemboca no Messias; os detalhes das listas apresentam diferenças que os estudiosos discutem."
      }
    ]
  },

  "2cronicas": {
    title: "A glória no templo e o sangue dos profetas",
    summary: "2Crônicas narra a história de Judá de Salomão ao decreto de Ciro, com ênfase no templo e nos reis que buscaram ou abandonaram a Deus. Na ordem da Bíblia hebraica, Crônicas é o último livro, e Jesus parece referir-se a isso ao falar dos profetas assassinados. As demais ligações são leituras cristãs.",
    items: [
      {
        kind: "citacao", type: "Personagem", title: "De Abel a Zacarias",
        ref: "2Cr 24:20-22", links: ["Mt 23:35", "Lc 11:50-51"],
        text: "O profeta Zacarias, filho do sacerdote Joiada, é apedrejado no pátio do templo por ordem do rei. Jesus fala do sangue derramado “desde o sangue de Abel até o sangue de Zacarias”, morto entre o altar e o santuário ({{Lc 11:51}}). Muitos estudiosos entendem que Jesus percorre a Bíblia hebraica do primeiro ao último livro (Gênesis a Crônicas); a referência a “filho de Baraquias” em {{Mt 23:35}} complica a identificação e é debatida."
      },
      {
        kind: "leitura", type: "Instituição", title: "A glória enche o templo",
        ref: "2Cr 7:1", links: ["Jo 1:14", "Jo 2:19-21", "2Co 4:6"],
        text: "Quando Salomão termina sua oração, desce fogo do céu e a glória do SENHOR enche o templo. Para a fé cristã, a glória divina passa a ser vista em Jesus: “Vimos a sua glória” ({{Jo 1:14}}), e o rosto de Cristo revela a glória de Deus ({{2Co 4:6}}). O Novo Testamento não cita esse versículo; a ligação se apoia no modo como João aplica a figura do templo ao corpo de Jesus ({{Jo 2:21}})."
      },
      {
        kind: "leitura", type: "Tema", title: "Um final aberto",
        ref: "2Cr 36:23", links: ["Lc 24:44", "Gl 4:4"],
        text: "A Bíblia hebraica termina com o decreto de Ciro convidando o povo a subir a Jerusalém para reconstruir o templo. Leitores cristãos observam que esse final deixa a história em suspenso, à espera de uma restauração mais plena. Jesus afirma que a Lei, os Profetas e os Salmos falam a seu respeito ({{Lc 24:44}}); ler Crônicas à luz disso é uma interpretação cristã do conjunto das Escrituras, e não um comentário do Novo Testamento sobre este versículo."
      }
    ]
  },

  esdras: {
    title: "Retorno, templo e intercessão",
    summary: "Esdras narra o retorno dos exilados, a reconstrução do templo e a reforma conduzida pelo escriba Esdras. O Novo Testamento não cita o livro, e não há nele profecias messiânicas diretas. A leitura cristã vê em Esdras temas que preparam a vinda de Jesus: a {{t:fidelidade-de-deus|fidelidade de Deus}} às promessas, a esperança de um templo restaurado e a necessidade de um intercessor.",
    items: [
      {
        kind: "leitura", type: "Tema", title: "Deus cumpre a sua palavra",
        ref: "Ed 1:1-3", links: ["Gl 4:4", "Lc 1:68-70"],
        text: "O livro começa dizendo que o SENHOR despertou o coração de Ciro “a fim de que se cumprisse a palavra do SENHOR falada por Jeremias”. A volta do {{g:exilio|exílio}} mostra Deus conduzindo a história em favor de seu povo. A leitura cristã vê nisso um elo da mesma {{t:soberania|soberania}} que, “quando chegou a plenitude do tempo”, enviou o Filho ({{Gl 4:4}})."
      },
      {
        kind: "leitura", type: "Instituição", title: "Choro e alegria diante do novo templo",
        ref: "Ed 3:11-12", links: ["Jo 2:19-21", "Ef 2:19-22"],
        text: "No lançamento dos alicerces do segundo templo, os mais velhos choram ao lembrar o primeiro, enquanto outros gritam de alegria. O templo restaurado era modesto e deixou viva a expectativa de uma glória maior ({{Ag 2:9}}). O Novo Testamento não comenta Esdras, mas apresenta Jesus como o novo templo ({{Jo 2:21}}) e a igreja como santuário edificado sobre ele ({{Ef 2:20-22}})."
      },
      {
        kind: "leitura", type: "Personagem", title: "O intercessor que assume a culpa do povo",
        ref: "Ed 9:6", links: ["Hb 7:25", "Rm 8:34"],
        text: "Esdras, sacerdote e escriba, ora em nome do povo usando a primeira pessoa do plural: “os nossos pecados cobrem a nossa cabeça”. Ele se coloca ao lado dos culpados diante de Deus, embora não tenha cometido a falta denunciada. A tradição cristã vê nessa intercessão uma sombra da obra de Cristo, que “vive sempre para interceder” pelos seus ({{Hb 7:25}})."
      }
    ]
  },

  neemias: {
    title: "Reconstruir e entender a Palavra",
    summary: "Neemias relata a reconstrução dos muros de Jerusalém e a renovação da aliança sob a leitura pública da Lei. Como Esdras, o livro não é citado no Novo Testamento nem contém profecias messiânicas. As ligações com Jesus são leituras cristãs de temas e atitudes do livro.",
    items: [
      {
        kind: "leitura", type: "Personagem", title: "Um líder que deixa o palácio",
        ref: "Ne 2:17-18", links: ["Fp 2:6-7", "Lc 19:41"],
        text: "Neemias ocupa posição segura na corte persa, mas chora por Jerusalém ({{Ne 1:4}}) e deixa o palácio para reconstruir a cidade com o povo. Leitores cristãos veem nesse movimento um eco, em escala humana, de Cristo, que não se apegou à sua condição ({{Fp 2:6-7}}) e chorou sobre Jerusalém ({{Lc 19:41}}). A comparação é devocional; o Novo Testamento não a faz."
      },
      {
        kind: "leitura", type: "Tema", title: "A Lei lida e explicada",
        ref: "Ne 8:8", links: ["Lc 24:27", "Lc 24:32"],
        text: "Diante do povo reunido, os levitas leem o Livro da Lei, “interpretando-o e explicando-o”, e o povo chora e depois se alegra ({{Ne 8:9-10}}). Lucas narra o Cristo ressuscitado explicando aos discípulos “o que constava a respeito dele em todas as Escrituras” ({{Lc 24:27}}), e o coração deles arde ({{Lc 24:32}}). A aproximação mostra como a fé cristã passou a ler toda a {{t:palavra|Palavra}} a partir de Jesus."
      },
      {
        kind: "leitura", type: "Instituição", title: "Zelo pela casa de Deus",
        ref: "Ne 13:8", links: ["Jo 2:15-17"],
        text: "Ao descobrir que um aposento do templo fora cedido a Tobias, um adversário, Neemias joga fora seus móveis e manda purificar o local. Muitos leitores aproximam a cena da purificação do templo por Jesus ({{Jo 2:15-16}}), quando os discípulos lembram que o zelo pela casa de Deus o consumiria ({{Jo 2:17}}). Os evangelhos citam {{Sl 69:9}}, não Neemias; a ligação é temática."
      }
    ]
  },

  ester: {
    title: "A providência escondida",
    summary: "Ester não menciona o nome de Deus, nem é citado no Novo Testamento. Ainda assim, narra como os judeus da Pérsia são livrados do extermínio por uma sequência de acontecimentos que a fé lê como {{t:soberania|providência}} divina, celebrada na festa de {{g:purim|Purim}}. As ligações com Jesus são leituras cristãs, e convém não forçá-las.",
    items: [
      {
        kind: "leitura", type: "Personagem", title: "A mediadora que arrisca a vida",
        ref: "Et 4:16", links: ["Hb 7:25", "Jo 10:11"],
        text: "Ester decide se apresentar ao rei sem ser chamada, o que podia custar-lhe a vida, e declara: “Se eu tiver que morrer, morrerei”. Leitores cristãos veem nela uma figura de mediação: alguém que se coloca entre o povo condenado e o poder que decide seu destino. A diferença também é clara: Ester arrisca a vida e é poupada, enquanto Jesus dá a vida pelas ovelhas ({{Jo 10:11}})."
      },
      {
        kind: "leitura", type: "Tema", title: "Tristeza transformada em alegria",
        ref: "Et 9:22", links: ["Jo 16:20", "Rm 8:28"],
        text: "O decreto que previa a morte dos judeus é revertido, e o mês de luto se torna mês de festa: “a sua tristeza tornou-se em alegria”. A leitura cristã reconhece nessa inversão o mesmo padrão da cruz e da ressurreição, que Jesus anuncia aos discípulos: “a tristeza de vocês se transformará em alegria” ({{Jo 16:20}}). A pergunta de Mardoqueu em {{Et 4:14}} ilustra a confiança de que Deus age mesmo quando não aparece no relato."
      }
    ]
  }
});
