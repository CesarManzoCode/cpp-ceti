import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-casos-abusivos";
import { leccion02 } from "./lessons/02-fuzzing-entradas-limite";
import { leccion03 } from "./lessons/03-regresion-vulnerabilidades";
import { leccion04 } from "./lessons/04-auditoria-modulo";

import { practice } from "./practice";

export const segU10PruebasIntegrador = defineUnit({
  slug: "seg-10-pruebas-integrador",
  title: "Pruebas de seguridad e integrador",
  description:
    "Convierte casos de abuso en pruebas, ataca tu propio código con entradas límite, protege cada corrección con pruebas de regresión y audita y corrige un módulo completo.",
  icon: "🏁",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
