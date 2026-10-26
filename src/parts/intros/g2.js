/* Introduções: 1–2 Samuel, 1–2 Reis, 1–2 Crônicas, Esdras, Neemias, Ester */
Object.assign(DATA.bookIntros, {
  "1samuel": {
    summary: "1Samuel narra a passagem de Israel do tempo dos juízes para a monarquia. Começa com o nascimento de Samuel, filho da oração de Ana, e com o declínio da casa sacerdotal de Eli; segue com a perda e o retorno da arca, o pedido do povo por um rei e a escolha de Saul. A partir do capítulo 16, o foco passa para Davi, ungido em segredo, perseguido por Saul e poupando a vida de seu perseguidor. O livro termina com a morte de Saul e de Jônatas no monte Gilboa.",
    keyword: "Realeza",
    message: "Deus governa a história de seu povo e escolhe líderes segundo o coração, não segundo a aparência, honrando quem o honra e rejeitando a obediência apenas exterior.",
    name: "O nome vem de Samuel, personagem principal da primeira parte. Na Bíblia hebraica, 1 e 2Samuel formavam um único livro, *Shemuel*. A Septuaginta dividiu o conjunto Samuel–Reis em quatro “Livros dos Reinos” (*Basileiōn*), dos quais 1Samuel é o primeiro; a Vulgata os chamou 1–4 Reis. A divisão em dois livros de Samuel passou às Bíblias hebraicas impressas no fim da Idade Média.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro é anônimo. A tradição judaica registrada no Talmude atribui a Samuel a parte inicial e a Natã e Gade a continuação, apoiando-se em {{1Cr 29:29}}, que menciona registros desses três profetas. Como a morte de Samuel é narrada em {{1Sm 25:1}}, ele não pode ser o autor do conjunto." },
      { label: "Questões discutidas", text: "Notas como a de {{1Sm 27:6}} (Ziclague pertence “aos reis de Judá” até o tempo do narrador) supõem a divisão do reino. Muitos estudiosos identificam fontes anteriores, como uma “narrativa da arca” (caps. 4–6) e uma “história da ascensão de Davi” (caps. 16 em diante), e incluem Samuel numa obra maior que vai de Josué a Reis, chamada “história deuteronomista”. Outros enfatizam a unidade literária do livro. O texto hebraico tem pontos difíceis (por exemplo, os números ausentes em {{1Sm 13:1}}), e os manuscritos de Qumran e a Septuaginta às vezes trazem uma forma diferente. O guia apresenta essas posições sem decidir entre elas." }
    ],
    date: "Discutida. Os acontecimentos cobrem aproximadamente o séc. XI a.C. (Saul reinou por volta de 1050–1010 a.C., em datas aproximadas). A composição é posterior à divisão do reino (c. 930 a.C.); muitos situam a forma final no exílio (séc. VI a.C.), junto com Reis, enquanto outros admitem uma redação mais antiga com acréscimos posteriores.",
    audience: "Israelitas que precisavam entender como surgiu a monarquia, por que a casa de Saul foi substituída pela de Davi e o que Deus espera de um rei. Se a forma final é exílica, o livro também fala a um povo sem rei e sem terra, que se pergunta sobre o futuro das promessas.",
    context: "Israel era uma confederação de tribos sem governo central, pressionada sobretudo pelos filisteus, que dominavam as cidades da planície costeira (Asdode, Gaza, Ascalom, Gate e Ecrom) e controlavam o trabalho com ferro ({{1Sm 13:19-22}}). O santuário de Siló abrigava a arca até sua captura. O pedido por um rei “como as outras nações” ({{1Sm 8:5}}) reflete o modelo das monarquias vizinhas; a advertência de Samuel sobre o custo da realeza ({{1Sm 8:11-18}}) dialoga com a lei do rei em {{Dt 17:14-20}}. A ação se concentra na região montanhosa de Benjamim e Judá e no deserto de Judá, onde Davi se refugia.",
    genre: "Narrativa histórica teológica, com poesia (o cântico de Ana, {{1Sm 2:1-10}}), discursos proféticos e listas. A arte narrativa é notável: diálogos, contrastes de personagens e silêncio do narrador sobre motivações deixam ao leitor a tarefa de avaliar as ações.",
    purpose: "Mostrar que a monarquia nasce sob a soberania de Deus e sob a palavra profética; explicar a rejeição de Saul e a legitimidade de Davi, que não toma o trono à força; e ensinar que Deus valoriza a obediência e a sinceridade do coração mais que rituais e aparências.",
    themes: ["pecado"],
    themesText: "Inversão de destinos: Deus humilha os orgulhosos e exalta os humildes, como anuncia Ana ({{1Sm 2:7-8}}) e como se vê na queda de Eli e de Saul. A realeza é ambígua: pedida com motivação errada ({{1Sm 8:7}}), mas aceita e regulada por Deus. A palavra profética precede e julga o poder. Obediência vale mais que sacrifício ({{1Sm 15:22}}). Davi é apresentado como alguém que espera o tempo de Deus e se recusa a levantar a mão contra o ungido do Senhor ({{1Sm 24:6}}; {{1Sm 26:9-11}}). A amizade leal entre Jônatas e Davi atravessa a rivalidade das duas casas.",
    people: "Elcana, Ana e Penina; Eli e seus filhos Hofni e Fineias; Samuel; Saul e seu filho Jônatas; Davi; Golias; Mical; Abner; o sacerdote Aimeleque; Abigail e Nabal; Aquis, rei de Gate; Agague, rei dos amalequitas; a médium de En-Dor.",
    places: "Ramá (cidade de Samuel); Siló; Ebenézer e Afeque; as cidades filisteias de Asdode, Gate e Ecrom; Bete-Semes e Quiriate-Jearim; Mispá; Gibeá de Saul; Gilgal; Belém; o vale de Elá; Nobe; En-Gedi; Ziclague; o monte Gilboa.",
    structure: [
      { range: "1:1–7:17", title: "Samuel, a queda da casa de Eli e a história da arca", ref: "1Sm 1:1-7:17" },
      { range: "8:1–12:25", title: "O pedido de um rei e a escolha de Saul", ref: "1Sm 8:1-12:25" },
      { range: "13:1–15:35", title: "As falhas de Saul e sua rejeição", ref: "1Sm 13:1-15:35" },
      { range: "16:1–20:42", title: "Davi ungido, vitorioso e alvo da inveja de Saul", ref: "1Sm 16:1-20:42" },
      { range: "21:1–31:13", title: "Davi fugitivo e o fim de Saul", ref: "1Sm 21:1-31:13" }
    ],
    structureNote: "O livro gira em torno de três figuras que se sobrepõem — Samuel, Saul e Davi —, de modo que cada nova liderança surge enquanto a anterior ainda está em cena.",
    keyVerses: [
      { ref: "1Sm 2:1-10", why: "O cântico de Ana antecipa os temas do livro: Deus exalta o humilde e dará força ao seu rei e ungido." },
      { ref: "1Sm 8:7", why: "Deus interpreta o pedido de um rei como rejeição de seu próprio reinado, e ainda assim manda atendê-lo." },
      { ref: "1Sm 15:22", why: "Samuel declara a Saul que obedecer vale mais que oferecer sacrifícios." },
      { ref: "1Sm 16:7", why: "Na escolha de Davi, o Senhor afirma que não vê como o homem: olha para o coração." },
      { ref: "1Sm 17:45-47", why: "Diante de Golias, Davi atribui a vitória ao Senhor, para que toda a terra saiba que há Deus em Israel." }
    ],
    contribution: "1Samuel introduz na Bíblia a figura do rei ungido (*mashiach*, “ungido”, de onde vem “Messias”), mencionada pela primeira vez no cântico de Ana ({{1Sm 2:10}}). Ao contrastar Saul e Davi, o livro estabelece critérios para avaliar todo líder do povo de Deus e prepara a promessa feita a Davi em 2Samuel.",
    connections: [
      { ref: "Lc 1:46-55", text: "O cântico de Maria retoma temas e imagens do cântico de Ana: Deus derruba os poderosos e eleva os humildes." },
      { ref: "Lc 2:52", text: "A descrição do crescimento de Jesus ecoa a de Samuel menino em {{1Sm 2:26}}." },
      { ref: "Mt 12:3-4", text: "Jesus recorda o episódio em que Davi comeu os pães consagrados ({{1Sm 21:1-6}}) ao discutir o sábado." },
      { ref: "At 13:20-22", text: "Paulo resume esse período: os juízes até Samuel, o reinado de Saul e a escolha de Davi, homem segundo o coração de Deus." },
      { ref: "Hb 11:32-34", text: "Samuel e Davi aparecem entre os que, pela fé, conquistaram reinos e praticaram a justiça." }
    ],
    lessons: "1Samuel adverte contra a fé que se apoia em objetos e rituais (como a arca levada à batalha no cap. 4) sem relação real com Deus. Mostra que talento e aparência não bastam para liderar, que a inveja destrói, e que esperar o tempo de Deus — como Davi diante de Saul — é uma forma concreta de confiança. Também valoriza a oração honesta de uma pessoa sem prestígio, como Ana.",
    sources: ["dillard","bright","fee","nvi"]
  },

  "2samuel": {
    summary: "2Samuel narra o reinado de Davi. Depois da morte de Saul, Davi é feito rei sobre Judá em Hebrom e, mais tarde, sobre todo Israel; conquista Jerusalém, leva para lá a arca e recebe de Deus, por meio de Natã, a promessa de uma dinastia duradoura. A partir do adultério com Bate-Seba e da morte de Urias, a narrativa mostra as consequências do pecado do rei dentro de sua própria casa: violência entre os filhos, a revolta de Absalão e novas divisões. O livro termina com textos complementares, entre eles um cântico de Davi e o episódio do recenseamento.",
    keyword: "Aliança davídica",
    message: "Deus firma com Davi uma aliança de reinado perpétuo, mas o próprio rei escolhido continua sujeito à palavra profética e às consequências de seu pecado.",
    name: "Na Bíblia hebraica, 2Samuel é a segunda metade do livro único de Samuel (*Shemuel*), que leva o nome do profeta que ungiu Saul e Davi, embora Samuel já esteja morto nesta parte. Na Septuaginta é o segundo “Livro dos Reinos”; na Vulgata, 2Reis.",
    authorship: [
      { label: "Atribuição tradicional", text: "Anônimo. A tradição judaica associa a continuação de Samuel aos profetas Natã e Gade, que atuaram na corte de Davi ({{2Sm 12:1}}; {{2Sm 24:11}}) e cujos registros são mencionados em {{1Cr 29:29}}." },
      { label: "Questões discutidas", text: "Desde o estudo de L. Rost (1926), muitos identificam nos capítulos 9–20, junto com {{1Rs 1-2}}, uma “narrativa da sucessão” ou “história da corte”, considerada por alguns muito próxima dos fatos. Discute-se se essa narrativa defende Salomão ou, ao contrário, critica a casa de Davi. Os capítulos 21–24 parecem ser um apêndice organizado à parte. Há também diferenças textuais com a Septuaginta e com Crônicas, e algumas tensões internas, como a menção de que Elanã matou Golias em {{2Sm 21:19}}, comparada a {{1Cr 20:5}}." }
    ],
    date: "Os acontecimentos correspondem ao reinado de Davi, tradicionalmente situado por volta de 1010–970 a.C. (datas aproximadas). A data de composição é discutida, como em 1Samuel: há quem situe partes no tempo de Salomão e a forma final no período do exílio.",
    audience: "O povo de Israel e, em especial, Judá, cuja identidade se ligava à dinastia de Davi e a Jerusalém. O livro oferece a esses leitores tanto o fundamento da esperança (a promessa de {{2Sm 7}}) quanto um retrato honesto das falhas do rei.",
    context: "Davi unifica Judá e as tribos do norte, que até então seguiam Is-Bosete, filho de Saul. A conquista de Jerusalém, cidade jebusita situada entre os territórios de Judá e Benjamim, cria uma capital neutra e politicamente estratégica. As vitórias sobre filisteus, moabitas, arameus, amonitas e edomitas ({{2Sm 8}}) ocorrem num período em que Egito e Assíria estavam enfraquecidos. Uma inscrição aramaica de Tel Dã, do séc. IX a.C., menciona a “casa de Davi”, indicando que a dinastia era conhecida fora de Israel.",
    genre: "Narrativa histórica teológica de grande realismo psicológico, com poesia: o lamento por Saul e Jônatas ({{2Sm 1:19-27}}), o cântico de {{2Sm 22}} (quase idêntico ao {{Sl 18}}) e as últimas palavras de Davi ({{2Sm 23:1-7}}). Inclui ainda oráculo profético, oração, parábola ({{2Sm 12:1-4}}) e listas de oficiais e guerreiros.",
    purpose: "Apresentar Davi como o rei escolhido por Deus e a promessa dinástica como fundamento do futuro de Israel; ao mesmo tempo, mostrar que nem o rei está acima da lei de Deus, que o pecado tem consequências reais e que o arrependimento sincero encontra perdão.",
    themes: ["promessa","pecado"],
    themesText: "A {{t:promessa|promessa}} a Davi: Deus construirá para ele uma “casa” (dinastia), e não o contrário ({{2Sm 7:11-16}}). O reinado de Deus por meio de um rei humano. Pecado, confissão e perdão ({{2Sm 12:13}}), sem que as consequências sejam apagadas ({{2Sm 12:10-14}}). Lealdade (*hesed*) demonstrada a Mefibosete por causa de Jônatas ({{2Sm 9}}). Luto e reconciliação dentro da família. O lugar da arca e a escolha de Jerusalém como centro de culto, preparando o futuro templo ({{2Sm 24:18-25}}).",
    people: "Davi; Is-Bosete; Abner; Joabe e seus irmãos Abisai e Asael; Mical; Uzá; o profeta Natã; Mefibosete; Bate-Seba e Urias, o hitita; Amnom, Tamar e Absalão; Aitofel e Husai; Simei; Barzilai; Seba; Amasa; o profeta Gade; Araúna, o jebuseu.",
    places: "Hebrom; Maanaim; Jerusalém (a fortaleza de Sião, chamada “cidade de Davi”); Baal-Judá ou Quiriate-Jearim, de onde a arca foi trazida; Rabá dos amonitas; a floresta de Efraim; o vale do Cedrom e o monte das Oliveiras, na fuga de Davi; Gibeom; a eira de Araúna.",
    structure: [
      { range: "1:1–4:12", title: "Davi rei em Hebrom e a guerra com a casa de Saul", ref: "2Sm 1:1-4:12" },
      { range: "5:1–10:19", title: "Davi rei sobre todo Israel: Jerusalém, a arca, a aliança e as vitórias", ref: "2Sm 5:1-10:19" },
      { range: "11:1–12:31", title: "Bate-Seba, Urias e a denúncia de Natã", ref: "2Sm 11:1-12:31" },
      { range: "13:1–20:26", title: "Crises na casa de Davi: Amnom, Absalão e Seba", ref: "2Sm 13:1-20:26" },
      { range: "21:1–24:25", title: "Apêndice: episódios, listas, cântico e recenseamento", ref: "2Sm 21:1-24:25" }
    ],
    structureNote: "O capítulo 11 é o ponto de virada: até ali Davi prospera; depois, a espada não se afasta de sua casa ({{2Sm 12:10}}). O apêndice final se organiza de forma concêntrica, com o cântico e as últimas palavras de Davi ao centro.",
    keyVerses: [
      { ref: "2Sm 5:12", why: "Davi reconhece que o Senhor o estabeleceu como rei por amor ao povo de Israel." },
      { ref: "2Sm 7:12-16", why: "A promessa de uma descendência cujo trono Deus firmará para sempre, base da esperança messiânica." },
      { ref: "2Sm 12:7", why: "Natã aplica a parábola ao rei: o homem da história é o próprio Davi." },
      { ref: "2Sm 12:13", why: "Davi confessa seu pecado contra o Senhor e recebe a palavra de perdão." },
      { ref: "2Sm 24:24", why: "Davi se recusa a oferecer a Deus algo que não lhe custe nada." }
    ],
    contribution: "2Samuel contém a aliança davídica, um dos eixos de toda a Bíblia. Ela sustenta os salmos reais, as profecias sobre um rei futuro da linhagem de Davi ({{Is 9:6-7}}; {{Jr 23:5}}) e a apresentação de Jesus no Novo Testamento como “Filho de Davi”. O retrato sem retoques de Davi também ensina que a esperança de Israel não está na perfeição do rei, mas na fidelidade de Deus.",
    connections: [
      { ref: "Lc 1:32-33", text: "O anúncio a Maria retoma a linguagem de {{2Sm 7}}: o filho receberá o trono de Davi e seu reino não terá fim." },
      { ref: "At 2:29-36", text: "Pedro lembra o juramento de Deus a Davi e o aplica à ressurreição e exaltação de Jesus." },
      { ref: "Hb 1:5", text: "A promessa de {{2Sm 7:14}} (Deus será pai e ele será filho) é aplicada a Cristo." },
      { ref: "Rm 1:3-4", text: "Paulo apresenta o evangelho de Jesus, descendente de Davi segundo a carne." },
      { ref: "Sl 51", text: "O título do salmo o associa ao arrependimento de Davi após a denúncia de Natã." }
    ],
    lessons: "2Samuel mostra que o sucesso pode tornar alguém descuidado e que o abuso de poder começa muitas vezes em pequenas concessões. Ensina a ouvir a correção, a confessar sem desculpas e a confiar no perdão de Deus, sem ignorar que as escolhas afetam outras pessoas, sobretudo a família. Também valoriza a lealdade e a generosidade, como a bondade de Davi para com Mefibosete.",
    sources: ["dillard","bright","fee","nvi"]
  },

  "1reis": {
    summary: "1Reis começa com a morte de Davi e a sucessão de Salomão, que pede sabedoria a Deus, organiza o reino e constrói o templo de Jerusalém. A segunda parte do reinado mostra Salomão desviando-se por meio de alianças, riqueza e esposas estrangeiras, o que leva à divisão do reino após sua morte: Judá, ao sul, com a dinastia davídica, e Israel, ao norte, iniciado por Jeroboão. Segue-se a sucessão de reis dos dois reinos, avaliados pela fidelidade ao Senhor. Os capítulos finais são dominados pelo conflito entre o profeta Elias e o rei Acabe.",
    keyword: "Reino dividido",
    message: "A prosperidade do reino depende da fidelidade da aliança com o Senhor; quando reis e povo se voltam para outros deuses, a unidade se rompe e Deus levanta profetas para chamá-los de volta.",
    name: "Na Bíblia hebraica, 1 e 2Reis formam um único livro, *Melakhim* (“Reis”). Na Septuaginta correspondem ao terceiro e quarto “Livros dos Reinos”; na Vulgata, 3 e 4Reis. A divisão em dois livros ocorre no meio do reinado de Acazias de Israel, num ponto que não marca o fim de uma época.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro é anônimo. Uma tradição registrada no Talmude atribui Reis ao profeta Jeremias, possivelmente pela semelhança entre {{2Rs 24-25}} e {{Jr 52}}. O próprio texto remete a fontes: o “livro dos feitos de Salomão” ({{1Rs 11:41}}) e os registros dos reis de Israel e de Judá ({{1Rs 14:19}}; {{1Rs 14:29}})." },
      { label: "Questões discutidas", text: "Desde M. Noth (1943), muitos consideram Reis o fim de uma “história deuteronomista” (Josué a Reis), escrita à luz da teologia de Deuteronômio. Alguns propõem uma primeira edição no tempo de Josias, ampliada no exílio; outros, uma única composição exílica; outros ainda, várias camadas. A cronologia dos reis apresenta dificuldades (correinados, diferentes formas de contar os anos), estudadas por E. R. Thiele e outros." }
    ],
    date: "O conjunto 1–2Reis termina com um fato de c. 561 a.C. ({{2Rs 25:27-30}}), de modo que sua forma final é posterior a essa data, provavelmente no exílio babilônico. Os acontecimentos de 1Reis vão de c. 970 a.C. (fim do reinado de Davi) até c. 850 a.C.; as datas são aproximadas e variam entre os sistemas cronológicos.",
    audience: "Judeus que viviam o exílio ou suas consequências e perguntavam por que a monarquia, o templo e a terra haviam sido perdidos. 1Reis mostra as raízes desse desfecho já no auge do reino.",
    context: "Sob Salomão, Israel alcança sua maior extensão e entra no comércio internacional com Tiro, Sabá e o Egito. O templo é construído em parceria com Hirão de Tiro, segundo padrões arquitetônicos conhecidos na região. Após a divisão (c. 930 a.C.), o norte tem capitais sucessivas (Siquém, Tirza e, depois de Onri, Samaria) e santuários em Dã e Betel. Fontes externas tocam esse período: a campanha do faraó Sisaque (Sheshonq I) registrada em Carnaque ({{1Rs 14:25-26}}), a estela de Mesa, que menciona Onri, e uma inscrição de Salmanasar III, que inclui Acabe numa coalizão contra a Assíria. O culto a Baal, favorecido por Jezabel, princesa de Sidom, é o grande desafio religioso dos capítulos finais.",
    genre: "Historiografia teológica, que combina notas de arquivo (listas de oficiais, fórmulas de início e fim de reinado), relatos de construção, orações, narrativas proféticas e milagres. Cada rei recebe uma avaliação moral segundo o padrão de Davi ou o pecado de Jeroboão.",
    purpose: "Avaliar a monarquia à luz da aliança: mostrar que a bênção prometida a Davi não anula a exigência de fidelidade ({{1Rs 9:4-7}}); explicar a divisão do reino como juízo sobre a idolatria; e apresentar os profetas como porta-vozes de Deus diante de reis poderosos.",
    themes: ["pecado","promessa"],
    themesText: "Sabedoria como dom de Deus para governar com justiça ({{1Rs 3:9-12}}). O templo como lugar onde Deus põe seu nome, embora nem os céus possam contê-lo ({{1Rs 8:27-30}}). A promessa a Davi e a “lâmpada” mantida em Jerusalém ({{1Rs 11:36}}). A idolatria como pecado que arrasta os dois reinos, a começar pelos bezerros de ouro de Jeroboão ({{1Rs 12:28-30}}). O confronto entre o Senhor e Baal, decidido no Carmelo ({{1Rs 18}}). A palavra profética que se cumpre exatamente como anunciada. O cuidado de Deus com estrangeiros e pobres, como a viúva de Sarepta.",
    people: "Davi; Adonias; Salomão; Bate-Seba; o profeta Natã; o sacerdote Zadoque; Joabe; Hirão de Tiro; a rainha de Sabá; Jeroboão; o profeta Aías de Siló; Roboão; Asa; Onri; Acabe e Jezabel; Elias; Obadias, administrador do palácio; a viúva de Sarepta; Nabote; Eliseu; Josafá de Judá; o profeta Micaías.",
    places: "Jerusalém e o templo; Gibeom; Tiro e o Líbano; Sabá; Ofir e Eziom-Geber; Siquém; Dã e Betel; Tirza; Samaria; Sarepta, em Sidom; o monte Carmelo e o ribeiro de Quisom; Jezreel; o monte Horebe; Ramote-Gileade.",
    structure: [
      { range: "1:1–2:46", title: "A sucessão: Salomão no trono de Davi", ref: "1Rs 1:1-2:46" },
      { range: "3:1–8:66", title: "A sabedoria de Salomão e a construção do templo", ref: "1Rs 3:1-8:66" },
      { range: "9:1–11:43", title: "Glória e desvio de Salomão", ref: "1Rs 9:1-11:43" },
      { range: "12:1–16:34", title: "A divisão do reino e os primeiros reis de Israel e de Judá", ref: "1Rs 12:1-16:34" },
      { range: "17:1–22:53", title: "Elias e Acabe: o conflito entre o Senhor e Baal", ref: "1Rs 17:1-22:53" }
    ],
    structureNote: "O reinado de Salomão ocupa quase metade do livro e tem a dedicação do templo ({{1Rs 8}}) como ponto alto; a partir do cap. 12, o texto alterna entre os reis do norte e do sul, sincronizando suas datas.",
    keyVerses: [
      { ref: "1Rs 3:9", why: "Salomão pede um coração capaz de discernir para governar o povo de Deus." },
      { ref: "1Rs 8:27", why: "Na dedicação do templo, Salomão reconhece que nem os mais altos céus podem conter Deus." },
      { ref: "1Rs 9:4-5", why: "A promessa dinástica é reafirmada junto com o chamado à integridade e à obediência." },
      { ref: "1Rs 18:21", why: "Elias desafia o povo a parar de oscilar entre o Senhor e Baal." },
      { ref: "1Rs 19:11-12", why: "No Horebe, Deus não se revela no vento, no terremoto ou no fogo, mas num som suave." }
    ],
    contribution: "1Reis mostra o ponto mais alto da monarquia e o início de sua decadência, preparando a explicação do exílio. O templo de Salomão torna-se referência para a teologia da presença de Deus, e Elias torna-se o modelo do profeta, a ponto de o Antigo Testamento terminar anunciando seu retorno ({{Ml 4:5}}).",
    connections: [
      { ref: "Mt 6:28-29", text: "Jesus compara o esplendor de Salomão ao dos lírios do campo, cuidados por Deus." },
      { ref: "Mt 12:42", text: "A rainha do Sul, que veio ouvir a sabedoria de Salomão, é contrastada com quem rejeita alguém maior que Salomão." },
      { ref: "Lc 4:25-26", text: "Jesus lembra que Elias foi enviado a uma viúva estrangeira em Sarepta." },
      { ref: "Rm 11:2-5", text: "Paulo cita a queixa de Elias e a resposta sobre os sete mil fiéis ({{1Rs 19:18}}) para falar de um remanescente." },
      { ref: "Tg 5:17-18", text: "Elias é apresentado como exemplo de oração perseverante de alguém humano como nós." }
    ],
    lessons: "1Reis mostra que começar bem não garante terminar bem: a sabedoria de Salomão não o protegeu de acumular riquezas, alianças e esposas que desviaram seu coração. Adverte que divisões nascem de orgulho e de decisões injustas, como a de Roboão. Com Elias, ensina que a fidelidade pode exigir coragem pública e que mesmo profetas fortes conhecem esgotamento — e Deus cuida deles com descanso, alimento e uma nova missão.",
    sources: ["dillard","bright","fee","nvi"]
  },

  "2reis": {
    summary: "2Reis continua a história dos reinos de Israel e de Judá. Começa com a passagem do ministério de Elias para Eliseu, cujos milagres alcançam israelitas e estrangeiros, e com a revolta de Jeú contra a casa de Acabe. O reino do norte cai diante da Assíria em 722 a.C., e o narrador explica a queda como resultado de séculos de idolatria. Judá sobrevive por mais de um século, com reformas sob Ezequias e Josias, mas é finalmente conquistado pela Babilônia; Jerusalém e o templo são destruídos. O livro termina com o rei Joaquim, no exílio, recebendo um lugar à mesa do rei da Babilônia.",
    keyword: "Exílio",
    message: "Deus é paciente e envia profetas repetidas vezes, mas a rejeição persistente de sua palavra leva ao exílio; mesmo assim, a linhagem de Davi não é extinta.",
    name: "Segunda parte do livro hebraico *Melakhim* (“Reis”). Na Septuaginta é o quarto “Livro dos Reinos”; na Vulgata, 4Reis.",
    authorship: [
      { label: "Atribuição tradicional", text: "Anônimo. A tradição talmúdica atribui Reis a Jeremias; o relato final de {{2Rs 24:18-25:30}} é quase idêntico a {{Jr 52}}, e {{2Rs 18-20}} tem paralelo em {{Is 36-39}}." },
      { label: "Questões discutidas", text: "Como em 1Reis, a maioria dos estudiosos vê o livro como parte de uma obra maior moldada por Deuteronômio. Discute-se se o elogio sem igual a Josias ({{2Rs 23:25}}) indica uma primeira edição em seu reinado, depois atualizada no exílio. Também se discute como interpretar o final: um sinal discreto de esperança para a linhagem de Davi ou apenas o registro da situação dos exilados." }
    ],
    date: "A forma final é posterior a c. 561 a.C., data da libertação de Joaquim ({{2Rs 25:27}}). Os acontecimentos vão de c. 850 a.C. até esse ano. Datas-chave aproximadas: queda de Samaria, 722 a.C.; campanha de Senaqueribe, 701 a.C.; primeira deportação de Judá, 597 a.C.; destruição de Jerusalém, 587/586 a.C.",
    audience: "Os exilados de Judá e seus descendentes, que precisavam entender a catástrofe à luz da aliança e saber se ainda havia futuro para o povo e para a casa de Davi.",
    context: "O período é dominado pela expansão de impérios mesopotâmicos. A Assíria anexa o reino do norte, deporta parte da população e traz outros povos para Samaria ({{2Rs 17:24}}), origem de tensões posteriores com os samaritanos. Judá torna-se vassalo assírio; Senaqueribe cerca Jerusalém em 701 a.C., e seus anais e os relevos de Laquis registram a campanha do ponto de vista assírio. Depois, a Babilônia de Nabucodonosor domina a região. Achados como o túnel de Siloé (cf. {{2Rs 20:20}}) e tabletes babilônicos que mencionam rações para o rei Joaquim dialogam com o relato.",
    genre: "Historiografia teológica, como 1Reis: fórmulas de reinado, resumos de arquivo e avaliações morais, intercalados com ciclos de narrativas proféticas (especialmente de Eliseu) e com um longo comentário teológico sobre a queda de Israel ({{2Rs 17:7-23}}).",
    purpose: "Explicar o exílio como consequência da infidelidade de Israel e de Judá, e não como fracasso de Deus; mostrar que Deus advertiu por meio dos profetas; apresentar reformas sinceras como possíveis, ainda que insuficientes para reverter o curso; e manter aberta, de forma discreta, a esperança ligada à descendência de Davi.",
    themes: ["pecado","promessa"],
    themesText: "A palavra profética que se cumpre e julga. O poder de Deus em favor dos pequenos nos milagres de Eliseu (a viúva, a sunamita, o filho morto, o estrangeiro Naamã). A idolatria e a injustiça como causas do exílio ({{2Rs 17:7-18}}). A redescoberta do livro da Lei e a renovação da aliança sob Josias ({{2Rs 22-23}}), texto muitas vezes associado a Deuteronômio. A paciência de Deus “por amor de Davi” ({{2Rs 8:19}}; {{2Rs 19:34}}). A oração confiante de Ezequias diante da ameaça assíria ({{2Rs 19:14-19}}).",
    people: "Elias e Eliseu; Geazi; a sunamita; Naamã, o arameu; Ben-Hadade e Hazael; Jeú; Atalia; o sacerdote Joiada e o rei Joás; Jeroboão II; Oseias, último rei de Israel; Tiglate-Pileser, Salmanasar e Senaqueribe, da Assíria; Acaz; Ezequias e o profeta Isaías; Manassés; Josias, o sacerdote Hilquias e a profetisa Hulda; o faraó Neco; Nabucodonosor; Jeoaquim, Joaquim e Zedequias; Gedalias; Evil-Merodaque.",
    places: "O rio Jordão e Jericó; Betel; Sunem; Dotã; Damasco; Samaria; Jezreel; Laquis; Jerusalém e o templo; o túnel e o tanque de Siloé; Nínive; Megido; Ribla; Babilônia.",
    structure: [
      { range: "1:1–8:29", title: "De Elias a Eliseu: profetas diante de reis", ref: "2Rs 1:1-8:29" },
      { range: "9:1–17:41", title: "De Jeú à queda de Samaria", ref: "2Rs 9:1-17:41" },
      { range: "18:1–20:21", title: "Ezequias e a libertação de Jerusalém", ref: "2Rs 18:1-20:21" },
      { range: "21:1–23:30", title: "Manassés e a reforma de Josias", ref: "2Rs 21:1-23:30" },
      { range: "23:31–25:30", title: "Os últimos reis de Judá, a queda de Jerusalém e o exílio", ref: "2Rs 23:31-25:30" }
    ],
    structureNote: "O capítulo 17 funciona como divisor: depois da queda de Samaria, a narrativa acompanha apenas Judá, cujo destino segue caminho parecido apesar das reformas.",
    keyVerses: [
      { ref: "2Rs 5:15", why: "Naamã, curado, reconhece que não há Deus em toda a terra senão o Deus de Israel." },
      { ref: "2Rs 6:16-17", why: "Eliseu ora para que seu servo veja que os que estão com eles são mais numerosos que os inimigos." },
      { ref: "2Rs 17:13-14", why: "Resume a história: Deus advertiu por meio dos profetas, mas o povo endureceu a cerviz." },
      { ref: "2Rs 23:25", why: "Josias é descrito como o rei que se voltou ao Senhor de todo o coração, segundo a Lei de Moisés." },
      { ref: "2Rs 25:27-30", why: "O final registra a libertação de Joaquim; muitos leem aqui um sinal de que a linhagem de Davi continua." }
    ],
    contribution: "2Reis fecha a narrativa que começa em Josué e explica o maior trauma do Antigo Testamento: a perda da terra, do rei e do templo. Ao fazê-lo, prepara o terreno para os profetas do exílio, para a volta narrada em Esdras e Neemias e para a esperança de um novo rei davídico. Elias e Eliseu tornam-se referência para a figura de João Batista e para o ministério de Jesus.",
    connections: [
      { ref: "Lc 4:27", text: "Jesus lembra que, entre muitos leprosos de Israel, Eliseu purificou apenas o estrangeiro Naamã." },
      { ref: "Lc 1:17", text: "João Batista vem no espírito e no poder de Elias, imagem ligada à transmissão do espírito de Elias a Eliseu ({{2Rs 2:9-15}})." },
      { ref: "Lc 7:11-17", text: "Muitos intérpretes notam o paralelo entre a ressurreição do filho da viúva de Naim e o filho da sunamita ({{2Rs 4:32-37}})." },
      { ref: "Mt 1:11-12", text: "A genealogia de Jesus marca a deportação para a Babilônia como uma das grandes divisões da história de Israel." },
      { ref: "Is 36-39", text: "Paralelo quase literal com {{2Rs 18-20}}: a crise assíria e a doença de Ezequias." }
    ],
    lessons: "2Reis mostra que a paciência de Deus é grande, mas não deve ser confundida com indiferença. Reformas exteriores não bastam quando o coração não muda; ao mesmo tempo, a resposta de uma única pessoa, como Josias ou a sunamita, faz diferença. O livro convida a ler as crises com honestidade, reconhecendo responsabilidades, sem perder a esperança de que Deus continua fiel às suas promessas.",
    sources: ["dillard","bright","fee","nvi"]
  },

  "1cronicas": {
    summary: "1Crônicas recomeça a história de Israel desde Adão, em nove capítulos de genealogias que situam as tribos, com destaque para Judá, a casa de Davi e Levi, e chegam aos que voltaram do exílio. Depois de breve relato da morte de Saul, o livro concentra-se em Davi: seu reconhecimento por todo Israel, a conquista de Jerusalém, o traslado da arca com música e louvor, a promessa divina e as vitórias militares. A última parte mostra Davi preparando a construção do templo: escolhe o local, reúne materiais, organiza levitas, sacerdotes, músicos e porteiros e entrega o reino e o projeto a Salomão.",
    keyword: "Identidade",
    message: "O povo que voltou do exílio continua sendo o Israel de Deus, ligado às promessas feitas a Davi e chamado a ter no culto ao Senhor o centro de sua vida.",
    name: "O título hebraico é *Divrei ha-Yamim*, “os acontecimentos dos dias” (algo como “anais”). A Septuaginta chamou o livro de *Paraleipomena*, “coisas omitidas”, por entendê-lo como complemento de Samuel e Reis. O nome “Crônicas” remonta a Jerônimo, que sugeriu chamá-lo de crônica de toda a história sagrada. Na Bíblia hebraica, 1 e 2Crônicas formam um único livro.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro é anônimo. Uma tradição registrada no Talmude atribui a Esdras a autoria de Crônicas (ao menos das genealogias). Por isso, e pela coincidência entre o fim de 2Crônicas e o início de Esdras ({{2Cr 36:22-23}}; {{Ed 1:1-3}}), muitos falam de um mesmo “Cronista”." },
      { label: "Questões discutidas", text: "No séc. XX, estudiosos como S. Japhet e H. G. M. Williamson argumentaram que Crônicas e Esdras-Neemias têm autores distintos, pelas diferenças de vocabulário e de ênfase; outros mantêm a autoria comum ou uma mesma escola. O livro cita fontes, como os registros de Samuel, Natã e Gade ({{1Cr 29:29}}), e usa amplamente Samuel e Reis, numa forma de texto às vezes mais próxima da que aparece em Qumran e na Septuaginta." }
    ],
    date: "Período persa ou início do helenístico. As genealogias de {{1Cr 3:17-24}} se estendem por várias gerações depois de Zorobabel, o que leva a maioria a datar o livro entre c. 450 e 300 a.C.; há propostas mais antigas (fim do séc. VI a.C.) e mais recentes. Os fatos narrados em 1Crônicas vão de Adão à morte de Davi (c. 970 a.C.).",
    audience: "A pequena comunidade de Judá restaurada em torno de Jerusalém, sob domínio persa, sem rei próprio e com um templo modesto. O livro lhe responde à pergunta: ainda somos o povo de Deus e herdeiros de suas promessas?",
    context: "Depois do decreto de Ciro (538 a.C.), parte dos exilados voltou a Judá, então uma pequena província persa. O templo foi reconstruído, mas não havia rei davídico, e a vida comunitária se organizava em torno dos sacerdotes, dos levitas e da Lei. Nesse cenário, recontar a história de Davi como fundador do culto do templo dava sentido e direção à comunidade. Crônicas omite muito do que está em Samuel (como o adultério com Bate-Seba e a revolta de Absalão) e acrescenta material próprio, sobretudo sobre levitas e música.",
    genre: "História teológica reescrita a partir de fontes anteriores, com genealogias, listas administrativas e de culto, discursos e orações. Inclui um salmo composto de trechos de {{Sl 105}}, {{Sl 96}} e {{Sl 106}} ({{1Cr 16:8-36}}). É uma releitura seletiva, não uma repetição de Samuel–Reis.",
    purpose: "Afirmar a continuidade entre o Israel de antes do exílio e a comunidade restaurada; apresentar Davi como modelo de rei que organiza o povo para adorar; legitimar o templo, o sacerdócio e o serviço levítico; e alimentar a esperança ligada à promessa davídica.",
    themes: ["promessa"],
    themesText: "Todo Israel: as genealogias incluem todas as tribos, e o reconhecimento de Davi é unânime ({{1Cr 11:1-3}}; {{1Cr 12:38}}). A {{t:promessa|promessa}} dinástica, formulada aqui com ênfase no reino de Deus: Deus porá o descendente de Davi “em minha casa e em meu reino” ({{1Cr 17:14}}). O culto como centro da vida nacional, com alegria, música e organização. Buscar o Senhor de coração íntegro ({{1Cr 28:9}}). Generosidade nas ofertas, reconhecendo que tudo vem de Deus ({{1Cr 29:14}}). A soberania de Deus sobre os reinos ({{1Cr 29:11-12}}).",
    people: "Adão e os patriarcas nas genealogias; Jabez ({{1Cr 4:9-10}}); Saul; Davi; Joabe e os valentes de Davi; Uzá; Obede-Edom; os levitas e músicos Asafe, Hemã e Jedutum; o profeta Natã; o profeta Gade; Araúna (aqui chamado Ornã); Salomão.",
    places: "As terras das tribos de Israel; Hebrom; Jerusalém (a fortaleza de Sião); Quiriate-Jearim; a casa de Obede-Edom; a eira de Ornã, no monte onde seria o templo; Gibeom, onde ficava o tabernáculo.",
    structure: [
      { range: "1:1–9:44", title: "Genealogias: de Adão aos que voltaram do exílio", ref: "1Cr 1:1-9:44" },
      { range: "10:1–12:40", title: "Fim de Saul e Davi aclamado por todo Israel", ref: "1Cr 10:1-12:40" },
      { range: "13:1–16:43", title: "A arca levada a Jerusalém e o louvor organizado", ref: "1Cr 13:1-16:43" },
      { range: "17:1–21:30", title: "A promessa de Deus, as vitórias e a escolha do local do templo", ref: "1Cr 17:1-21:30" },
      { range: "22:1–29:30", title: "Davi prepara o templo e transmite o reino a Salomão", ref: "1Cr 22:1-29:30" }
    ],
    structureNote: "As genealogias não são uma introdução dispensável: estabelecem a identidade e a continuidade do povo. A narrativa sobre Davi converge para o templo, que ele não constrói, mas prepara em detalhe.",
    keyVerses: [
      { ref: "1Cr 17:11-14", why: "Versão de Crônicas da promessa a Davi, que destaca o reino e a casa de Deus." },
      { ref: "1Cr 22:9-10", why: "Salomão é apresentado como homem de paz e descanso, escolhido para construir o templo." },
      { ref: "1Cr 28:9", why: "Davi exorta Salomão a servir a Deus de coração íntegro, pois o Senhor sonda os corações." },
      { ref: "1Cr 29:11", why: "A oração de Davi atribui a Deus a grandeza, o poder e o reino." },
      { ref: "1Cr 29:14", why: "Davi reconhece que tudo vem de Deus e que o povo apenas devolve o que dele recebeu." }
    ],
    contribution: "1Crônicas oferece uma segunda leitura da história de Israel, feita depois do exílio, e mostra que a Bíblia pode recontar o passado com perguntas novas. Coloca o culto e a identidade do povo no centro e mantém viva a esperança no rei davídico, cuja realeza se confunde com o próprio reino de Deus — perspectiva que prepara a pregação do Reino no Novo Testamento.",
    connections: [
      { ref: "Mt 1:1-17", text: "Como 1Crônicas, Mateus abre com uma genealogia que dá identidade ao povo e destaca Abraão e Davi." },
      { ref: "Lc 3:23-38", text: "A genealogia de Lucas, como a de {{1Cr 1}}, chega até Adão, situando a história de Israel na história humana." },
      { ref: "2Sm 24:1", text: "Comparar com {{1Cr 21:1}}: o mesmo recenseamento é atribuído à ira do Senhor em Samuel e à incitação de Satanás em Crônicas, uma diferença muito discutida." },
      { ref: "Ap 5:12-13", text: "O louvor ao Cordeiro, que atribui poder, riqueza, glória e louvor, lembra a doxologia de {{1Cr 29:11-12}}." },
      { ref: "Ef 5:19-20", text: "O canto e a ação de graças na comunidade cristã dão continuidade ao culto com música organizado em {{1Cr 15-16}} e {{1Cr 25}}." }
    ],
    lessons: "1Crônicas lembra que a fé tem raízes: cada geração recebe uma história e uma identidade que não começam nela. Ensina a preparar com generosidade algo que outros concluirão, como Davi fez com o templo, e a valorizar funções pouco vistosas, como as de porteiros, músicos e administradores. Também mostra que reler o passado com honestidade e esperança pode orientar uma comunidade fragilizada.",
    sources: ["dillard","bright","fee","nvi"]
  },

  "2cronicas": {
    summary: "2Crônicas começa com o reinado de Salomão, concentrado na construção e dedicação do templo, quando a glória de Deus enche a casa. Depois da divisão do reino, acompanha apenas os reis de Judá, descendentes de Davi, mencionando o reino do norte só quando ele interfere em Judá. Cada reinado é avaliado pela atitude do rei diante de Deus: buscar o Senhor traz paz e livramento; abandoná-lo traz derrota. Destacam-se as reformas de Asa, Josafá, Ezequias e Josias e o arrependimento de Manassés. O livro termina com a destruição de Jerusalém e o decreto de Ciro que permite a volta.",
    keyword: "Buscar a Deus",
    message: "Deus responde a cada geração que se humilha, ora e o busca, e mesmo depois do juízo abre um caminho de volta para seu povo.",
    name: "É a segunda metade do livro hebraico *Divrei ha-Yamim* (“acontecimentos dos dias”), chamado na Septuaginta *Paraleipomena* (“coisas omitidas”). Na Bíblia hebraica, Crônicas costuma ser o último livro do cânon, de modo que as Escrituras judaicas terminam com o convite de Ciro para subir a Jerusalém.",
    authorship: [
      { label: "Atribuição tradicional", text: "Anônimo. Como 1Crônicas, a tradição o associa a Esdras. O livro remete a muitas fontes, como o “livro dos reis de Judá e de Israel” e registros de profetas como Semaías, Ido e Isaías ({{2Cr 12:15}}; {{2Cr 13:22}}; {{2Cr 32:32}})." },
      { label: "Questões discutidas", text: "Além do debate sobre a relação com Esdras-Neemias, discute-se a natureza do material próprio de Crônicas (como a oração e a restauração de Manassés, {{2Cr 33:10-13}}, ausentes em Reis): alguns veem fontes históricas independentes; outros, uma reelaboração teológica do Cronista. Também se discutem os números elevados de exércitos, que podem refletir convenções de contagem, problemas de transmissão ou ênfase retórica." }
    ],
    date: "Como 1Crônicas, provavelmente entre c. 450 e 300 a.C., no período persa ou no início do helenístico, com propostas alternativas. Os acontecimentos vão de c. 970 a.C. (início do reinado de Salomão) até o decreto de Ciro, em 538 a.C.",
    audience: "A comunidade judaica restaurada, que vivia ao redor do segundo templo e precisava saber como ser fiel em sua própria geração, sem repetir os erros que levaram ao exílio.",
    context: "Para leitores que já tinham Samuel e Reis, 2Crônicas reconta a história de Judá com foco no templo e na responsabilidade de cada geração. Por isso omite quase toda a história do reino do norte, que tinha santuários próprios, e dá muito espaço às reformas religiosas e às celebrações, como a Páscoa de Ezequias, aberta também aos remanescentes do norte ({{2Cr 30}}). O destaque ao templo e ao serviço levítico refletia diretamente a vida da comunidade pós-exílica.",
    genre: "História teológica, com discursos de reis e profetas, orações extensas, descrições de culto e de festas. Usa narrativa seletiva e paralela a Reis, com acréscimos e omissões que revelam sua teologia.",
    purpose: "Mostrar que o templo é o lugar onde Deus ouve a oração do povo; ensinar que cada geração responde por sua própria fidelidade, com bênção ou juízo; apresentar o arrependimento como caminho sempre aberto; e terminar a história do exílio com um recomeço, o decreto de Ciro.",
    themes: ["promessa","pecado","descanso"],
    themesText: "Buscar o Senhor e humilhar-se diante dele ({{2Cr 7:14}}; {{2Cr 15:2}}). A retribuição imediata: fidelidade traz paz e “descanso” ao redor ({{2Cr 14:6-7}}; {{2Cr 20:30}}), e infidelidade traz derrota, sem que isso apague a possibilidade de arrependimento. A presença de Deus no templo, que não o limita ({{2Cr 6:18}}). A fé em batalhas vencidas pela confiança e pelo louvor ({{2Cr 20:15-22}}). Os profetas que advertem cada rei. O exílio como {{g:sabado|sábado}} da terra ({{2Cr 36:21}}). A promessa davídica mantida até o fim.",
    people: "Salomão; Hirão de Tiro; a rainha de Sabá; Roboão e Jeroboão; Abias; Asa e o profeta Azarias; Josafá; Jeorão; Atalia; o sacerdote Joiada e Joás; o profeta Zacarias, filho de Joiada; Uzias; Acaz; Ezequias; Senaqueribe; Manassés; Josias e a profetisa Hulda; o faraó Neco; Zedequias; Nabucodonosor; Ciro.",
    places: "Jerusalém e o templo, no monte Moriá ({{2Cr 3:1}}); Gibeom; Tiro; Sabá; o deserto de Tecoa e o vale de Beraca, na vitória de Josafá; Laquis; Megido; Babilônia; Pérsia.",
    structure: [
      { range: "1:1–9:31", title: "Salomão: sabedoria, templo e glória", ref: "2Cr 1:1-9:31" },
      { range: "10:1–20:37", title: "A divisão e os reis de Judá de Roboão a Josafá", ref: "2Cr 10:1-20:37" },
      { range: "21:1–28:27", title: "De Jeorão a Acaz: alternância entre fidelidade e abandono", ref: "2Cr 21:1-28:27" },
      { range: "29:1–35:27", title: "Ezequias, Manassés e Josias: reformas e arrependimento", ref: "2Cr 29:1-35:27" },
      { range: "36:1–36:23", title: "Queda de Jerusalém, exílio e decreto de Ciro", ref: "2Cr 36:1-23" }
    ],
    structureNote: "A dedicação do templo e a resposta de Deus a Salomão ({{2Cr 6-7}}) funcionam como chave de leitura: os reinados seguintes ilustram, positiva ou negativamente, o que acontece quando o povo busca ou abandona o Senhor.",
    keyVerses: [
      { ref: "2Cr 6:18", why: "Salomão pergunta se Deus de fato habitaria na terra, já que nem os céus o contêm." },
      { ref: "2Cr 7:14", why: "Deus promete ouvir, perdoar e restaurar se o povo se humilhar, orar, buscá-lo e se converter." },
      { ref: "2Cr 16:9", why: "Os olhos do Senhor percorrem a terra para fortalecer os que lhe são inteiramente dedicados." },
      { ref: "2Cr 33:12-13", why: "Manassés, o pior dos reis, se humilha na aflição e é restaurado; exemplo extremo da graça." },
      { ref: "2Cr 36:22-23", why: "O livro termina com o decreto de Ciro, abrindo o caminho de volta para Jerusalém." }
    ],
    contribution: "2Crônicas mostra que o juízo não é a última palavra de Deus: a história que termina em ruína termina também com convite ao retorno. Sua insistência na oração, no arrependimento e na presença de Deus junto ao povo prepara a esperança de uma presença plena, que o Novo Testamento vê realizada em Cristo e na comunidade que o adora.",
    connections: [
      { ref: "Mt 23:35", text: "Jesus menciona o sangue derramado de Abel a Zacarias; muitos o identificam com o profeta morto no pátio do templo em {{2Cr 24:20-22}}, embora o nome do pai em Mateus traga uma dificuldade discutida." },
      { ref: "Ed 1:1-3", text: "Esdras começa com o mesmo decreto de Ciro que encerra 2Crônicas, ligando as duas obras." },
      { ref: "Jo 2:19-21", text: "Jesus fala do santuário de seu corpo, apresentando-se como o lugar definitivo da presença de Deus." },
      { ref: "At 7:47-50", text: "Estêvão lembra que Salomão construiu a casa, mas o Altíssimo não habita em casas feitas por mãos humanas, como já reconhecia {{2Cr 6:18}}." },
      { ref: "Jo 4:21-24", text: "Jesus anuncia um culto em espírito e em verdade, não preso a um lugar." }
    ],
    lessons: "2Crônicas ensina que nenhuma geração está condenada a repetir os erros da anterior, e nenhuma pode viver da fidelidade dos pais. Mostra o valor da oração comunitária em momentos de crise, o perigo do orgulho depois do sucesso (como em Uzias, {{2Cr 26:16}}) e a possibilidade real de recomeço mesmo para quem foi longe demais, como Manassés.",
    sources: ["dillard","bright","fee","nvi"]
  },

  esdras: {
    summary: "Esdras narra duas etapas da volta do exílio babilônico. Na primeira (caps. 1–6), após o decreto de Ciro, um grupo de judeus liderado por Sesbazar, Zorobabel e Jesua retorna a Jerusalém, reconstrói o altar e lança os alicerces do templo; diante da oposição de povos vizinhos, a obra é interrompida e, animada pelos profetas Ageu e Zacarias, concluída no reinado de Dario. Na segunda (caps. 7–10), décadas depois, o escriba e sacerdote Esdras chega com outro grupo para ensinar a Lei e enfrenta a questão dos casamentos com mulheres de povos vizinhos, conduzindo o povo a uma confissão e a um compromisso de mudança.",
    keyword: "Restauração",
    message: "Deus cumpre sua palavra trazendo o povo de volta, e a restauração verdadeira exige reconstruir não só o templo, mas a vida comunitária segundo a Lei.",
    name: "O livro leva o nome de Esdras (*Ezra*, forma abreviada de um nome que significa “ajuda”), embora ele só apareça a partir do cap. 7. Na Bíblia hebraica, Esdras e Neemias formavam um único livro. Na Septuaginta, Esdras-Neemias é chamado *Esdras B*; na Vulgata, Esdras e Neemias foram chamados 1 e 2Esdras. Não confundir com os livros apócrifos também chamados Esdras.",
    authorship: [
      { label: "Atribuição tradicional", text: "A tradição judaica registrada no Talmude atribui o livro a Esdras. Partes estão em primeira pessoa (as “memórias de Esdras”, {{Ed 7:27-9:15}}), e o livro incorpora documentos oficiais em aramaico, língua administrativa do Império Persa ({{Ed 4:8-6:18}}; {{Ed 7:12-26}})." },
      { label: "Questões discutidas", text: "Muitos estudiosos atribuem a forma final a um compilador que reuniu memórias, listas e cartas, às vezes identificado com o autor de Crônicas, o que hoje é bastante discutido. Debate-se a autenticidade dos documentos persas (muitos a defendem pelo estilo e pela política persa conhecida) e a ordem cronológica de Esdras e Neemias: se Esdras chegou no 7º ano de Artaxerxes I (458 a.C.), antecede Neemias; se de Artaxerxes II (398 a.C.), veio depois. A seção {{Ed 4:6-23}} trata de oposição posterior, sob Xerxes e Artaxerxes, e está organizada por tema e não por cronologia." }
    ],
    date: "Os acontecimentos vão do decreto de Ciro (538 a.C.) à reforma de Esdras (458 a.C., na posição mais comum; 398 a.C., na alternativa). O templo foi concluído por volta de 516/515 a.C. ({{Ed 6:15}}). A composição é geralmente situada no fim do séc. V ou no séc. IV a.C., com incerteza.",
    audience: "A comunidade judaica restaurada em Judá e os judeus que permaneciam na dispersão, chamados a reconhecer na volta a mão de Deus e a viver como povo santo num ambiente de pressões externas e assimilação.",
    context: "O Império Persa, que conquistou a Babilônia em 539 a.C., tinha a política de permitir que povos deportados voltassem e restaurassem seus cultos locais, como sugere o Cilindro de Ciro, embora este não mencione os judeus. Judá era uma pequena província na satrapia “Além do Rio” (a oeste do Eufrates). Os que voltaram encontraram uma terra empobrecida, habitantes que não tinham ido ao exílio e vizinhos, como os de Samaria, que viam com desconfiança a reconstrução. A questão dos casamentos mistos envolvia identidade religiosa, posse de terra e o risco de idolatria.",
    genre: "Narrativa histórica que combina memórias pessoais, listas de famílias e de objetos, documentos oficiais e orações. Alterna hebraico e aramaico.",
    purpose: "Mostrar que a volta do exílio foi obra de Deus, que moveu reis estrangeiros ({{Ed 1:1}}; {{Ed 6:22}}; {{Ed 7:27}}); legitimar o templo restaurado e a comunidade que o servia; e apresentar a Lei de Deus, ensinada e obedecida, como base da vida do povo.",
    themes: ["promessa"],
    themesText: "Cumprimento da palavra profética, especialmente a de Jeremias sobre o fim do exílio ({{Ed 1:1}}; {{Jr 29:10}}). A mão bondosa de Deus sobre seus servos, expressão repetida nas memórias de Esdras ({{Ed 7:9}}; {{Ed 8:22}}). Continuidade com o Israel antigo, vista nas listas de famílias e nos objetos do templo devolvidos. Culto e alegria misturados com choro ({{Ed 3:11-13}}). Oposição e perseverança. O ensino da Lei e a confissão comunitária de pecado ({{Ed 9:6-15}}), com o tema do “remanescente” preservado pela graça.",
    people: "Ciro, Dario e Artaxerxes, reis da Pérsia; Sesbazar; Zorobabel; o sumo sacerdote Jesua; os profetas Ageu e Zacarias; Tatenai, governador do Além do Rio; Reum e Sinsai, autores de carta contra os judeus; Esdras; Secanias, que propõe o compromisso de {{Ed 10:2-4}}.",
    places: "Babilônia; Jerusalém e o templo; as cidades de Judá; Samaria e a província do Além do Rio; Ecbatana, na Média, onde foi achado o decreto de Ciro ({{Ed 6:2}}); o canal de Aava, onde Esdras reuniu o grupo ({{Ed 8:15}}).",
    structure: [
      { range: "1:1–2:70", title: "O decreto de Ciro e a lista dos que voltaram", ref: "Ed 1:1-2:70" },
      { range: "3:1–6:22", title: "Altar, alicerces, oposição e conclusão do templo", ref: "Ed 3:1-6:22" },
      { range: "7:1–8:36", title: "A missão de Esdras e a viagem do segundo grupo", ref: "Ed 7:1-8:36" },
      { range: "9:1–10:44", title: "Casamentos mistos, oração de confissão e reforma", ref: "Ed 9:1-10:44" }
    ],
    structureNote: "Entre o cap. 6 e o cap. 7 há um intervalo de cerca de seis décadas, no qual se situam os acontecimentos de Ester. As duas metades se correspondem: um decreto real, uma volta, uma obra concluída e uma celebração ou confissão.",
    keyVerses: [
      { ref: "Ed 1:1", why: "Deus desperta o espírito de Ciro para cumprir a palavra anunciada por Jeremias." },
      { ref: "Ed 3:11-13", why: "No lançamento dos alicerces, gritos de alegria se misturam ao choro dos que lembravam o primeiro templo." },
      { ref: "Ed 6:16", why: "A dedicação do templo reconstruído é celebrada com alegria pela comunidade." },
      { ref: "Ed 7:10", why: "Esdras dedica-se a estudar a Lei, praticá-la e ensiná-la em Israel." },
      { ref: "Ed 9:8-9", why: "Na confissão, Esdras reconhece a graça que preservou um remanescente e deu um novo começo." }
    ],
    contribution: "Esdras mostra que as promessas de Deus continuam após o exílio, ainda que em escala modesta. A centralidade da Lei ensinada e praticada ajuda a explicar a formação do judaísmo do segundo templo, o ambiente em que Jesus viveu, e a importância das Escrituras na vida da comunidade de fé.",
    connections: [
      { ref: "Jr 29:10", text: "A promessa de volta após setenta anos, que Esdras apresenta como cumprida no decreto de Ciro." },
      { ref: "Ag 1:1-11", text: "Ageu, mencionado em {{Ed 5:1}}, desafia o povo a retomar a reconstrução do templo." },
      { ref: "Mt 1:12-13", text: "Zorobabel aparece na genealogia de Jesus, ligando a restauração à linhagem davídica." },
      { ref: "Jo 2:20", text: "O templo de que se fala no tempo de Jesus é o segundo templo, iniciado em Esdras e depois ampliado por Herodes." },
      { ref: "1Pe 2:4-5", text: "Os cristãos são descritos como pedras vivas edificadas como casa espiritual, nova imagem da reconstrução." }
    ],
    lessons: "Esdras ensina que recomeços costumam ser modestos e misturados com perdas, e que vale a pena perseverar quando a obra é interrompida. Mostra a liderança de quem primeiro estuda e pratica a palavra antes de ensiná-la, e o valor da confissão coletiva. As medidas sobre casamentos mistos pertencem a um contexto específico de preservação da fé de Israel e devem ser lidas à luz do restante da Bíblia, que também acolhe estrangeiros que se unem ao povo de Deus, como Rute.",
    sources: ["dillard","bright","nvi"]
  },

  neemias: {
    summary: "Neemias, judeu que servia como copeiro do rei persa Artaxerxes em Susã, recebe notícias da situação precária de Jerusalém, ora e obtém permissão para reconstruir os muros da cidade. Organiza o trabalho por famílias e grupos, enfrenta zombaria, ameaças e intrigas de líderes vizinhos e também injustiças internas contra os pobres; o muro é concluído em 52 dias. Em seguida, Esdras lê publicamente a Lei, o povo celebra a festa das Cabanas, confessa seus pecados e firma um compromisso por escrito. O livro termina com o repovoamento de Jerusalém, a dedicação dos muros e as reformas do segundo período de Neemias.",
    keyword: "Reconstrução",
    message: "Deus usa oração, trabalho conjunto e liderança íntegra para restaurar seu povo, mas a renovação precisa ser sustentada por fidelidade contínua à sua palavra.",
    name: "O livro recebe o nome de Neemias (*Nehemyah*, “o Senhor consola”), e começa com a expressão “palavras de Neemias” ({{Ne 1:1}}). Na tradição hebraica, formava um único livro com Esdras; a divisão aparece em autores cristãos a partir de Orígenes (séc. III) e chega às Bíblias hebraicas no séc. XV. Na Vulgata foi chamado 2Esdras.",
    authorship: [
      { label: "Atribuição tradicional", text: "Grande parte do livro está em primeira pessoa e é considerada as “memórias de Neemias” (especialmente caps. 1–7 e partes de 12–13). A tradição judaica atribui a Esdras-Neemias a Esdras, com a contribuição de Neemias." },
      { label: "Questões discutidas", text: "Muitos estudiosos pensam que um compilador posterior juntou as memórias de Neemias, listas (como {{Ne 7}}, paralela a {{Ed 2}}) e o relato sobre Esdras nos caps. 8–10. Discute-se o lugar desses capítulos, que reúnem Esdras e Neemias, e a cronologia relativa dos dois líderes (ver Esdras). As listas de sacerdotes em {{Ne 12:10-11}} e {{Ne 12:22}} chegam a gerações posteriores, o que sugere atualizações." }
    ],
    date: "Neemias chega a Jerusalém no 20º ano de Artaxerxes I, por volta de 445 a.C. ({{Ne 2:1}}), e volta depois do 32º ano, c. 433 a.C. ({{Ne 13:6}}). Papiros judaicos de Elefantina (Egito), do fim do séc. V a.C., mencionam os filhos de Sambalate como líderes em Samaria, o que favorece essa datação. A forma final do livro costuma ser situada no fim do séc. V ou no séc. IV a.C.",
    audience: "A comunidade de Jerusalém e Judá no período persa, enfraquecida e pressionada por vizinhos, e as gerações seguintes, chamadas a manter os compromissos assumidos na renovação da aliança.",
    context: "Cerca de setenta anos depois da conclusão do templo, Jerusalém continuava pouco habitada e sem muros, o que a deixava vulnerável e envergonhada. Neemias é nomeado governador de Judá. Seus principais opositores são Sambalate, ligado a Samaria, Tobias, de Amom, e Gesém, o árabe, que tinham interesses políticos e comerciais na região. Internamente, a carga de tributos e empréstimos levava famílias a hipotecar terras e vender filhos como servos ({{Ne 5:1-5}}). Os mesmos problemas aparecem no profeta Malaquias, provavelmente contemporâneo: dízimos negligenciados, casamentos com estrangeiros e descuido com o culto.",
    genre: "Narrativa histórica com memórias pessoais, orações (inclusive orações breves no meio da ação, como {{Ne 2:4}}), listas de construtores e de habitantes, um longo salmo de confissão ({{Ne 9:5-37}}) e um documento de compromisso.",
    purpose: "Registrar a reconstrução de Jerusalém como obra de Deus realizada por meio do povo; mostrar a importância da Lei lida, entendida e obedecida; e chamar a comunidade a manter compromissos concretos — o {{g:sabado|sábado}}, os dízimos, o cuidado do templo e a identidade do povo.",
    themes: ["trabalho","descanso","pecado"],
    themesText: "Oração que acompanha a ação ({{Ne 1:4-11}}; {{Ne 4:9}}). {{t:trabalho|Trabalho}} conjunto, em que cada família reconstrói o trecho próximo de sua casa ({{Ne 3}}), com ânimo e vigilância ({{Ne 4:6}}; {{Ne 4:17}}). Justiça social dentro do povo ({{Ne 5}}). A Lei de Moisés lida e explicada para que todos entendam ({{Ne 8:8}}), relacionada ao {{g:pentateuco|Pentateuco}}. Alegria como força ({{Ne 8:10}}). Confissão da história de infidelidade do povo e da fidelidade de Deus ({{Ne 9}}). O sábado como sinal de pertença a Deus e limite ao comércio ({{Ne 13:15-22}}).",
    people: "Neemias; Hanani, seu irmão; o rei Artaxerxes e a rainha; Sambalate, Tobias e Gesém; o sumo sacerdote Eliasibe; Esdras; os levitas que explicavam a Lei; o profeta Noadias e outros que tentaram intimidar Neemias ({{Ne 6:10-14}}).",
    places: "Susã, a cidadela persa; Jerusalém, com seus muros, portas e torres; o vale do Cedrom; o templo e suas salas; as cidades de Judá; Samaria e Amom, de onde vinham os opositores.",
    structure: [
      { range: "1:1–2:20", title: "A oração de Neemias e a missão recebida", ref: "Ne 1:1-2:20" },
      { range: "3:1–7:73", title: "A reconstrução do muro em meio à oposição", ref: "Ne 3:1-7:73" },
      { range: "8:1–10:39", title: "Leitura da Lei, confissão e compromisso", ref: "Ne 8:1-10:39" },
      { range: "11:1–12:47", title: "Repovoamento de Jerusalém e dedicação dos muros", ref: "Ne 11:1-12:47" },
      { range: "13:1–13:31", title: "As reformas do segundo período de Neemias", ref: "Ne 13:1-31" }
    ],
    structureNote: "A numeração dos versículos varia nos caps. 4 e 9–10 entre o texto hebraico e as Bíblias em português. O livro avança do muro (reconstrução física) para a aliança (renovação espiritual) e termina com a constatação de que os compromissos precisam ser renovados.",
    keyVerses: [
      { ref: "Ne 2:20", why: "Neemias responde aos opositores afirmando que o Deus dos céus fará a obra prosperar." },
      { ref: "Ne 4:14", why: "Diante das ameaças, Neemias chama o povo a lembrar-se do Senhor e a lutar por suas famílias." },
      { ref: "Ne 6:15-16", why: "O muro é concluído e até os inimigos reconhecem que a obra foi feita com a ajuda de Deus." },
      { ref: "Ne 8:8", why: "A Lei é lida e explicada, para que o povo entenda o que ouve." },
      { ref: "Ne 8:10", why: "O povo é convidado a celebrar, pois a alegria do Senhor é sua força." }
    ],
    contribution: "Neemias mostra a fé em ação no espaço público: oração, planejamento, trabalho e enfrentamento de injustiças. Junto com Esdras, encerra a narrativa histórica do Antigo Testamento e mostra uma comunidade organizada em torno da Palavra lida e explicada, prática que se prolonga na sinagoga e na igreja.",
    connections: [
      { ref: "Lc 4:16-21", text: "Jesus lê e explica as Escrituras diante da comunidade, prática que tem um antecedente marcante em {{Ne 8}}." },
      { ref: "Mc 2:27-28", text: "Jesus afirma o sentido do sábado como dom para o ser humano, tema também presente nas reformas de {{Ne 13:15-22}}." },
      { ref: "Ml 3:8-10", text: "Malaquias denuncia o descuido com os dízimos, problema que Neemias também enfrenta ({{Ne 13:10-12}})." },
      { ref: "Hb 11:10", text: "A esperança de Abraão por uma cidade cujo construtor é Deus amplia o sentido da reconstrução de Jerusalém." },
      { ref: "Ed 2", text: "A lista dos que voltaram é retomada quase igual em {{Ne 7}}, ligando as duas gerações." }
    ],
    lessons: "Neemias ensina a combinar oração e trabalho, sensibilidade espiritual e planejamento. Mostra que a oposição externa raramente é o maior perigo: injustiças internas e o abandono gradual dos compromissos também ameaçam a comunidade. Sua liderança — que recusa privilégios ({{Ne 5:14-18}}) e assume responsabilidade — continua sendo referência, assim como o ensino de que entender a Palavra leva tanto ao arrependimento quanto à alegria.",
    sources: ["dillard","bright","nvi"]
  },

  ester: {
    summary: "Ester se passa na corte persa de Susã, no reinado de Assuero. Depois que a rainha Vasti é deposta, a jovem judia Ester, criada por seu primo Mardoqueu, torna-se rainha sem revelar sua origem. Hamã, alto oficial do rei, ofendido porque Mardoqueu não se curva diante dele, obtém um decreto para exterminar todos os judeus do império. Mardoqueu convence Ester a interceder; arriscando a vida, ela se apresenta ao rei, desmascara Hamã em um banquete, e um novo decreto permite aos judeus defender-se. O livro termina com a instituição da festa de Purim.",
    keyword: "Providência",
    message: "Mesmo quando Deus não é mencionado, ele preserva seu povo, usando circunstâncias aparentemente casuais e a coragem de pessoas que assumem riscos no lugar em que estão.",
    name: "O livro leva o nome da rainha Ester, cujo nome hebraico era Hadassa, “murta” ({{Et 2:7}}). “Ester” pode vir do persa (“estrela”) ou do nome da deusa babilônica Ishtar; a origem é discutida. No judaísmo, o livro é um dos cinco rolos (*Megillot*) e é lido na festa de Purim.",
    authorship: [
      { label: "Atribuição tradicional", text: "O livro é anônimo. O Talmude atribui sua redação aos “homens da Grande Assembleia”; outros, como o historiador Josefo, o associaram a Mardoqueu, a partir de {{Et 9:20}}, que diz que Mardoqueu registrou esses acontecimentos. O autor conhecia bem os costumes da corte persa." },
      { label: "Questões discutidas", text: "Discute-se o gênero e a historicidade: há quem leia o livro como relato histórico; outros, como narrativa histórica com traços literários de novela; outros, como ficção didática. A favor do pano de fundo histórico citam-se o conhecimento da corte persa e um texto administrativo de Persépolis que menciona um oficial chamado Marduka; contra, a ausência de uma rainha Ester ou Vasti nas fontes gregas (Heródoto chama Amestris a esposa de Xerxes) e alguns números elevados. O texto grego (Septuaginta) acrescenta seis seções, com orações e menções a Deus; elas fazem parte do cânon católico e ortodoxo como deuterocanônicas, mas não do cânon judaico e protestante. O guia apresenta essas posições sem tomar partido." }
    ],
    date: "Os acontecimentos se situam no reinado de Assuero, geralmente identificado com Xerxes I (486–465 a.C.), entre seu 3º e 12º anos (c. 483–473 a.C.). A composição é posterior; muitos a situam no fim do período persa (séc. IV a.C.), outros no início do helenístico. A data é incerta.",
    audience: "Judeus da dispersão, vivendo como minoria em impérios estrangeiros, e as gerações que celebram Purim, chamadas a lembrar a libertação e a viver com solidariedade.",
    context: "Nem todos os judeus voltaram a Judá depois do decreto de Ciro; muitos permaneceram no Império Persa, que ia “da Índia até a Etiópia” ({{Et 1:1}}). O livro reflete a vida de uma minoria exposta a decisões arbitrárias de uma corte poderosa, com banquetes, decretos irrevogáveis, correios reais e intrigas palacianas. Hamã é chamado agagita ({{Et 3:1}}), o que evoca Agague, rei amalequita poupado por Saul ({{1Sm 15}}); Mardoqueu é benjamita, da família de Quis, pai de Saul ({{Et 2:5}}).",
    genre: "Narrativa com forte construção literária: banquetes que marcam as cenas, ironia, inversões de destino e suspense. Também funciona como relato fundador de uma festa, explicando a origem do nome Purim (de *pur*, “sorte”, {{Et 3:7}}; {{Et 9:24-26}}).",
    purpose: "Explicar e regular a celebração de Purim; mostrar que o povo judeu, mesmo disperso e ameaçado, não está abandonado; e encorajar a responsabilidade de quem ocupa posições de influência para agir em favor dos vulneráveis.",
    themes: [],
    themesText: "Providência oculta: Deus não é nomeado no texto hebraico (ver {{g:nomes-divinos|nomes divinos}}), mas “coincidências” convergem para a libertação, como a insônia do rei ({{Et 6:1}}). Inversão: o que Hamã planejou recai sobre ele, e o dia de destruição torna-se dia de alegria ({{Et 9:1}}). Coragem e responsabilidade de Ester ({{Et 4:14-16}}). Jejum, que pressupõe oração, embora esta não seja mencionada. Identidade judaica na dispersão. Lembrança e celebração, com partilha de alimentos e presentes aos pobres ({{Et 9:22}}).",
    people: "Assuero (Xerxes); a rainha Vasti; Ester (Hadassa); Mardoqueu; Hamã, o agagita, e sua esposa Zeres; Hegai, encarregado do harém; Bigtã e Teres, eunucos que conspiraram contra o rei; Hatá, mensageiro entre Ester e Mardoqueu; Harbona.",
    places: "Susã, uma das capitais persas, com sua cidadela e palácio; as 127 províncias do império; a porta do rei, onde Mardoqueu se sentava; os banquetes da rainha.",
    structure: [
      { range: "1:1–2:23", title: "Vasti deposta, Ester rainha e Mardoqueu salva o rei", ref: "Et 1:1-2:23" },
      { range: "3:1–5:14", title: "O decreto de Hamã e a decisão de Ester", ref: "Et 3:1-5:14" },
      { range: "6:1–7:10", title: "A noite sem sono, a honra de Mardoqueu e a queda de Hamã", ref: "Et 6:1-7:10" },
      { range: "8:1–10:3", title: "O contradecreto, a libertação e a festa de Purim", ref: "Et 8:1-10:3" }
    ],
    structureNote: "O capítulo 6 é o ponto de virada: a partir da insônia do rei, cada elemento da trama de Hamã se inverte. Banquetes abrem, articulam e encerram a narrativa.",
    keyVerses: [
      { ref: "Et 3:5-6", why: "A ofensa pessoal de Hamã se transforma em projeto de extermínio de um povo inteiro." },
      { ref: "Et 4:14", why: "Mardoqueu sugere que Ester talvez tenha chegado à posição de rainha para um momento como aquele." },
      { ref: "Et 4:16", why: "Ester pede jejum e decide ir ao rei, aceitando o risco de morrer." },
      { ref: "Et 6:1", why: "Numa noite sem sono, o rei manda ler as crônicas e descobre o serviço de Mardoqueu." },
      { ref: "Et 9:22", why: "Purim é instituído como dia de alegria, de troca de alimentos e de presentes aos pobres." }
    ],
    contribution: "Ester mostra como Deus age na história comum, sem milagres visíveis nem profetas, ensinando a reconhecer sua providência nos detalhes. Também testemunha a sobrevivência do povo judeu diante do ódio coletivo, tema que ganhou profundo significado ao longo da história. Sua posição no {{g:canon|cânon}} foi debatida em alguns círculos judaicos e cristãos antigos e, mais tarde, na Reforma, justamente por não mencionar Deus.",
    connections: [
      { ref: "1Sm 15:8-9", text: "Saul poupa Agague; o conflito entre o agagita Hamã e o benjamita Mardoqueu retoma essa antiga história." },
      { ref: "Gn 50:20", text: "Como na história de José, um plano para o mal é transformado em preservação do povo." },
      { ref: "Mc 6:22-23", text: "A promessa de Herodes de dar até metade do reino ecoa a fórmula de Assuero a Ester ({{Et 5:3}})." },
      { ref: "Rm 8:28", text: "Paulo afirma que Deus age em todas as coisas para o bem dos que o amam, ideia que Ester ilustra sem a enunciar." },
      { ref: "Mt 10:29-31", text: "Jesus ensina que nada escapa ao cuidado do Pai, nem mesmo um pardal." }
    ],
    lessons: "Ester convida o leitor a perceber a ação de Deus mesmo quando ela não é evidente, e a reconhecer que posições de influência trazem responsabilidade. Mostra que a omissão também é uma escolha, que a coragem pode exigir arriscar segurança e reputação, e que o orgulho ferido pode gerar violência desproporcional. A festa de Purim lembra que celebrar a libertação inclui cuidar dos pobres.",
    sources: ["dillard","bright","fee","nvi"]
  }
});
