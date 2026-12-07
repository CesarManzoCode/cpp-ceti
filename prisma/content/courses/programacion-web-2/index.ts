import { defineCourse } from "../../authoring";

import { web2JavascriptCliente } from "./units/01-javascript-cliente";
import { web2Dom } from "./units/02-dom";
import { web2Eventos } from "./units/03-eventos";
import { web2Formularios } from "./units/04-formularios";
import { web2EstadoInterfaz } from "./units/05-estado-interfaz";
import { web2Asincronia } from "./units/06-asincronia";
import { web2Fetch } from "./units/07-fetch";
import { web2Componentes } from "./units/08-componentes";
import { web2CssAvanzado } from "./units/09-css-avanzado";
import { web2Integrador } from "./units/10-integrador";

// =====================================================================
// Paquete de curso: Programación Web II.
//
// Temario DISEÑADO A PARTIR DEL NOMBRE de la materia: el programa oficial
// del CETI no estuvo accesible al redactarlo. Continúa a Programación
// Web I (HTML semántico, formularios, CSS, flexbox, grid, responsivo y
// primeros pasos de JS) y se concentra en JavaScript del lado del
// cliente: DOM, eventos, formularios, estado, asincronía, fetch,
// componentes accesibles, CSS para aplicaciones y un integrador.
//
// Semestre SUPUESTO: 5.º (sección curricular `s5-programacion-web-2`).
//
// Lenguaje `web` con perfil `web-dom-quickjs`: cada reto es un documento
// HTML completo (CSS y JavaScript en línea) que el servidor carga con
// happy-dom + QuickJS. En este perfil `testCases[].stdin` NO es entrada:
// es la COMPROBACIÓN (JavaScript con `print`, `texto`, `click`,
// `escribir`, `await esperar(ms)`, directivas `@fetch`, `@storage`...)
// y `expectedStdout` es lo que esa comprobación imprime. Ver
// docs/vista-previa-web.md (sección 4) antes de editar un reto.
// =====================================================================

export const programacionWeb2 = defineCourse({
  slug: "programacion-web-2",
  title: "Programación Web II",
  description:
    "Da vida a tus páginas con JavaScript: DOM, eventos, formularios, estado, asincronía, consumo de APIs con fetch y componentes accesibles, hasta construir una aplicación de una sola página.",
  subjectName: "Programación Web II",
  academicContext: "CETI · Tecnólogo en Desarrollo de Software",
  language: "web",
  executionProfile: "web-dom-quickjs",
  curriculum: [
    {
      key: "s5-programacion-web-2",
      semester: 5,
      subjectName: "Programación Web II",
      units: [
        web2JavascriptCliente,
        web2Dom,
        web2Eventos,
        web2Formularios,
        web2EstadoInterfaz,
        web2Asincronia,
        web2Fetch,
        web2Componentes,
        web2CssAvanzado,
        web2Integrador,
      ],
    },
  ],
});
