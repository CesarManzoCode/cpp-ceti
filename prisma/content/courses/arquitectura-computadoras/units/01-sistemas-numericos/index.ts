import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-bits-y-posiciones";
import { leccion02 } from "./lessons/02-divisiones-sucesivas";
import { leccion03 } from "./lessons/03-octal-hexadecimal";
import { leccion04 } from "./lessons/04-conversiones-entre-bases";

import { practice } from "./practice";

export const aocSistemasNumericos = defineUnit({
  slug: "aoc-01-sistemas-numericos",
  title: "Sistemas numéricos",
  description:
    "Binario, octal y hexadecimal: bits, nibbles y bytes, y conversiones por posiciones y por divisiones sucesivas.",
  icon: "🔢",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
