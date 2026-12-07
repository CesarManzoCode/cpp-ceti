import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-encabezados-parrafos";
import { leccion02 } from "./lessons/02-listas";
import { leccion03 } from "./lessons/03-enlaces";
import { leccion04 } from "./lessons/04-enfasis-comentarios";

import { practice } from "./practice";

export const web1TextoEnlaces = defineUnit({
  slug: "web1-02-texto-enlaces",
  title: "Texto, enlaces y semántica básica",
  description:
    "Encabezados en jerarquía, párrafos, listas, enlaces internos y externos, énfasis y comentarios.",
  icon: "📝",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
