import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-suma-binaria";
import { leccion02 } from "./lessons/02-complemento-a-dos";
import { leccion03 } from "./lessons/03-rango-y-desbordamiento";
import { leccion04 } from "./lessons/04-operadores-de-bits";

import { practice } from "./practice";

export const aocAritmeticaBinaria = defineUnit({
  slug: "aoc-02-aritmetica-binaria",
  title: "Aritmética binaria",
  description:
    "Suma y resta binaria, complemento a uno y a dos, rangos, desbordamiento y operadores de bits de C++ con máscaras.",
  icon: "➕",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
