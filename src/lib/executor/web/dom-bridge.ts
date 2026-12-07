import type {
  Document,
  DocumentFragment,
  Element,
  HTMLElement,
  Node,
  Window,
} from "happy-dom";

// =====================================================================
// Lado HOST del puente DOM. El JavaScript del alumno corre en QuickJS y
// sólo puede llamar a `bridge.call(op, args)` con cadenas, números y
// booleanos (JSON). Cada nodo cruza la frontera como un número (handle).
//
// Lista CERRADA de operaciones y propiedades: no hay forma de pedir una
// propiedad arbitraria del objeto del host (ni `ownerDocument`, ni
// `defaultView`, ni prototipos). happy-dom corre con la ejecución de
// JavaScript DESACTIVADA y sin carga de recursos: aquí sólo se analiza
// y se modifica un árbol DOM.
// =====================================================================

/** Propiedades primitivas que el alumno puede leer y escribir. */
const SIMPLE_PROPS = new Set([
  "textContent", "innerHTML", "outerHTML", "innerText", "value", "id", "className",
  "type", "name", "href", "src", "alt", "placeholder", "title", "tagName", "nodeName",
  "nodeType", "nodeValue", "htmlFor", "action", "method", "min", "max", "step",
  "pattern", "lang", "dir", "checked", "disabled", "hidden", "required", "readOnly",
  "selected", "multiple", "selectedIndex", "tabIndex", "childElementCount",
  "defaultValue", "defaultChecked", "label", "text", "rows", "cols", "maxLength",
  "minLength", "width", "height", "colSpan", "rowSpan", "open", "autofocus",
]);

/** Relaciones que devuelven UN nodo. */
const REL_ONE = new Set([
  "parentElement", "parentNode", "firstElementChild", "lastElementChild",
  "nextElementSibling", "previousElementSibling", "firstChild", "lastChild",
  "nextSibling", "previousSibling", "form", "body", "head", "documentElement",
  "activeElement",
]);

/** Relaciones que devuelven VARIOS nodos (`rowsList` = `rows` de una tabla). */
const REL_MANY: Record<string, string> = {
  children: "children",
  childNodes: "childNodes",
  options: "options",
  forms: "forms",
  elements: "elements",
  images: "images",
  links: "links",
  rowsList: "rows",
};

/** Propiedades que el navegador convierte a texto al asignarlas. */
const TEXT_PROPS = new Set(["textContent", "innerText", "innerHTML", "value", "nodeValue", "title", "placeholder", "alt"]);

const INVOKABLE = new Set(["checkValidity", "reset"]);
const TAG_RE = /^[a-zA-Z][a-zA-Z0-9-]*$/;
const ADJACENT = new Set(["beforebegin", "afterbegin", "beforeend", "afterend"]);

export class BridgeError extends Error {
  constructor(message: string, readonly jsName = "Error") {
    super(message);
    this.name = "BridgeError";
  }
}

type Bag = Record<string, unknown>;

function str(v: unknown, what: string): string {
  if (typeof v !== "string") throw new BridgeError(`${what}: se esperaba texto`, "TypeError");
  if (v.length > 200_000) throw new BridgeError(`${what}: texto demasiado largo`, "RangeError");
  return v;
}

