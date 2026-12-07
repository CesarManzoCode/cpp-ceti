import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-mini-aserciones";
import { leccion02 } from "./lessons/02-casos-de-prueba";
import { leccion03 } from "./lessons/03-dobles-de-prueba";
import { leccion04 } from "./lessons/04-reflexion";
import { leccion05 } from "./lessons/05-atributos-descubrir-pruebas";

import { practice } from "./practice";

export const pa2PruebasReflexion = defineUnit({
  slug: "pa2-19-pruebas-reflexion",
  title: "Pruebas unitarias y reflexión",
  description:
    "Construye un mini marco de pruebas: aserciones, casos de borde, dobles de prueba con inyección de dependencias y un corredor que descubre pruebas con reflexión y atributos.",
  icon: "🧪",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
