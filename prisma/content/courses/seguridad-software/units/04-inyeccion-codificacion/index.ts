import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-inyeccion-sql";
import { leccion02 } from "./lessons/02-inyeccion-comandos";
import { leccion03 } from "./lessons/03-xss-codificacion";
import { leccion04 } from "./lessons/04-path-traversal";

import { practice } from "./practice";

export const segU04Inyeccion = defineUnit({
  slug: "seg-04-inyeccion-codificacion",
  title: "Inyección y codificación de salida",
  description:
    "Entiende por qué concatenar entrada en SQL o en comandos es peligroso, usa consultas parametrizadas, codifica la salida HTML contra XSS y bloquea el path traversal normalizando rutas.",
  icon: "💉",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
