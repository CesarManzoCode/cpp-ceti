import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-sdl";
import { leccion02 } from "./lessons/02-owasp-top10";
import { leccion03 } from "./lessons/03-revision-codigo";
import { leccion04 } from "./lessons/04-dependencias-secretos-config";

import { practice } from "./practice";

export const segU09CicloSeguro = defineUnit({
  slug: "seg-09-ciclo-seguro",
  title: "Ciclo de desarrollo seguro",
  description:
    "Integra la seguridad en cada fase del desarrollo (SDL), clasifica hallazgos con el OWASP Top 10, revisa código con lista de verificación y cuida dependencias, secretos y configuración.",
  icon: "🔄",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
