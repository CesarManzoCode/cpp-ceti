import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-busqueda-binaria-iterativa";
import { leccion02 } from "./lessons/02-busqueda-binaria-recursiva";
import { leccion03 } from "./lessons/03-funcion-hash";
import { leccion04 } from "./lessons/04-tabla-hash-encadenamiento";

import { practice } from "./practice";

export const pa1BusquedaHashing = defineUnit({
  slug: "pa1-06-busqueda-hashing",
  title: "Búsqueda y hashing",
  description:
    "Busca en O(log n) con búsqueda binaria iterativa y recursiva, y en O(1) promedio con tu propia tabla hash con encadenamiento.",
  icon: "🔍",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
