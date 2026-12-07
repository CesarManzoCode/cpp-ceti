import { defineCourse } from "../../authoring";

import { aiAgentes } from "./units/01-agentes";
import { aiBusquedaNoInformada } from "./units/02-busqueda-no-informada";
import { aiBusquedaInformada } from "./units/03-busqueda-informada";
import { aiSistemasReglas } from "./units/04-sistemas-reglas";
import { aiLogicaDifusa } from "./units/05-logica-difusa";
import { aiDatosAprendizaje } from "./units/06-datos-aprendizaje";
import { aiClasificacion } from "./units/07-clasificacion";
import { aiRegresionPerceptron } from "./units/08-regresion-perceptron";
import { aiAgrupamientoEvolutivo } from "./units/09-agrupamiento-evolutivo";
import { aiPlnIntegrador } from "./units/10-pln-integrador";

// =====================================================================
// Paquete de curso: Aplicaciones inteligentes.
//
// - Temario: se diseñó a partir del NOMBRE de la materia ("Aplicaciones
//   Inteligentes", Tecnólogo en Desarrollo de Software del CETI). El
//   programa oficial del CETI no fue accesible al redactar este curso, así
//   que las 10 unidades siguen la secuencia clásica de una introducción a la
//   IA aplicada: agentes, búsqueda (no informada e informada), sistemas
//   basados en reglas, lógica difusa, datos para aprendizaje automático,
//   clasificación, regresión/perceptrón, agrupamiento/algoritmos evolutivos
//   y PLN con un integrador y un bloque de ética.
// - Semestre: 8 es un SUPUESTO (materia de especialidad de fin de carrera);
//   ajústalo cuando se confirme contra el plan oficial.
// - Lenguaje: C# (`csharp-mono-6.12`). La plataforma sólo ejecuta C++, C# y
//   SQL; se eligió C# porque el estudiante ya lo domina desde POO. Todos los
//   algoritmos se implementan DESDE CERO (sin librerías de IA), con datos
//   pequeños leídos de stdin y salida determinista: los desempates se fijan
//   en cada enunciado y la "aleatoriedad" de los algoritmos evolutivos llega
//   como entrada. Decimales siempre con InvariantCulture.
// =====================================================================

export const aplicacionesInteligentes = defineCourse({
  slug: "aplicaciones-inteligentes",
  title: "Aplicaciones inteligentes",
  description:
    "Construye desde cero en C# los algoritmos detrás de las aplicaciones inteligentes: agentes, búsqueda, reglas, lógica difusa, aprendizaje automático, algoritmos evolutivos y procesamiento de lenguaje natural.",
  subjectName: "Aplicaciones inteligentes",
  academicContext: "CETI · Tecnólogo en Desarrollo de Software",
  language: "csharp",
  executionProfile: "csharp-mono-6.12",
  curriculum: [
    {
      key: "s8-aplicaciones-inteligentes",
      semester: 8,
      subjectName: "Aplicaciones Inteligentes",
      units: [
        aiAgentes,
        aiBusquedaNoInformada,
        aiBusquedaInformada,
        aiSistemasReglas,
        aiLogicaDifusa,
        aiDatosAprendizaje,
        aiClasificacion,
        aiRegresionPerceptron,
        aiAgrupamientoEvolutivo,
        aiPlnIntegrador,
      ],
    },
  ],
});
