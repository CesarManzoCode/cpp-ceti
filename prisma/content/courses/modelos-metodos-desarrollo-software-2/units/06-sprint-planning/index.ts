import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-objetivo-sprint";
import { leccion02 } from "./lessons/02-capacidad-equipo";
import { leccion03 } from "./lessons/03-seleccionar-historias";
import { leccion04 } from "./lessons/04-sprint-backlog-tareas";

import { practice } from "./practice";

export const mm2SprintPlanning = defineUnit({
  slug: "mm2-06-sprint-planning",
  title: "Sprint Planning",
  description:
    "Define el objetivo del sprint, calcula la capacidad del equipo, selecciona las historias que caben y conviértelas en un Sprint Backlog con tareas.",
  icon: "🗓️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
