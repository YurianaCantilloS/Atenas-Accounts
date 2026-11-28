-- Agrega información al planificador sin eliminar las ideas existentes.
begin;
alter table public.contenido_publicaciones
  add column if not exists marca text not null default '',
  add column if not exists fecha_grabacion date,
  add column if not exists portada_tipo text not null default 'imagen';

-- Permite guardar videos privados de hasta 30 MB en el espacio ya creado.
update storage.buckets
set file_size_limit = 31457280
where id = 'contenido-portadas' and public = false;

do $$
begin
  if not exists (select 1 from storage.buckets where id = 'contenido-portadas' and public = false) then
    raise exception 'No se encontró el espacio privado contenido-portadas. Ejecuta primero migracion_contenido.sql.';
  end if;
end $$;
commit;
