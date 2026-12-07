import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-sumadores";
import { leccion02 } from "./lessons/02-sumador-n-bits";
import { leccion03 } from "./lessons/03-multiplexor-decodificador";
import { leccion04 } from "./lessons/04-comparador";
import { leccion05 } from "./lessons/05-alu-simulada";

import { practice } from "./practice";

export const aocCircuitosCombinacionales = defineUnit({
  slug: "aoc-05-circuitos-combinacionales",
  title: "Circuitos combinacionales",
  description:
    "Medio sumador, sumador completo y de n bits, multiplexor, decodificador, comparador y una ALU simulada con banderas Z, N, C y V.",
  icon: "🧮",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
