import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-cliente-servidor";
import { leccion02 } from "./lessons/02-url";
import { leccion03 } from "./lessons/03-navegador-dom";
import { leccion04 } from "./lessons/04-documento-html5";

import { practice } from "./practice";

export const web1ComoFuncionaLaWeb = defineUnit({
  slug: "web1-01-como-funciona-la-web",
  title: "Cómo funciona la web",
  description:
    "Cliente y servidor, HTTP y URL, qué hace el navegador con el HTML y el esqueleto de un documento HTML5 con su head y su body.",
  icon: "🌐",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
