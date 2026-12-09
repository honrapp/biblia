-- =====================================================================
-- Honra · esquema inicial
-- Papéis (RBAC), perfis, biblioteca de conteúdos, área pessoal,
-- gamificação, notificações, auditoria e configurações da plataforma.
-- RLS habilitado em TODAS as tabelas, com policies explícitas por operação.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- Funções internas ficam no schema "private", que não é exposto pela Data API.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated, service_role;

-- ---------------------------------------------------------------------
-- Tipos
-- ---------------------------------------------------------------------
create type public.app_role as enum ('superadmin', 'admin', 'user');
create type public.content_type as enum ('texto', 'audio', 'video', 'imagem');
create type public.content_status as enum ('rascunho', 'publicado', 'arquivado');
create type public.item_kind as enum ('conteudo', 'capitulo', 'versiculo', 'guia');
create type public.notification_kind as enum (
  'conteudo_do_dia', 'lembrete_leitura', 'novo_conteudo', 'conquista', 'amizade', 'comunidade', 'comunicado'
);
create type public.prayer_status as enum ('ativa', 'respondida');

-- ---------------------------------------------------------------------
-- Utilidades
-- ---------------------------------------------------------------------
create or replace function private.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- Dia de atividade no fuso de Brasília
create or replace function private.today_br()
returns date language sql stable set search_path = '' as $$
  select (now() at time zone 'America/Sao_Paulo')::date
$$;

-- ---------------------------------------------------------------------
-- Papéis
-- ---------------------------------------------------------------------
create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role public.app_role not null default 'user',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);
alter table public.user_roles enable row level security;

create or replace function private.role_of(uid uuid)
returns public.app_role language sql stable security definer set search_path = '' as $$
  select coalesce((select r.role from public.user_roles r where r.user_id = uid), 'user'::public.app_role)
$$;

create or replace function private.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null
     and exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role in ('admin', 'superadmin'))
$$;

create or replace function private.is_superadmin()
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null
     and exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'superadmin')
$$;

revoke all on function private.role_of(uuid) from public;
grant execute on function private.is_admin() to anon, authenticated;
grant execute on function private.is_superadmin() to anon, authenticated;

create policy "papel: o próprio usuário lê o seu" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));
create policy "papel: administradores leem todos" on public.user_roles
  for select to authenticated using ((select private.is_admin()));
-- Sem policies de insert/update/delete: papéis só mudam pelas funções abaixo (security definer).

-- ---------------------------------------------------------------------
-- Configurações da plataforma (superadministrador)
-- ---------------------------------------------------------------------
create table public.platform_settings (
  key text primary key check (key ~ '^[a-z0-9_.]{2,64}$'),
  value jsonb not null default 'null'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);
alter table public.platform_settings enable row level security;

create policy "configurações públicas: leitura" on public.platform_settings
  for select to anon, authenticated using (key not like 'private.%');
create policy "configurações: superadmin lê todas" on public.platform_settings
  for select to authenticated using ((select private.is_superadmin()));
create policy "configurações: superadmin insere" on public.platform_settings
  for insert to authenticated with check ((select private.is_superadmin()));
create policy "configurações: superadmin altera" on public.platform_settings
  for update to authenticated using ((select private.is_superadmin())) with check ((select private.is_superadmin()));
create policy "configurações: superadmin remove" on public.platform_settings
  for delete to authenticated using ((select private.is_superadmin()));

insert into public.platform_settings (key, value) values
  ('allow_signups', 'true'::jsonb),
  ('maintenance_message', '""'::jsonb);

