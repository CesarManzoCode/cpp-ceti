import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-grafo-ponderado";
import { leccion02 } from "./lessons/02-dijkstra";
import { leccion03 } from "./lessons/03-ruta-mas-corta";
import { leccion04 } from "./lessons/04-orden-topologico";
import { leccion05 } from "./lessons/05-integrador-red-transporte";

import { practice } from "./practice";

export const pa1AlgoritmosGrafos = defineUnit({
  slug: "pa1-10-algoritmos-grafos",
  title: "Algoritmos sobre grafos",
  description:
    "Grafos con pesos, Dijkstra, reconstrucción de rutas y orden topológico, cerrando con un planificador de transporte hecho con tus propias estructuras.",
  icon: "🚌",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
