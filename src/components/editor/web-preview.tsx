"use client";

import * as React from "react";
import { Monitor, RotateCw, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// =====================================================================
// Vista previa VISUAL de una página web del alumno (cursos `web`).
//
// Se pinta en el navegador del propio alumno, dentro de un iframe con
// `sandbox="allow-scripts allow-modals"` y SIN `allow-same-origin`: el
// documento corre con un origen opaco, así que su JavaScript no puede
// leer cookies, la sesión ni el DOM de Índice Cero. Tampoco hay
// `allow-forms` ni `allow-top-navigation`: un formulario o un enlace no
// pueden sacar al alumno de la lección.
//
// La vista previa NO califica: es para mirar. La calificación corre en
// el servidor (`WebDomExecutor`) con la misma página y las comprobaciones
// del reto. Ver docs/vista-previa-web.md.
// =====================================================================

type Viewport = "escritorio" | "movil";

const MOBILE_WIDTH = 375;

/**
 * Un iframe sin `allow-same-origin` lanza SecurityError al tocar
 * `localStorage`. Este shim lo sustituye por uno en memoria para que la
 * vista previa se comporte como la calificación (que también lo simula).
 */
const STORAGE_SHIM =
  "<script>(function(){function mk(){var d={};return{getItem:function(k){k=String(k);return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[String(k)]=String(v)},removeItem:function(k){delete d[String(k)]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}" +
  "['localStorage','sessionStorage'].forEach(function(n){try{window[n].getItem('x')}catch(e){try{Object.defineProperty(window,n,{value:mk(),configurable:true})}catch(e2){}}})})();</script>";

function withStorageShim(html: string): string {
  const head = /<head\b[^>]*>/i.exec(html);
  if (head) {
    const at = head.index + head[0].length;
    return html.slice(0, at) + STORAGE_SHIM + html.slice(at);
  }
  const root = /<html\b[^>]*>/i.exec(html);
  if (root) {
    const at = root.index + root[0].length;
    return html.slice(0, at) + STORAGE_SHIM + html.slice(at);
  }
  // Sin <html> ni <head> no hay DOCTYPE que proteger: anteponer es seguro.
  return STORAGE_SHIM + html;
}

export function WebPreview({
  code,
  className,
  height = 360,
}: {
  code: string;
  className?: string;
  height?: number;
}) {
  const [viewport, setViewport] = React.useState<Viewport>("escritorio");
  const [rendered, setRendered] = React.useState(code);
  const [reloads, setReloads] = React.useState(0);

  // Actualiza la vista mientras el alumno escribe, sin recargar el iframe
  // en cada tecla.
  React.useEffect(() => {
    const timer = setTimeout(() => setRendered(code), 450);
    return () => clearTimeout(timer);
  }, [code]);

  const srcDoc = React.useMemo(() => withStorageShim(rendered), [rendered]);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-sm)] border border-border bg-card",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
        <span className="text-[13px] font-bold text-muted-foreground">
          Vista previa
        </span>
        <div className="flex items-center gap-1" role="group" aria-label="Ancho de la vista previa">
          <Button
            type="button"
            size="sm"
            variant={viewport === "escritorio" ? "outline" : "ghost"}
            aria-pressed={viewport === "escritorio"}
            onClick={() => setViewport("escritorio")}
          >
            <Monitor aria-hidden />
            Escritorio
          </Button>
          <Button
            type="button"
            size="sm"
            variant={viewport === "movil" ? "outline" : "ghost"}
            aria-pressed={viewport === "movil"}
            onClick={() => setViewport("movil")}
          >
            <Smartphone aria-hidden />
            Móvil
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={() => {
              setRendered(code);
              setReloads((n) => n + 1);
            }}
            aria-label="Recargar la vista previa"
          >
            <RotateCw aria-hidden />
          </Button>
        </div>
      </div>
      <div className="flex justify-center overflow-x-auto bg-white">
        <iframe
          key={reloads}
          title="Vista previa de tu página"
          sandbox="allow-scripts allow-modals"
          referrerPolicy="no-referrer"
          srcDoc={srcDoc}
          style={{
            width: viewport === "movil" ? MOBILE_WIDTH : "100%",
            height,
          }}
          className="block max-w-full border-0 bg-white"
        />
      </div>
      <p className="border-t border-border px-3 py-1.5 text-[12px] text-muted-foreground">
        Sólo para mirar: «Ejecutar» muestra tu consola y «Enviar solución» califica tu página en el servidor.
      </p>
    </div>
  );
}