-- ---------------------------------------------------------------------
-- Auditoria
-- ---------------------------------------------------------------------
create table public.audit_log (
  id bigint generated always as identity primary key,
  actor uuid references auth.users (id) on delete set null,
  action text not null check (char_length(action) <= 80),
  target text check (char_length(target) <= 200),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.audit_log enable row level security;
create index audit_log_created_idx on public.audit_log (created_at desc);

create policy "auditoria: administradores leem" on public.audit_log
  for select to authenticated using ((select private.is_admin()));
-- Escrita só pelas funções internas.

create or replace function private.audit(p_action text, p_target text, p_details jsonb default '{}'::jsonb)
returns void language sql security definer set search_path = '' as $$
  insert into public.audit_log (actor, action, target, details) values (auth.uid(), p_action, p_target, coalesce(p_details, '{}'::jsonb));
$$;
revoke all on function private.audit(text, text, jsonb) from public;

-- ---------------------------------------------------------------------
-- Perfis
-- ---------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  avatar_url text check (avatar_url is null or char_length(avatar_url) <= 500),
  bio text not null default '' check (char_length(bio) <= 500),
  interests text[] not null default '{}' check (cardinality(interests) <= 20),
  goals text[] not null default '{}' check (cardinality(goals) <= 10),
  onboarded boolean not null default false,
  profile_public boolean not null default false,
  terms_accepted_at timestamptz,
  is_active boolean not null default true,
  streak_current integer not null default 0,
  streak_best integer not null default 0,
  last_active_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create trigger profiles_updated_at before update on public.profiles
  for each row execute function private.set_updated_at();

create policy "perfil: o próprio usuário lê" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "perfil: perfis públicos são visíveis a usuários autenticados" on public.profiles
  for select to authenticated using (profile_public and is_active);
create policy "perfil: administradores leem todos" on public.profiles
  for select to authenticated using ((select private.is_admin()));
create policy "perfil: o próprio usuário altera" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "perfil: administradores alteram" on public.profiles
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
-- Inserção apenas pelo gatilho de cadastro; exclusão em cascata ao excluir a conta.

-- Colunas protegidas: sequência, status e data de criação não podem ser alteradas pelo usuário.
create or replace function private.profiles_guard()
returns trigger language plpgsql set search_path = '' as $$
begin
  if coalesce(current_setting('honra.internal', true), '') = '1' then
    return new;
  end if;
  if new.id is distinct from old.id or new.created_at is distinct from old.created_at
     or new.streak_current is distinct from old.streak_current or new.streak_best is distinct from old.streak_best
     or new.last_active_date is distinct from old.last_active_date then
    raise exception 'Campo protegido' using errcode = '42501';
  end if;
  if new.is_active is distinct from old.is_active and not private.is_admin() then
    raise exception 'Somente administradores alteram o status da conta' using errcode = '42501';
  end if;
  if new.terms_accepted_at is distinct from old.terms_accepted_at and old.terms_accepted_at is not null then
    raise exception 'Campo protegido' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger profiles_guard before update on public.profiles
  for each row execute function private.profiles_guard();

-- ---------------------------------------------------------------------
-- Preferências de notificação
-- ---------------------------------------------------------------------
create table public.notification_prefs (
  user_id uuid primary key references auth.users (id) on delete cascade,
  conteudo_do_dia boolean not null default true,
  lembrete_leitura boolean not null default true,
  novo_conteudo boolean not null default true,
  conquista boolean not null default true,
  amizade boolean not null default true,
  comunidade boolean not null default true,
  comunicado boolean not null default true,
  reminder_time time not null default '07:00',
  updated_at timestamptz not null default now()
);
alter table public.notification_prefs enable row level security;
create trigger notification_prefs_updated_at before update on public.notification_prefs
  for each row execute function private.set_updated_at();

create policy "preferências: o próprio usuário lê" on public.notification_prefs
  for select to authenticated using (user_id = (select auth.uid()));
create policy "preferências: o próprio usuário cria" on public.notification_prefs
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "preferências: o próprio usuário altera" on public.notification_prefs
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------
-- Notificações
-- ---------------------------------------------------------------------
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind public.notification_kind not null,
  title text not null check (char_length(title) <= 160),
  body text not null default '' check (char_length(body) <= 1000),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  read_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.notifications enable row level security;
create index notifications_user_idx on public.notifications (user_id, created_at desc);

create policy "notificações: o próprio usuário lê" on public.notifications
  for select to authenticated using (user_id = (select auth.uid()));
create policy "notificações: o próprio usuário marca como lida" on public.notifications
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "notificações: o próprio usuário remove" on public.notifications
  for delete to authenticated using (user_id = (select auth.uid()));
-- Criação somente pelas funções internas (respeitando as preferências).

-- Só o campo read_at pode ser alterado pelo usuário
create or replace function private.notifications_guard()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.user_id is distinct from old.user_id or new.kind is distinct from old.kind or new.title is distinct from old.title
     or new.body is distinct from old.body or new.link is distinct from old.link or new.created_at is distinct from old.created_at then
    raise exception 'Somente o status de leitura pode ser alterado' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger notifications_guard before update on public.notifications
  for each row execute function private.notifications_guard();

create or replace function private.notify(p_user uuid, p_kind public.notification_kind, p_title text, p_body text, p_link text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  allowed boolean;
begin
  execute format('select coalesce((select %I from public.notification_prefs where user_id = $1), true)', p_kind::text)
    into allowed using p_user;
  if allowed then
    insert into public.notifications (user_id, kind, title, body, link)
    values (p_user, p_kind, left(p_title, 160), left(coalesce(p_body, ''), 1000), p_link);
  end if;
end $$;
revoke all on function private.notify(uuid, public.notification_kind, text, text, text) from public;

-- ---------------------------------------------------------------------
-- Cadastro: todo novo usuário recebe a role USER (nunca a partir do frontend)
-- ---------------------------------------------------------------------
create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  signups jsonb;
  bootstrap text;
  new_role public.app_role := 'user';
begin
  select value into signups from public.platform_settings where key = 'allow_signups';
  if signups = 'false'::jsonb then
    raise exception 'Novos cadastros estão temporariamente fechados.' using errcode = 'P0001';
  end if;

  -- Primeiro superadministrador: e-mail definido somente no banco (configuração privada), nunca pelo cliente.
  select value #>> '{}' into bootstrap from public.platform_settings where key = 'private.bootstrap_superadmin_email';
  if bootstrap is not null and lower(new.email) = lower(bootstrap)
     and not exists (select 1 from public.user_roles where role = 'superadmin') then
    new_role := 'superadmin';
  end if;

  insert into public.profiles (id, full_name, avatar_url, terms_accepted_at)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), nullif(trim(new.raw_user_meta_data ->> 'name'), ''), ''), 120),
    nullif(left(coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture', ''), 500), ''),
    case when coalesce((new.raw_user_meta_data ->> 'terms_accepted')::boolean, false) then now() end
  );
  insert into public.user_roles (user_id, role) values (new.id, new_role);
  insert into public.notification_prefs (user_id) values (new.id);
  insert into public.notifications (user_id, kind, title, body, link)
  values (new.id, 'comunicado', 'Boas-vindas à Honra', 'Que bom ter você aqui. Comece pelo seu início personalizado e escolha seus interesses.', '/inicio');
  return new;
end $$;
revoke all on function private.handle_new_user() from public;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

-- ---------------------------------------------------------------------
-- Biblioteca de conteúdos (gerenciada por administradores)
-- ---------------------------------------------------------------------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  name text not null check (char_length(name) between 2 and 80),
  description text not null default '' check (char_length(description) <= 300),
  sort integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.categories enable row level security;
create policy "categorias: leitura pública" on public.categories for select to anon, authenticated using (true);
create policy "categorias: administradores inserem" on public.categories for insert to authenticated with check ((select private.is_admin()));
create policy "categorias: administradores alteram" on public.categories for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "categorias: administradores removem" on public.categories for delete to authenticated using ((select private.is_admin()));

create table public.contents (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,120}$'),
  title text not null check (char_length(title) between 2 and 160),
  summary text not null default '' check (char_length(summary) <= 400),
  body text not null default '' check (char_length(body) <= 100000),
  type public.content_type not null default 'texto',
  category_id uuid references public.categories (id) on delete set null,
  themes text[] not null default '{}' check (cardinality(themes) <= 12),
  author text not null default '' check (char_length(author) <= 120),
  cover_url text check (cover_url is null or char_length(cover_url) <= 500),
  media_url text check (media_url is null or char_length(media_url) <= 500),
  duration_minutes integer check (duration_minutes is null or duration_minutes between 0 and 600),
  status public.content_status not null default 'rascunho',
  featured boolean not null default false,
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  fts tsvector generated always as (
    setweight(to_tsvector('portuguese', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('portuguese', coalesce(summary, '')), 'B') ||
    setweight(to_tsvector('portuguese', coalesce(author, '')), 'C') ||
    setweight(to_tsvector('portuguese', coalesce(body, '')), 'D')
  ) stored
);
alter table public.contents enable row level security;
create index contents_fts_idx on public.contents using gin (fts);
create index contents_themes_idx on public.contents using gin (themes);
create index contents_published_idx on public.contents (status, published_at desc);
create index contents_category_idx on public.contents (category_id);
create trigger contents_updated_at before update on public.contents
  for each row execute function private.set_updated_at();

create policy "conteúdos: publicados são públicos" on public.contents
  for select to anon, authenticated using (status = 'publicado');
create policy "conteúdos: administradores leem todos" on public.contents
  for select to authenticated using ((select private.is_admin()));
create policy "conteúdos: administradores inserem" on public.contents
  for insert to authenticated with check ((select private.is_admin()));
create policy "conteúdos: administradores alteram" on public.contents
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "conteúdos: administradores removem" on public.contents
  for delete to authenticated using ((select private.is_admin()));

-- Ao publicar: data de publicação, auditoria e aviso de novo conteúdo
create or replace function private.contents_publish()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  u record;
begin
  if new.status = 'publicado' and new.published_at is null then
    new.published_at := now();
  end if;
  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, auth.uid());
  end if;
  return new;
