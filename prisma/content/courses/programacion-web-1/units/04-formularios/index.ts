import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-form-label";
import { leccion02 } from "./lessons/02-tipos-input";
import { leccion03 } from "./lessons/03-select-textarea-fieldset";
import { leccion04 } from "./lessons/04-validacion-nativa";

import { practice } from "./practice";

export const web1Formularios = defineUnit({
  slug: "web1-04-formularios",
  title: "Formularios",
  description:
    "form, label con for, tipos de input, select, textarea, fieldset y legend, y validación nativa con required, min, max y pattern.",
  icon: "📋",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
