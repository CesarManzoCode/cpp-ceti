import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-excepcion-existencia",
    title: "Almacén con excepciones propias",
    description:
      "Lanza dos excepciones personalizadas con datos y atrápalas por separado al surtir pedidos.",
    prompt: `## Almacén de papelería

Crea:

- \`ProductoNoEncontradoException(string producto)\` con propiedad \`Producto\`.
- \`ExistenciaInsuficienteException(string producto, int disponible, int solicitado)\` con esas tres propiedades.
- \`Almacen\` con \`Agregar(producto, cantidad)\`, \`Surtir(producto, cantidad)\` (lanza la excepción que corresponda; si no, descuenta) y \`Reporte()\` con las existencias ordenadas por nombre (\`StringComparer.Ordinal\`).

En \`Main\`, por cada pedido imprime:

- \`Surtido: producto x cantidad\`
- \`Faltan F de producto (hay D, pidieron S)\` con \`F = S - D\`
- \`No existe: producto\`

Al final imprime el reporte: \`producto: existencia\` por línea.

**Entrada**: línea \`p\` y \`p\` productos \`nombre existencia\`; línea \`o\` y \`o\` pedidos \`nombre cantidad\`.

**Salida** (ejemplo)

\`\`\`
Surtido: Cuaderno x 4
Faltan 2 de Pluma (hay 3, pidieron 5)
No existe: Borrador
Surtido: Cuaderno x 6
Cuaderno: 0
Pluma: 3
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

// TODO: ProductoNoEncontradoException y ExistenciaInsuficienteException

class Almacen
{
    private Dictionary<string, int> existencias = new Dictionary<string, int>();
    // TODO: Agregar, Surtir y Reporte
}

class Program
{
    static void Main()
    {
        Almacen almacen = new Almacen();
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class ProductoNoEncontradoException : Exception
{
    public string Producto { get; private set; }

    public ProductoNoEncontradoException(string producto) : base("No existe: " + producto)
    {
        Producto = producto;
    }
}

class ExistenciaInsuficienteException : Exception
{
    public string Producto { get; private set; }
    public int Disponible { get; private set; }
    public int Solicitado { get; private set; }

    public ExistenciaInsuficienteException(string producto, int disponible, int solicitado)
        : base("Existencia insuficiente de " + producto)
    {
        Producto = producto;
        Disponible = disponible;
        Solicitado = solicitado;
    }
}

class Almacen
{
    private Dictionary<string, int> existencias = new Dictionary<string, int>();

    public void Agregar(string producto, int cantidad) { existencias[producto] = cantidad; }

    public void Surtir(string producto, int cantidad)
    {
        if (!existencias.ContainsKey(producto)) throw new ProductoNoEncontradoException(producto);
        int disponible = existencias[producto];
        if (cantidad > disponible) throw new ExistenciaInsuficienteException(producto, disponible, cantidad);
        existencias[producto] = disponible - cantidad;
    }

    public List<string> Reporte()
    {
        List<string> nombres = new List<string>(existencias.Keys);
        nombres.Sort(StringComparer.Ordinal);
        List<string> lineas = new List<string>();
        foreach (string nombre in nombres) lineas.Add(nombre + ": " + existencias[nombre]);
        return lineas;
    }
}

class Program
{
    static void Main()
    {
        Almacen almacen = new Almacen();
        int p = int.Parse(Console.ReadLine());
        for (int i = 0; i < p; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            almacen.Agregar(campos[0], int.Parse(campos[1]));
        }
        int o = int.Parse(Console.ReadLine());
        for (int i = 0; i < o; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            int cantidad = int.Parse(campos[1]);
            try
            {
                almacen.Surtir(campos[0], cantidad);
                Console.WriteLine("Surtido: " + campos[0] + " x " + cantidad);
            }
            catch (ExistenciaInsuficienteException ex)
            {
                Console.WriteLine("Faltan " + (ex.Solicitado - ex.Disponible) + " de " + ex.Producto
                    + " (hay " + ex.Disponible + ", pidieron " + ex.Solicitado + ")");
            }
            catch (ProductoNoEncontradoException ex)
            {
                Console.WriteLine("No existe: " + ex.Producto);
            }
        }
        foreach (string linea in almacen.Reporte()) Console.WriteLine(linea);
    }
}`,
    hints: [
      "¿Qué datos necesita `Main` para escribir el mensaje de faltante sin volver a consultar el almacén?",
      "Revisa primero si el producto existe; después si alcanza la existencia.",
      "Con `StringComparer.Ordinal`, `A` va antes que `b`.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        {
          name: "ProductoNoEncontradoException",
          extends: "Exception",
          properties: [{ name: "Producto", type: "string" }],
        },
        {
          name: "ExistenciaInsuficienteException",
          extends: "Exception",
          constructors: [{ paramCount: 3, callsBase: true }],
          properties: [
            { name: "Producto", type: "string" },
            { name: "Disponible", type: "int" },
            { name: "Solicitado", type: "int" },
          ],
        },
        { name: "Almacen", methods: [{ name: "Surtir", paramCount: 2 }] },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "2\nCuaderno 10\nPluma 3\n4\nCuaderno 4\nPluma 5\nBorrador 1\nCuaderno 6\n",
        expectedStdout:
          "Surtido: Cuaderno x 4\nFaltan 2 de Pluma (hay 3, pidieron 5)\nNo existe: Borrador\nSurtido: Cuaderno x 6\nCuaderno: 0\nPluma: 3\n",
        description: "Los tres resultados",
      },
      {
        visible: false,
        stdin: "1\nGoma 0\n1\nGoma 1\n",
        expectedStdout: "Faltan 1 de Goma (hay 0, pidieron 1)\nGoma: 0\n",
        description: "Existencia en cero",
      },
      {
        visible: false,
        stdin: "2\nb 5\nA 5\n2\nA 5\nb 0\n",
        expectedStdout: "Surtido: A x 5\nSurtido: b x 0\nA: 0\nb: 5\n",
        description: "Surtir exacto y pedido de cero",
      },
    ],
  },
  {
    slug: "pa2-reintentos-con-filtro",
    title: "Reintentos con filtros when",
    description:
      "Decide con filtros `when` si un error del servicio se reintenta, se reporta como agotado o no se reintenta.",
    prompt: `## Reintentos al servicio de calificaciones

\`Llamar(int codigo)\` simula una llamada al servidor: si el código no es 200, lanza \`ServicioException\` con propiedad \`Codigo\`.

Cada solicitud trae la lista de códigos que respondería el servidor en cada intento. Reglas:

- 200 → \`Solicitud r: OK en intento i\`.
- 5xx (\`>= 500\`) y quedan intentos (\`intento < máximo\`) → reintenta.
- 5xx sin intentos restantes → \`Solicitud r: falló (intentos: i)\`.
- Cualquier otro código → \`Solicitud r: error C sin reintento\`.

Implementa las tres ramas de error como **tres \`catch\` de \`ServicioException\`**, dos de ellos con \`when\`.

**Entrada**: línea 1 máximo de intentos; línea 2 \`n\`; luego \`n\` líneas con los códigos de cada solicitud (siempre hay suficientes).

**Salida** (máximo 3)

\`\`\`
Solicitud 1: OK en intento 2
Solicitud 2: error 404 sin reintento
Solicitud 3: falló (intentos: 3)
\`\`\``,
    starterCode: `using System;

class ServicioException : Exception
{
    public int Codigo { get; private set; }

    public ServicioException(int codigo) : base("HTTP " + codigo)
    {
        Codigo = codigo;
    }
}

class Program
{
    static void Llamar(int codigo)
    {
        if (codigo != 200) throw new ServicioException(codigo);
    }

    static void Main()
    {
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        for (int r = 1; r <= n; r++)
        {
            string[] codigos = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: ciclo de intentos con try y tres catch
        }
    }
}`,
    solutionCode: `using System;

class ServicioException : Exception
{
    public int Codigo { get; private set; }

    public ServicioException(int codigo) : base("HTTP " + codigo)
    {
        Codigo = codigo;
    }
}

class Program
{
    static void Llamar(int codigo)
    {
        if (codigo != 200) throw new ServicioException(codigo);
    }

    static void Main()
    {
        int maximo = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        for (int r = 1; r <= n; r++)
        {
            string[] codigos = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int intento = 1;
            bool terminado = false;
            while (!terminado)
            {
                try
                {
                    Llamar(int.Parse(codigos[intento - 1]));
                    Console.WriteLine("Solicitud " + r + ": OK en intento " + intento);
                    terminado = true;
                }
                catch (ServicioException ex) when (ex.Codigo >= 500 && intento < maximo)
                {
                    intento++;
                }
                catch (ServicioException ex) when (ex.Codigo >= 500)
                {
                    Console.WriteLine("Solicitud " + r + ": falló (intentos: " + intento + ")");
                    terminado = true;
                }
                catch (ServicioException ex)
                {
                    Console.WriteLine("Solicitud " + r + ": error " + ex.Codigo + " sin reintento");
                    terminado = true;
                }
            }
        }
    }
}`,
    hints: [
      "¿Qué condición distingue \"reintentar\" de \"ya no quedan intentos\" si ambos son 5xx?",
      "El `catch` con `when (ex.Codigo >= 500 && intento < maximo)` va primero; el que sólo pide `>= 500`, después; el general, al final.",
      "Usa una variable `terminado` para salir del `while` desde cualquier rama.",
    ],
    difficulty: "medium",
    xpReward: 32,
    structure: {
      classes: [{ name: "Program", requiresConstructs: ["when"] }],
    },
    testCases: [
      {
        visible: true,
        stdin: "3\n3\n500 200\n404\n503 503 503\n",
        expectedStdout:
          "Solicitud 1: OK en intento 2\nSolicitud 2: error 404 sin reintento\nSolicitud 3: falló (intentos: 3)\n",
        description: "Reintento, error del cliente y agotado",
      },
      {
        visible: false,
        stdin: "1\n2\n500\n200\n",
        expectedStdout: "Solicitud 1: falló (intentos: 1)\nSolicitud 2: OK en intento 1\n",
        description: "Un solo intento permitido",
      },
      {
        visible: false,
        stdin: "4\n2\n502 401\n500 500 500 200\n",
        expectedStdout: "Solicitud 1: error 401 sin reintento\nSolicitud 2: OK en intento 4\n",
        description: "Error 4xx tras un reintento y éxito en el último intento",
      },
    ],
  },
  {
    slug: "pa2-recursos-anidados",
    title: "Recursos anidados que fallan al abrir",
    description:
      "Abre recursos anidados con `using` y observa qué se cierra cuando uno falla en su constructor.",
    prompt: `## Recursos anidados

Crea \`Recurso : IDisposable\`: su constructor recibe \`(string nombre, bool falla)\`; si \`falla\`, lanza \`RecursoException\` con mensaje \`no se pudo abrir nombre\` **antes** de abrir; si no, imprime \`Abrir nombre\`. \`Dispose()\` imprime \`Cerrar nombre\`.

Escribe el método recursivo \`AbrirDesde(string[] nombres, int i, string falla)\`: si ya no quedan nombres imprime \`Todos abiertos\`; si no, abre \`nombres[i]\` con \`using\` (falla si su nombre es igual a \`falla\`) y, dentro del bloque, se llama a sí mismo con \`i + 1\`.

En \`Main\` envuelve la llamada en \`try/catch\`: imprime \`Resultado: OK\` o \`Resultado: \` + mensaje.

Observa: un recurso cuyo constructor falla **nunca** se abrió, así que tampoco se cierra; los ya abiertos sí se cierran, en orden inverso.

**Entrada**: línea 1 nombres separados por espacio; línea 2 el nombre que falla, o \`OK\` si ninguno.

**Salida** (ninguno falla)

\`\`\`
Abrir BD
Abrir ARCHIVO
Abrir RED
Todos abiertos
Cerrar RED
Cerrar ARCHIVO
Cerrar BD
Resultado: OK
\`\`\``,
    starterCode: `using System;

class RecursoException : Exception
{
    public RecursoException(string nombre) : base("no se pudo abrir " + nombre)
    {
    }
}

class Recurso : IDisposable
{
    // TODO: constructor (nombre, falla) y Dispose
}

class Program
{
    static void AbrirDesde(string[] nombres, int i, string falla)
    {
        // TODO: caso base y using recursivo
    }

    static void Main()
    {
        string[] nombres = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string falla = Console.ReadLine().Trim();
        // TODO
    }
}`,
    solutionCode: `using System;

class RecursoException : Exception
{
    public RecursoException(string nombre) : base("no se pudo abrir " + nombre)
    {
    }
}

class Recurso : IDisposable
{
    private string nombre;

    public Recurso(string nombre, bool falla)
    {
        if (falla) throw new RecursoException(nombre);
        this.nombre = nombre;
        Console.WriteLine("Abrir " + nombre);
    }

    public void Dispose()
    {
        Console.WriteLine("Cerrar " + nombre);
    }
}

class Program
{
    static void AbrirDesde(string[] nombres, int i, string falla)
    {
        if (i == nombres.Length)
        {
            Console.WriteLine("Todos abiertos");
            return;
        }
        using (Recurso recurso = new Recurso(nombres[i], nombres[i] == falla))
        {
            AbrirDesde(nombres, i + 1, falla);
        }
    }

    static void Main()
    {
        string[] nombres = Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        string falla = Console.ReadLine().Trim();
        try
        {
            AbrirDesde(nombres, 0, falla);
            Console.WriteLine("Resultado: OK");
        }
        catch (RecursoException ex)
        {
            Console.WriteLine("Resultado: " + ex.Message);
        }
    }
}`,
    hints: [
      "Si el constructor lanza, ¿llega a existir el objeto que `using` tendría que cerrar?",
      "El caso base es `i == nombres.Length`; el paso recursivo va DENTRO del bloque `using`.",
      "La excepción sube a través de cada `using` ya abierto: cada uno llama a `Dispose` al salir.",
    ],
    difficulty: "hard",
    xpReward: 35,
    structure: {
      classes: [
        { name: "RecursoException", extends: "Exception" },
        {
          name: "Recurso",
          extends: "IDisposable",
          constructors: [{ paramCount: 2 }],
          methods: [{ name: "Dispose", paramCount: 0 }],
        },
        {
          name: "Program",
          methods: [{ name: "AbrirDesde", paramCount: 3, static: true }],
          requiresConstructs: ["using"],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "BD ARCHIVO RED\nOK\n",
        expectedStdout:
          "Abrir BD\nAbrir ARCHIVO\nAbrir RED\nTodos abiertos\nCerrar RED\nCerrar ARCHIVO\nCerrar BD\nResultado: OK\n",
        description: "Todo se abre y se cierra",
      },
      {
        visible: false,
        stdin: "BD ARCHIVO RED\nARCHIVO\n",
        expectedStdout: "Abrir BD\nCerrar BD\nResultado: no se pudo abrir ARCHIVO\n",
        description: "Falla el segundo",
      },
      {
        visible: false,
        stdin: "LOG\nLOG\n",
        expectedStdout: "Resultado: no se pudo abrir LOG\n",
        description: "Falla el primero: nada que cerrar",
      },
      {
        visible: false,
        stdin: "A B\nOK\n",
        expectedStdout: "Abrir A\nAbrir B\nTodos abiertos\nCerrar B\nCerrar A\nResultado: OK\n",
        description: "Dos recursos",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
