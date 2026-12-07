import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-caso-base-recursivo";
import { leccion02 } from "./lessons/02-recursion-numeros";
import { leccion03 } from "./lessons/03-recursion-arreglos-cadenas";
import { leccion04 } from "./lessons/04-torres-hanoi";
import { leccion05 } from "./lessons/05-costo-memoizacion";

import { practice } from "./practice";

export const pa1Recursividad = defineUnit({
  slug: "pa1-02-recursividad",
  title: "Recursividad",
  description:
    "Resuelve problemas con funciones que se llaman a sí mismas: caso base y recursivo, números, arreglos, cadenas, torres de Hanói y memoización.",
  icon: "🪆",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
