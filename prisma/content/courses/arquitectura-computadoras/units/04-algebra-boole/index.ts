import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-compuertas-basicas";
import { leccion02 } from "./lessons/02-nand-nor-xor";
import { leccion03 } from "./lessons/03-leyes-de-boole";
import { leccion04 } from "./lessons/04-minterminos";
import { leccion05 } from "./lessons/05-mapas-de-karnaugh";

import { practice } from "./practice";

export const aocAlgebraBoole = defineUnit({
  slug: "aoc-04-algebra-boole",
  title: "Álgebra de Boole y compuertas",
  description:
    "Compuertas AND, OR, NOT, NAND, NOR y XOR, tablas de verdad, leyes de Boole y De Morgan, y mapas de Karnaugh de 2 y 3 variables.",
  icon: "🔌",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
