import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-triada-cid";
import { leccion02 } from "./lessons/02-activo-amenaza-vulnerabilidad";
import { leccion03 } from "./lessons/03-defensa-en-profundidad";
import { leccion04 } from "./lessons/04-tipos-de-controles";

import { practice } from "./practice";

export const segU01Fundamentos = defineUnit({
  slug: "seg-01-fundamentos",
  title: "Fundamentos de la seguridad",
  description:
    "Confidencialidad, integridad y disponibilidad; activo, amenaza, vulnerabilidad y riesgo; y defensa en profundidad con controles preventivos, detectivos y correctivos, todo traducido a código.",
  icon: "🛡️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
