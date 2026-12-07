import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-conjuntos-difusos";
import { leccion02 } from "./lessons/02-triangular-trapezoidal";
import { leccion03 } from "./lessons/03-reglas-difusas";
import { leccion04 } from "./lessons/04-defuzzificacion-centroide";

import { practice } from "./practice";

export const aiLogicaDifusa = defineUnit({
  slug: "ai-05-logica-difusa",
  title: "Lógica difusa",
  description:
    "Razona con grados de verdad: conjuntos difusos, funciones de pertenencia triangular y trapezoidal, operadores y reglas difusas, y defuzzificación por centroide discreto para controlar un ventilador.",
  icon: "🌫️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
