-- =====================================================================
-- Honra · seeds de desenvolvimento (somente `supabase db reset` local)
-- As migrations já criam categorias, conquistas e o conteúdo inicial.
-- Usuários de teste: crie pelo app (Cadastrar) ou pelo Studio local (http://localhost:54323).
-- Para tornar um usuário local superadministrador:
--   select public.set_user_role('<uuid>', 'superadmin');  -- precisa de um superadmin; no primeiro, use:
--   update public.user_roles set role = 'superadmin' where user_id = '<uuid>';
-- =====================================================================

-- Mensagens do dia para os próximos dias
insert into public.daily_messages (day, title, verse_ref, verse_text, reflection)
select d::date,
       m.title, m.ref, m.txt, m.refl
from generate_series((now() at time zone 'America/Sao_Paulo')::date, (now() at time zone 'America/Sao_Paulo')::date + 6, interval '1 day') with ordinality as g(d, n)
join (values
  (1, 'O Bom Pastor', 'Jo 10:11', 'Eu sou o bom pastor. O bom pastor dá a sua vida pelas ovelhas.', 'Jesus não apenas guia: ele se entrega por nós. Onde você precisa do cuidado do Pastor hoje?'),
  (2, 'Luz do mundo', 'Jo 8:12', 'Eu sou a luz do mundo. Quem me segue nunca andará em trevas, mas terá a luz da vida.', 'Seguir Jesus é caminhar com luz suficiente para o próximo passo.'),
  (3, 'Descanso', 'Mt 11:28', 'Venham a mim, todos os que estão cansados e sobrecarregados, e eu darei descanso a vocês.', 'Leve a Jesus o peso que você carrega. Ele convida, não exige.'),
  (4, 'Nova criação', '2Co 5:17', 'Portanto, se alguém está em Cristo, é nova criação. As coisas antigas já passaram; eis que surgiram coisas novas!', 'Em Cristo, o passado não define quem você é.'),
  (5, 'Amor que vem primeiro', '1Jo 4:19', 'Nós amamos porque ele nos amou primeiro.', 'Todo amor que oferecemos começa no amor que recebemos.'),
  (6, 'O caminho', 'Jo 14:6', 'Respondeu Jesus: “Eu sou o caminho, a verdade e a vida. Ninguém vem ao Pai, a não ser por mim.', 'Jesus não aponta um caminho: ele é o caminho.'),
  (7, 'Força renovada', 'Is 40:31', 'mas aqueles que esperam no SENHOR renovam as suas forças. Voam bem alto como águias; correm e não ficam exaustos, andam e não se cansam.', 'Esperar em Deus é confiar enquanto ele renova.')
) as m(n, title, ref, txt, refl) on m.n = g.n
on conflict (day) do nothing;

-- Um rascunho para testar o painel administrativo
insert into public.contents (slug, title, summary, body, type, category_id, themes, author, status)
values ('rascunho-de-exemplo', 'Rascunho de exemplo', 'Conteúdo não publicado: só administradores o veem.', 'Texto em edição.', 'texto',
        (select id from public.categories where slug = 'estudos'), array['Estudo bíblico'], 'Equipe Honra', 'rascunho')
on conflict (slug) do nothing;

-- Um comunicado publicado
insert into public.announcements (title, body, link, published)
values ('Bem-vindo ao ambiente de desenvolvimento', 'Este comunicado existe apenas no banco local.', '/biblioteca', true);