end $$;
revoke all on function private.contents_publish() from public;
create trigger contents_publish before insert or update on public.contents
  for each row execute function private.contents_publish();

create or replace function private.contents_after()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  u record;
begin
  perform private.audit(lower(tg_op) || ':conteudo', coalesce(new.slug, old.slug), jsonb_build_object('status', coalesce(new.status, old.status)));
  if tg_op <> 'DELETE' and new.status = 'publicado' and (tg_op = 'INSERT' or old.status is distinct from 'publicado') then
    for u in select p.id from public.profiles p where p.is_active loop
      perform private.notify(u.id, 'novo_conteudo', 'Novo conteúdo: ' || new.title, new.summary, '/biblioteca/' || new.slug);
    end loop;
  end if;
  return null;
end $$;
revoke all on function private.contents_after() from public;
create trigger contents_after after insert or update or delete on public.contents
  for each row execute function private.contents_after();

-- Conteúdo do dia (mensagem diária)
create table public.daily_messages (
  id uuid primary key default gen_random_uuid(),
  day date not null unique,
  title text not null check (char_length(title) between 2 and 160),
  verse_ref text not null default '' check (char_length(verse_ref) <= 60),
  verse_text text not null default '' check (char_length(verse_text) <= 1200),
  reflection text not null default '' check (char_length(reflection) <= 4000),
  content_id uuid references public.contents (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.daily_messages enable row level security;
create policy "mensagem do dia: leitura pública até hoje" on public.daily_messages
  for select to anon, authenticated using (day <= private.today_br());
create policy "mensagem do dia: administradores leem todas" on public.daily_messages
  for select to authenticated using ((select private.is_admin()));
create policy "mensagem do dia: administradores inserem" on public.daily_messages
  for insert to authenticated with check ((select private.is_admin()));
create policy "mensagem do dia: administradores alteram" on public.daily_messages
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "mensagem do dia: administradores removem" on public.daily_messages
  for delete to authenticated using ((select private.is_admin()));
grant execute on function private.today_br() to anon, authenticated;

-- Comunicados da plataforma
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 160),
  body text not null default '' check (char_length(body) <= 2000),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  published boolean not null default false,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.announcements enable row level security;
create policy "comunicados: publicados são públicos" on public.announcements
  for select to anon, authenticated using (published);
create policy "comunicados: administradores leem todos" on public.announcements
  for select to authenticated using ((select private.is_admin()));
create policy "comunicados: administradores inserem" on public.announcements
  for insert to authenticated with check ((select private.is_admin()));
create policy "comunicados: administradores alteram" on public.announcements
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "comunicados: administradores removem" on public.announcements
  for delete to authenticated using ((select private.is_admin()));

create or replace function private.announcements_after()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  u record;
begin
  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, auth.uid());
  end if;
  return new;
