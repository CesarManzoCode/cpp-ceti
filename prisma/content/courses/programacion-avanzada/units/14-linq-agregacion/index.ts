import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-agregados";
import { leccion02 } from "./lessons/02-groupby";
import { leccion03 } from "./lessons/03-join";
import { leccion04 } from "./lessons/04-distinct-todictionary";

import { practice } from "./practice";

export const pa2LinqAgregacion = defineUnit({
  slug: "pa2-14-linq-agregacion",
  title: "LINQ II: agregación y agrupación",
  description:
    "Resume datos con `Sum`, `Average`, `Count`, `Min` y `Max`, agrupa con `GroupBy`, cruza listas con `Join` y construye índices con `Distinct` y `ToDictionary`, siempre con salida ordenada.",
  icon: "📊",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
