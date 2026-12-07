import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-excepciones-personalizadas";
import { leccion02 } from "./lessons/02-filtros-when";
import { leccion03 } from "./lessons/03-finally-using";
import { leccion04 } from "./lessons/04-excepciones-vs-resultados";

import { practice } from "./practice";

export const pa2ExcepcionesRecursos = defineUnit({
  slug: "pa2-15-excepciones-recursos",
  title: "Excepciones avanzadas y recursos",
  description:
    "Diseña excepciones propias con datos, filtra con `when`, libera recursos con `finally`, `IDisposable` y `using`, y elige entre excepciones y resultados para validar.",
  icon: "🧯",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