end $$;
create trigger announcements_owner before insert on public.announcements
  for each row execute function private.announcements_after();

create or replace function private.announcements_notify()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  u record;
begin
  perform private.audit(lower(tg_op) || ':comunicado', new.id::text, jsonb_build_object('published', new.published));
  if new.published and (tg_op = 'INSERT' or not old.published) then
    for u in select p.id from public.profiles p where p.is_active loop
      perform private.notify(u.id, 'comunicado', new.title, new.body, coalesce(new.link, '/notificacoes'));
    end loop;
  end if;
  return null;
end $$;
revoke all on function private.announcements_after() from public;
revoke all on function private.announcements_notify() from public;
create trigger announcements_notify after insert or update on public.announcements
  for each row execute function private.announcements_notify();

-- ---------------------------------------------------------------------
-- Área pessoal (Meu Espaço): privada por padrão
-- ---------------------------------------------------------------------
-- Limite de requisições por usuário (proteção contra abuso): N inserções por minuto e por tabela.
create or replace function private.rate_limit()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  max_per_min integer := coalesce(tg_argv[0]::integer, 30);
  recent integer;
begin
  execute format('select count(*) from %I.%I where user_id = $1 and created_at > now() - interval ''1 minute''', tg_table_schema, tg_table_name)
    into recent using new.user_id;
  if recent >= max_per_min then
    raise exception 'Muitas ações em pouco tempo. Aguarde um instante e tente de novo.' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function private.rate_limit() from public;

-- Favoritos
create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind public.item_kind not null,
  ref text not null check (char_length(ref) between 1 and 200),
  title text not null check (char_length(title) <= 200),
  excerpt text not null default '' check (char_length(excerpt) <= 1200),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  created_at timestamptz not null default now(),
  unique (user_id, kind, ref)
);
-- Salvos para depois
create table public.saved_items (like public.favorites including defaults including constraints);
alter table public.saved_items add primary key (id);
alter table public.saved_items add constraint saved_items_user_fk foreign key (user_id) references auth.users (id) on delete cascade;
alter table public.saved_items add constraint saved_items_unique unique (user_id, kind, ref);

-- Anotações pessoais
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind public.item_kind not null,
  ref text not null check (char_length(ref) between 1 and 200),
  title text not null check (char_length(title) <= 200),
  excerpt text not null default '' check (char_length(excerpt) <= 1200),
  body text not null check (char_length(body) between 1 and 10000),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  is_shared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Marcações de trechos (versículos ou parágrafos)
