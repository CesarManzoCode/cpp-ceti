import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-con-y-sin-signo";
import { leccion02 } from "./lessons/02-punto-fijo";
import { leccion03 } from "./lessons/03-ieee-754";
import { leccion04 } from "./lessons/04-texto-y-endianness";

import { practice } from "./practice";

export const aocRepresentacionDatos = defineUnit({
  slug: "aoc-03-representacion-datos",
  title: "Representación de datos",
  description:
    "Enteros con y sin signo, punto fijo, IEEE 754 de precisión simple, ASCII y UTF-8, y orden de bytes en memoria.",
  icon: "🧬",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
