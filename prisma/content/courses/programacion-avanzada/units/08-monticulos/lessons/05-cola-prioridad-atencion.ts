import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "cola-prioridad-atencion",
  title: "Cola de prioridad: triage en la enfermería",
  description:
    "Usa un heap de objetos con un criterio de comparación propio para atender primero al más urgente y, en empate, al que llegó antes.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# No siempre es "el primero que llega"

Una **cola de prioridad** atiende al elemento más importante, no al más antiguo. Un heap la implementa con:

- **Encolar** = Insertar + subir → O(log n).
- **Atender** = ExtraerMax + bajar → O(log n).

Con objetos, el heap sólo necesita saber cuándo uno va **antes** que otro:

\`\`\`csharp
static bool Antes(Paciente a, Paciente b)
{
    if (a.Prioridad != b.Prioridad) return a.Prioridad > b.Prioridad;
    return a.Orden < b.Orden;   // empate: el que llegó primero
}
\`\`\`

El número de llegada (\`Orden\`) rompe los empates y hace el resultado predecible.`,
    },
    {
      type: "code_example",
      code: `using System;

class Paciente
{
    public string Nombre;
    public int Prioridad;
    public int Orden;

    public Paciente(string nombre, int prioridad, int orden)
    {
        Nombre = nombre;
        Prioridad = prioridad;
        Orden = orden;
    }
}

class Program
{
    static bool Antes(Paciente a, Paciente b)
    {
        if (a.Prioridad != b.Prioridad) return a.Prioridad > b.Prioridad;
        return a.Orden < b.Orden;
    }

    static void Main()
    {
        Paciente ana = new Paciente("Ana", 2, 0);
        Paciente beto = new Paciente("Beto", 5, 1);
        Paciente caro = new Paciente("Caro", 5, 2);
        Console.WriteLine("Beto antes que Ana: " + (Antes(beto, ana) ? "SI" : "NO"));
        Console.WriteLine("Beto antes que Caro: " + (Antes(beto, caro) ? "SI" : "NO"));
        Console.WriteLine("Caro antes que Beto: " + (Antes(caro, beto) ? "SI" : "NO"));
    }
}`,
      explanation:
        "Beto gana a Ana por prioridad. Contra Caro empata en prioridad y gana por haber llegado antes. En el heap, todas las comparaciones `datos[x] > datos[y]` se reemplazan por `Antes(datos[x], datos[y])`.",
      runnable: true,
      expectedOutput: `Beto antes que Ana: SI
Beto antes que Caro: SI
Caro antes que Beto: NO`,
    },
    {
      type: "quiz",
      question: "¿Por qué no basta con ordenar la lista de pacientes una sola vez al inicio?",
      options: [
        "Porque ordenar es ilegal en C#",
        "Porque llegan pacientes nuevos mientras se atiende: reordenar cada vez costaría O(n log n), y el heap sólo O(log n)",
        "Porque el heap usa menos memoria que un arreglo",
        "Porque las prioridades no se pueden comparar",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Ordenar está permitido; el problema es el costo.",
        "",
        "El heap también es un arreglo.",
        "Sí se pueden comparar con `Antes`.",
      ],
      explanation:
        "Con llegadas y atenciones intercaladas, el heap mantiene el orden parcial justo necesario con costo logarítmico.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Subir` para un heap de pacientes: el hueco 0 es la condición que indica que el hijo debe ir antes que su padre.",
      template: `while (i > 0)
{
    int padre = (i - 1) / 2;
    if (!{{0}}) break;
    Intercambiar(i, padre);
    i = padre;
}`,
      blanks: [{ answer: "Antes(datos[i], datos[padre])" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Enfermería del plantel

Implementa \`Paciente\` (\`string Nombre\`, \`int Prioridad\`, \`int Orden\`) y \`ColaPrioridad\` con el campo \`Paciente[] datos\` (capacidad 100) y los métodos \`void Encolar(Paciente p)\`, \`Paciente Atender()\` y \`bool EstaVacia()\`, basados en un heap. Mayor prioridad primero; en empate, menor \`Orden\` (orden de llegada, empezando en 0). Sin \`PriorityQueue\`, \`SortedSet\`, LINQ ni ordenamientos.

**Entrada:** línea 1 \`q\`; luego \`q\` comandos \`LLEGA nombre prioridad\` o \`ATENDER\`.

**Salida:** por cada \`ATENDER\`, \`Atiende: <nombre>\` o \`SIN PACIENTES\`; al final \`En espera: <cantidad>\`.`,
        starterCode: `using System;

class Paciente
{
    public string Nombre;
    public int Prioridad;
    public int Orden;

    public Paciente(string nombre, int prioridad, int orden)
    {
        Nombre = nombre;
        Prioridad = prioridad;
        Orden = orden;
    }
}

class ColaPrioridad
{
    private Paciente[] datos = new Paciente[100];
    private int cantidad = 0;

    public int Cantidad() { return cantidad; }
    public bool EstaVacia() { return cantidad == 0; }

    public void Encolar(Paciente p)
    {
        // TODO
    }

    public Paciente Atender()
    {
        // TODO
        return null;
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        ColaPrioridad cola = new ColaPrioridad();
        int llegadas = 0;
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        Console.WriteLine("En espera: " + cola.Cantidad());
    }
}`,
        solutionCode: `using System;

class Paciente
{
    public string Nombre;
    public int Prioridad;
    public int Orden;

    public Paciente(string nombre, int prioridad, int orden)
    {
        Nombre = nombre;
        Prioridad = prioridad;
        Orden = orden;
    }
}

class ColaPrioridad
{
    private Paciente[] datos = new Paciente[100];
    private int cantidad = 0;

    public int Cantidad() { return cantidad; }
    public bool EstaVacia() { return cantidad == 0; }

    private static bool Antes(Paciente a, Paciente b)
    {
        if (a.Prioridad != b.Prioridad) return a.Prioridad > b.Prioridad;
        return a.Orden < b.Orden;
    }

    private void Intercambiar(int x, int y)
    {
        Paciente t = datos[x];
        datos[x] = datos[y];
        datos[y] = t;
    }

    public void Encolar(Paciente p)
    {
        datos[cantidad] = p;
        int i = cantidad;
        cantidad++;
        while (i > 0)
        {
            int padre = (i - 1) / 2;
            if (!Antes(datos[i], datos[padre])) break;
            Intercambiar(i, padre);
            i = padre;
        }
    }

    public Paciente Atender()
    {
        Paciente primero = datos[0];
        datos[0] = datos[cantidad - 1];
        cantidad--;
        int j = 0;
        while (true)
        {
            int izq = 2 * j + 1;
            int der = 2 * j + 2;
            int mejor = j;
            if (izq < cantidad && Antes(datos[izq], datos[mejor])) mejor = izq;
            if (der < cantidad && Antes(datos[der], datos[mejor])) mejor = der;
            if (mejor == j) break;
            Intercambiar(j, mejor);
            j = mejor;
        }
        return primero;
    }
}

class Program
{
    static void Main()
    {
        int q = int.Parse(Console.ReadLine());
        ColaPrioridad cola = new ColaPrioridad();
        int llegadas = 0;
        for (int i = 0; i < q; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            if (partes[0] == "LLEGA")
            {
                cola.Encolar(new Paciente(partes[1], int.Parse(partes[2]), llegadas));
                llegadas++;
            }
            else if (cola.EstaVacia())
            {
                Console.WriteLine("SIN PACIENTES");
            }
            else
            {
                Console.WriteLine("Atiende: " + cola.Atender().Nombre);
            }
        }
        Console.WriteLine("En espera: " + cola.Cantidad());
    }
}`,
        hints: [
          "¿Qué dato distingue a dos pacientes con la misma prioridad?",
          "Asigna `Orden` con un contador de llegadas que empieza en 0.",
          "Es el mismo heap de la lección anterior: sólo cambia `>` por `Antes(...)`.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "Paciente",
              fields: [
                { name: "Nombre", type: "string" },
                { name: "Prioridad", type: "int" },
                { name: "Orden", type: "int" },
              ],
            },
            {
              name: "ColaPrioridad",
              fields: [{ name: "datos", type: "Paciente[]" }],
              methods: [
                { name: "Encolar", paramCount: 1 },
                { name: "Atender", returnType: "Paciente", paramCount: 0 },
                { name: "EstaVacia", returnType: "bool", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "6\nLLEGA Ana 2\nLLEGA Beto 5\nLLEGA Caro 5\nATENDER\nATENDER\nATENDER\n",
            expectedStdout: "Atiende: Beto\nAtiende: Caro\nAtiende: Ana\nEn espera: 0\n",
          },
          {
            visible: false,
            stdin: "4\nATENDER\nLLEGA Luis 1\nLLEGA Mar 3\nATENDER\n",
            expectedStdout: "SIN PACIENTES\nAtiende: Mar\nEn espera: 1\n",
          },
          {
            visible: false,
            stdin: "7\nLLEGA A 3\nLLEGA B 3\nLLEGA C 3\nATENDER\nLLEGA D 4\nATENDER\nATENDER\n",
            expectedStdout: "Atiende: A\nAtiende: D\nAtiende: B\nEn espera: 1\n",
            description: "Empates por orden de llegada",
          },
        ],
      },
    },
  ],
});
