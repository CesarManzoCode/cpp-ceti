# Vista previa y calificación de páginas web (HTML, CSS y JavaScript)

Programación Web I y II necesitan practicar **HTML y CSS**, y antes de esto la plataforma
sólo comparaba la salida de consola de un programa. Este documento explica lo que se
construyó para que una página web se pueda **ver** y **calificar** en Índice Cero, sin
romper ninguna regla de la arquitectura:

- el **curso** sigue siendo la fuente de verdad del lenguaje y de cómo se califica
  (`language: "web"`, `executionProfile: "web-dom-quickjs"`);
- toda ejecución sigue nombrando **un recurso** y el servidor deriva el perfil
  (`resolveExecutionTarget`), igual que C++, C# y SQL;
- la calificación sigue siendo **salida esperada vs. salida obtenida**, con la misma
  normalización (`buildTestResult`) y el mismo `TestCase` en la base de datos.

## 1. Piezas

| Pieza | Archivo | Qué hace |
| --- | --- | --- |
| Lenguaje y perfil | `src/lib/code-languages/index.ts` | `web` (Monaco `html`, `index.html`, fences `html/css/js`) con su único perfil `web-dom-quickjs`. |
| Migración | `prisma/migrations/20261207000000_add_web_language/` | `ALTER TYPE "ProgrammingLanguage" ADD VALUE 'web'`. Es el único cambio de esquema. |
| Ejecutor | `src/lib/executor/web/web-dom-executor.ts` | Implementa `CodeExecutor` para el perfil web. `getExecutorForProfile` lo enruta directo: no depende de `CODE_EXECUTOR_PROVIDER`. |
| Carga de la página | `src/lib/executor/web/run-page.ts` | happy-dom (sin JS) + QuickJS (WASM) + reloj virtual. |
| Puente DOM | `src/lib/executor/web/dom-bridge.ts` | Lista cerrada de operaciones que el sandbox puede pedirle al DOM del host. |
| Preludio del sandbox | `src/lib/executor/web/sandbox-prelude.ts` | `window`, `document`, eventos, temporizadores, `fetch` simulado, `localStorage` y la API de comprobación. |
| Formato de la comprobación | `src/lib/executor/web/check-program.ts` | Directivas `@ancho`, `@fetch`, `@storage`… + código. |
| Vista previa visual | `src/components/editor/web-preview.tsx` | Iframe aislado en el navegador del alumno (escritorio / móvil). |
| Verificador | `scripts/verify-content.ts` | Corre el contenido web con el MISMO ejecutor de producción. |

## 2. Cómo se ve: vista previa en el navegador

En los ejemplos ejecutables, los retos y la práctica de un curso `web`, debajo del editor
aparece **Vista previa**: un `<iframe srcdoc>` que se actualiza mientras el alumno escribe
(con un retardo de ~0.5 s), con botones *Escritorio* / *Móvil* (375 px) y *Recargar*.

Seguridad del iframe: `sandbox="allow-scripts allow-modals"` **sin** `allow-same-origin`,
sin `allow-forms` y sin `allow-top-navigation`. El documento corre con un origen opaco:
su JavaScript no puede leer cookies, la sesión ni el DOM de Índice Cero, y un formulario o
un enlace no sacan al alumno de la lección. Como un origen opaco no tiene `localStorage`,
se inyecta un sustituto en memoria (igual al de la calificación).

La vista previa **no califica**: es para mirar. Limitación conocida: `fetch` a rutas
relativas no tiene servidor detrás en la vista previa; esos datos sólo existen en la
calificación (ver `@fetch`).

## 3. Cómo se califica: en el servidor

«Ejecutar» y «Enviar solución» van al servidor, como en los demás lenguajes.

1. **happy-dom** analiza el documento del alumno (HTML + `<style>`) con la ejecución de
   JavaScript **desactivada** y sin cargar nada externo (scripts con `src`, hojas con
   `href`, imágenes, iframes, navegación). Da el árbol DOM, los selectores y
   `getComputedStyle` con la cascada, la herencia y las media queries según el ancho de la
   ventana.
