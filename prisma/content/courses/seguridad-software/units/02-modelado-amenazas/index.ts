import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-stride";
import { leccion02 } from "./lessons/02-superficie-ataque";
import { leccion03 } from "./lessons/03-fronteras-confianza";
import { leccion04 } from "./lessons/04-matriz-riesgo";

import { practice } from "./practice";

export const segU02ModeladoAmenazas = defineUnit({
  slug: "seg-02-modelado-amenazas",
  title: "Modelado de amenazas y riesgo",
  description:
    "Identifica amenazas con STRIDE, mide la superficie de ataque, marca fronteras de confianza en el flujo de datos y prioriza mitigaciones con una matriz probabilidad × impacto.",
  icon: "🗺️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
