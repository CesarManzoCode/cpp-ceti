import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-variables-y-tipos";
import { leccion02 } from "./lessons/02-funciones-y-flecha";
import { leccion03 } from "./lessons/03-arreglos-y-objetos";
import { leccion04 } from "./lessons/04-map-filter-reduce";

import { practice } from "./practice";

export const web2JavascriptCliente = defineUnit({
  slug: "web2-01-javascript-cliente",
  title: "JavaScript del lado del cliente",
  description:
    "Repasa y afianza el JavaScript que corre en el navegador: tipos, let/const, funciones y funciones flecha, arreglos y objetos, map/filter/reduce/find y console.log para depurar.",
  icon: "🟨",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
