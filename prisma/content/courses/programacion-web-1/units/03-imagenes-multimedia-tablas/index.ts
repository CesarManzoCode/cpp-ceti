import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-imagenes-alt";
import { leccion02 } from "./lessons/02-figure-figcaption";
import { leccion03 } from "./lessons/03-audio-video";
import { leccion04 } from "./lessons/04-tablas";

import { practice } from "./practice";

export const web1ImagenesMultimediaTablas = defineUnit({
  slug: "web1-03-imagenes-multimedia-tablas",
  title: "Imágenes, multimedia y tablas",
  description:
    "Imágenes con texto alternativo, figuras con pie de foto, audio y video con controles, y tablas de datos con caption, thead, tbody y colspan.",
  icon: "🖼️",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
