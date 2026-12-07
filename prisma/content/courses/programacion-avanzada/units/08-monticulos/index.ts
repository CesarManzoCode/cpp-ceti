import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-heap-en-arreglo";
import { leccion02 } from "./lessons/02-subir-insertar";
import { leccion03 } from "./lessons/03-bajar-extraer";
import { leccion04 } from "./lessons/04-heap-sort";
import { leccion05 } from "./lessons/05-cola-prioridad-atencion";

import { practice } from "./practice";

export const pa1Monticulos = defineUnit({
  slug: "pa1-08-monticulos",
  title: "Montículos y colas de prioridad",
  description:
    "Implementa un heap binario sobre un arreglo: subir, bajar, heap sort y una cola de prioridad para atender primero lo más urgente.",
  icon: "⛰️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
