import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-fetch-get-json";
import { leccion02 } from "./lessons/02-carga-y-error";
import { leccion03 } from "./lessons/03-post-json";
import { leccion04 } from "./lessons/04-busqueda-resultados";

import { practice } from "./practice";

export const web2Fetch = defineUnit({
  slug: "web2-07-fetch",
  title: "Consumo de APIs con fetch",
  description:
    "Pide y envía JSON con fetch: GET y POST, estados de carga y error, parámetros de búsqueda y resultados pintados en la página.",
  icon: "🌐",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
