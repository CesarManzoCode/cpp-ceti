import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-where-select";
import { leccion02 } from "./lessons/02-ordenar";
import { leccion03 } from "./lessons/03-first-any-all";
import { leccion04 } from "./lessons/04-sintaxis-consulta-diferida";

import { practice } from "./practice";

export const pa2LinqConsultas = defineUnit({
  slug: "pa2-13-linq-consultas",
  title: "LINQ I: consultas",
  description:
    "Filtra, transforma, ordena y pregunta sobre colecciones con `Where`, `Select`, `OrderBy`/`ThenBy`, `First`/`Any`/`All`, en sintaxis de método y de consulta, entendiendo la ejecución diferida.",
  icon: "🔎",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
