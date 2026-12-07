import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-puntos-relativos";
import { leccion02 } from "./lessons/02-escala-fibonacci";
import { leccion03 } from "./lessons/03-planning-poker";
import { leccion04 } from "./lessons/04-velocidad-pronostico";

import { practice } from "./practice";

export const mm2Estimacion = defineUnit({
  slug: "mm2-05-estimacion",
  title: "Estimación ágil",
  description:
    "Estima en puntos de historia relativos, ajusta a la escala de Fibonacci, llega a consenso con planning poker y pronostica sprints con la velocidad del equipo.",
  icon: "🃏",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
