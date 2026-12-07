import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-leer-valores";
import { leccion02 } from "./lessons/02-validar-en-cliente";
import { leccion03 } from "./lessons/03-mensajes-accesibles";
import { leccion04 } from "./lessons/04-deshabilitar-y-servidor";

import { practice } from "./practice";

export const web2Formularios = defineUnit({
  slug: "web2-04-formularios",
  title: "Formularios con JavaScript",
  description:
    "Lee los valores de un formulario, valídalos en el cliente con mensajes de error accesibles, deshabilita el envío cuando conviene y entiende por qué el servidor debe validar de nuevo.",
  icon: "📝",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
