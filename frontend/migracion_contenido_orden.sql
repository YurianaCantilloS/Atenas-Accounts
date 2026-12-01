-- Guarda el orden del tablero por usuario y red, sin modificar el orden de la vista previa.
alter table public.contenido_perfiles
  add column if not exists orden_kanban uuid[] not null default '{}';
