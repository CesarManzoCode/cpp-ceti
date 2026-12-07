// Autocompletado de HTML/CSS/JS para Monaco (perfil `web-dom-quickjs`).
// Monaco ya trae su propio IntelliSense de HTML (etiquetas y atributos);
// esto agrega los snippets y llamadas que usa Programación Web I y II,
// al mismo nivel que las listas de C++/C#/SQL.

import type { CodeCompletion } from "./types";

export const WEB_COMPLETIONS: CodeCompletion[] = [
  {
    label: "html5",
    kind: "snippet",
    insert:
      '<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${1:Mi página}</title>\n  <style>\n    $2\n  </style>\n</head>\n<body>\n  $0\n</body>\n</html>',
    detail: "Documento HTML5 completo",
  },
  { label: "style", kind: "snippet", insert: "<style>\n  $0\n</style>", detail: "Hoja de estilos interna" },
  { label: "script", kind: "snippet", insert: "<script>\n  $0\n</script>", detail: "JavaScript de la página" },
  { label: "link", kind: "snippet", insert: '<a href="${1:#}">${2:texto}</a>', detail: "Enlace" },
  { label: "img", kind: "snippet", insert: '<img src="${1:foto.jpg}" alt="${2:descripción}">', detail: "Imagen con texto alternativo" },
  { label: "ul", kind: "snippet", insert: "<ul>\n  <li>$1</li>\n  <li>$0</li>\n</ul>", detail: "Lista sin orden" },
  { label: "table", kind: "snippet", insert: "<table>\n  <thead>\n    <tr><th>$1</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>$0</td></tr>\n  </tbody>\n</table>", detail: "Tabla con encabezado" },
  {
    label: "form",
    kind: "snippet",
    insert: '<form id="${1:formulario}">\n  <label for="${2:campo}">${3:Etiqueta}</label>\n  <input id="${2:campo}" name="${2:campo}" type="${4:text}" required>\n  <button type="submit">${5:Enviar}</button>\n</form>',
    detail: "Formulario con etiqueta y botón",
  },
  { label: "display: flex", kind: "snippet", insert: "display: flex;\njustify-content: ${1:space-between};\nalign-items: ${2:center};", detail: "Contenedor flexible" },
  { label: "display: grid", kind: "snippet", insert: "display: grid;\ngrid-template-columns: ${1:repeat(3, 1fr)};\ngap: ${2:16px};", detail: "Rejilla CSS" },
  { label: "@media", kind: "snippet", insert: "@media (max-width: ${1:600px}) {\n  $0\n}", detail: "Media query (diseño responsivo)" },
  { label: "querySelector", kind: "function", insert: 'document.querySelector("${1:selector}")', detail: "Primer elemento que coincide" },
  { label: "querySelectorAll", kind: "function", insert: 'document.querySelectorAll("${1:selector}")', detail: "Todos los elementos que coinciden" },
  { label: "getElementById", kind: "function", insert: 'document.getElementById("${1:id}")', detail: "Elemento por id" },
  {
    label: "addEventListener",
    kind: "snippet",
    insert: 'addEventListener("${1:click}", (evento) => {\n  $0\n});',
    detail: "Escucha un evento",
  },
  { label: "preventDefault", kind: "function", insert: "evento.preventDefault();", detail: "Evita la acción por defecto (p. ej. enviar el formulario)" },
  { label: "textContent", kind: "variable", insert: "textContent", detail: "Texto de un elemento" },
  { label: "classList.toggle", kind: "function", insert: 'classList.toggle("${1:clase}")', detail: "Pone o quita una clase" },
  { label: "createElement", kind: "function", insert: 'document.createElement("${1:li}")', detail: "Crea un elemento" },
  { label: "console.log", kind: "function", insert: "console.log($0);", detail: "Escribe en la consola" },
  {
    label: "fetch",
    kind: "snippet",
    insert: 'fetch("${1:/api/datos}")\n  .then((respuesta) => respuesta.json())\n  .then((datos) => {\n    $0\n  });',
    detail: "Pide datos a un servidor",
  },
  { label: "localStorage.setItem", kind: "function", insert: 'localStorage.setItem("${1:clave}", ${2:valor});', detail: "Guarda en el navegador" },
  { label: "JSON.stringify", kind: "function", insert: "JSON.stringify($0)", detail: "Objeto → texto JSON" },
  { label: "JSON.parse", kind: "function", insert: "JSON.parse($0)", detail: "Texto JSON → objeto" },
];
