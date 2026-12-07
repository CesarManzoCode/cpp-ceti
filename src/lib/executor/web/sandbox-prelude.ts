// =====================================================================
// Preludio que se evalúa DENTRO del sandbox QuickJS antes que el código
// del alumno. Es JavaScript plano (no TypeScript) guardado como cadena.
//
// Da al JavaScript del alumno un `window`/`document` de navegador cuyo
// DOM real vive FUERA del sandbox (happy-dom, en el host, sin ejecutar
// nada): cada lectura o escritura pasa por una sola función del host,
// `__host(op, argsJson)`, que sólo acepta operaciones y propiedades de
// una lista cerrada (ver `dom-bridge.ts`). El alumno nunca recibe un
// objeto del host: sólo números (handles), cadenas y JSON.
//
// También define el reloj virtual (setTimeout/setInterval deterministas),
// `fetch` simulado, `localStorage` en memoria, `alert/confirm/prompt`
// registrados y la API de COMPROBACIÓN que usan los casos de prueba
// (`print`, `$`, `texto`, `css`, `click`, `escribir`, `esperar`...).
//
// Restricción de autoría: este archivo NO puede contener backticks ni la
// secuencia dólar-llave, porque vive dentro de un template literal.
// =====================================================================

export const SANDBOX_PRELUDE = String.raw`
(function (global) {
  var host = global.__host;
  try { delete global.__host; } catch (e) { global.__host = undefined; }

  function call(op) {
    var args = [];
    for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
    var raw = host(op, JSON.stringify(args));
    var res = JSON.parse(raw);
    if (res && res.e) {
      var err = new Error(res.e);
      if (res.n) err.name = res.n;
      throw err;
    }
    return res ? res.v : null;
  }

  // ------------------------------------------------------------------
  // Estado del sandbox
  // ------------------------------------------------------------------
  var consoleLines = [];
  var outLines = [];
  var scriptErrors = [];
  var alertsLog = [];
  var promptQueue = [];
  var confirmQueue = [];
  var navigations = [];
  var requests = [];
  var fetchMocks = {};
  var listeners = {};
  var propHandlers = {};
  var inlineCache = {};
  var proxies = {};
  var timers = [];
  var timerSeq = 0;
  var clock = 0;
  var seed = 20260101;

  function fmt(v) {
    if (typeof v === "string") return v;
    if (v === undefined) return "undefined";
    if (v === null) return "null";
    if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint") return String(v);
    if (typeof v === "function") return "function " + (v.name || "anonima");
    if (v instanceof Error) return v.name + ": " + v.message;
    if (v && v.__h !== undefined) return "<" + String(v.tagName || v.nodeName || "nodo").toLowerCase() + ">";
    try { return JSON.stringify(v); } catch (e) { return String(v); }
  }
  function joinArgs(args) {
    var parts = [];
    for (var i = 0; i < args.length; i++) parts.push(fmt(args[i]));
    return parts.join(" ");
  }
  function reportError(e) {
    var msg = (e && e.name ? e.name : "Error") + ": " + (e && e.message !== undefined ? e.message : String(e));
    scriptErrors.push(msg);
    consoleLines.push("Uncaught " + msg);
  }

  var consoleObj = {};
  ["log", "info", "warn", "error", "debug"].forEach(function (k) {
    consoleObj[k] = function () { consoleLines.push(joinArgs(arguments)); };
  });
  consoleObj.table = function (data) { consoleLines.push(fmt(data)); };
  global.console = consoleObj;

  // Math.random determinista: la calificación no puede depender del azar.
  Math.random = function () {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };

  // ------------------------------------------------------------------
  // Nodos: proxies sobre handles del host
  // ------------------------------------------------------------------
  function wrap(h) {
    if (h === null || h === undefined) return null;
    if (proxies[h]) return proxies[h];
    var p = Object.create(NodoProto);
    Object.defineProperty(p, "__h", { value: h });
    proxies[h] = p;
    return p;
  }
  function wrapAll(hs) {
    var out = [];
    for (var i = 0; i < (hs || []).length; i++) out.push(wrap(hs[i]));
    out.item = function (i) { return this[i] || null; };
    return out;
  }
  function handleOf(node) {
    if (node && node.__h !== undefined) return node.__h;
    throw new TypeError("Se esperaba un nodo del documento");
  }
  function toKebab(name) {
    if (name === "cssFloat") return "float";
    return String(name).replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); });
  }

  var NodoProto = {};

  var SIMPLE_PROPS = [
    "textContent", "innerHTML", "outerHTML", "innerText", "value", "id", "className",
    "type", "name", "href", "src", "alt", "placeholder", "title", "tagName", "nodeName",
    "nodeType", "nodeValue", "htmlFor", "action", "method", "min", "max", "step",
    "pattern", "lang", "dir", "checked", "disabled", "hidden", "required", "readOnly",
    "selected", "multiple", "selectedIndex", "tabIndex", "childElementCount",
    "defaultValue", "defaultChecked", "label", "text", "rows", "cols", "maxLength",
    "minLength", "width", "height", "colSpan", "rowSpan", "open", "autofocus"
  ];
  SIMPLE_PROPS.forEach(function (prop) {
    Object.defineProperty(NodoProto, prop, {
      get: function () { return call("get", this.__h, prop); },
      set: function (v) { call("set", this.__h, prop, v); },
      enumerable: true
    });
  });

  var REL_ONE = ["parentElement", "parentNode", "firstElementChild", "lastElementChild",
    "nextElementSibling", "previousElementSibling", "firstChild", "lastChild",
    "nextSibling", "previousSibling", "form", "body", "head", "documentElement", "activeElement"];
  REL_ONE.forEach(function (prop) {
    Object.defineProperty(NodoProto, prop, {
      get: function () { return wrap(call("rel", this.__h, prop)); }
    });
  });
  var REL_MANY = ["children", "childNodes", "options", "forms", "elements", "images", "links", "rowsList"];
  REL_MANY.forEach(function (prop) {
    Object.defineProperty(NodoProto, prop, {
      get: function () { return wrapAll(call("relAll", this.__h, prop)); }
    });
  });

  Object.defineProperty(NodoProto, "valueAsNumber", {
    get: function () { var v = this.value; return v === "" ? NaN : Number(v); }
  });

  Object.defineProperty(NodoProto, "classList", {
    get: function () {
      var h = this.__h;
      return {
        add: function () { for (var i = 0; i < arguments.length; i++) call("class", h, "add", String(arguments[i])); },
        remove: function () { for (var i = 0; i < arguments.length; i++) call("class", h, "remove", String(arguments[i])); },
        toggle: function (c, force) { return call("class", h, "toggle", String(c), force === undefined ? null : !!force); },
        contains: function (c) { return call("class", h, "contains", String(c)); },
        replace: function (a, b) { return call("class", h, "replace", String(a), String(b)); },
        item: function (i) { return call("classItems", h)[i] || null; },
        forEach: function (fn) { call("classItems", h).forEach(fn); },
        get length() { return call("classItems", h).length; },
        get value() { return call("get", h, "className"); },
        toString: function () { return call("get", h, "className"); }
      };
    }
  });

  Object.defineProperty(NodoProto, "style", {
    get: function () {
      var h = this.__h;
      var api = {
        setProperty: function (n, v) { call("styleSet", h, String(n), v === null ? "" : String(v)); },
        getPropertyValue: function (n) { return call("styleGet", h, String(n)); },
        removeProperty: function (n) { var old = call("styleGet", h, String(n)); call("styleSet", h, String(n), ""); return old; }
      };
      return new Proxy(api, {
        get: function (t, k) {
          if (typeof k !== "string") return undefined;
          if (k in t) return t[k];
          if (k === "cssText") return call("attr", h, "style") || "";
          return call("styleGet", h, toKebab(k));
        },
        set: function (t, k, v) {
          if (typeof k !== "string") return true;
          if (k === "cssText") { call("setAttr", h, "style", String(v)); return true; }
          call("styleSet", h, toKebab(k), v === null || v === undefined ? "" : String(v));
          return true;
        }
      });
    }
  });

  Object.defineProperty(NodoProto, "dataset", {
    get: function () {
      var h = this.__h;
      return new Proxy({}, {
        get: function (t, k) {
          if (typeof k !== "string") return undefined;
          var v = call("attr", h, "data-" + toKebab(k));
          return v === null ? undefined : v;
        },
        set: function (t, k, v) {
          if (typeof k === "string") call("setAttr", h, "data-" + toKebab(k), String(v));
          return true;
        },
        deleteProperty: function (t, k) {
          if (typeof k === "string") call("removeAttr", h, "data-" + toKebab(k));
          return true;
        }
      });
    }
  });

  NodoProto.querySelector = function (sel) { return wrap(call("query", this.__h, String(sel))); };
  NodoProto.querySelectorAll = function (sel) { return wrapAll(call("queryAll", this.__h, String(sel))); };
  NodoProto.getElementById = function (id) { return wrap(call("byId", String(id))); };
  NodoProto.getElementsByClassName = function (c) { return wrapAll(call("byClass", this.__h, String(c))); };
  NodoProto.getElementsByTagName = function (t) { return wrapAll(call("byTag", this.__h, String(t))); };
  NodoProto.getElementsByName = function (n) { return wrapAll(call("queryAll", 1, "[name=\"" + String(n).replace(/"/g, "") + "\"]")); };
  NodoProto.createElement = function (tag) { return wrap(call("create", String(tag))); };
  NodoProto.createTextNode = function (text) { return wrap(call("createText", String(text))); };
  NodoProto.createDocumentFragment = function () { return wrap(call("createFragment")); };
  NodoProto.getAttribute = function (n) { return call("attr", this.__h, String(n)); };
  NodoProto.setAttribute = function (n, v) { call("setAttr", this.__h, String(n), String(v)); };
  NodoProto.removeAttribute = function (n) { call("removeAttr", this.__h, String(n)); };
  NodoProto.hasAttribute = function (n) { return call("attr", this.__h, String(n)) !== null; };
  NodoProto.toggleAttribute = function (n, force) {
    var has = this.hasAttribute(n);
    var want = force === undefined ? !has : !!force;
    if (want && !has) this.setAttribute(n, "");
    if (!want && has) this.removeAttribute(n);
    return want;
  };
  function toNodeHandle(x) {
    if (x && x.__h !== undefined) return x.__h;
    return call("createText", String(x));
  }
  NodoProto.appendChild = function (child) { call("append", this.__h, handleOf(child)); return child; };
  NodoProto.append = function () { for (var i = 0; i < arguments.length; i++) call("append", this.__h, toNodeHandle(arguments[i])); };
  NodoProto.prepend = function () { for (var i = arguments.length - 1; i >= 0; i--) call("prepend", this.__h, toNodeHandle(arguments[i])); };
  NodoProto.removeChild = function (child) { call("remove", handleOf(child)); return child; };
  NodoProto.remove = function () { call("remove", this.__h); };
  NodoProto.insertBefore = function (node, ref) { call("insertBefore", this.__h, handleOf(node), ref ? handleOf(ref) : null); return node; };
  NodoProto.replaceChildren = function () {
    call("set", this.__h, "textContent", "");
    for (var i = 0; i < arguments.length; i++) call("append", this.__h, toNodeHandle(arguments[i]));
  };
  NodoProto.replaceWith = function (node) { call("replaceWith", this.__h, toNodeHandle(node)); };
  NodoProto.cloneNode = function (deep) { return wrap(call("clone", this.__h, !!deep)); };
  NodoProto.insertAdjacentHTML = function (pos, html) { call("insertHTML", this.__h, String(pos), String(html)); };
  NodoProto.insertAdjacentText = function (pos, text) { call("insertText", this.__h, String(pos), String(text)); };
  NodoProto.matches = function (sel) { return call("matches", this.__h, String(sel)); };
  NodoProto.closest = function (sel) { return wrap(call("closest", this.__h, String(sel))); };
  NodoProto.contains = function (other) { return other ? call("contains", this.__h, handleOf(other)) : false; };
  NodoProto.hasChildNodes = function () { return call("relAll", this.__h, "childNodes").length > 0; };
  NodoProto.checkValidity = function () { return call("invoke", this.__h, "checkValidity"); };
  NodoProto.reportValidity = function () { return call("invoke", this.__h, "checkValidity"); };
  NodoProto.reset = function () { call("invoke", this.__h, "reset"); };
  NodoProto.submit = function () { navigations.push("submit:" + (this.getAttribute("action") || "")); };
  NodoProto.requestSubmit = function () { submitForm(this); };
  NodoProto.focus = function () { call("focus", this.__h); dispatch(this.__h, new Evento("focus", { bubbles: false })); };
  NodoProto.blur = function () { dispatch(this.__h, new Evento("blur", { bubbles: false })); };
  NodoProto.click = function () { clickNode(this); };
  NodoProto.getBoundingClientRect = function () { return { x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }; };
  NodoProto.scrollIntoView = function () {};
  NodoProto.addEventListener = function (type, fn, opts) { addListener(this.__h, type, fn, opts); };
  NodoProto.removeEventListener = function (type, fn) { removeListener(this.__h, type, fn); };
  NodoProto.dispatchEvent = function (evt) { return dispatch(this.__h, evt); };
  NodoProto.toString = function () { return fmt(this); };

  var EVENT_PROPS = ["click", "dblclick", "input", "change", "submit", "keydown", "keyup",
    "keypress", "focus", "blur", "mouseover", "mouseout", "mouseenter", "mouseleave",
    "load", "reset", "scroll", "resize"];
  function defineEventProps(target, keyFn) {
    EVENT_PROPS.forEach(function (type) {
      Object.defineProperty(target, "on" + type, {
        get: function () { var k = keyFn(this); return (propHandlers[k] && propHandlers[k][type]) || null; },
        set: function (fn) {
          var k = keyFn(this);
          if (!propHandlers[k]) propHandlers[k] = {};
          propHandlers[k][type] = typeof fn === "function" ? fn : null;
        },
        configurable: true
      });
    });
  }
  defineEventProps(NodoProto, function (node) { return node.__h; });

  // ------------------------------------------------------------------
  // Eventos
  // ------------------------------------------------------------------
  function Evento(type, init) {
    init = init || {};
    this.type = String(type);
    this.bubbles = init.bubbles !== undefined ? !!init.bubbles : false;
    this.cancelable = init.cancelable !== undefined ? !!init.cancelable : true;
    this.defaultPrevented = false;
    this.target = null;
    this.currentTarget = null;
    this.timeStamp = clock;
    this.isTrusted = false;
    this._stop = false;
    this._stopNow = false;
    for (var k in init) {
      if (k !== "bubbles" && k !== "cancelable") this[k] = init[k];
    }
  }
  Evento.prototype.preventDefault = function () { if (this.cancelable) this.defaultPrevented = true; };
  Evento.prototype.stopPropagation = function () { this._stop = true; };
  Evento.prototype.stopImmediatePropagation = function () { this._stop = true; this._stopNow = true; };

  function makeEventClass(name, defaults) {
    var C = function (type, init) {
      var merged = {};
      var k;
      for (k in defaults) merged[k] = defaults[k];
      for (k in (init || {})) merged[k] = init[k];
      Evento.call(this, type, merged);
    };
    C.prototype = Evento.prototype;
    Object.defineProperty(C, "name", { value: name });
    return C;
  }
  global.Event = makeEventClass("Event", {});
  global.CustomEvent = makeEventClass("CustomEvent", { detail: null });
  global.MouseEvent = makeEventClass("MouseEvent", {});
  global.KeyboardEvent = makeEventClass("KeyboardEvent", { key: "" });
  global.InputEvent = makeEventClass("InputEvent", {});
  global.SubmitEvent = makeEventClass("SubmitEvent", {});
  global.FocusEvent = makeEventClass("FocusEvent", {});

  function listKey(h) { return String(h); }
  function addListener(key, type, fn, opts) {
    if (typeof fn !== "function" && !(fn && typeof fn.handleEvent === "function")) return;
    var k = listKey(key);
    if (!listeners[k]) listeners[k] = {};
    if (!listeners[k][type]) listeners[k][type] = [];
    var arr = listeners[k][type];
    for (var i = 0; i < arr.length; i++) if (arr[i].fn === fn) return;
    arr.push({ fn: fn, once: !!(opts && typeof opts === "object" && opts.once) });
  }
  function removeListener(key, type, fn) {
    var k = listKey(key);
    if (!listeners[k] || !listeners[k][type]) return;
    listeners[k][type] = listeners[k][type].filter(function (l) { return l.fn !== fn; });
  }
  function targetFor(key) { return key === "w" ? global : wrap(key); }

  function invokeAt(key, evt) {
    evt.currentTarget = targetFor(key);
    var k = listKey(key);
    var arr = (listeners[k] && listeners[k][evt.type]) ? listeners[k][evt.type].slice() : [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].once) removeListener(key, evt.type, arr[i].fn);
      try {
        var fn = arr[i].fn;
        if (typeof fn === "function") fn.call(evt.currentTarget, evt);
        else fn.handleEvent(evt);
      } catch (e) { reportError(e); }
      if (evt._stopNow) return;
    }
    var prop = propHandlers[k] && propHandlers[k][evt.type];
    if (prop) {
      try {
        if (prop.call(evt.currentTarget, evt) === false) evt.preventDefault();
      } catch (e) { reportError(e); }
    }
    if (key !== "w") {
      var code = call("attr", key, "on" + evt.type);
      if (code) {
        var cacheKey = k + "|" + evt.type + "|" + code;
        try {
          if (!inlineCache[cacheKey]) inlineCache[cacheKey] = new Function("event", code);
          if (inlineCache[cacheKey].call(evt.currentTarget, evt) === false) evt.preventDefault();
        } catch (e) { reportError(e); }
      }
    }
  }

  function dispatch(h, evt) {
    if (!(evt instanceof Evento)) throw new TypeError("dispatchEvent espera un Event");
    evt.target = targetFor(h);
    var path = h === "w" ? [] : call("path", h);
    if (h !== "w") path.push("w");
    else path = ["w"];
    for (var i = 0; i < path.length; i++) {
      if (i > 0 && !evt.bubbles) break;
      invokeAt(path[i], evt);
      if (evt._stop) break;
    }
    evt.currentTarget = null;
    return !evt.defaultPrevented;
  }

  function submitForm(form) {
    var evt = new global.SubmitEvent("submit", { bubbles: true, cancelable: true });
    var ok = dispatch(form.__h, evt);
    if (ok) navigations.push("submit:" + (form.getAttribute("action") || ""));
    return ok;
  }

  function clickNode(node) {
    var tag = String(node.tagName || "").toLowerCase();
    var type = String(node.getAttribute("type") || "").toLowerCase();
    var toggled = false;
    var prevChecked = null;
    if (tag === "input" && (type === "checkbox" || type === "radio")) {
      prevChecked = node.checked;
      node.checked = type === "checkbox" ? !prevChecked : true;
      toggled = true;
    }
    var ok = dispatch(node.__h, new global.MouseEvent("click", { bubbles: true, cancelable: true }));
    if (!ok) {
      if (toggled) node.checked = prevChecked;
      return false;
    }
    if (toggled && prevChecked !== node.checked) {
      dispatch(node.__h, new global.Event("input", { bubbles: true }));
      dispatch(node.__h, new global.Event("change", { bubbles: true }));
    }
    var isSubmit = (tag === "button" && (type === "" || type === "submit")) || (tag === "input" && type === "submit");
    if (isSubmit && !node.disabled) {
      var form = node.form;
      if (form) submitForm(form);
    }
    if (tag === "a" && node.getAttribute("href")) navigations.push(node.getAttribute("href"));
    return true;
  }

  // ------------------------------------------------------------------
  // window y document
  // ------------------------------------------------------------------
  global.window = global;
  global.self = global;
  global.globalThis = global;
  global.document = wrap(1);
  global.addEventListener = function (type, fn, opts) { addListener("w", type, fn, opts); };
  global.removeEventListener = function (type, fn) { removeListener("w", type, fn); };
  global.dispatchEvent = function (evt) { return dispatch("w", evt); };
  defineEventProps(global, function () { return "w"; });
  global.location = { href: "http://localhost/", origin: "http://localhost", protocol: "http:", host: "localhost", hostname: "localhost", pathname: "/", search: "", hash: "", reload: function () { navigations.push("reload"); }, assign: function (u) { navigations.push(String(u)); } };
  global.navigator = { userAgent: "IndiceCero/1.0", language: "es-MX", onLine: true };
  global.alert = function (msg) { alertsLog.push(msg === undefined ? "" : String(msg)); };
  global.confirm = function (msg) { alertsLog.push(msg === undefined ? "" : String(msg)); return confirmQueue.length ? confirmQueue.shift() : true; };
  global.prompt = function (msg) { alertsLog.push(msg === undefined ? "" : String(msg)); return promptQueue.length ? promptQueue.shift() : null; };
  global.getComputedStyle = function (node) {
    var h = handleOf(node);
    return new Proxy({}, {
      get: function (t, k) {
        if (k === "getPropertyValue") return function (n) { return call("computed", h, String(n)); };
        if (typeof k !== "string") return undefined;
        return call("computed", h, toKebab(k));
      }
    });
  };
  global.matchMedia = function (q) { return { matches: call("media", String(q)), media: String(q), addEventListener: function () {}, removeEventListener: function () {} }; };
  Object.defineProperty(global, "innerWidth", { get: function () { return call("viewport")[0]; } });
  Object.defineProperty(global, "innerHeight", { get: function () { return call("viewport")[1]; } });
  global.scrollTo = function () {};
  global.HTMLElement = function () {};
  global.Node = { ELEMENT_NODE: 1, TEXT_NODE: 3, DOCUMENT_NODE: 9 };

  function makeStorage() {
    var data = {};
    return {
      getItem: function (k) { k = String(k); return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
      setItem: function (k, v) { data[String(k)] = String(v); },
      removeItem: function (k) { delete data[String(k)]; },
      clear: function () { data = {}; },
      key: function (i) { return Object.keys(data)[i] || null; },
      get length() { return Object.keys(data).length; },
      _dump: function () { return data; }
    };
  }
  global.localStorage = makeStorage();
  global.sessionStorage = makeStorage();

  // ------------------------------------------------------------------
  // Reloj virtual
  // ------------------------------------------------------------------
  function addTimer(fn, ms, args, repeat) {
    var id = ++timerSeq;
    var delay = Math.max(0, Number(ms) || 0);
    timers.push({ id: id, at: clock + delay, seq: id, fn: fn, args: args, every: repeat ? Math.max(1, delay) : 0 });
    return id;
  }
  global.setTimeout = function (fn, ms) { return addTimer(fn, ms, Array.prototype.slice.call(arguments, 2), false); };
  global.setInterval = function (fn, ms) { return addTimer(fn, ms, Array.prototype.slice.call(arguments, 2), true); };
  global.clearTimeout = function (id) { timers = timers.filter(function (t) { return t.id !== id; }); };
  global.clearInterval = global.clearTimeout;
  global.requestAnimationFrame = function (fn) { return addTimer(function () { fn(clock); }, 16, [], false); };
  global.cancelAnimationFrame = global.clearTimeout;
  global.queueMicrotask = function (fn) { Promise.resolve().then(fn); };

  // Ejecuta el siguiente temporizador vencido. Devuelve false si no hay.
  global.__avanzarReloj = function () {
    if (!timers.length) return false;
    timers.sort(function (a, b) { return a.at - b.at || a.seq - b.seq; });
    var t = timers.shift();
    if (t.at > clock) clock = t.at;
    if (t.every) { t.at = clock + t.every; t.seq = ++timerSeq; timers.push(t); }
    try {
      if (typeof t.fn === "function") t.fn.apply(global, t.args);
      else (new Function(String(t.fn)))();
    } catch (e) { reportError(e); }
    return true;
  };

  // ------------------------------------------------------------------
  // fetch simulado (la calificación no sale a la red)
  // ------------------------------------------------------------------
  function normalizeUrl(u) {
    u = String(u);
    if (u.indexOf("http://localhost") === 0) u = u.slice("http://localhost".length);
    return u;
  }
  global.fetch = function (url, opts) {
    var u = normalizeUrl(url && url.url ? url.url : url);
    var method = String((opts && opts.method) || "GET").toUpperCase();
    requests.push({ url: u, method: method, body: opts && opts.body !== undefined ? String(opts.body) : null });
    var mock = fetchMocks[method + " " + u] || fetchMocks[u];
    if (!mock) return Promise.reject(new TypeError("Failed to fetch: " + u));
    var body = mock.body;
    var resp = {
      ok: mock.status >= 200 && mock.status < 300,
      status: mock.status,
      statusText: mock.status === 200 ? "OK" : String(mock.status),
      url: u,
      headers: { get: function (n) { return String(n).toLowerCase() === "content-type" ? "application/json" : null; } },
      json: function () { return new Promise(function (res, rej) { try { res(JSON.parse(body)); } catch (e) { rej(e); } }); },
      text: function () { return Promise.resolve(body); }
    };
    return Promise.resolve(resp);
  };

  // ------------------------------------------------------------------
  // Configuración y ciclo de vida (los invoca el host)
  // ------------------------------------------------------------------
  global.__configurar = function (cfg) {
    (cfg.fetch || []).forEach(function (m) {
      fetchMocks[(m.method ? m.method.toUpperCase() + " " : "") + normalizeUrl(m.url)] = { status: m.status || 200, body: m.body };
    });
    (cfg.storage || []).forEach(function (s) { global.localStorage.setItem(s.key, s.value); });
    promptQueue = (cfg.prompts || []).slice();
    confirmQueue = (cfg.confirms || []).slice();
    if (typeof cfg.seed === "number") seed = cfg.seed;
  };
  global.__reportarError = reportError;
  global.__cargar = function () {
    dispatch(1, new global.Event("DOMContentLoaded", { bubbles: true }));
    dispatch("w", new global.Event("load", { bubbles: false }));
  };

  var checkState = { estado: "sin-check", error: null };
  global.__checar = function (fn) {
    checkState.estado = "pendiente";
    var p;
    try { p = fn(api); } catch (e) { checkState.estado = "error"; checkState.error = (e && e.message) || String(e); return; }
    Promise.resolve(p).then(function () { checkState.estado = "ok"; }, function (e) {
      checkState.estado = "error";
      checkState.error = (e && e.message) || String(e);
    });
  };
  global.__estadoCheck = function () { return checkState.estado; };
  global.__resultados = function () {
    return JSON.stringify({
      salida: outLines,
      consola: consoleLines,
      errores: scriptErrors,
      check: checkState
    });
  };

  // ------------------------------------------------------------------
  // API de COMPROBACIÓN (la usan los casos de prueba; ver
  // docs/vista-previa-web.md). Ningún helper lanza por un elemento
  // ausente: devuelve un texto que hace fallar la comparación.
  // ------------------------------------------------------------------
  // Los helpers viven en un objeto propio, NO en el global: un alumno que
  // declara "const texto = ..." o "function click() {}" no puede
  // sombrear la comprobación (el host la envuelve en with (api) { ... }).
  var api = {};
  var NO_EXISTE = "(no existe)";
  function el(sel) { return typeof sel === "string" ? global.document.querySelector(sel) : sel; }
  function clean(s) { return String(s === null || s === undefined ? "" : s).replace(/\s+/g, " ").trim(); }

  var NAMED_COLORS = {
    black: [0, 0, 0], white: [255, 255, 255], red: [255, 0, 0], green: [0, 128, 0],
    blue: [0, 0, 255], yellow: [255, 255, 0], orange: [255, 165, 0], purple: [128, 0, 128],
    gray: [128, 128, 128], grey: [128, 128, 128], navy: [0, 0, 128], teal: [0, 128, 128],
    maroon: [128, 0, 0], olive: [128, 128, 0], lime: [0, 255, 0], aqua: [0, 255, 255],
    cyan: [0, 255, 255], fuchsia: [255, 0, 255], magenta: [255, 0, 255], silver: [192, 192, 192],
    pink: [255, 192, 203], brown: [165, 42, 42], crimson: [220, 20, 60], gold: [255, 215, 0],
    indigo: [75, 0, 130], coral: [255, 127, 80], tomato: [255, 99, 71], salmon: [250, 128, 114],
    darkblue: [0, 0, 139], darkgreen: [0, 100, 0], darkred: [139, 0, 0], lightgray: [211, 211, 211],
    lightgrey: [211, 211, 211], darkgray: [169, 169, 169], whitesmoke: [245, 245, 245],
    lightblue: [173, 216, 230], skyblue: [135, 206, 235], steelblue: [70, 130, 180],
    royalblue: [65, 105, 225], seagreen: [46, 139, 87], forestgreen: [34, 139, 34],
    orangered: [255, 69, 0], beige: [245, 245, 220], ivory: [255, 255, 240], khaki: [240, 230, 140],
    lavender: [230, 230, 250], violet: [238, 130, 238], turquoise: [64, 224, 208], chocolate: [210, 105, 30]
  };
  function normalizeColor(value) {
    var v = clean(value).toLowerCase();
    if (!v) return v;
    if (v === "transparent") return "rgba(0, 0, 0, 0)";
    if (NAMED_COLORS[v]) return "rgb(" + NAMED_COLORS[v].join(", ") + ")";
    var hex = /^#([0-9a-f]{3,8})$/.exec(v);
    if (hex) {
      var x = hex[1];
      if (x.length === 3 || x.length === 4) x = x.split("").map(function (c) { return c + c; }).join("");
      if (x.length !== 6 && x.length !== 8) return v;
      var r = parseInt(x.slice(0, 2), 16), g = parseInt(x.slice(2, 4), 16), b = parseInt(x.slice(4, 6), 16);
      if (x.length === 8) {
        var a = Math.round(parseInt(x.slice(6, 8), 16) / 255 * 100) / 100;
        return a === 1 ? "rgb(" + r + ", " + g + ", " + b + ")" : "rgba(" + r + ", " + g + ", " + b + ", " + a + ")";
      }
      return "rgb(" + r + ", " + g + ", " + b + ")";
    }
    var fn = /^rgba?\(([^)]*)\)$/.exec(v);
    if (fn) {
      var parts = fn[1].split(/[\s,\/]+/).filter(function (p) { return p !== ""; });
      if (parts.length >= 3) {
        var nums = parts.slice(0, 3).map(function (p) { return Math.round(Number(p)); });
        if (parts.length === 4 && Number(parts[3]) !== 1) return "rgba(" + nums.join(", ") + ", " + Number(parts[3]) + ")";
        return "rgb(" + nums.join(", ") + ")";
      }
    }
    return v;
  }

  api.print = function () { outLines.push(joinArgs(arguments)); };
  api.$ = function (sel) { return global.document.querySelector(sel); };
  api.$$ = function (sel) { return global.document.querySelectorAll(sel); };
  api.existe = function (sel) { return el(sel) !== null; };
  api.cuenta = function (sel) { return global.document.querySelectorAll(sel).length; };
  api.texto = function (sel) { var n = el(sel); return n ? clean(n.textContent) : NO_EXISTE; };
  api.textos = function (sel) { return global.document.querySelectorAll(sel).map(function (n) { return clean(n.textContent); }); };
  api.valor = function (sel) { var n = el(sel); return n ? String(n.value) : NO_EXISTE; };
  api.attr = function (sel, name) {
    var n = el(sel);
    if (!n) return NO_EXISTE;
    var v = n.getAttribute(name);
    return v === null ? "(sin " + name + ")" : v;
  };
  api.etiqueta = function (sel) { var n = el(sel); return n ? String(n.tagName).toLowerCase() : NO_EXISTE; };
  api.clases = function (sel) { var n = el(sel); return n ? clean(n.className).split(" ").filter(Boolean).sort().join(" ") : NO_EXISTE; };
  api.css = function (sel, prop) { var n = el(sel); return n ? clean(call("computed", n.__h, String(prop))) : NO_EXISTE; };
  api.color = function (sel, prop) {
    var n = el(sel);
    return n ? normalizeColor(call("computed", n.__h, String(prop || "color"))) : NO_EXISTE;
  };
  api.normalizarColor = normalizeColor;
  api.hijos = function (sel) {
    var n = el(sel);
    return n ? n.children.map(function (c) { return String(c.tagName).toLowerCase(); }).join(" ") : NO_EXISTE;
  };
  api.click = function (sel) { var n = el(sel); if (!n) return false; return clickNode(n); };
  api.escribir = function (sel, v) {
    var n = el(sel);
    if (!n) return false;
    n.value = String(v);
    dispatch(n.__h, new global.InputEvent("input", { bubbles: true }));
    dispatch(n.__h, new global.Event("change", { bubbles: true }));
    return true;
  };
  api.elegir = function (sel, v) {
    var n = el(sel);
    if (!n) return false;
    n.value = String(v);
    dispatch(n.__h, new global.Event("input", { bubbles: true }));
    dispatch(n.__h, new global.Event("change", { bubbles: true }));
    return true;
  };
  api.tecla = function (sel, key) {
    var n = el(sel);
    if (!n) return false;
    dispatch(n.__h, new global.KeyboardEvent("keydown", { bubbles: true, key: String(key) }));
    dispatch(n.__h, new global.KeyboardEvent("keyup", { bubbles: true, key: String(key) }));
    return true;
  };
  api.evento = function (sel, type, init) {
    var n = el(sel);
    if (!n) return false;
    var opts = init || {};
    if (opts.bubbles === undefined) opts.bubbles = true;
    return dispatch(n.__h, new global.Event(type, opts));
  };
  api.enviar = function (sel) { var n = el(sel); if (!n) return false; return submitForm(n); };
  api.esperar = function (ms) { return new Promise(function (res) { addTimer(res, ms || 0, [], false); }); };
  api.consola = function () { return consoleLines.slice(); };
  api.alertas = function () { return alertsLog.slice(); };
  api.navegaciones = function () { return navigations.slice(); };
  api.peticiones = function () { return requests.slice(); };
  api.errores = function () { return scriptErrors.slice(); };
  api.almacenado = function (k) { return global.localStorage.getItem(k); };
})(globalThis);
`;
