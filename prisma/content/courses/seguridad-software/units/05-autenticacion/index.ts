import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-politica-contrasenas";
import { leccion02 } from "./lessons/02-hash-con-sal";
import { leccion03 } from "./lessons/03-tiempo-constante";
import { leccion04 } from "./lessons/04-bloqueo-mfa";

import { practice } from "./practice";

export const segU05Autenticacion = defineUnit({
  slug: "seg-05-autenticacion",
  title: "Autenticación y contraseñas",
  description:
    "Define políticas de contraseña razonables, guarda hashes con sal y algoritmo lento, compara en tiempo constante, bloquea intentos repetidos y entiende cómo funciona un segundo factor TOTP.",
  icon: "🔑",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
