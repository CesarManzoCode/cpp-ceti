import { defineCourse } from "../../authoring";

import { mm2ManifiestoAgil } from "./units/01-manifiesto-agil";
import { mm2MarcoScrum } from "./units/02-marco-scrum";
import { mm2BacklogHistorias } from "./units/03-backlog-historias";
import { mm2Priorizacion } from "./units/04-priorizacion";
import { mm2Estimacion } from "./units/05-estimacion";
import { mm2SprintPlanning } from "./units/06-sprint-planning";
import { mm2EjecucionDaily } from "./units/07-ejecucion-daily";
import { mm2SeguimientoMetricas } from "./units/08-seguimiento-metricas";
import { mm2ReviewRetroPracticas } from "./units/09-review-retro-practicas";
import { mm2ProyectoIntegrador } from "./units/10-proyecto-integrador";

// =====================================================================
// Paquete de curso: Modelos y métodos de desarrollo de software II.
//
// El programa oficial del CETI para esta materia no estuvo accesible: el
// temario se diseñó a partir del nombre de la materia y como continuación
// de MM I (S5: cascada, requisitos, UML, Git, pruebas, SOLID, incrementos),
// sin repetir esos temas. El semestre (S6) es un supuesto.
//
// Foco: métodos ágiles con Scrum de punta a punta (manifiesto, marco,
// backlog e historias, priorización, estimación, Sprint Planning, ejecución
// y Daily, métricas, review/retro y prácticas técnicas de XP, proyecto
// integrador). La práctica en C# modela el proceso (HistoriaUsuario, Sprint,
// Tablero...) leyendo siempre de stdin. Las 10 unidades nacen
// `published: true`.
// =====================================================================

export const modelosMetodosDesarrolloSoftware2 = defineCourse({
  slug: "modelos-metodos-desarrollo-software-2",
  title: "Modelos y métodos de desarrollo de software II",
  description:
    "Aplica Scrum de punta a punta: historias de usuario, priorización, estimación, sprints, métricas y mejora continua, modelando el proceso con C#.",
  subjectName: "Modelos y métodos de desarrollo de software II",
  academicContext: "CETI · Tecnólogo en Desarrollo de Software",
  language: "csharp",
  executionProfile: "csharp-mono-6.12",
  curriculum: [
    {
      key: "s6-modelos-metodos-desarrollo-software-2",
      semester: 6,
      subjectName: "Modelos y Métodos de Desarrollo de Software II",
      units: [
        mm2ManifiestoAgil,
        mm2MarcoScrum,
        mm2BacklogHistorias,
        mm2Priorizacion,
        mm2Estimacion,
        mm2SprintPlanning,
        mm2EjecucionDaily,
        mm2SeguimientoMetricas,
        mm2ReviewRetroPracticas,
        mm2ProyectoIntegrador,
      ],
    },
  ],
});
