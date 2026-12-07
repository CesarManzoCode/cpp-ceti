import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-settimeout-callbacks";
import { leccion02 } from "./lessons/02-promesas";
import { leccion03 } from "./lessons/03-async-await-try-catch";
import { leccion04 } from "./lessons/04-serie-y-paralelo";

import { practice } from "./practice";

export const web2Asincronia = defineUnit({
  slug: "web2-06-asincronia",
  title: "Asincronía",
  description:
    "Programa lo que pasa después: setTimeout y callbacks, promesas, async/await con try/catch, y tareas en serie o en paralelo con Promise.all.",
  icon: "⏳",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
