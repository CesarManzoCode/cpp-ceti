import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-caracteristicas-etiquetas";
import { leccion02 } from "./lessons/02-normalizacion-min-max";
import { leccion03 } from "./lessons/03-entrenamiento-prueba";
import { leccion04 } from "./lessons/04-metricas-clasificacion";

import { practice } from "./practice";

export const aiDatosAprendizaje = defineUnit({
  slug: "ai-06-datos-aprendizaje-automatico",
  title: "Datos para aprendizaje automático",
  description:
    "Prepara y evalúa datos como lo exige el aprendizaje automático: características y etiquetas, normalización min‑max, división entrenamiento/prueba, exactitud, matriz de confusión, precisión y exhaustividad.",
  icon: "📊",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
