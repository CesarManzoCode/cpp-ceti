-- Programación Web I y II: agrega `web` (HTML + CSS + JavaScript) al enum de
-- lenguajes soportados. Aditiva: no toca filas, IDs ni progreso existentes.
-- El valor nuevo no se usa en esta misma migración — el seed crea los
-- cursos web en una corrida posterior.

ALTER TYPE "ProgrammingLanguage" ADD VALUE IF NOT EXISTS 'web';
