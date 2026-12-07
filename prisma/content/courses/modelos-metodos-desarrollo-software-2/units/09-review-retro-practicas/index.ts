import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-sprint-review";
import { leccion02 } from "./lessons/02-retrospectiva";
import { leccion03 } from "./lessons/03-tdd";
import { leccion04 } from "./lessons/04-ci-xp-kanban";

import { practice } from "./practice";

export const mm2ReviewRetroPracticas = defineUnit({
  slug: "mm2-09-review-retro-practicas",
  title: "Sprint Review, Retrospectiva y prácticas técnicas ágiles",
  description:
    "Convierte el feedback de la review en backlog, saca acciones de mejora de la retrospectiva y aplica prácticas de XP: TDD, integración continua, refactorización y programación en pareja.",
  icon: "🔁",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
