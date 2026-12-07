import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-burndown";
import { leccion02 } from "./lessons/02-burnup";
import { leccion03 } from "./lessons/03-velocidad-predictibilidad";
import { leccion04 } from "./lessons/04-dod-deuda-tecnica";

import { practice } from "./practice";

export const mm2SeguimientoMetricas = defineUnit({
  slug: "mm2-08-seguimiento-metricas",
  title: "Seguimiento y métricas",
  description:
    "Sigue el sprint con burndown y burnup, evalúa la velocidad y la predictibilidad del equipo y aplica la Definition of Done al incremento sin esconder la deuda técnica.",
  icon: "📉",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
