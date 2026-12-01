-- Seguidores actuales por red, separados de los registros mensuales.
alter table public.contenido_perfiles
  add column if not exists seguidores_actuales integer
    check (seguidores_actuales between 0 and 1000000000);