create table public.highlights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind public.item_kind not null,
  ref text not null check (char_length(ref) between 1 and 200),
  title text not null check (char_length(title) <= 200),
  book text check (book is null or char_length(book) <= 40),
  chapter integer check (chapter is null or chapter between 1 and 200),
  verses integer[] not null default '{}' check (cardinality(verses) <= 200),
  excerpt text not null default '' check (char_length(excerpt) <= 2000),
  color text not null default 'amarelo' check (color in ('amarelo', 'verde', 'azul', 'rosa', 'lilas')),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  created_at timestamptz not null default now()
);
create index highlights_chapter_idx on public.highlights (user_id, book, chapter);

-- Progresso de leitura (retomar de onde parou)
create table public.reading_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind public.item_kind not null,
  ref text not null check (char_length(ref) between 1 and 200),
  title text not null check (char_length(title) <= 200),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  position numeric not null default 0 check (position >= 0 and position <= 1),
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, ref)
);
create index reading_progress_recent_idx on public.reading_progress (user_id, updated_at desc);

-- Histórico de leitura/navegação (um registro por item, com a data mais recente)
create table public.history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind public.item_kind not null,
  ref text not null check (char_length(ref) between 1 and 200),
  title text not null check (char_length(title) <= 200),
  link text check (link is null or (char_length(link) <= 300 and link ~ '^/')),
  visits integer not null default 1,
  created_at timestamptz not null default now(),
  visited_at timestamptz not null default now(),
  unique (user_id, kind, ref)
);
create index history_recent_idx on public.history (user_id, visited_at desc);

-- Reflexões e orações
create table public.reflections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  body text not null check (char_length(body) between 1 and 10000),
  ref text check (ref is null or char_length(ref) <= 200),
  is_shared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.prayers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  body text not null default '' check (char_length(body) <= 5000),
  status public.prayer_status not null default 'ativa',
  answered_at timestamptz,
  is_shared boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger notes_updated_at before update on public.notes for each row execute function private.set_updated_at();
create trigger reading_progress_updated_at before update on public.reading_progress for each row execute function private.set_updated_at();
create trigger reflections_updated_at before update on public.reflections for each row execute function private.set_updated_at();
create trigger prayers_updated_at before update on public.prayers for each row execute function private.set_updated_at();

create trigger favorites_rate before insert on public.favorites for each row execute function private.rate_limit('40');
create trigger saved_items_rate before insert on public.saved_items for each row execute function private.rate_limit('40');
create trigger notes_rate before insert on public.notes for each row execute function private.rate_limit('20');
create trigger highlights_rate before insert on public.highlights for each row execute function private.rate_limit('40');
create trigger reflections_rate before insert on public.reflections for each row execute function private.rate_limit('10');
create trigger prayers_rate before insert on public.prayers for each row execute function private.rate_limit('10');
create trigger history_rate before insert on public.history for each row execute function private.rate_limit('60');

-- Policies explícitas por operação: cada usuário só acessa os próprios registros.
do $$
declare
  t text;
