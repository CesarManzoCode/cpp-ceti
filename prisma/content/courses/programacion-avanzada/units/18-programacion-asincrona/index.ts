import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-task-y-task-t";
import { leccion02 } from "./lessons/02-async-await";
import { leccion03 } from "./lessons/03-whenall";
import { leccion04 } from "./lessons/04-cancelacion";

import { practice } from "./practice";

export const pa2ProgramacionAsincrona = defineUnit({
  slug: "pa2-18-programacion-asincrona",
  title: "Programación asíncrona",
  description:
    "Lanza trabajo con Task y Task<T>, espera sin bloquear con async/await, combina tareas con WhenAll y cancela de forma cooperativa con CancellationToken.",
  icon: "⏳",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
