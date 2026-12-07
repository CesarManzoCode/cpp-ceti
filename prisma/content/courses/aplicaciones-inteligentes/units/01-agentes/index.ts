import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-aplicacion-inteligente";
import { leccion02 } from "./lessons/02-agente-y-entorno";
import { leccion03 } from "./lessons/03-agente-reactivo";
import { leccion04 } from "./lessons/04-tipos-de-entorno";

import { practice } from "./practice";

export const aiAgentes = defineUnit({
  slug: "ai-01-agentes-inteligentes",
  title: "IA y agentes inteligentes",
  description:
    "Qué hace inteligente a una aplicación: un agente que percibe su entorno, decide y actúa. Programa agentes por tabla y reactivos simples, y clasifica entornos por su dificultad.",
  icon: "🤖",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
