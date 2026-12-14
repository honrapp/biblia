-- Módulos e telas desativados pela administração.
-- A configuração fica em platform_settings (chave "disabled_screens", leitura pública já coberta
-- pela política "configurações públicas: leitura"). Até aqui só o superadministrador alterava
-- configurações; esta migração permite que administradores alterem APENAS esta chave.

insert into public.platform_settings (key, value)
values ('disabled_screens', '{"modules": [], "screens": []}'::jsonb)
on conflict (key) do nothing;

create policy "configurações: administradores inserem telas desativadas" on public.platform_settings
  for insert to authenticated
  with check ((select private.is_admin()) and key = 'disabled_screens');

create policy "configurações: administradores alteram telas desativadas" on public.platform_settings
  for update to authenticated
  using ((select private.is_admin()) and key = 'disabled_screens')
  with check ((select private.is_admin()) and key = 'disabled_screens');
