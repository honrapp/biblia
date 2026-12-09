-- =====================================================================
-- Honra · teste de segurança (RLS e RBAC)
-- Como usar: cole no SQL Editor do Supabase (ou rode com psql) e execute.
-- Cria dois usuários temporários (@honra.invalid), testa acessos cruzados,
-- escalonamento de privilégio e o papel Visitante, e os remove ao final.
-- Todas as linhas do resultado devem mostrar "OK".
-- =====================================================================
create temp table if not exists r (t text, ok boolean, info text);
truncate r;
grant all on r to authenticated, anon;
insert into auth.users (instance_id, id, aud, role, email, raw_user_meta_data, raw_app_meta_data, created_at, updated_at) values
 ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-0000000000a1', 'authenticated', 'authenticated', 'teste-a@honra.invalid', '{"full_name":"Teste A","terms_accepted":true}', '{}', now(), now()),
 ('00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-0000000000b2', 'authenticated', 'authenticated', 'teste-b@honra.invalid', '{"full_name":"Teste B"}', '{}', now(), now());
do $$
declare a uuid := '00000000-0000-4000-8000-0000000000a1'; b uuid := '00000000-0000-4000-8000-0000000000b2'; n int;
begin
  insert into r select 'Cadastro público recebe papel USER', (select role::text from public.user_roles where user_id = a) = 'user', (select role::text from public.user_roles where user_id = a);
  insert into r select 'Termos aceitos gravados no cadastro', (select terms_accepted_at is not null from public.profiles where id = a), null;
  -- Usuário A
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  set local role authenticated;
  insert into public.notes (kind, ref, title, body) values ('conteudo', 'x', 'x', 'privado de A');
  insert into public.favorites (kind, ref, title) values ('conteudo', 'x', 'x');
  insert into r select 'A salva anotação e favorito próprios', (select count(*) from public.notes where user_id = a) = 1 and (select count(*) from public.favorites where user_id = a) = 1, null;
  begin insert into public.user_roles (user_id, role) values (a, 'admin'); insert into r values ('A não se promove (insert)', false, 'inseriu'); exception when others then insert into r values ('A não se promove (insert)', true, sqlerrm); end;
  update public.user_roles set role = 'superadmin' where user_id = a; get diagnostics n = row_count; insert into r values ('A não se promove (update)', n = 0, n || ' linhas');
  begin perform public.set_user_role(a, 'superadmin'); insert into r values ('A não usa set_user_role', false, 'executou'); exception when others then insert into r values ('A não usa set_user_role', true, sqlerrm); end;
  begin perform public.admin_stats(); insert into r values ('A não acessa admin_stats', false, 'executou'); exception when others then insert into r values ('A não acessa admin_stats', true, sqlerrm); end;
  begin perform public.admin_list_users(null, 10, 0); insert into r values ('A não lista usuários', false, 'executou'); exception when others then insert into r values ('A não lista usuários', true, sqlerrm); end;
  begin insert into public.contents (slug, title) values ('teste-hack', 'hack'); insert into r values ('A não cria conteúdo oficial', false, 'inseriu'); exception when others then insert into r values ('A não cria conteúdo oficial', true, sqlerrm); end;
  update public.contents set title = 'hack' where slug = 'comece-sua-leitura'; get diagnostics n = row_count; insert into r values ('A não edita conteúdo oficial', n = 0, n || ' linhas');
  begin update public.profiles set streak_current = 999 where id = a; insert into r values ('A não forja sequência', false, 'alterou'); exception when others then insert into r values ('A não forja sequência', true, sqlerrm); end;
  begin update public.profiles set is_active = false where id = a; insert into r values ('A não altera status da conta', false, 'alterou'); exception when others then insert into r values ('A não altera status da conta', true, sqlerrm); end;
  select count(*) into n from public.platform_settings where key like 'private.%'; insert into r values ('A não lê configurações privadas', n = 0, n || ' linhas');
  select count(*) into n from public.audit_log; insert into r values ('A não lê auditoria', n = 0, n || ' linhas');
  insert into r select 'A registra atividade (sequência)', (public.register_activity() ->> 'streak')::int = 1, null;
  reset role;
  -- Usuário B tenta acessar dados de A
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  set local role authenticated;
  select count(*) into n from public.notes where user_id = a; insert into r values ('B não lê anotações de A', n = 0, n || ' linhas');
  select count(*) into n from public.favorites where user_id = a; insert into r values ('B não lê favoritos de A', n = 0, n || ' linhas');
  update public.notes set body = 'hack' where user_id = a; get diagnostics n = row_count; insert into r values ('B não altera anotação de A', n = 0, n || ' linhas');
  delete from public.favorites where user_id = a; get diagnostics n = row_count; insert into r values ('B não apaga favorito de A', n = 0, n || ' linhas');
  begin insert into public.notes (user_id, kind, ref, title, body) values (a, 'conteudo', 'y', 'y', 'forjado'); insert into r values ('B não cria dado em nome de A', false, 'inseriu'); exception when others then insert into r values ('B não cria dado em nome de A', true, sqlerrm); end;
  select count(*) into n from public.profiles where id = a; insert into r values ('B não vê perfil privado de A', n = 0, n || ' linhas');
  select count(*) into n from public.notifications where user_id = a; insert into r values ('B não vê notificações de A', n = 0, n || ' linhas');
  reset role;
  -- Visitante (anon)
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  set local role anon;
  select count(*) into n from public.notes; insert into r values ('Visitante não vê anotações', n = 0, n || ' linhas');
  select count(*) into n from public.contents where status <> 'publicado'; insert into r values ('Visitante não vê rascunhos', n = 0, n || ' linhas');
  begin perform public.register_activity(); insert into r values ('Visitante não registra atividade', false, 'executou'); exception when others then insert into r values ('Visitante não registra atividade', true, sqlerrm); end;
  reset role;
end $$;
delete from auth.users where id in ('00000000-0000-4000-8000-0000000000a1', '00000000-0000-4000-8000-0000000000b2');
select t as teste, case when ok then 'OK' else 'FALHOU' end as resultado, info from r;
