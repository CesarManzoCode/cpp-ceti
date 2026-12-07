import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-variables-consola";
import { leccion02 } from "./lessons/02-funciones";
import { leccion03 } from "./lessons/03-seleccionar-cambiar";
import { leccion04 } from "./lessons/04-eventos-click";
import { leccion05 } from "./lessons/05-integrador";

import { practice } from "./practice";

export const web1JavascriptIntegrador = defineUnit({
  slug: "web1-10-javascript-integrador",
  title: "Primeros pasos con JavaScript e integrador",
  description:
    "Variables, funciones y decisiones; seleccionar elementos, cambiar su texto y responder a clics; proyecto integrador.",
  icon: "⚡",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
