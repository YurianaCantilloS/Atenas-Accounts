-- Metas y seguidores por red y mes. No modifica ni elimina las publicaciones existentes.
begin;
alter table public.contenido_perfiles
  add column if not exists orden_kanban uuid[] not null default '{}';
create table if not exists public.contenido_metas (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  red text not null check (red in ('instagram','tiktok')),
  mes date not null check (extract(day from mes) = 1),
  meta integer not null check (meta >= 0 and meta <= 10000),
  primary key (usuario_id, red, mes)
);
create table if not exists public.contenido_seguidores (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  red text not null check (red in ('instagram','tiktok')),
  mes date not null check (extract(day from mes) = 1),
  seguidores integer not null check (seguidores >= 0 and seguidores <= 1000000000),
  primary key (usuario_id, red, mes)
);
alter table public.contenido_metas enable row level security;
alter table public.contenido_seguidores enable row level security;
grant select, insert, update on public.contenido_metas to authenticated;
grant select, insert, update on public.contenido_seguidores to authenticated;
drop policy if exists "contenido_metas_propias" on public.contenido_metas;
create policy "contenido_metas_propias" on public.contenido_metas
  for all to authenticated using ((select auth.uid()) = usuario_id)
  with check ((select auth.uid()) = usuario_id);
drop policy if exists "contenido_seguidores_propios" on public.contenido_seguidores;
create policy "contenido_seguidores_propios" on public.contenido_seguidores
  for all to authenticated using ((select auth.uid()) = usuario_id)
  with check ((select auth.uid()) = usuario_id);
commit;
