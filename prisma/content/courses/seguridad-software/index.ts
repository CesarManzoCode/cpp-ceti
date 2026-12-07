import { defineCourse } from "../../authoring";

import { segU01Fundamentos } from "./units/01-fundamentos";
import { segU02ModeladoAmenazas } from "./units/02-modelado-amenazas";
import { segU03ValidacionEntradas } from "./units/03-validacion-entradas";
import { segU04Inyeccion } from "./units/04-inyeccion-codificacion";
import { segU05Autenticacion } from "./units/05-autenticacion";
import { segU06Autorizacion } from "./units/06-autorizacion";
import { segU07Criptografia } from "./units/07-criptografia";
import { segU08SesionesBitacoras } from "./units/08-sesiones-bitacoras";
import { segU09CicloSeguro } from "./units/09-ciclo-seguro";
import { segU10PruebasIntegrador } from "./units/10-pruebas-integrador";

// =====================================================================
// Paquete de curso: Seguridad en software.
//
// El temario se diseñó a partir del NOMBRE de la materia: el programa
// oficial del CETI no estuvo accesible al redactarlo. El semestre (7) es
// una suposición; ajústalo cuando se confirme contra el plan de estudios.
//
// 10 unidades en una sola CurriculumSection semestral, lenguaje C#
// (perfil csharp-mono-6.12). Enfoque exclusivamente defensivo: todos los
// retos construyen, prueban o auditan código propio; nada se dirige contra
// sistemas de terceros. Los retos con hashes o tokens nunca imprimen el
// valor: imprimen propiedades verificables (COINCIDE, longitud, VALIDO).
// =====================================================================

export const seguridadSoftware = defineCourse({
  slug: "seguridad-software",
  title: "Seguridad en software",
  description:
    "Escribe software que resiste ataques: modela amenazas, valida entradas, evita inyecciones, protege contraseñas, permisos y sesiones, y prueba tu propio código como lo haría un atacante.",
  subjectName: "Seguridad en software",
  academicContext: "CETI · Tecnólogo en Desarrollo de Software",
  language: "csharp",
  executionProfile: "csharp-mono-6.12",
  curriculum: [
    {
      key: "s7-seguridad-software",
      semester: 7,
      subjectName: "Seguridad en Software",
      units: [
        segU01Fundamentos,
        segU02ModeladoAmenazas,
        segU03ValidacionEntradas,
        segU04Inyeccion,
        segU05Autenticacion,
        segU06Autorizacion,
        segU07Criptografia,
        segU08SesionesBitacoras,
        segU09CicloSeguro,
        segU10PruebasIntegrador,
      ],
    },
  ],
});