2. Los `<script>` en línea del alumno corren en **QuickJS** (un intérprete de JavaScript
   compilado a WebAssembly): sin acceso a Node, al sistema de archivos, a la red ni a las
   variables de entorno; con límite de memoria (64 MB), de pila (1 MB) y de tiempo (4 s por
   carga). Su `document` es un puente hacia el árbol de happy-dom: cada operación pasa por
   una única función con una **lista cerrada** de operaciones y propiedades
   (`dom-bridge.ts`). Nunca se ejecuta JavaScript del alumno en el proceso de Node.
3. Se disparan `DOMContentLoaded` y `load`. Los scripts corren en orden de documento
   **después** de analizar toda la página (como `defer`).
4. «Ejecutar»: se devuelve lo que el alumno escribió con `console.log` (y los errores no
   atrapados en stderr). Los temporizadores pendientes corren con el reloj virtual.
5. «Enviar solución»: por cada caso de prueba se carga una página nueva y se corre la
   **comprobación** del caso. Lo que la comprobación imprime con `print(...)` se compara con
   `expectedStdout`.

Un error en un `<script>` no invalida la página (el navegador también la sigue pintando):
se reporta, pero decide la comprobación. Un ciclo infinito agota el tiempo → `time_limit`.

`Math.random` es determinista (semilla fija, `@semilla`) y `setTimeout`/`setInterval`
usan un **reloj virtual**: el tiempo sólo avanza cuando la comprobación espera
(`await esperar(ms)`), así que una calificación nunca depende de la velocidad del servidor.

## 4. Escribir un reto web (para autores de contenido)

En un curso `web`, `TestCase.stdin` **no es entrada**: es la **comprobación**, JavaScript de
confianza que escribe el autor y que corre sobre la página del alumno. Es el mismo truco que
SQL (allí `stdin` es el fixture): el contrato del caso de prueba y la base no cambian. En el
panel de ejemplos, un caso visible muestra su comprobación con la etiqueta «Comprobación».

```ts
{
  type: "code_challenge",
  exercise: {
    prompt: "## Tarjeta de producto\n\nCrea un `<article class=\"producto\">` con un `<h2>`…",
    starterCode: "<!DOCTYPE html>\n<html lang=\"es\">\n<head>…</head>\n<body>\n  <!-- tu código -->\n</body>\n</html>",
    solutionCode: "…",
    testCases: [
      {
        stdin: 'print(cuenta("article.producto"));\nprint(texto(".producto h2"));',
        expectedStdout: "1\nTenis\n",
        visible: true,
        description: "Hay una tarjeta con su título",
      },
      {
        stdin: '@ancho 375\nprint(css(".producto", "display"));',
        expectedStdout: "block\n",
        description: "En móvil las tarjetas se apilan",
      },
    ],
  },
}
```

### 4.1 Directivas (primeras líneas de la comprobación)

| Directiva | Efecto |
| --- | --- |
| `@ancho 375` / `@alto 700` | Tamaño de la ventana (media queries, `innerWidth`). Por defecto 1024 × 768. |
| `@fetch /api/productos [{"id":1}]` | Respuesta simulada de `fetch` (200). Variantes: `@fetch POST /api/alta 201 {"ok":true}`. Una URL sin simular rechaza con `TypeError: Failed to fetch`. |
| `@storage carrito [1,2]` | Valor inicial de `localStorage` (clave, espacio, valor). |
| `@prompt Ana` · `@prompt (nulo)` | Respuestas en cola para `prompt()` (por defecto `null`). |
| `@confirm no` | Respuestas en cola para `confirm()` (por defecto `true`). |
| `@semilla 7` | Semilla de `Math.random`. |

### 4.2 API de la comprobación

Ninguna función lanza por un elemento que no existe: devuelve `(no existe)` (o `false`), y la
comparación falla con un diff legible en vez de un error.

| Función | Devuelve / hace |
| --- | --- |
| `print(...valores)` | Escribe una línea en la salida calificada (une con espacio; objetos como JSON). |
| `$(sel)` · `$$(sel)` | Primer elemento / arreglo de elementos (con la API DOM del sandbox). |
| `existe(sel)` · `cuenta(sel)` | `true/false` · número de coincidencias. |
| `texto(sel)` | `textContent` con espacios colapsados y recortado. |
| `textos(sel)` | Arreglo de `texto` de cada coincidencia. |
| `valor(sel)` | `value` de un control de formulario. |
| `attr(sel, nombre)` | Valor del atributo, o `(sin nombre)`. |
| `etiqueta(sel)` · `clases(sel)` · `hijos(sel)` | Nombre de etiqueta en minúsculas · clases ordenadas · etiquetas de los hijos. |
| `css(sel, propiedad)` | Valor **calculado** (`getComputedStyle`) con la cascada; `rem`/`em` de medidas pasan a `px`. |
| `color(sel, propiedad = "color")` | Color calculado normalizado a `rgb(r, g, b)` (acepta nombre, `#hex`, `rgb()`). |
| `click(sel)` | Clic real: dispara `click` (burbujea), marca casillas, envía el formulario de un botón `submit`. |
| `escribir(sel, texto)` | Pone `value` y dispara `input` y `change`. |
| `elegir(sel, valor)` | Igual para `<select>`. |
| `tecla(sel, "Enter")` | `keydown` + `keyup` con esa `key`. |
| `evento(sel, tipo)` | Dispara un evento cualquiera (burbujea). |
| `enviar(sel)` | Dispara `submit` en un formulario; si nadie llama `preventDefault()`, queda registrada una navegación. |
| `await esperar(ms)` | Avanza el reloj virtual `ms` (por defecto 0) y deja correr promesas (p. ej. un `fetch`). |
| `consola()` · `alertas()` · `errores()` | Líneas de `console.*`, mensajes de `alert/confirm/prompt` y errores no atrapados del alumno. |
| `navegaciones()` · `peticiones()` | Envíos/enlaces que habrían navegado · `fetch` hechos (`{url, method, body}`). |
| `almacenado(clave)` | `localStorage.getItem(clave)`. |

