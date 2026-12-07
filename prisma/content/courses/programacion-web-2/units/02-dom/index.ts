import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-arbol-y-seleccion";
import { leccion02 } from "./lessons/02-texto-atributos-clases";
import { leccion03 } from "./lessons/03-crear-insertar-eliminar";
import { leccion04 } from "./lessons/04-pintar-lista";

import { practice } from "./practice";

export const web2Dom = defineUnit({
  slug: "web2-02-dom",
  title: "El DOM",
  description:
    "Recorre el árbol del documento: selecciona con querySelector/All, lee y cambia texto, atributos, clases y estilos, crea, inserta y elimina elementos, y pinta una lista a partir de un arreglo.",
  icon: "🌳",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
