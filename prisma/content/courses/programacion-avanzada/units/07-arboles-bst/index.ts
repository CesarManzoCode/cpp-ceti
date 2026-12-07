import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-arbol-y-recorridos";
import { leccion02 } from "./lessons/02-insertar-buscar-bst";
import { leccion03 } from "./lessons/03-altura-min-max";
import { leccion04 } from "./lessons/04-por-niveles";
import { leccion05 } from "./lessons/05-eliminar-bst";

import { practice } from "./practice";

export const pa1ArbolesBst = defineUnit({
  slug: "pa1-07-arboles-bst",
  title: "Árboles binarios y BST",
  description:
    "Construye árboles binarios de búsqueda con nodos: recorridos pre/in/post y por niveles, insertar, buscar, altura, mínimo, máximo y eliminar.",
  icon: "🌳",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
