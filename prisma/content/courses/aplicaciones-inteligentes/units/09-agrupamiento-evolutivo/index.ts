import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-kmeans-asignacion";
import { leccion02 } from "./lessons/02-kmeans-iteraciones";
import { leccion03 } from "./lessons/03-genetico-aptitud";
import { leccion04 } from "./lessons/04-cruza-mutacion";

import { practice } from "./practice";

export const aiAgrupamientoEvolutivo = defineUnit({
  slug: "ai-09-agrupamiento-evolutivo",
  title: "Agrupamiento y algoritmos evolutivos",
  description:
    "Agrupa datos sin etiquetas con k-means a partir de centroides dados y optimiza con un algoritmo genético cuya aleatoriedad llega desde la entrada: aptitud, selección, cruza y mutación.",
  icon: "🧬",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
