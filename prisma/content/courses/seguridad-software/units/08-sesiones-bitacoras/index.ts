import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-tokens-aleatorios";
import { leccion02 } from "./lessons/02-expiracion-invalidacion";
import { leccion03 } from "./lessons/03-errores-sin-filtrar";
import { leccion04 } from "./lessons/04-bitacoras-enmascarar";

import { practice } from "./practice";

export const segU08SesionesBitacoras = defineUnit({
  slug: "seg-08-sesiones-bitacoras",
  title: "Sesiones, errores y bitácoras",
  description:
    "Genera tokens de sesión con un generador criptográfico, haz que expiren y se invaliden, responde errores sin filtrar detalles y registra eventos de seguridad enmascarando los datos sensibles.",
  icon: "📋",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
