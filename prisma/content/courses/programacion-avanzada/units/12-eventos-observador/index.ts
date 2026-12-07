import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-de-delegado-a-evento";
import { leccion02 } from "./lessons/02-eventhandler-eventargs";
import { leccion03 } from "./lessons/03-patron-observador";
import { leccion04 } from "./lessons/04-desuscribir";

import { practice } from "./practice";

export const pa2EventosObservador = defineUnit({
  slug: "pa2-12-eventos-observador",
  title: "Eventos y el patrón Observador",
  description:
    "Publica eventos con `event` y `EventHandler<T>`, construye el patrón Observador con interfaces y aprende a suscribir y desuscribir sin fugas.",
  icon: "📣",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