function primitive(v: unknown): string | number | boolean | null {
  if (typeof v === "string" || typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  return null;
}

export class DomBridge {
  private readonly byHandle = new Map<number, Node>();
  private readonly handles = new WeakMap<Node, number>();
  private nextHandle = 2;

  constructor(private readonly window: Window) {
    const doc = window.document as unknown as Node;
    this.byHandle.set(1, doc);
    this.handles.set(doc, 1);
  }

  private get document(): Document {
    return this.window.document;
  }

  handleOf(node: unknown): number | null {
    if (!node || typeof node !== "object") return null;
    const n = node as Node;
    const existing = this.handles.get(n);
    if (existing !== undefined) return existing;
    const h = this.nextHandle++;
    this.byHandle.set(h, n);
    this.handles.set(n, h);
    return h;
  }

  private node(h: unknown): Node {
    if (typeof h !== "number") throw new BridgeError("handle inválido", "TypeError");
    const n = this.byHandle.get(h);
    if (!n) throw new BridgeError("el nodo ya no existe", "ReferenceError");
    return n;
  }

  private element(h: unknown): Element {
    const n = this.node(h);
    if ((n as unknown as Bag).nodeType !== 1) {
      throw new BridgeError("la operación requiere un elemento", "TypeError");
    }
    return n as unknown as Element;
  }

  private queryRoot(h: unknown): Document | Element | DocumentFragment {
    const n = this.node(h) as unknown as Bag;
    if (typeof n.querySelector !== "function") {
      throw new BridgeError("este nodo no admite querySelector", "TypeError");
    }
    return n as unknown as Document | Element | DocumentFragment;
  }

  private ids(list: Iterable<unknown> | null | undefined): number[] {
    const out: number[] = [];
    for (const item of list ?? []) {
      const h = this.handleOf(item);
      if (h !== null) out.push(h);
    }
    return out;
  }

  /** Punto único de entrada desde el sandbox. */
  call(op: string, args: unknown[]): unknown {
    switch (op) {
      case "get": {
        const prop = str(args[1], "propiedad");
        if (!SIMPLE_PROPS.has(prop)) return null;
        const n = this.node(args[0]) as unknown as Bag;
        return primitive(n[prop]);
      }
      case "set": {
        const prop = str(args[1], "propiedad");
        if (!SIMPLE_PROPS.has(prop)) {
          throw new BridgeError(`no se puede asignar "${prop}" en esta comprobación`, "TypeError");
        }
        const value = args[2];
        if (value !== null && typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") {
          throw new BridgeError("valor no admitido", "TypeError");
        }
        const n = this.node(args[0]) as unknown as Bag;
        // Como en el navegador, las propiedades de texto convierten el valor
        // a cadena. happy-dom ignora valores "falsy" (`textContent = 0`
        // dejaría el nodo vacío), así que se convierte aquí.
        const asText = TEXT_PROPS.has(prop) && value !== null && typeof value !== "string";
        n[prop] = typeof value === "string" ? str(value, prop) : asText ? String(value) : value;
        return null;
      }
      case "rel": {
        const prop = str(args[1], "relación");
        if (!REL_ONE.has(prop)) return null;
        const n = this.node(args[0]) as unknown as Bag;
        return this.handleOf(n[prop]);
      }
      case "relAll": {
        const prop = REL_MANY[str(args[1], "relación")];
        if (!prop) return [];
        const n = this.node(args[0]) as unknown as Bag;
        const value = n[prop];
        if (!value || typeof value !== "object") return [];
        return this.ids(Array.from(value as Iterable<unknown>));
      }
      case "class": {
        const el = this.element(args[0]);
        const action = str(args[1], "acción");
        const a = str(args[2], "clase");
        if (action === "add") { el.classList.add(a); return null; }
        if (action === "remove") { el.classList.remove(a); return null; }
        if (action === "contains") return el.classList.contains(a);
        if (action === "toggle") {
          return typeof args[3] === "boolean" ? el.classList.toggle(a, args[3]) : el.classList.toggle(a);
        }
        if (action === "replace") return el.classList.replace(a, str(args[3], "clase"));
        throw new BridgeError("acción de classList desconocida", "TypeError");
      }
      case "classItems":
        return Array.from(this.element(args[0]).classList);
      case "styleGet":
        return (this.element(args[0]) as HTMLElement).style.getPropertyValue(str(args[1], "propiedad"));
      case "styleSet": {
        const style = (this.element(args[0]) as HTMLElement).style;
        const name = str(args[1], "propiedad");
        const value = str(args[2], "valor");
        if (value === "") style.removeProperty(name);
        else style.setProperty(name, value);
        return null;
      }
      case "attr": {
        const n = this.node(args[0]) as unknown as Bag;
        if (n.nodeType !== 1) return null;
        return (n as unknown as Element).getAttribute(str(args[1], "atributo"));
      }
      case "setAttr":
        this.element(args[0]).setAttribute(str(args[1], "atributo"), str(args[2], "valor"));
        return null;
      case "removeAttr":
        this.element(args[0]).removeAttribute(str(args[1], "atributo"));
        return null;
      case "query":
        return this.handleOf(this.queryRoot(args[0]).querySelector(str(args[1], "selector")));
      case "queryAll":
        return this.ids(this.queryRoot(args[0]).querySelectorAll(str(args[1], "selector")));
      case "byId":
        return this.handleOf(this.document.getElementById(str(args[0], "id")));
      case "byClass": {
        const root = this.queryRoot(args[0]) as unknown as Bag;
        const fn = root.getElementsByClassName as ((c: string) => Iterable<unknown>) | undefined;
        return fn ? this.ids(fn.call(root, str(args[1], "clase"))) : [];
      }
      case "byTag": {
        const root = this.queryRoot(args[0]) as unknown as Bag;
        const fn = root.getElementsByTagName as ((t: string) => Iterable<unknown>) | undefined;
        return fn ? this.ids(fn.call(root, str(args[1], "etiqueta"))) : [];
      }
      case "create": {
        const tag = str(args[0], "etiqueta");
        if (!TAG_RE.test(tag)) throw new BridgeError(`etiqueta inválida: ${tag}`, "SyntaxError");
        return this.handleOf(this.document.createElement(tag));
      }
      case "createText":
        return this.handleOf(this.document.createTextNode(str(args[0], "texto")));
      case "createFragment":
        return this.handleOf(this.document.createDocumentFragment());
      case "append":
        this.node(args[0]).appendChild(this.node(args[1]));
        return null;
      case "prepend": {
        const parent = this.node(args[0]);
        parent.insertBefore(this.node(args[1]), parent.firstChild);
        return null;
      }
      case "insertBefore": {
        const parent = this.node(args[0]);
        const ref = args[2] === null ? null : this.node(args[2]);
        parent.insertBefore(this.node(args[1]), ref);
        return null;
      }
      case "remove": {
        const n = this.node(args[0]);
        n.parentNode?.removeChild(n);
        return null;
      }
      case "replaceWith":
        this.element(args[0]).replaceWith(this.node(args[1]));
        return null;
      case "clone":
        return this.handleOf(this.node(args[0]).cloneNode(args[1] === true));
      case "insertHTML": {
        const pos = str(args[1], "posición").toLowerCase();
        if (!ADJACENT.has(pos)) throw new BridgeError("posición inválida", "SyntaxError");
        this.element(args[0]).insertAdjacentHTML(pos as "beforeend", str(args[2], "html"));
        return null;
      }
      case "insertText": {
        const pos = str(args[1], "posición").toLowerCase();
        if (!ADJACENT.has(pos)) throw new BridgeError("posición inválida", "SyntaxError");
        this.element(args[0]).insertAdjacentText(pos as "beforeend", str(args[2], "texto"));
        return null;
      }
      case "matches":
        return this.element(args[0]).matches(str(args[1], "selector"));
      case "closest":
        return this.handleOf(this.element(args[0]).closest(str(args[1], "selector")));
      case "contains":
        return this.node(args[0]).contains(this.node(args[1]));
      case "invoke": {
        const method = str(args[1], "método");
        if (!INVOKABLE.has(method)) throw new BridgeError("método no disponible", "TypeError");
        const n = this.element(args[0]) as unknown as Bag;
        const fn = n[method];
        if (typeof fn !== "function") return null;
        return primitive((fn as () => unknown).call(n));
      }
      case "focus": {
        const n = this.element(args[0]) as unknown as Bag;
        if (typeof n.focus === "function") (n.focus as () => void).call(n);
        return null;
      }
      case "path": {
        const out: number[] = [];
        let cur: Node | null = this.node(args[0]);
        while (cur) {
          const h = this.handleOf(cur);
          if (h !== null) out.push(h);
          cur = cur.parentNode;
        }
        return out;
      }
      case "computed": {
        const el = this.element(args[0]);
        return this.window.getComputedStyle(el).getPropertyValue(str(args[1], "propiedad"));
      }
      case "media":
        return this.window.matchMedia(str(args[0], "consulta")).matches;
      case "viewport":
        return [this.window.innerWidth, this.window.innerHeight];
      default:
        throw new BridgeError(`operación no permitida: ${op}`, "TypeError");
    }
  }
}
