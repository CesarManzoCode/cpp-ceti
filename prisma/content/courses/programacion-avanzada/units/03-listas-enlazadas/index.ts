import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-nodo-y-recorrido";
import { leccion02 } from "./lessons/02-insertar-final-buscar";
import { leccion03 } from "./lessons/03-eliminar-nodo";
import { leccion04 } from "./lessons/04-lista-doble";

import { practice } from "./practice";

export const pa1ListasEnlazadas = defineUnit({
  slug: "pa1-03-listas-enlazadas",
  title: "Listas enlazadas",
  description:
    "Implementa a mano listas simples y dobles con nodos: insertar al inicio y al final, buscar, eliminar y recorrer en ambos sentidos.",
  icon: "🔗",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
