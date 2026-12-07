import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-responsabilidades";
import { leccion02 } from "./lessons/02-eventos-timebox";
import { leccion03 } from "./lessons/03-artefactos-compromisos";
import { leccion04 } from "./lessons/04-sprint-contenedor";

import { practice } from "./practice";

export const mm2MarcoScrum = defineUnit({
  slug: "mm2-02-marco-scrum",
  title: "El marco Scrum",
  description:
    "Distingue las responsabilidades de Product Owner, Scrum Master y Developers, respeta el time-box de cada evento y relaciona cada artefacto con su compromiso.",
  icon: "🏉",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
