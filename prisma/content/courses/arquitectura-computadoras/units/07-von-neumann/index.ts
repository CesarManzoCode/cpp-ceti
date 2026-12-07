import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-componentes-von-neumann";
import { leccion02 } from "./lessons/02-registros-cpu";
import { leccion03 } from "./lessons/03-ciclo-de-instruccion";
import { leccion04 } from "./lessons/04-saltos-y-traza";

import { practice } from "./practice";

export const aocVonNeumann = defineUnit({
  slug: "aoc-07-von-neumann",
  title: "Arquitectura de von Neumann",
  description:
    "CPU, memoria y buses; registros PC, IR, ACC, MAR y MDR; y el ciclo de búsqueda, decodificación y ejecución simulado paso a paso.",
  icon: "🖥️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