begin
  foreach t in array array['favorites', 'saved_items', 'notes', 'highlights', 'reading_progress', 'history', 'reflections', 'prayers'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "%s: dono lê" on public.%I for select to authenticated using (user_id = (select auth.uid()))', t, t);
    execute format('create policy "%s: dono cria" on public.%I for insert to authenticated with check (user_id = (select auth.uid()))', t, t);
    execute format('create policy "%s: dono altera" on public.%I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t, t);
    execute format('create policy "%s: dono remove" on public.%I for delete to authenticated using (user_id = (select auth.uid()))', t, t);
  end loop;
end $$;

-- Compartilhamento explícito: outros usuários autenticados só veem o que o autor marcou como compartilhado.
create policy "notes: compartilhadas são visíveis" on public.notes for select to authenticated using (is_shared);
create policy "reflections: compartilhadas são visíveis" on public.reflections for select to authenticated using (is_shared);
create policy "prayers: compartilhadas são visíveis" on public.prayers for select to authenticated using (is_shared);

-- ---------------------------------------------------------------------
-- Gamificação: dias ativos, sequência e conquistas
-- ---------------------------------------------------------------------
create table public.activity_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  actions integer not null default 1,
  primary key (user_id, day)
);
alter table public.activity_days enable row level security;
create policy "atividade: o próprio usuário lê" on public.activity_days
  for select to authenticated using (user_id = (select auth.uid()));
-- Escrita somente por public.register_activity().

create table public.achievements (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  title text not null check (char_length(title) <= 80),
  description text not null check (char_length(description) <= 240),
  icon text not null default 'award' check (char_length(icon) <= 40),
  metric text not null check (metric in ('streak', 'dias', 'capitulos', 'favoritos', 'anotacoes', 'conteudos', 'onboarding', 'marcacoes', 'reflexoes')),
  threshold integer not null check (threshold > 0),
  sort integer not null default 0
);
alter table public.achievements enable row level security;
create policy "conquistas: leitura pública" on public.achievements for select to anon, authenticated using (true);
create policy "conquistas: administradores inserem" on public.achievements for insert to authenticated with check ((select private.is_admin()));
create policy "conquistas: administradores alteram" on public.achievements for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "conquistas: administradores removem" on public.achievements for delete to authenticated using ((select private.is_admin()));

create table public.user_achievements (
  user_id uuid not null references auth.users (id) on delete cascade,
  achievement_id text not null references public.achievements (id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);
alter table public.user_achievements enable row level security;
create policy "conquistas do usuário: o próprio lê" on public.user_achievements
  for select to authenticated using (user_id = (select auth.uid()));
-- Escrita somente pela avaliação interna.

insert into public.achievements (id, title, description, icon, metric, threshold, sort) values
  ('primeiros-passos', 'Primeiros passos', 'Concluiu a configuração inicial e escolheu seus interesses.', 'sprout', 'onboarding', 1, 1),
  ('sequencia-3', 'Três dias seguidos', 'Esteve com a Palavra por 3 dias seguidos.', 'flame', 'streak', 3, 2),
  ('sequencia-7', 'Uma semana na Palavra', 'Manteve uma sequência de 7 dias.', 'flame', 'streak', 7, 3),
  ('sequencia-30', 'Um mês de constância', 'Manteve uma sequência de 30 dias.', 'flame', 'streak', 30, 4),
  ('leitor-10', 'Leitor dedicado', 'Leu 10 capítulos da Bíblia.', 'book-open', 'capitulos', 10, 5),
  ('leitor-50', 'Raízes profundas', 'Leu 50 capítulos da Bíblia.', 'book-open', 'capitulos', 50, 6),
  ('favorito-1', 'Guardado no coração', 'Favoritou o primeiro conteúdo ou versículo.', 'heart', 'favoritos', 1, 7),
  ('anotacao-1', 'Primeira anotação', 'Registrou a primeira anotação pessoal.', 'pen-line', 'anotacoes', 1, 8),
  ('marcacao-5', 'Trechos marcados', 'Marcou 5 trechos importantes.', 'highlighter', 'marcacoes', 5, 9),
  ('reflexao-1', 'Coração atento', 'Escreveu a primeira reflexão.', 'feather', 'reflexoes', 1, 10),
  ('conteudo-5', 'Sempre aprendendo', 'Concluiu 5 conteúdos da biblioteca.', 'graduation-cap', 'conteudos', 5, 11),
  ('dias-15', 'Hábito em formação', 'Esteve ativo em 15 dias diferentes.', 'calendar-check', 'dias', 15, 12);

create or replace function private.evaluate_achievements(uid uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  a record;
  val integer;
begin
  for a in select * from public.achievements x
           where not exists (select 1 from public.user_achievements ua where ua.user_id = uid and ua.achievement_id = x.id) loop
    val := case a.metric
      when 'streak' then (select greatest(streak_current, streak_best) from public.profiles where id = uid)
      when 'dias' then (select count(*)::integer from public.activity_days where user_id = uid)
      when 'capitulos' then (select count(*)::integer from public.reading_progress where user_id = uid and kind = 'capitulo')
      when 'favoritos' then (select count(*)::integer from public.favorites where user_id = uid)
      when 'anotacoes' then (select count(*)::integer from public.notes where user_id = uid)
      when 'marcacoes' then (select count(*)::integer from public.highlights where user_id = uid)
      when 'reflexoes' then (select count(*)::integer from public.reflections where user_id = uid)
      when 'conteudos' then (select count(*)::integer from public.reading_progress where user_id = uid and kind = 'conteudo' and completed)
      when 'onboarding' then (select case when onboarded then 1 else 0 end from public.profiles where id = uid)
      else 0 end;
    if coalesce(val, 0) >= a.threshold then
      insert into public.user_achievements (user_id, achievement_id) values (uid, a.id) on conflict do nothing;
      perform private.notify(uid, 'conquista', 'Conquista desbloqueada: ' || a.title, a.description, '/meu-espaco?aba=conquistas');
    end if;
  end loop;
end $$;
revoke all on function private.evaluate_achievements(uuid) from public;

-- Registra a atividade do dia, atualiza a sequência e avalia conquistas. Chamado pelo app.
create or replace function public.register_activity()
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  today date := private.today_br();
  last_day date;
  cur integer;
  best integer;
begin
  if uid is null then
    raise exception 'Autenticação necessária' using errcode = '42501';
  end if;
  insert into public.activity_days (user_id, day) values (uid, today)
  on conflict (user_id, day) do update set actions = least(public.activity_days.actions + 1, 100000);

  select last_active_date, streak_current, streak_best into last_day, cur, best from public.profiles where id = uid;
  if last_day is distinct from today then
    cur := case when last_day = today - 1 then coalesce(cur, 0) + 1 else 1 end;
    best := greatest(coalesce(best, 0), cur);
    perform set_config('honra.internal', '1', true);
    update public.profiles set streak_current = cur, streak_best = best, last_active_date = today where id = uid;
    perform set_config('honra.internal', '', true);
  end if;
  perform private.evaluate_achievements(uid);
  return jsonb_build_object('streak', cur, 'best', best, 'day', today);
end $$;
revoke all on function public.register_activity() from public, anon;
grant execute on function public.register_activity() to authenticated;

-- Avalia conquistas após ações relevantes (onboarding, favoritos, anotações…)
create or replace function public.refresh_achievements()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'Autenticação necessária' using errcode = '42501';
  end if;
  perform private.evaluate_achievements(auth.uid());
end $$;
revoke all on function public.refresh_achievements() from public, anon;
grant execute on function public.refresh_achievements() to authenticated;

-- Notificações automáticas do dia (conteúdo do dia e lembrete de leitura), geradas ao abrir o app.
create or replace function public.ensure_daily_notifications()
returns void language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  today date := private.today_br();
  msg record;
  prefs record;
  last_day date;
begin
  if uid is null then return; end if;
  select * into prefs from public.notification_prefs where user_id = uid;
  if not exists (select 1 from public.notifications n where n.user_id = uid and n.kind = 'conteudo_do_dia'
                 and (n.created_at at time zone 'America/Sao_Paulo')::date = today) then
    select * into msg from public.daily_messages where day = today;
    if found then
      perform private.notify(uid, 'conteudo_do_dia', 'Conteúdo do dia: ' || msg.title, coalesce(nullif(msg.verse_ref, ''), 'Reserve um momento para refletir.'), '/inicio');
    else
      perform private.notify(uid, 'conteudo_do_dia', 'Seu versículo do dia está pronto', 'Reserve um momento para refletir.', '/inicio');
    end if;
  end if;
  select last_active_date into last_day from public.profiles where id = uid;
  if last_day is not null and last_day < today - 1
     and (now() at time zone 'America/Sao_Paulo')::time >= coalesce(prefs.reminder_time, '07:00')
     and not exists (select 1 from public.notifications n where n.user_id = uid and n.kind = 'lembrete_leitura'
                     and (n.created_at at time zone 'America/Sao_Paulo')::date = today) then
    perform private.notify(uid, 'lembrete_leitura', 'Continue de onde parou', 'Que tal retomar sua leitura hoje?', '/inicio');
  end if;
end $$;
revoke all on function public.ensure_daily_notifications() from public, anon;
grant execute on function public.ensure_daily_notifications() to authenticated;

-- ---------------------------------------------------------------------
-- Gestão de usuários (RBAC validado no backend)
-- ---------------------------------------------------------------------
-- Lista de usuários para administradores (inclui e-mail, que não fica em tabelas públicas)
create or replace function public.admin_list_users(p_search text default null, p_limit integer default 50, p_offset integer default 0)
returns table (id uuid, email text, full_name text, role public.app_role, is_active boolean, created_at timestamptz, last_active_date date, streak_current integer)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then
    raise exception 'Acesso negado' using errcode = '42501';
  end if;
  return query
    select u.id, u.email::text, p.full_name, private.role_of(u.id), p.is_active, u.created_at, p.last_active_date, p.streak_current
    from auth.users u
    join public.profiles p on p.id = u.id
    where p_search is null or p_search = ''
       or u.email ilike '%' || p_search || '%' or p.full_name ilike '%' || p_search || '%'
    order by u.created_at desc
    limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
end $$;
revoke all on function public.admin_list_users(text, integer, integer) from public, anon;
grant execute on function public.admin_list_users(text, integer, integer) to authenticated;

-- Alterar papel: somente superadministrador; não remove o último superadministrador.
create or replace function public.set_user_role(p_user uuid, p_role public.app_role)
returns void language plpgsql security definer set search_path = '' as $$
declare
  old_role public.app_role;
begin
  if not private.is_superadmin() then
    raise exception 'Somente o superadministrador altera papéis' using errcode = '42501';
  end if;
  old_role := private.role_of(p_user);
  if old_role = 'superadmin' and p_role <> 'superadmin'
     and (select count(*) from public.user_roles where role = 'superadmin') <= 1 then
    raise exception 'A plataforma precisa de pelo menos um superadministrador' using errcode = 'P0001';
  end if;
  insert into public.user_roles (user_id, role, updated_at, updated_by) values (p_user, p_role, now(), auth.uid())
  on conflict (user_id) do update set role = excluded.role, updated_at = now(), updated_by = auth.uid();
  perform private.audit('papel:alterado', p_user::text, jsonb_build_object('de', old_role, 'para', p_role));
end $$;
revoke all on function public.set_user_role(uuid, public.app_role) from public, anon;
grant execute on function public.set_user_role(uuid, public.app_role) to authenticated;

-- Ativar/suspender conta: administradores sobre usuários comuns; superadmin sobre todos (exceto a si).
create or replace function public.set_user_active(p_user uuid, p_active boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
  target_role public.app_role := private.role_of(p_user);
begin
  if not private.is_admin() then
    raise exception 'Acesso negado' using errcode = '42501';
  end if;
  if p_user = auth.uid() then
    raise exception 'Você não pode suspender a própria conta' using errcode = 'P0001';
  end if;
  if target_role <> 'user' and not private.is_superadmin() then
    raise exception 'Somente o superadministrador altera contas administrativas' using errcode = '42501';
  end if;
  update public.profiles set is_active = p_active where id = p_user;
  perform private.audit(case when p_active then 'conta:reativada' else 'conta:suspensa' end, p_user::text, '{}'::jsonb);
end $$;
revoke all on function public.set_user_active(uuid, boolean) from public, anon;
grant execute on function public.set_user_active(uuid, boolean) to authenticated;

-- Indicadores para o painel administrativo
create or replace function public.admin_stats()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then
    raise exception 'Acesso negado' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'usuarios', (select count(*) from public.profiles),
    'ativos_7d', (select count(distinct user_id) from public.activity_days where day > private.today_br() - 7),
    'conteudos_publicados', (select count(*) from public.contents where status = 'publicado'),
    'rascunhos', (select count(*) from public.contents where status = 'rascunho'),
    'admins', (select count(*) from public.user_roles where role in ('admin', 'superadmin'))
  );
end $$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;

-- Exclusão da própria conta (LGPD): apaga o usuário e, em cascata, todos os seus dados.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Autenticação necessária' using errcode = '42501';
  end if;
  if private.role_of(uid) = 'superadmin' and (select count(*) from public.user_roles where role = 'superadmin') <= 1 then
    raise exception 'Transfira o papel de superadministrador antes de excluir a conta' using errcode = 'P0001';
  end if;
  perform private.audit('conta:excluida', uid::text, '{}'::jsonb);
  delete from auth.users where id = uid;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Exportação dos próprios dados (LGPD: portabilidade)
create or replace function public.export_my_data()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Autenticação necessária' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'perfil', (select to_jsonb(p) - 'id' from public.profiles p where p.id = uid),
    'favoritos', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.favorites x where x.user_id = uid),
    'salvos', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.saved_items x where x.user_id = uid),
    'anotacoes', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.notes x where x.user_id = uid),
    'marcacoes', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.highlights x where x.user_id = uid),
    'progresso', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.reading_progress x where x.user_id = uid),
    'historico', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.history x where x.user_id = uid),
    'reflexoes', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.reflections x where x.user_id = uid),
    'oracoes', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.prayers x where x.user_id = uid),
    'conquistas', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.user_achievements x where x.user_id = uid),
    'notificacoes', (select coalesce(jsonb_agg(to_jsonb(x) - 'user_id'), '[]') from public.notifications x where x.user_id = uid),
    'exportado_em', now()
  );
