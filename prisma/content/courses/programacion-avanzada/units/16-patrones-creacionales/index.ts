import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-singleton";
import { leccion02 } from "./lessons/02-factory-method";
import { leccion03 } from "./lessons/03-builder";
import { leccion04 } from "./lessons/04-fabrica-con-registro";

import { practice } from "./practice";

export const pa2PatronesCreacionales = defineUnit({
  slug: "pa2-16-patrones-creacionales",
  title: "Patrones de diseño creacionales",
  description:
    "Controla cómo nacen los objetos con Singleton, Factory Method y Builder, y construye fábricas extensibles con un registro de creadores.",
  icon: "🏭",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
