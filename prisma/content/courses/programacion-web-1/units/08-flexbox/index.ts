import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-contenedor-flex";
import { leccion02 } from "./lessons/02-alinear";
import { leccion03 } from "./lessons/03-wrap-gap-flex";
import { leccion04 } from "./lessons/04-navbar-tarjetas";

import { practice } from "./practice";

export const web1Flexbox = defineUnit({
  slug: "web1-08-flexbox",
  title: "Flexbox",
  description:
    "Contenedor y elementos flex, justify-content, align-items, flex-direction, flex-wrap, gap y flex: 1 aplicados a barras de navegación y tarjetas.",
  icon: "↔️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