end $$;
revoke all on function public.export_my_data() from public, anon;
grant execute on function public.export_my_data() to authenticated;

-- Contas suspensas não gravam dados pessoais
create or replace function private.require_active()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.profiles where id = auth.uid() and not is_active) then
    raise exception 'Conta suspensa. Fale com a equipe Honra.' using errcode = '42501';
  end if;
  return new;
end $$;
revoke all on function private.require_active() from public;
do $$
declare
  t text;
begin
  foreach t in array array['favorites', 'saved_items', 'notes', 'highlights', 'reflections', 'prayers'] loop
    execute format('create trigger %I before insert on public.%I for each row execute function private.require_active()', t || '_active', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- Storage: avatares (cada usuário na própria pasta) e mídia dos conteúdos (administradores)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('content-media', 'content-media', true, 52428800, array['image/jpeg', 'image/png', 'image/webp', 'audio/mpeg', 'audio/mp4', 'audio/ogg', 'video/mp4', 'video/webm', 'application/pdf'])
on conflict (id) do nothing;

create policy "avatares: dono envia" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatares: dono atualiza" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatares: dono remove" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatares: dono lista" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "mídia: administradores enviam" on storage.objects for insert to authenticated
  with check (bucket_id = 'content-media' and (select private.is_admin()));
create policy "mídia: administradores atualizam" on storage.objects for update to authenticated
  using (bucket_id = 'content-media' and (select private.is_admin())) with check (bucket_id = 'content-media' and (select private.is_admin()));
create policy "mídia: administradores removem" on storage.objects for delete to authenticated
  using (bucket_id = 'content-media' and (select private.is_admin()));
create policy "mídia: administradores listam" on storage.objects for select to authenticated
  using (bucket_id = 'content-media' and (select private.is_admin()));