Los nombres de la API no chocan con los del alumno: la comprobación corre dentro de
`with (api) { … }`, así que una variable del alumno llamada `texto` o una función `click`
no la sombrean. Las funciones GLOBALES del alumno sí son visibles desde la comprobación
(útil para probar una función pura: `print(calcularTotal([10, 20]))`).

### 4.3 Recomendaciones

- **Una idea por caso.** Un caso revisa estructura, otro estilo, otro comportamiento.
- **Anti-hardcode.** Un reto de JavaScript debe probarse con datos que el alumno no ve: un
  caso oculto que escriba otro valor (`escribir`), use otra respuesta `@fetch` u otro
  `@storage`. Un reto de sólo HTML/CSS puede ser fijo (como "imprime Hola Mundo"): ahí el
  objetivo ES producir esa estructura.
- **Pide medidas en `px`** cuando califiques tamaños, y colores con `color()`.
- **`code_example` web**: `runnable: true` y `expectedOutput` con lo que la página escribe en
  la **consola** (`console.log`). Un ejemplo de sólo HTML/CSS no escribe nada: déjalo sin
  `expectedOutput` (se ve en la vista previa).
- **Sin recursos externos.** Ni CDN, ni `<script src>`, ni `<link href>` a hojas: todo va
  en el mismo documento (`<style>` y `<script>`). Las imágenes pueden usar `src` (no se
  descargan; se califica el atributo `alt`/`src`).
- **Verifica**: `LANG=C.UTF-8 npx tsx scripts/verify-content.ts <curso-web>` corre todas
  las soluciones contra sus comprobaciones con el ejecutor real.

## 5. Límites honestos

- No hay motor de **layout**: `getBoundingClientRect` devuelve ceros y `offsetWidth` no
  existe. Se califica el CSS declarado/calculado (p. ej. `display: flex`,
  `grid-template-columns`), no posiciones en pantalla.
- happy-dom implementa la cascada y las media queries de ancho, pero no todo CSS moderno.
  Un reto que dependa de una propiedad poco común debe comprobarse con el verificador.
- El DOM del sandbox cubre lo que enseñan Web I y II (selección, texto, atributos, clases,
  estilos en línea, creación y eliminación de nodos, formularios, eventos con burbujeo,
  temporizadores, `fetch` simulado, `localStorage`). Propiedades fuera de la lista cerrada
  del puente devuelven `undefined`; asignarlas lanza `TypeError`.
- Los módulos ES (`import`/`export`) no se cargan: el curso usa scripts clásicos.
