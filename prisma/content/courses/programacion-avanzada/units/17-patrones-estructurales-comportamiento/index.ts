import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-adapter";
import { leccion02 } from "./lessons/02-decorator";
import { leccion03 } from "./lessons/03-strategy";
import { leccion04 } from "./lessons/04-command";
import { leccion05 } from "./lessons/05-template-method";

import { practice } from "./practice";

export const pa2PatronesEstructuralesComportamiento = defineUnit({
  slug: "pa2-17-patrones-estructurales-comportamiento",
  title: "Patrones estructurales y de comportamiento",
  description:
    "Adapta interfaces incompatibles, agrega capas con Decorator e intercambia comportamiento con Strategy, Command y Template Method.",
  icon: "🧩",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
