import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-hechos-y-reglas";
import { leccion02 } from "./lessons/02-encadenamiento-adelante";
import { leccion03 } from "./lessons/03-resolucion-conflictos";
import { leccion04 } from "./lessons/04-sistema-experto";

import { practice } from "./practice";

export const aiSistemasReglas = defineUnit({
  slug: "ai-04-sistemas-basados-en-reglas",
  title: "Sistemas basados en reglas",
  description:
    "Representa conocimiento con hechos y reglas si‑entonces, programa un motor de encadenamiento hacia adelante, resuelve conflictos entre reglas y arma un sistema experto de diagnóstico que explica sus conclusiones.",
  icon: "📜",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
