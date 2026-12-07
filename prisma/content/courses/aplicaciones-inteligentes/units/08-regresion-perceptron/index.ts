import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-regresion-lineal";
import { leccion02 } from "./lessons/02-prediccion-ecm";
import { leccion03 } from "./lessons/03-perceptron";
import { leccion04 } from "./lessons/04-entrenar-perceptron";

import { practice } from "./practice";

export const aiRegresionPerceptron = defineUnit({
  slug: "ai-08-regresion-perceptron",
  title: "Regresión lineal y perceptrón",
  description:
    "Ajusta una recta por mínimos cuadrados, mide su error con el ECM y entrena desde cero un perceptrón que aprende las compuertas AND y OR.",
  icon: "📈",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
