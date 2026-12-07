import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "pa2-adapter-moneda",
    title: "Precios en dólares adaptados",
    description:
      "Integra un catálogo de terceros con precios en centavos de dólar mediante un adaptador.",
    prompt: `## Precios en dólares adaptados

La papelería del plantel trabaja con:

\`\`\`csharp
interface IPrecio { string Nombre(); int EnPesos(); }
\`\`\`

Un proveedor extranjero entrega \`PrecioDolares\` (ya está en el código y **no se modifica**) con \`Producto\` y \`Centavos\` (centavos de dólar).

- \`ProductoNacional : IPrecio\` guarda nombre y precio en pesos.
- \`AdaptadorDolares : IPrecio\` guarda un \`PrecioDolares\` y el tipo de cambio (pesos por dólar). \`EnPesos()\` = \`Centavos * tipoCambio / 100\` (división entera).

Imprime \`nombre: pesos\` por producto, en el orden de entrada, y al final \`Total: T\`.

**Entrada**: línea 1 tipo de cambio (entero); línea 2 \`n\`; luego \`n\` líneas \`MXN nombre pesos\` o \`USD nombre centavos\`.

**Salida** (ejemplo)

\`\`\`
Cuaderno: 45
Calculadora: 225
Memoria: 143
Total: 413
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

interface IPrecio
{
    string Nombre();
    int EnPesos();
}

class PrecioDolares   // del proveedor: no lo modifiques
{
    public string Producto { get; private set; }
    public int Centavos { get; private set; }

    public PrecioDolares(string producto, int centavos)
    {
        Producto = producto;
        Centavos = centavos;
    }
}

// TODO: ProductoNacional y AdaptadorDolares

class Program
{
    static void Main()
    {
        int tipoCambio = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<IPrecio> precios = new List<IPrecio>();
        // TODO: lee, adapta e imprime
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

interface IPrecio
{
    string Nombre();
    int EnPesos();
}

class PrecioDolares
{
    public string Producto { get; private set; }
    public int Centavos { get; private set; }

    public PrecioDolares(string producto, int centavos)
    {
        Producto = producto;
        Centavos = centavos;
    }
}

class ProductoNacional : IPrecio
{
    private string nombre;
    private int pesos;

    public ProductoNacional(string nombre, int pesos)
    {
        this.nombre = nombre;
        this.pesos = pesos;
    }

    public string Nombre() { return nombre; }
    public int EnPesos() { return pesos; }
}

class AdaptadorDolares : IPrecio
{
    private PrecioDolares origen;
    private int tipoCambio;

    public AdaptadorDolares(PrecioDolares origen, int tipoCambio)
    {
        this.origen = origen;
        this.tipoCambio = tipoCambio;
    }

    public string Nombre() { return origen.Producto; }
    public int EnPesos() { return origen.Centavos * tipoCambio / 100; }
}

class Program
{
    static void Main()
    {
        int tipoCambio = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        List<IPrecio> precios = new List<IPrecio>();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            int valor = int.Parse(partes[2]);
            if (partes[0] == "MXN") precios.Add(new ProductoNacional(partes[1], valor));
            else precios.Add(new AdaptadorDolares(new PrecioDolares(partes[1], valor), tipoCambio));
        }

        int total = 0;
        foreach (IPrecio p in precios)
        {
            Console.WriteLine(p.Nombre() + ": " + p.EnPesos());
            total += p.EnPesos();
        }
        Console.WriteLine("Total: " + total);
    }
}`,
    hints: [
      "¿Qué necesita guardar el adaptador, además del `PrecioDolares`, para poder convertir?",
      "Multiplica antes de dividir: `Centavos * tipoCambio / 100`; al revés pierdes precisión.",
      "Después de leer, el resto del programa sólo debe ver objetos `IPrecio`.",
    ],
    difficulty: "easy",
    xpReward: 25,
    structure: {
      classes: [
        { name: "IPrecio", methods: [{ name: "Nombre" }, { name: "EnPesos" }] },
        { name: "ProductoNacional", extends: "IPrecio" },
        {
          name: "AdaptadorDolares",
          extends: "IPrecio",
          stores: [{ type: "PrecioDolares" }],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "18\n3\nMXN Cuaderno 45\nUSD Calculadora 1250\nUSD Memoria 799\n",
        expectedStdout: "Cuaderno: 45\nCalculadora: 225\nMemoria: 143\nTotal: 413\n",
        description: "Pesos y dólares mezclados",
      },
      {
        visible: false,
        stdin: "20\n1\nUSD Cable 5\n",
        expectedStdout: "Cable: 1\nTotal: 1\n",
        description: "Pocos centavos",
      },
      {
        visible: false,
        stdin: "17\n2\nMXN Lapiz 8\nMXN Goma 5\n",
        expectedStdout: "Lapiz: 8\nGoma: 5\nTotal: 13\n",
        description: "Sólo productos nacionales",
      },
      {
        visible: false,
        stdin: "19\n1\nUSD Mouse 99\n",
        expectedStdout: "Mouse: 18\nTotal: 18\n",
        description: "División entera al convertir",
      },
    ],
  },
  {
    slug: "pa2-strategy-ordenamiento",
    title: "Lista de grupo con criterio intercambiable",
    description:
      "Ordena la misma lista de alumnos con distintas estrategias de comparación sin cambiar el contexto.",
    prompt: `## Lista de grupo con criterio intercambiable

- \`Alumno\` con \`Nombre\`, \`Promedio\` y \`Edad\` (enteros).
- \`interface IOrden { int Comparar(Alumno a, Alumno b); }\`
- Estrategias:
  - \`OrdenNombre\` (\`NOMBRE\`): por nombre con \`string.CompareOrdinal\`.
  - \`OrdenPromedio\` (\`PROMEDIO\`): promedio **descendente**; empate por nombre (ordinal).
  - \`OrdenEdad\` (\`EDAD\`): edad ascendente; empate por nombre (ordinal).
- \`Grupo\` (contexto): guarda los alumnos y un \`IOrden\`; \`CambiarOrden(IOrden)\` y \`List<Alumno> Ordenados()\`, que devuelve una **copia** ordenada con la estrategia actual.

Los nombres no se repiten.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`nombre promedio edad\`; luego \`m\` y \`m\` criterios.

**Salida**: por criterio, \`CRITERIO: nombre1, nombre2, ...\`.

\`\`\`
NOMBRE: Ana, Beto, Caro, Dani
PROMEDIO: Dani, Beto, Caro, Ana
EDAD: Beto, Caro, Dani, Ana
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Alumno
{
    public string Nombre { get; private set; }
    public int Promedio { get; private set; }
    public int Edad { get; private set; }

    public Alumno(string nombre, int promedio, int edad)
    {
        Nombre = nombre;
        Promedio = promedio;
        Edad = edad;
    }
}

interface IOrden
{
    int Comparar(Alumno a, Alumno b);
}

// TODO: OrdenNombre, OrdenPromedio, OrdenEdad y Grupo

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Alumno> alumnos = new List<Alumno>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            alumnos.Add(new Alumno(campos[0], int.Parse(campos[1]), int.Parse(campos[2])));
        }
        int m = int.Parse(Console.ReadLine());
        // TODO
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Alumno
{
    public string Nombre { get; private set; }
    public int Promedio { get; private set; }
    public int Edad { get; private set; }

    public Alumno(string nombre, int promedio, int edad)
    {
        Nombre = nombre;
        Promedio = promedio;
        Edad = edad;
    }
}

interface IOrden
{
    int Comparar(Alumno a, Alumno b);
}

class OrdenNombre : IOrden
{
    public int Comparar(Alumno a, Alumno b)
    {
        return string.CompareOrdinal(a.Nombre, b.Nombre);
    }
}

class OrdenPromedio : IOrden
{
    public int Comparar(Alumno a, Alumno b)
    {
        if (a.Promedio != b.Promedio) return b.Promedio.CompareTo(a.Promedio);
        return string.CompareOrdinal(a.Nombre, b.Nombre);
    }
}

class OrdenEdad : IOrden
{
    public int Comparar(Alumno a, Alumno b)
    {
        if (a.Edad != b.Edad) return a.Edad.CompareTo(b.Edad);
        return string.CompareOrdinal(a.Nombre, b.Nombre);
    }
}

class Grupo
{
    private List<Alumno> alumnos;
    private IOrden orden;

    public Grupo(List<Alumno> alumnos, IOrden orden)
    {
        this.alumnos = alumnos;
        this.orden = orden;
    }

    public void CambiarOrden(IOrden nuevo) { orden = nuevo; }

    public List<Alumno> Ordenados()
    {
        List<Alumno> copia = new List<Alumno>(alumnos);
        copia.Sort((x, y) => orden.Comparar(x, y));
        return copia;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<Alumno> alumnos = new List<Alumno>();
        for (int i = 0; i < n; i++)
        {
            string[] campos = Console.ReadLine().Split(' ');
            alumnos.Add(new Alumno(campos[0], int.Parse(campos[1]), int.Parse(campos[2])));
        }

        Grupo grupo = new Grupo(alumnos, new OrdenNombre());
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string criterio = Console.ReadLine().Trim();
            if (criterio == "NOMBRE") grupo.CambiarOrden(new OrdenNombre());
            else if (criterio == "PROMEDIO") grupo.CambiarOrden(new OrdenPromedio());
            else grupo.CambiarOrden(new OrdenEdad());

            List<string> nombres = new List<string>();
            foreach (Alumno alumno in grupo.Ordenados()) nombres.Add(alumno.Nombre);
            Console.WriteLine(criterio + ": " + string.Join(", ", nombres));
        }
    }
}`,
    hints: [
      "¿Qué devuelve un comparador cuando `a` debe ir antes que `b`?",
      "Para descendente invierte los operandos: `b.Promedio.CompareTo(a.Promedio)`.",
      "`List<T>.Sort` acepta una lambda `(x, y) => orden.Comparar(x, y)`; ordena una copia para no alterar la lista original.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        { name: "IOrden", methods: [{ name: "Comparar", paramCount: 2 }] },
        { name: "OrdenNombre", extends: "IOrden" },
        { name: "OrdenPromedio", extends: "IOrden" },
        { name: "OrdenEdad", extends: "IOrden" },
        {
          name: "Grupo",
          stores: [{ type: "IOrden" }],
          methods: [
            { name: "CambiarOrden", paramCount: 1 },
            { name: "Ordenados", paramCount: 0 },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "4\nCaro 85 17\nAna 70 18\nBeto 85 16\nDani 92 17\n3\nNOMBRE\nPROMEDIO\nEDAD\n",
        expectedStdout:
          "NOMBRE: Ana, Beto, Caro, Dani\nPROMEDIO: Dani, Beto, Caro, Ana\nEDAD: Beto, Caro, Dani, Ana\n",
        description: "Tres criterios",
      },
      {
        visible: false,
        stdin: "1\nZoe 100 20\n2\nEDAD\nNOMBRE\n",
        expectedStdout: "EDAD: Zoe\nNOMBRE: Zoe\n",
        description: "Un solo alumno",
      },
      {
        visible: false,
        stdin: "3\nbeto 80 15\nAna 80 15\nAlan 70 15\n3\nNOMBRE\nPROMEDIO\nEDAD\n",
        expectedStdout: "NOMBRE: Alan, Ana, beto\nPROMEDIO: Ana, beto, Alan\nEDAD: Alan, Ana, beto\n",
        description: "Comparación ordinal y empates",
      },
    ],
  },
  {
    slug: "pa2-command-control-remoto",
    title: "Control remoto con deshacer",
    description:
      "Modela los botones de una bocina como comandos que recuerdan el volumen anterior para deshacerse con exactitud.",
    prompt: `## Control remoto con deshacer

La bocina del auditorio tiene volumen entre \`0\` y \`10\`.

- \`Bocina\` con \`Volumen\` y \`Fijar(int v)\`, que lo limita al rango \`0..10\`.
- \`interface IComando { void Ejecutar(); void Deshacer(); }\`
- \`Subir(bocina, n)\`, \`Bajar(bocina, n)\` y \`Silenciar(bocina)\`. Cada comando **guarda el volumen anterior** al ejecutarse y \`Deshacer\` lo restaura tal cual (si subir 4 desde 8 se quedó en 10, deshacer regresa a 8, no a 6).
- \`Control\` con un \`Stack<IComando>\`: \`Presionar(IComando)\` y \`bool Deshacer()\` (\`false\` si no había nada).

**Comandos**: \`SUBIR n\`, \`BAJAR n\`, \`SILENCIO\`, \`DESHACER\`.

**Entrada**: línea 1 volumen inicial; línea 2 \`n\`; luego \`n\` comandos.

**Salida**: tras cada comando \`Volumen: v\`; si \`DESHACER\` no tiene nada que deshacer, \`Nada que deshacer\`.

\`\`\`
Volumen: 8
Volumen: 10
Volumen: 8
Volumen: 0
Volumen: 8
\`\`\``,
    starterCode: `using System;
using System.Collections.Generic;

class Bocina
{
    public int Volumen { get; private set; }

    public Bocina(int inicial) { Fijar(inicial); }

    public void Fijar(int v)
    {
        // TODO: limita a 0..10
    }
}

interface IComando
{
    void Ejecutar();
    void Deshacer();
}

// TODO: Subir, Bajar, Silenciar y Control

class Program
{
    static void Main()
    {
        Bocina bocina = new Bocina(int.Parse(Console.ReadLine()));
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Bocina
{
    public int Volumen { get; private set; }

    public Bocina(int inicial) { Fijar(inicial); }

    public void Fijar(int v)
    {
        if (v < 0) v = 0;
        if (v > 10) v = 10;
        Volumen = v;
    }
}

interface IComando
{
    void Ejecutar();
    void Deshacer();
}

class Subir : IComando
{
    private Bocina bocina;
    private int cantidad;
    private int anterior;

    public Subir(Bocina bocina, int cantidad)
    {
        this.bocina = bocina;
        this.cantidad = cantidad;
    }

    public void Ejecutar()
    {
        anterior = bocina.Volumen;
        bocina.Fijar(bocina.Volumen + cantidad);
    }

    public void Deshacer() { bocina.Fijar(anterior); }
}

class Bajar : IComando
{
    private Bocina bocina;
    private int cantidad;
    private int anterior;

    public Bajar(Bocina bocina, int cantidad)
    {
        this.bocina = bocina;
        this.cantidad = cantidad;
    }

    public void Ejecutar()
    {
        anterior = bocina.Volumen;
        bocina.Fijar(bocina.Volumen - cantidad);
    }

    public void Deshacer() { bocina.Fijar(anterior); }
}

class Silenciar : IComando
{
    private Bocina bocina;
    private int anterior;

    public Silenciar(Bocina bocina) { this.bocina = bocina; }

    public void Ejecutar()
    {
        anterior = bocina.Volumen;
        bocina.Fijar(0);
    }

    public void Deshacer() { bocina.Fijar(anterior); }
}

class Control
{
    private Stack<IComando> historial = new Stack<IComando>();

    public void Presionar(IComando comando)
    {
        comando.Ejecutar();
        historial.Push(comando);
    }

    public bool Deshacer()
    {
        if (historial.Count == 0) return false;
        historial.Pop().Deshacer();
        return true;
    }
}

class Program
{
    static void Main()
    {
        Bocina bocina = new Bocina(int.Parse(Console.ReadLine()));
        Control control = new Control();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            if (partes[0] == "DESHACER")
            {
                if (!control.Deshacer())
                {
                    Console.WriteLine("Nada que deshacer");
                    continue;
                }
            }
            else if (partes[0] == "SUBIR") control.Presionar(new Subir(bocina, int.Parse(partes[1])));
            else if (partes[0] == "BAJAR") control.Presionar(new Bajar(bocina, int.Parse(partes[1])));
            else control.Presionar(new Silenciar(bocina));

            Console.WriteLine("Volumen: " + bocina.Volumen);
        }
    }
}`,
    hints: [
      "¿Por qué no basta con que `Deshacer` de `Subir` reste la misma cantidad?",
      "Guarda `anterior = bocina.Volumen` dentro de `Ejecutar`, no en el constructor.",
      "`Control.Deshacer` devuelve `false` con la pila vacía; así `Main` sabe qué imprimir.",
    ],
    difficulty: "medium",
    xpReward: 30,
    structure: {
      classes: [
        { name: "IComando", methods: [{ name: "Ejecutar" }, { name: "Deshacer" }] },
        { name: "Subir", extends: "IComando", stores: [{ type: "Bocina" }] },
        { name: "Bajar", extends: "IComando", stores: [{ type: "Bocina" }] },
        { name: "Silenciar", extends: "IComando", stores: [{ type: "Bocina" }] },
        {
          name: "Control",
          stores: [{ type: "IComando" }],
          methods: [
            { name: "Presionar", paramCount: 1 },
            { name: "Deshacer", returnType: "bool" },
          ],
        },
      ],
    },
    testCases: [
      {
        visible: true,
        stdin: "5\n5\nSUBIR 3\nSUBIR 4\nDESHACER\nSILENCIO\nDESHACER\n",
        expectedStdout: "Volumen: 8\nVolumen: 10\nVolumen: 8\nVolumen: 0\nVolumen: 8\n",
        description: "Deshacer restaura el volumen exacto",
      },
      {
        visible: false,
        stdin: "0\n3\nBAJAR 2\nDESHACER\nDESHACER\n",
        expectedStdout: "Volumen: 0\nVolumen: 0\nNada que deshacer\n",
        description: "Pila vacía",
      },
      {
        visible: false,
        stdin: "10\n4\nBAJAR 3\nBAJAR 3\nDESHACER\nDESHACER\n",
        expectedStdout: "Volumen: 7\nVolumen: 4\nVolumen: 7\nVolumen: 10\n",
        description: "Deshacer en cadena",
      },
      {
        visible: false,
        stdin: "3\n4\nSILENCIO\nSUBIR 2\nDESHACER\nDESHACER\n",
        expectedStdout: "Volumen: 0\nVolumen: 2\nVolumen: 0\nVolumen: 3\n",
        description: "Silencio y regreso",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
