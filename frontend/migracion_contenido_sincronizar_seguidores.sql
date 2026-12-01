-- Sincroniza automáticamente el perfil con el último total mensual guardado.
begin;
alter table public.contenido_perfiles
  add column if not exists seguidores_actuales integer
    check (seguidores_actuales between 0 and 1000000000);
alter table public.contenido_perfiles
  add column if not exists seguidores_sincronizados boolean not null default false;

create or replace function public.contenido_sincronizar_seguidores()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  insert into public.contenido_perfiles (usuario_id, red, seguidores_actuales, seguidores_sincronizados)
  values (new.usuario_id, new.red, new.seguidores, true)
  on conflict (usuario_id, red) do update
    set seguidores_actuales = excluded.seguidores_actuales, seguidores_sincronizados = true;
  return new;
end;
$$;

drop trigger if exists contenido_actualizar_perfil_seguidores on public.contenido_seguidores;
create trigger contenido_actualizar_perfil_seguidores
  after insert or update of seguidores on public.contenido_seguidores
  for each row execute function public.contenido_sincronizar_seguidores();

-- Para los registros ya existentes se toma el mes registrado más reciente.
insert into public.contenido_perfiles (usuario_id, red, seguidores_actuales, seguidores_sincronizados)
select distinct on (usuario_id, red) usuario_id, red, seguidores, true
from public.contenido_seguidores
order by usuario_id, red, mes desc
on conflict (usuario_id, red) do update
  set seguidores_actuales = excluded.seguidores_actuales, seguidores_sincronizados = true
  where not contenido_perfiles.seguidores_sincronizados;
commit;
