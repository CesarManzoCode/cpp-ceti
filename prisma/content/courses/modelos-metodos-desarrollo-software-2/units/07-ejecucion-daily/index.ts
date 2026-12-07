import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-tablero-estados";
import { leccion02 } from "./lessons/02-limites-wip";
import { leccion03 } from "./lessons/03-daily-scrum";
import { leccion04 } from "./lessons/04-kanban-flujo";

import { practice } from "./practice";

export const mm2EjecucionDaily = defineUnit({
  slug: "mm2-07-ejecucion-daily",
  title: "Ejecución y Daily Scrum",
  description:
    "Haz visible el trabajo en un tablero, respeta los límites WIP, conduce una Daily de 15 minutos con sus impedimentos y mide el flujo con Kanban.",
  icon: "📋",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
