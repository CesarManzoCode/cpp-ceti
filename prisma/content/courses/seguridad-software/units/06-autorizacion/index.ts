import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-rbac";
import { leccion02 } from "./lessons/02-minimo-privilegio";
import { leccion03 } from "./lessons/03-negar-por-defecto";
import { leccion04 } from "./lessons/04-idor";

import { practice } from "./practice";

export const segU06Autorizacion = defineUnit({
  slug: "seg-06-autorizacion",
  title: "Autorización y control de acceso",
  description:
    "Modela permisos con roles (RBAC) y matrices de permisos, aplica mínimo privilegio, niega por defecto y evita IDOR verificando que el recurso pertenezca a quien lo pide.",
  icon: "🚪",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
