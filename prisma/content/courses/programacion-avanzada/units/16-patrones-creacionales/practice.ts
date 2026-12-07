import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-singleton-folios",
    title: "Generador único de folios",
    description:
      "Comparte un consecutivo entre varias ventanillas con un Singleton.",
    prompt: `## Generador único de folios

Varias ventanillas de servicios escolares atienden alumnos y todas deben usar **el mismo** consecutivo.

- \`GeneradorFolios\` es Singleton (constructor privado, propiedad estática \`Instancia\`) con \`Iniciar(int inicio)\`, \`Siguiente()\` que devuelve \`F-\` + el número con 4 dígitos (\`numero.ToString("D4")\`) y avanza, y la propiedad \`Ultimo\` (el último folio entregado, o \`null\`).
- \`Ventanilla(nombre)\` con \`Atender()\`, que obtiene el folio con \`GeneradorFolios.Instancia\` y devuelve \`nombre: folio\`. La ventanilla **no** guarda el generador.

**Entrada**: línea 1 folio inicial; línea 2 \`n\`; luego \`n\` nombres de ventanilla (uno por atención).

**Salida**: una línea por atención y al final \`Último folio: F-xxxx\`, o sólo \`Sin folios\` si \`n\` es 0.

\`\`\`
Caja: F-0001
Servicios: F-0002
Caja: F-0003
Último folio: F-0003
\`\`\``,
    starterCode: `using System;

class GeneradorFolios
{
    // TODO: Singleton, Iniciar, Siguiente y Ultimo
}

class Ventanilla
{
    // TODO: nombre y Atender
}

class Program
{
    static void Main()
    {
        int inicio = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;

class GeneradorFolios
{
    private static GeneradorFolios instancia;
    private int siguiente = 1;
    private string ultimo = null;

    private GeneradorFolios() { }

    public static GeneradorFolios Instancia
    {
        get
        {
            if (instancia == null) instancia = new GeneradorFolios();
            return instancia;
        }
    }

    public string Ultimo { get { return ultimo; } }

    public void Iniciar(int inicio) { siguiente = inicio; }

    public string Siguiente()
    {
        ultimo = "F-" + siguiente.ToString("D4");
        siguiente++;
        return ultimo;
    }
}

class Ventanilla
{
    private string nombre;

    public Ventanilla(string nombre) { this.nombre = nombre; }

    public string Atender()
    {
        return nombre + ": " + GeneradorFolios.Instancia.Siguiente();
    }
}

class Program
{
    static void Main()
    {
        int inicio = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        GeneradorFolios.Instancia.Iniciar(inicio);
        for (int i = 0; i < n; i++)
        {
            Ventanilla ventanilla = new Ventanilla(Console.ReadLine().Trim());
            Console.WriteLine(ventanilla.Atender());
        }
        if (GeneradorFolios.Instancia.Ultimo == null) Console.WriteLine("Sin folios");
        else Console.WriteLine("Último folio: " + GeneradorFolios.Instancia.Ultimo);
    }
}`,
    hints: [
      "¿Cómo obtiene cada ventanilla el generador sin recibirlo en su constructor?",
      "`ToString(\"D4\")` rellena con ceros a la izquierda hasta 4 dígitos; con 1000 ya no agrega nada.",
      "`Ultimo` empieza en `null`: así sabes si se entregó algún folio.",
    ],
    difficulty: "easy",
    xpReward: 25,
    structure: {
      classes: [
        {
          name: "GeneradorFolios",
          constructors: [{ paramCount: 0, visibility: "private" }],
          properties: [{ name: "Instancia", static: true }],
          methods: [{ name: "Siguiente", returnType: "string" }],
        },
        {
          name: "Ventanilla",
          requiresConstructs: ["Instancia"],
          notStores: [{ type: "GeneradorFolios" }],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "1\n3\nCaja\nServicios\nCaja\n",
        expectedStdout: "Caja: F-0001\nServicios: F-0002\nCaja: F-0003\nÚltimo folio: F-0003\n",
        description: "Consecutivo compartido",
      },
      {
        visible: false,
        stdin: "998\n3\nA\nB\nC\n",
        expectedStdout: "A: F-0998\nB: F-0999\nC: F-1000\nÚltimo folio: F-1000\n",
        description: "Cruce a cuatro cifras",
      },
      {
        visible: false,
        stdin: "50\n0\n",
        expectedStdout: "Sin folios\n",
        description: "Sin atenciones",
      },
    ],
  },
  {
    slug: "pa2-factory-exportador",
    title: "Exportador con Factory Method",
    description:
      "Cada exportador concreto decide qué formato crear; el algoritmo de exportación es uno solo.",
    prompt: `## Exportador de registros

Implementa Factory Method:

- \`interface IFormato { List<string> Formatear(string[] campos); }\`
- \`FormatoCsv\`: una línea con los campos unidos por \`,\`.
- \`FormatoPipe\`: una línea con los campos unidos por \` | \`.
- \`FormatoLista\`: una línea \`- campo\` por campo.
- \`abstract class Exportador\` con \`protected abstract IFormato CrearFormato();\` y \`public void Exportar(string[] campos)\`, que imprime cada línea del formato.
- \`ExportadorCsv\`, \`ExportadorPipe\` y \`ExportadorLista\` sobrescriben \`CrearFormato\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`FORMATO campo1 campo2 ...\` (\`CSV\`, \`PIPE\` o \`LISTA\`).

**Salida** (ejemplo)

\`\`\`
Ana,9,DS
Beto | 8 | MEC
- leche
- pan
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

interface IFormato
{
    List<string> Formatear(string[] campos);
}

// TODO: FormatoCsv, FormatoPipe, FormatoLista

abstract class Exportador
{
    // TODO: método fábrica y Exportar
}

// TODO: ExportadorCsv, ExportadorPipe, ExportadorLista

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            string[] campos = new string[partes.Length - 1];
            Array.Copy(partes, 1, campos, 0, campos.Length);
            // TODO: elige el exportador y exporta
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

interface IFormato
{
    List<string> Formatear(string[] campos);
}

class FormatoCsv : IFormato
{
    public List<string> Formatear(string[] campos)
    {
        return new List<string> { string.Join(",", campos) };
    }
}

class FormatoPipe : IFormato
{
    public List<string> Formatear(string[] campos)
    {
        return new List<string> { string.Join(" | ", campos) };
    }
}

class FormatoLista : IFormato
{
    public List<string> Formatear(string[] campos)
    {
        List<string> lineas = new List<string>();
        foreach (string campo in campos) lineas.Add("- " + campo);
        return lineas;
    }
}

abstract class Exportador
{
    protected abstract IFormato CrearFormato();

    public void Exportar(string[] campos)
    {
        IFormato formato = CrearFormato();
        foreach (string linea in formato.Formatear(campos)) Console.WriteLine(linea);
    }
}

class ExportadorCsv : Exportador
{
    protected override IFormato CrearFormato() { return new FormatoCsv(); }
}

class ExportadorPipe : Exportador
{
    protected override IFormato CrearFormato() { return new FormatoPipe(); }
}

class ExportadorLista : Exportador
{
    protected override IFormato CrearFormato() { return new FormatoLista(); }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            string[] campos = new string[partes.Length - 1];
            Array.Copy(partes, 1, campos, 0, campos.Length);

            Exportador exportador;
            if (partes[0] == "CSV") exportador = new ExportadorCsv();
            else if (partes[0] == "PIPE") exportador = new ExportadorPipe();
            else exportador = new ExportadorLista();
            exportador.Exportar(campos);
        }
    }
}`,
    hints: [
      "¿Qué método de `Exportador` es igual para todos y cuál cambia en cada subclase?",
      "`string.Join(\" | \", campos)` une con separador; para la lista recorre los campos.",
      "`Exportar` llama a `CrearFormato()` y nunca menciona una clase de formato concreta.",
    ],
    difficulty: "medium",
    xpReward: 28,
    structure: {
      classes: [
        { name: "IFormato", methods: [{ name: "Formatear", paramCount: 1 }] },
        { name: "FormatoCsv", extends: "IFormato" },
        { name: "FormatoPipe", extends: "IFormato" },
        { name: "FormatoLista", extends: "IFormato" },
        {
          name: "Exportador",
          abstract: true,
          methods: [
            { name: "CrearFormato", abstract: true, returnType: "IFormato" },
            { name: "Exportar", paramCount: 1 },
          ],
        },
        { name: "ExportadorCsv", extends: "Exportador", methods: [{ name: "CrearFormato", override: true }] },
        { name: "ExportadorPipe", extends: "Exportador", methods: [{ name: "CrearFormato", override: true }] },
        { name: "ExportadorLista", extends: "Exportador", methods: [{ name: "CrearFormato", override: true }] },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "3\nCSV Ana 9 DS\nPIPE Beto 8 MEC\nLISTA leche pan\n",
        expectedStdout: "Ana,9,DS\nBeto | 8 | MEC\n- leche\n- pan\n",
        description: "Los tres formatos",
      },
      {
        visible: false,
        stdin: "1\nCSV solo\n",
        expectedStdout: "solo\n",
        description: "Un solo campo",
      },
      {
        visible: false,
        stdin: "2\nLISTA x\nPIPE a b\n",
        expectedStdout: "- x\na | b\n",
        description: "Lista de uno y pipe de dos",
      },
    ],
  },
  {
    slug: "pa2-builder-pedido",
    title: "Pedidos de la cafetería con Builder",
    description:
      "Arma pedidos paso a paso con un builder que valida y calcula el total al construir.",
    prompt: `## Pedidos de la cafetería

Crea \`Pedido\` (Articulos, Subtotal, Empaque, Propina, Total) y \`PedidoBuilder\` con:

- \`Agregar(string nombre, int precio)\`, \`ParaLlevar()\` y \`ConPropina(int porcentaje)\`, todos encadenables;
- \`Construir()\`: si no hay artículos lanza \`InvalidOperationException("Pedido vacío")\`; si no, calcula:
  - \`Subtotal\` = suma de precios;
  - \`Empaque\` = 5 por artículo si es para llevar, si no 0;
  - \`Propina\` = \`Subtotal * porcentaje / 100\` (división entera; por defecto 0 %);
  - \`Total\` = subtotal + empaque + propina.

**Entrada**: línea 1 \`n\` pedidos. Cada pedido es una serie de comandos que termina en \`FIN\`: \`ART nombre precio\`, \`LLEVAR\`, \`PROPINA p\`.

**Salida** por pedido \`i\` (desde 1):

\`\`\`
Pedido 1: artículos=2, subtotal=60, empaque=10, propina=6, total=76
Pedido 2: ERROR Pedido vacío
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Pedido
{
    // TODO: propiedades y constructor
}

class PedidoBuilder
{
    // TODO: estado, pasos encadenables y Construir
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 1; i <= n; i++)
        {
            PedidoBuilder builder = new PedidoBuilder();
            string linea = Console.ReadLine().Trim();
            while (linea != "FIN")
            {
                string[] partes = linea.Split(' ');
                // TODO: aplica el comando al builder
                linea = Console.ReadLine().Trim();
            }
            // TODO: construye e imprime
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Pedido
{
    public int Articulos { get; private set; }
    public int Subtotal { get; private set; }
    public int Empaque { get; private set; }
    public int Propina { get; private set; }
    public int Total { get { return Subtotal + Empaque + Propina; } }

    public Pedido(int articulos, int subtotal, int empaque, int propina)
    {
        Articulos = articulos;
        Subtotal = subtotal;
        Empaque = empaque;
        Propina = propina;
    }
}

class PedidoBuilder
{
    private List<int> precios = new List<int>();
    private bool paraLlevar = false;
    private int porcentaje = 0;

    public PedidoBuilder Agregar(string nombre, int precio) { precios.Add(precio); return this; }
    public PedidoBuilder ParaLlevar() { paraLlevar = true; return this; }
    public PedidoBuilder ConPropina(int valor) { porcentaje = valor; return this; }

    public Pedido Construir()
    {
        if (precios.Count == 0) throw new InvalidOperationException("Pedido vacío");
        int subtotal = 0;
        foreach (int precio in precios) subtotal += precio;
        int empaque = paraLlevar ? 5 * precios.Count : 0;
        int propina = subtotal * porcentaje / 100;
        return new Pedido(precios.Count, subtotal, empaque, propina);
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 1; i <= n; i++)
        {
            PedidoBuilder builder = new PedidoBuilder();
            string linea = Console.ReadLine().Trim();
            while (linea != "FIN")
            {
                string[] partes = linea.Split(' ');
                if (partes[0] == "ART") builder.Agregar(partes[1], int.Parse(partes[2]));
                else if (partes[0] == "LLEVAR") builder.ParaLlevar();
                else if (partes[0] == "PROPINA") builder.ConPropina(int.Parse(partes[1]));
                linea = Console.ReadLine().Trim();
            }
            try
            {
                Pedido p = builder.Construir();
                Console.WriteLine("Pedido " + i + ": artículos=" + p.Articulos + ", subtotal=" + p.Subtotal
                    + ", empaque=" + p.Empaque + ", propina=" + p.Propina + ", total=" + p.Total);
            }
            catch (InvalidOperationException ex)
            {
                Console.WriteLine("Pedido " + i + ": ERROR " + ex.Message);
            }
        }
    }
}`,
    hints: [
      "¿En qué momento conviene calcular el subtotal: en cada `Agregar` o en `Construir`?",
      "`LLEVAR` puede llegar antes o después de los artículos: guarda sólo una bandera y calcula el empaque al construir.",
      "La propina usa división entera: 70 al 5 % da 3.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "PedidoBuilder",
          methods: [
            { name: "Agregar", returnType: "PedidoBuilder", paramCount: 2 },
            { name: "ParaLlevar", returnType: "PedidoBuilder", paramCount: 0 },
            { name: "ConPropina", returnType: "PedidoBuilder", paramCount: 1 },
            { name: "Construir", returnType: "Pedido", paramCount: 0 },
          ],
        },
        { name: "Pedido" },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "2\nART torta 45\nART agua 15\nLLEVAR\nPROPINA 10\nFIN\nPROPINA 15\nFIN\n",
        expectedStdout:
          "Pedido 1: artículos=2, subtotal=60, empaque=10, propina=6, total=76\nPedido 2: ERROR Pedido vacío\n",
        description: "Pedido completo y pedido vacío",
      },
      {
        visible: false,
        stdin: "1\nART cafe 18\nFIN\n",
        expectedStdout: "Pedido 1: artículos=1, subtotal=18, empaque=0, propina=0, total=18\n",
        description: "Valores por defecto",
      },
      {
        visible: false,
        stdin: "1\nLLEVAR\nART tamal 25\nART tamal 25\nART atole 20\nPROPINA 5\nFIN\n",
        expectedStdout: "Pedido 1: artículos=3, subtotal=70, empaque=15, propina=3, total=88\n",
        description: "Llevar antes de los artículos y propina truncada",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
