import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-moscow";
import { leccion02 } from "./lessons/02-valor-esfuerzo";
import { leccion03 } from "./lessons/03-wsjf";
import { leccion04 } from "./lessons/04-refinamiento-backlog";

import { practice } from "./practice";

export const mm2Priorizacion = defineUnit({
  slug: "mm2-04-priorizacion",
  title: "Priorización y refinamiento",
  description:
    "Prioriza el Product Backlog con MoSCoW, la matriz valor / esfuerzo y WSJF, y refina las historias de arriba hasta dejarlas listas para un sprint.",
  icon: "⚖️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
