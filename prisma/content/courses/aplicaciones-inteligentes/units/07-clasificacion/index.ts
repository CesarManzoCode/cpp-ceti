import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-distancia-euclidiana";
import { leccion02 } from "./lessons/02-k-vecinos";
import { leccion03 } from "./lessons/03-bayes-conteos";
import { leccion04 } from "./lessons/04-bayes-laplace";

import { practice } from "./practice";

export const aiClasificacion = defineUnit({
  slug: "ai-07-clasificacion",
  title: "Clasificación",
  description:
    "Programa dos clasificadores clásicos desde cero: k vecinos más cercanos con distancia euclidiana y desempates definidos, y Naive Bayes con conteos y suavizado de Laplace.",
  icon: "🏷️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
