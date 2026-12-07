import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-addeventlistener";
import { leccion02 } from "./lessons/02-objeto-evento";
import { leccion03 } from "./lessons/03-burbujeo-delegacion";
import { leccion04 } from "./lessons/04-teclado-input-preventdefault";

import { practice } from "./practice";

export const web2Eventos = defineUnit({
  slug: "web2-03-eventos",
  title: "Eventos",
  description:
    "Reacciona a lo que hace el usuario: addEventListener, el objeto evento y su target, burbujeo y delegación, preventDefault, teclado e input.",
  icon: "🖱️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
