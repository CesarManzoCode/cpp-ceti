import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-estado-fuente-de-verdad";
import { leccion02 } from "./lessons/02-filtros-y-contadores";
import { leccion03 } from "./lessons/03-localstorage-json";
import { leccion04 } from "./lessons/04-estado-persistente";

import { practice } from "./practice";

export const web2EstadoInterfaz = defineUnit({
  slug: "web2-05-estado-interfaz",
  title: "Estado e interfaz",
  description:
    "Usa un arreglo u objeto como fuente de verdad, renderiza la interfaz a partir del estado, deriva filtros y contadores, y persiste con localStorage y JSON.",
  icon: "🧠",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
