import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-latch-sr";
import { leccion02 } from "./lessons/02-flip-flops";
import { leccion03 } from "./lessons/03-registros-corrimiento";
import { leccion04 } from "./lessons/04-contadores";
import { leccion05 } from "./lessons/05-maquina-estados";

import { practice } from "./practice";

export const aocCircuitosSecuenciales = defineUnit({
  slug: "aoc-06-circuitos-secuenciales",
  title: "Circuitos secuenciales",
  description:
    "Latch y flip-flops SR, D, JK y T simulados por ciclos de reloj, registros, registros de corrimiento, contadores y máquinas de estados.",
  icon: "⏱️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
