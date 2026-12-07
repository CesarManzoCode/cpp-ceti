import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-vision-roadmap";
import { leccion02 } from "./lessons/02-sprint1-planeacion";
import { leccion03 } from "./lessons/03-sprint1-seguimiento-review";
import { leccion04 } from "./lessons/04-retro-siguientes-sprints";

import { practice } from "./practice";

export const mm2ProyectoIntegrador = defineUnit({
  slug: "mm2-10-proyecto-integrador",
  title: "Proyecto integrador Scrum",
  description:
    "Lleva el proyecto CafeCETI de la visión al tercer sprint: plan de entrega, Sprint Planning, burndown, review, retrospectiva y métricas para replanear.",
  icon: "🏁",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
