import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-lista-blanca";
import { leccion02 } from "./lessons/02-tipo-longitud-rango-formato";
import { leccion03 } from "./lessons/03-canonicalizacion";
import { leccion04 } from "./lessons/04-rechazar-temprano";

import { practice } from "./practice";

export const segU03ValidacionEntradas = defineUnit({
  slug: "seg-03-validacion-entradas",
  title: "Validación de entradas",
  description:
    "Valida con lista blanca, revisa tipo, longitud, rango y formato, canonicaliza antes de comparar y rechaza temprano en el servidor, aunque el cliente ya haya validado.",
  icon: "🚧",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
