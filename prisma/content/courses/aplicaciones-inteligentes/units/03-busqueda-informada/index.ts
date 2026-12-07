import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-heuristica-manhattan";
import { leccion02 } from "./lessons/02-busqueda-voraz";
import { leccion03 } from "./lessons/03-a-estrella";
import { leccion04 } from "./lessons/04-a-estrella-cuadricula";

import { practice } from "./practice";

export const aiBusquedaInformada = defineUnit({
  slug: "ai-03-busqueda-informada",
  title: "Búsqueda informada",
  description:
    "Usa heurísticas para buscar con dirección: distancia Manhattan, búsqueda voraz y A* en grafos y cuadrículas con desempates definidos.",
  icon: "⭐",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
