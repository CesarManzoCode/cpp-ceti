import { defineCourse } from "../../authoring";

import { web1ComoFuncionaLaWeb } from "./units/01-como-funciona-la-web";
import { web1TextoEnlaces } from "./units/02-texto-enlaces";
import { web1ImagenesMultimediaTablas } from "./units/03-imagenes-multimedia-tablas";
import { web1Formularios } from "./units/04-formularios";
import { web1SemanticaAccesibilidad } from "./units/05-semantica-accesibilidad";
import { web1CssFundamentos } from "./units/06-css-fundamentos";
import { web1CajaPosicionamiento } from "./units/07-caja-posicionamiento";
import { web1Flexbox } from "./units/08-flexbox";
import { web1GridResponsivo } from "./units/09-grid-responsivo";
import { web1JavascriptIntegrador } from "./units/10-javascript-integrador";

// =====================================================================
// Paquete de curso: Programación Web I.
//
// Temario DISEÑADO A PARTIR DEL NOMBRE de la materia: el programa oficial
// del CETI no estuvo accesible al redactarlo. Sigue la secuencia clásica
// de una primera materia de desarrollo web: cómo funciona la web, HTML
// (texto, enlaces, multimedia, tablas, formularios), semántica y
// accesibilidad, CSS (fundamentos, modelo de caja y posicionamiento,
// flexbox, grid y diseño responsivo) y primeros pasos de JavaScript con un
// proyecto integrador. Programación Web II continúa desde aquí.
//
// Semestre SUPUESTO: 4.º (sección curricular `s4-programacion-web-1`);
// ajústalo cuando se confirme contra el plan oficial.
//
// Lenguaje `web` con perfil `web-dom-quickjs`: cada reto es un documento
// HTML completo (CSS y JavaScript en línea, nada externo) que el servidor
// carga con happy-dom + QuickJS. En este perfil `testCases[].stdin` NO es
// entrada: es la COMPROBACIÓN (JavaScript con `print`, `texto`, `cuenta`,
// `attr`, `css`, `color`, `click`, `escribir`, directivas `@ancho`,
// `@prompt`...) y `expectedStdout` es lo que esa comprobación imprime. Ver
// docs/vista-previa-web.md (sección 4) antes de editar un reto.
// =====================================================================

export const programacionWeb1 = defineCourse({
  slug: "programacion-web-1",
  title: "Programación Web I",
  description:
    "Construye páginas web desde cero: HTML semántico y accesible, formularios, CSS con flexbox y grid, diseño responsivo y tus primeros pasos con JavaScript.",
  subjectName: "Programación Web I",
  academicContext: "CETI · Tecnólogo en Desarrollo de Software",
  language: "web",
  executionProfile: "web-dom-quickjs",
  curriculum: [
    {
      key: "s4-programacion-web-1",
      semester: 4,
      subjectName: "Programación Web I",
      units: [
        web1ComoFuncionaLaWeb,
        web1TextoEnlaces,
        web1ImagenesMultimediaTablas,
        web1Formularios,
        web1SemanticaAccesibilidad,
        web1CssFundamentos,
        web1CajaPosicionamiento,
        web1Flexbox,
        web1GridResponsivo,
        web1JavascriptIntegrador,
      ],
    },
  ],
});
