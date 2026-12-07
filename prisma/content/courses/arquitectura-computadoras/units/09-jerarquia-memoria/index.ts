import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-piramide-memoria";
import { leccion02 } from "./lessons/02-localidad";
import { leccion03 } from "./lessons/03-cache-mapeo-directo";
import { leccion04 } from "./lessons/04-aciertos-y-fallos";
import { leccion05 } from "./lessons/05-tiempo-promedio-acceso";

import { practice } from "./practice";

export const aocJerarquiaMemoria = defineUnit({
  slug: "aoc-09-jerarquia-memoria",
  title: "Jerarquía de memoria",
  description:
    "Registros, caché, RAM y disco; localidad; caché de mapeo directo con etiqueta, índice y desplazamiento; aciertos, fallos, tasa de aciertos y tiempo promedio de acceso.",
  icon: "🗄️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
