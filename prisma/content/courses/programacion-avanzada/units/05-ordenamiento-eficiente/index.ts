import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-mezclar-ordenados";
import { leccion02 } from "./lessons/02-merge-sort";
import { leccion03 } from "./lessons/03-quick-sort";
import { leccion04 } from "./lessons/04-counting-sort-estabilidad";

import { practice } from "./practice";

export const pa1OrdenamientoEficiente = defineUnit({
  slug: "pa1-05-ordenamiento-eficiente",
  title: "Ordenamiento eficiente",
  description:
    "Implementa merge sort, quick sort y counting sort, entiende la estabilidad y compara sus costos frente a los métodos O(n²).",
  icon: "⚡",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
