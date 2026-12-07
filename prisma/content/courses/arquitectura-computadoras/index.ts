import { defineCourse } from "../../authoring";

import { aocSistemasNumericos } from "./units/01-sistemas-numericos";
import { aocAritmeticaBinaria } from "./units/02-aritmetica-binaria";
import { aocRepresentacionDatos } from "./units/03-representacion-datos";
import { aocAlgebraBoole } from "./units/04-algebra-boole";
import { aocCircuitosCombinacionales } from "./units/05-circuitos-combinacionales";
import { aocCircuitosSecuenciales } from "./units/06-circuitos-secuenciales";
import { aocVonNeumann } from "./units/07-von-neumann";
import { aocEnsamblador } from "./units/08-ensamblador";
import { aocJerarquiaMemoria } from "./units/09-jerarquia-memoria";
import { aocEsRendimiento } from "./units/10-es-rendimiento";

// =====================================================================
// Paquete de curso: Arquitectura y organización de computadoras.
//
// - Temario: se diseñó a partir del NOMBRE de la materia ("Arquitectura y
//   Organización de Computadoras", Tecnólogo en Desarrollo de Software del
//   CETI). El programa oficial del CETI no fue accesible al redactar este
//   curso, así que las 10 unidades siguen la secuencia clásica de la
//   materia: sistemas numéricos, aritmética binaria, representación de
//   datos, álgebra de Boole y compuertas, circuitos combinacionales,
//   circuitos secuenciales, arquitectura de von Neumann, conjunto de
//   instrucciones y ensamblador, jerarquía de memoria, y E/S y rendimiento
//   (con un simulador de CPU integrador).
// - Semestre: 2 es un SUPUESTO; ajústalo cuando se confirme contra el plan
//   oficial.
// - Lenguaje: C++ (`cpp17-wandbox`). La práctica SIMULA el hardware en C++
//   (compuertas, sumadores, flip-flops, CPU, caché, pipeline) con datos
//   leídos de stdin y salida determinista con formato fijo.
// =====================================================================

export const arquitecturaComputadoras = defineCourse({
  slug: "arquitectura-computadoras",
  title: "Arquitectura y organización de computadoras",
  description:
    "Entiende cómo funciona una computadora por dentro, de los bits y las compuertas lógicas a la CPU, la memoria caché y el pipeline, simulando cada pieza en C++.",
  subjectName: "Arquitectura y organización de computadoras",
  academicContext: "CETI · Tecnólogo en Desarrollo de Software",
  language: "cpp",
  executionProfile: "cpp17-wandbox",
  curriculum: [
    {
      key: "s2-arquitectura-organizacion-computadoras",
      semester: 2,
      subjectName: "Arquitectura y Organización de Computadoras",
      units: [
        aocSistemasNumericos,
        aocAritmeticaBinaria,
        aocRepresentacionDatos,
        aocAlgebraBoole,
        aocCircuitosCombinacionales,
        aocCircuitosSecuenciales,
        aocVonNeumann,
        aocEnsamblador,
        aocJerarquiaMemoria,
        aocEsRendimiento,
      ],
    },
  ],
});
