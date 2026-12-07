import { defineUnit } from "../../../../authoring";

import { leccion01 } from "./lessons/01-grid-basico";
import { leccion02 } from "./lessons/02-grid-areas";
import { leccion03 } from "./lessons/03-viewport-unidades";
import { leccion04 } from "./lessons/04-media-queries";

import { practice } from "./practice";

export const web1GridResponsivo = defineUnit({
  slug: "web1-09-grid-responsivo",
  title: "CSS Grid y diseño responsivo",
  description:
    "grid-template-columns, repeat, fr, gap y áreas; meta viewport, unidades relativas, media queries y diseño mobile-first.",
  icon: "🧩",
  published: true,
  lessons: [leccion01, leccion02, leccion03, leccion04],
  practice,
});
