import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-formato-historia";
import { leccion02 } from "./lessons/02-invest";
import { leccion03 } from "./lessons/03-criterios-aceptacion";
import { leccion04 } from "./lessons/04-epicas-division";

import { practice } from "./practice";

export const mm2BacklogHistorias = defineUnit({
  slug: "mm2-03-backlog-historias",
  title: "Product Backlog e historias de usuario",
  description:
    "Escribe historias con el formato Como / Quiero / Para, revísalas con INVEST, confírmalas con criterios Dado / Cuando / Entonces y divide épicas en historias verticales.",
  icon: "📝",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
