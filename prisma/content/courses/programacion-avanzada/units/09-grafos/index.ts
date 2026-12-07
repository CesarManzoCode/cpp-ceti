import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-representacion";
import { leccion02 } from "./lessons/02-bfs";
import { leccion03 } from "./lessons/03-dfs";
import { leccion04 } from "./lessons/04-componentes-conexas";
import { leccion05 } from "./lessons/05-deteccion-ciclos";

import { practice } from "./practice";

export const pa1Grafos = defineUnit({
  slug: "pa1-09-grafos",
  title: "Grafos",
  description:
    "Representa conexiones con matriz y listas de adyacencia, recórrelas con BFS y DFS, cuenta componentes y detecta ciclos.",
  icon: "🕸️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
