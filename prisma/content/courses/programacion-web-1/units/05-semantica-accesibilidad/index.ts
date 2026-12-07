import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-landmarks";
import { leccion02 } from "./lessons/02-jerarquia-titulos";
import { leccion03 } from "./lessons/03-alt-idioma";
import { leccion04 } from "./lessons/04-aria-orden";

import { practice } from "./practice";

export const web1SemanticaAccesibilidad = defineUnit({
  slug: "web1-05-semantica-accesibilidad",
  title: "HTML semántico y accesibilidad",
  description:
    "Regiones header, nav, main, section, article, aside y footer; un solo h1, textos alternativos, idioma, orden lógico y aria-label básico.",
  icon: "♿",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
