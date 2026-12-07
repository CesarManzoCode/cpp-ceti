import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-isa-acumulador";
import { leccion02 } from "./lessons/02-modos-direccionamiento";
import { leccion03 } from "./lessons/03-interprete-ensamblador";
import { leccion04 } from "./lessons/04-cisc-vs-risc";

import { practice } from "./practice";

export const aocEnsamblador = defineUnit({
  slug: "aoc-08-ensamblador",
  title: "Conjunto de instrucciones y ensamblador",
  description:
    "Una ISA didáctica de acumulador, modos de direccionamiento inmediato, directo e indirecto, un intérprete de ensamblador escrito por ti y la comparación CISC contra RISC.",
  icon: "📜",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
