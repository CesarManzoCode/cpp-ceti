import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-plan-predictivo-adaptativo";
import { leccion02 } from "./lessons/02-valores-manifiesto";
import { leccion03 } from "./lessons/03-principios-agiles";
import { leccion04 } from "./lessons/04-control-empirico";

import { practice } from "./practice";

export const mm2ManifiestoAgil = defineUnit({
  slug: "mm2-01-manifiesto-agil",
  title: "Del plan predictivo al manifiesto ágil",
  description:
    "Compara planes predictivos y adaptativos, aplica los valores y principios del Manifiesto Ágil y decide con control empírico cuándo conviene trabajar en ciclos cortos.",
  icon: "🧭",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
