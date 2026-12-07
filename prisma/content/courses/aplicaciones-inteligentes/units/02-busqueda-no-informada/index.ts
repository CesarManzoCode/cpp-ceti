import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-espacio-de-estados";
import { leccion02 } from "./lessons/02-bfs";
import { leccion03 } from "./lessons/03-dfs";
import { leccion04 } from "./lessons/04-laberinto-camino";

import { practice } from "./practice";

export const aiBusquedaNoInformada = defineUnit({
  slug: "ai-02-busqueda-no-informada",
  title: "Búsqueda no informada",
  description:
    "Formula problemas como espacios de estados y recórrelos con búsqueda en anchura (BFS) y en profundidad (DFS) sobre grafos y laberintos, reconstruyendo el camino a la meta.",
  icon: "🧭",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
