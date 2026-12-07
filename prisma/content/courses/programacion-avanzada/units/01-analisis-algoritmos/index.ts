import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-contar-operaciones";
import { leccion02 } from "./lessons/02-notacion-o";
import { leccion03 } from "./lessons/03-comparar-crecimientos";
import { leccion04 } from "./lessons/04-mejor-peor-caso";

import { practice } from "./practice";

export const pa1AnalisisAlgoritmos = defineUnit({
  slug: "pa1-01-analisis-algoritmos",
  title: "Análisis de algoritmos",
  description:
    "Cuenta operaciones, exprésalas con notación O y compara cómo crecen O(log n), O(n) y O(n²) en el mejor y el peor caso.",
  icon: "⏱️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
