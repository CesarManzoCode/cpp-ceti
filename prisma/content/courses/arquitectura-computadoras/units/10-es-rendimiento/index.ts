import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-entrada-salida";
import { leccion02 } from "./lessons/02-pipeline";
import { leccion03 } from "./lessons/03-riesgos-pipeline";
import { leccion04 } from "./lessons/04-cpi-y-amdahl";
import { leccion05 } from "./lessons/05-simulador-integrador";

import { practice } from "./practice";

export const aocEsRendimiento = defineUnit({
  slug: "aoc-10-es-rendimiento",
  title: "Entrada/salida y rendimiento",
  description:
    "E/S programada, interrupciones y DMA; pipeline, riesgos y burbujas; CPI, tiempo de CPU y ley de Amdahl; y un simulador de CPU integrador con conteo de ciclos.",
  icon: "🚀",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
