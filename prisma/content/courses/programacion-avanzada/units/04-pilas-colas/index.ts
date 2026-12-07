import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-pila-con-arreglo";
import { leccion02 } from "./lessons/02-pila-nodos-parentesis";
import { leccion03 } from "./lessons/03-notacion-postfija";
import { leccion04 } from "./lessons/04-cola-circular";
import { leccion05 } from "./lessons/05-cola-nodos-turnos";

import { practice } from "./practice";

export const pa1PilasColas = defineUnit({
  slug: "pa1-04-pilas-colas",
  title: "Pilas y colas implementadas a mano",
  description:
    "Construye pilas y colas con arreglos y con nodos, y úsalas para validar paréntesis, evaluar notación postfija, manejar una cola circular y simular turnos.",
  icon: "📚",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04, leccion05],
  practice,
});
