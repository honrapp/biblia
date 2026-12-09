-- =====================================================================
-- Honra · conteúdo inicial da Biblioteca (pode ser editado ou arquivado no painel administrativo)
-- =====================================================================
insert into public.categories (slug, name, description, sort) values
  ('devocionais', 'Devocionais', 'Leituras curtas para começar o dia com a Palavra.', 1),
  ('estudos', 'Estudos', 'Aprofundamento bíblico com contexto e aplicação.', 2),
  ('vida-crista', 'Vida cristã', 'Oração, hábitos e caminhada com Jesus no dia a dia.', 3),
  ('guias', 'Guias de leitura', 'Como ler a Bíblia com mais proveito.', 4)
on conflict (slug) do nothing;

insert into public.contents (slug, title, summary, body, type, category_id, themes, author, duration_minutes, status, featured) values
(
  'comece-sua-leitura',
  'Comece sua leitura: um roteiro simples para os primeiros dias',
  'Por onde começar a ler a Bíblia e como criar um ritmo que caiba na sua rotina.',
  E'Abrir a Bíblia pela primeira vez pode parecer como entrar em uma grande biblioteca sem saber onde ficam as estantes. A boa notícia é que você não precisa começar pelo começo.\n\n## Comece por Jesus\n\nO Evangelho de João foi escrito “para que vocês creiam que Jesus é o Cristo, o Filho de Deus” (Jo 20:31). Ler um capítulo por dia leva cerca de três semanas e apresenta quem Jesus é, o que ele fez e o que ele promete.\n\n## Um ritmo possível\n\n- Escolha um horário fixo, mesmo que curto.\n- Leia um capítulo com calma, sem pressa de terminar.\n- Anote uma frase que chamou sua atenção.\n- Termine com uma oração simples, em suas próprias palavras.\n\n> A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho. (Sl 119:105)\n\n## Quando perder um dia\n\nRecomece no dia seguinte. A constância se constrói com recomeços, não com perfeição.',
  'texto', (select id from public.categories where slug = 'guias'), array['Estudo bíblico', 'Criar o hábito diário', 'Conhecer Jesus'], 'Equipe Honra', 4, 'publicado', true
),
(
  'a-paz-que-jesus-oferece',
  'A paz que Jesus oferece',
  'Uma meditação em João 14:27 sobre a diferença entre a paz do mundo e a paz de Cristo.',
  E'“Deixo a paz a vocês; a minha paz dou a vocês. Não a dou como o mundo a dá. Não se perturbe o seu coração, nem tenham medo.” (Jo 14:27)\n\nJesus disse essas palavras na noite em que seria traído. Os discípulos estavam confusos e com medo, e ele não prometeu que tudo ficaria fácil. Ele prometeu a si mesmo.\n\n## Uma paz diferente\n\nA paz que o mundo oferece depende das circunstâncias: quando tudo vai bem, há paz. A paz de Jesus é presença: ele permanece conosco mesmo quando nada vai bem.\n\n## Para refletir\n\n- O que tem perturbado o seu coração nesta semana?\n- Em que área você tem buscado paz apenas nas circunstâncias?\n\n> Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus. (Fp 4:6)\n\nReserve um momento para entregar a Deus, em oração, aquilo que tira a sua paz.',
  'texto', (select id from public.categories where slug = 'devocionais'), array['Ansiedade e paz', 'Conhecer Jesus', 'Oração'], 'Equipe Honra', 3, 'publicado', true
),
(
  'como-orar-com-os-salmos',
  'Como orar com os Salmos',
  'Os Salmos ensinam a levar a Deus alegria, dor, dúvida e gratidão. Veja como usá-los na sua oração.',
  E'Os Salmos foram o livro de orações do povo de Deus e também de Jesus. Neles há louvor, lamento, pedido de perdão, confiança e gratidão. Eles nos ensinam que podemos falar com Deus com sinceridade.\n\n## Três passos simples\n\n- **Leia devagar** um salmo curto, como o 23, o 46 ou o 121.\n- **Escolha um versículo** que expresse o que você sente hoje.\n- **Ore com suas palavras** a partir desse versículo.\n\n## Exemplo com o Salmo 23\n\n“O SENHOR é o meu pastor; de nada terei falta.” Senhor, hoje sinto falta de descanso. Guia-me para as águas tranquilas e renova as minhas forças.\n\n## Quando faltar palavras\n\nOre o salmo inteiro em voz alta. As palavras de outros que caminharam com Deus podem se tornar suas.',
  'texto', (select id from public.categories where slug = 'vida-crista'), array['Oração', 'Louvor'], 'Equipe Honra', 4, 'publicado', false
),
(
  'o-filho-prodigo-e-o-pai-que-corre',
  'O filho pródigo e o pai que corre',
  'Estudo em Lucas 15: o retrato de um Deus que perdoa e acolhe quem volta para casa.',
  E'Em Lucas 15, Jesus conta três histórias sobre coisas perdidas: uma ovelha, uma moeda e um filho. Todas terminam em festa, porque Deus se alegra quando alguém volta para ele.\n\n## O filho que se afastou\n\nO filho mais novo pede a herança e a desperdiça longe de casa. Quando tudo acaba, ele cai em si (Lc 15:17) e decide voltar, esperando ser tratado como empregado.\n\n## O pai que corre\n\n“Estando ainda longe, seu pai o viu e, cheio de compaixão, correu para seu filho, e o abraçou e beijou.” (Lc 15:20). Na cultura da época, um homem respeitável não corria. O pai deixa a dignidade de lado para alcançar o filho.\n\n## O irmão que ficou\n\nO filho mais velho também estava longe, mas de outra forma: perto de casa, longe do coração do pai.\n\n## Para refletir\n\n- Com qual dos dois filhos você se identifica hoje?\n- O que significa, para você, ser recebido pelo Pai sem precisar merecer?',
  'texto', (select id from public.categories where slug = 'estudos'), array['Perdão', 'Conhecer Jesus', 'Estudo bíblico'], 'Equipe Honra', 6, 'publicado', true
),
(
  'esperanca-que-nao-decepciona',
  'Esperança que não decepciona',
  'Romanos 5:1-5 e o caminho que vai da tribulação à esperança.',
  E'“E a esperança não nos decepciona, porque Deus derramou seu amor em nossos corações, por meio do Espírito Santo que ele nos concedeu.” (Rm 5:5)\n\nPaulo escreve que até as tribulações podem produzir algo bom: perseverança, caráter aprovado e esperança. Não porque o sofrimento seja bom, mas porque Deus trabalha nele.\n\n## Esperança com fundamento\n\nA esperança cristã não é otimismo. Ela se apoia no que Deus já fez: “Fomos justificados pela fé” e “temos paz com Deus” (Rm 5:1).\n\n## Para praticar\n\n- Lembre-se de uma situação em que Deus sustentou você.\n- Agradeça por ela, mesmo que a resposta tenha sido diferente da esperada.\n- Entregue a ele o que ainda espera.',
  'texto', (select id from public.categories where slug = 'devocionais'), array['Esperança', 'Propósito'], 'Equipe Honra', 3, 'publicado', false
),
(
  'sabedoria-para-decisoes',
  'Sabedoria para decisões do dia a dia',
  'O que Tiago 1:5 e Provérbios 3:5-6 ensinam sobre decidir com Deus.',
  E'“Se algum de vocês tem falta de sabedoria, peça-a a Deus, que a todos dá livremente, de boa vontade; e lhe será concedida.” (Tg 1:5)\n\nDecidir faz parte da vida: trabalho, família, finanças, relacionamentos. A Bíblia não responde a todas as perguntas específicas, mas forma um coração sábio.\n\n## Princípios de Provérbios\n\n> Confie no SENHOR de todo o seu coração e não se apoie em seu próprio entendimento; reconheça o SENHOR em todos os seus caminhos, e ele endireitará as suas veredas. (Pv 3:5-6)\n\n## Perguntas que ajudam\n\n- Esta decisão está de acordo com o que Deus revela na Bíblia?\n- Ela expressa amor a Deus e ao próximo?\n- Pessoas maduras na fé que me conhecem confirmam esse caminho?\n- Tenho paz ao orar sobre isso?',
  'texto', (select id from public.categories where slug = 'vida-crista'), array['Sabedoria', 'Propósito', 'Família'], 'Equipe Honra', 4, 'publicado', false
)
on conflict (slug) do nothing;
