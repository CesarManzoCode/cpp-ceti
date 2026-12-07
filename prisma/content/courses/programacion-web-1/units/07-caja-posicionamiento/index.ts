import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-modelo-de-caja";
import { leccion02 } from "./lessons/02-box-sizing";
import { leccion03 } from "./lessons/03-display";
import { leccion04 } from "./lessons/04-position";

import { practice } from "./practice";

export const web1CajaPosicionamiento = defineUnit({
  slug: "web1-07-caja-posicionamiento",
  title: "Modelo de caja y posicionamiento",
  description:
    "margin, padding y border, box-sizing, display block, inline, inline-block y none, y position relative, absolute, fixed y sticky.",
  icon: "📦",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
