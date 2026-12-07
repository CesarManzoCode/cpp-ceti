import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-donde-va-el-css";
import { leccion02 } from "./lessons/02-selectores";
import { leccion03 } from "./lessons/03-cascada-especificidad";
import { leccion04 } from "./lessons/04-color-tipografia";

import { practice } from "./practice";

export const web1CssFundamentos = defineUnit({
  slug: "web1-06-css-fundamentos",
  title: "CSS: fundamentos",
  description:
    "Dónde va el CSS, selectores de tipo, clase, id y descendiente, cascada, especificidad, herencia, colores y tipografía.",
  icon: "🎨",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
