import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-que-es-un-delegado";
import { leccion02 } from "./lessons/02-func-action-predicate";
import { leccion03 } from "./lessons/03-lambdas-orden-superior";
import { leccion04 } from "./lessons/04-closures";

import { practice } from "./practice";

export const pa2DelegadosLambdas = defineUnit({
  slug: "pa2-11-delegados-lambdas",
  title: "Delegados y expresiones lambda",
  description:
    "Guarda métodos en variables con `delegate`, `Func`, `Action` y `Predicate`, escribe lambdas, crea funciones de orden superior y aprovecha las closures.",
  icon: "🎯",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
