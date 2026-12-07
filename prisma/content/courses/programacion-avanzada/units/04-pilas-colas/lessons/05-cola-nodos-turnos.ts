import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "cola-nodos-turnos",
  title: "Cola con nodos: simulación de turnos",
  description:
    "Implementa una cola sin capacidad fija con referencias a frente y final, y simula la atención de una ventanilla.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Frente y final

Una cola con nodos es una lista enlazada con dos reglas:

- **Encolar** = insertar al final (usa la referencia \`final\`).
- **Desencolar** = quitar del frente (mueve \`frente\` al siguiente).

Ambas son O(1). Cuidado con el caso límite: al desencolar el ÚLTIMO elemento, \`frente\` queda en \`null\` y \`final\` también debe quedar en \`null\`.

**Simulación de una ventanilla:** cada cliente empieza cuando termina el anterior.

\`\`\`
inicio = reloj;  termina = reloj + minutos;  reloj = termina;
\`\`\``,
    },
    {
      type: "code_example",
      code: `using System;

class NodoTurno
{
    public string Nombre;
    public NodoTurno Siguiente;
    public NodoTurno(string nombre) { Nombre = nombre; }
}

class ColaTurnos
{
    private NodoTurno frente;
    private NodoTurno final;

    public void Encolar(string nombre)
    {
        NodoTurno nuevo = new NodoTurno(nombre);
        if (final == null)
        {
            frente = nuevo;
            final = nuevo;
        }
        else
        {
            final.Siguiente = nuevo;
            final = nuevo;
        }
    }

    public string Desencolar()
    {
        string nombre = frente.Nombre;
        frente = frente.Siguiente;
        if (frente == null) final = null;
        return nombre;
    }

    public bool EstaVacia() { return frente == null; }
}

class Program
{
    static void Main()
    {
        ColaTurnos cola = new ColaTurnos();
        cola.Encolar("Ana");
        cola.Encolar("Beto");
        Console.WriteLine("Atiende: " + cola.Desencolar());
        cola.Encolar("Carla");
        while (!cola.EstaVacia())
        {
            Console.WriteLine("Atiende: " + cola.Desencolar());
        }
    }
}`,
      explanation:
        "Carla llegó después de que Ana fue atendida, pero igual espera detrás de Beto: FIFO. Al vaciarse, `final` vuelve a `null` para que la siguiente inserción sea correcta.",
      runnable: true,
      expectedOutput: `Atiende: Ana
Atiende: Beto
Atiende: Carla`,
    },
    {
      type: "quiz",
      question:
        "Si al desencolar el último nodo NO pones `final = null`, ¿qué pasa al encolar después?",
      options: [
        "Nada, funciona igual",
        "`final.Siguiente = nuevo` enlaza el nodo viejo y `frente` sigue en null: el nuevo cliente se pierde",
        "Se lanza una excepción inmediatamente al desencolar",
        "El nuevo cliente queda al frente correctamente",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "`final` sigue apuntando a un nodo que ya salió de la cola.",
        "",
        "El error es silencioso: aparece después.",
        "Como `final` no es null, `Encolar` no entra a la rama que asigna `frente`.",
      ],
      explanation:
        "`frente` y `final` deben estar sincronizados: cola vacía ⇔ ambos en null.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la simulación: el hueco 0 es el minuto en que termina el cliente y el hueco 1 avanza el reloj.",
      template: `int inicio = reloj;
int termina = {{0}};
esperaTotal += inicio;
reloj = {{1}};`,
      blanks: [{ answer: "reloj + minutos" }, { answer: "termina" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ventanilla de becas

Todos los alumnos llegan al minuto 0 y una sola ventanilla los atiende en orden.

Implementa \`NodoTurno\` (\`string Nombre\`, \`int Minutos\`, \`NodoTurno Siguiente\`) y \`ColaTurnos\` (campos \`frente\` y \`final\`) con \`Encolar(string nombre, int minutos)\`, \`NodoTurno Desencolar()\` y \`bool EstaVacia()\`. Sin \`Queue<T>\`.

Encola a todos y después atiéndelos desencolando hasta vaciar la cola.

**Entrada:** línea 1 \`n\` (n ≥ 1); luego \`n\` líneas \`nombre minutos\`.

**Salida:** por alumno \`<nombre>: inicia <minuto>, termina <minuto>\`; al final \`Espera total: <suma de los minutos de inicio>\`.`,
        starterCode: `using System;

class NodoTurno
{
    public string Nombre;
    public int Minutos;
    public NodoTurno Siguiente;

    public NodoTurno(string nombre, int minutos)
    {
        Nombre = nombre;
        Minutos = minutos;
    }
}

class ColaTurnos
{
    private NodoTurno frente;
    private NodoTurno final;

    public void Encolar(string nombre, int minutos)
    {
        // TODO
    }

    public NodoTurno Desencolar()
    {
        // TODO
        return null;
    }

    public bool EstaVacia()
    {
        return frente == null;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        ColaTurnos cola = new ColaTurnos();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            cola.Encolar(partes[0], int.Parse(partes[1]));
        }

        int reloj = 0;
        int esperaTotal = 0;
        // TODO: desencola y atiende a cada alumno

        Console.WriteLine("Espera total: " + esperaTotal);
    }
}`,
        solutionCode: `using System;

class NodoTurno
{
    public string Nombre;
    public int Minutos;
    public NodoTurno Siguiente;

    public NodoTurno(string nombre, int minutos)
    {
        Nombre = nombre;
        Minutos = minutos;
    }
}

class ColaTurnos
{
    private NodoTurno frente;
    private NodoTurno final;

    public void Encolar(string nombre, int minutos)
    {
        NodoTurno nuevo = new NodoTurno(nombre, minutos);
        if (final == null)
        {
            frente = nuevo;
            final = nuevo;
        }
        else
        {
            final.Siguiente = nuevo;
            final = nuevo;
        }
    }

    public NodoTurno Desencolar()
    {
        NodoTurno atendido = frente;
        frente = frente.Siguiente;
        if (frente == null)
        {
            final = null;
        }
        return atendido;
    }

    public bool EstaVacia()
    {
        return frente == null;
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        ColaTurnos cola = new ColaTurnos();
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            cola.Encolar(partes[0], int.Parse(partes[1]));
        }

        int reloj = 0;
        int esperaTotal = 0;
        while (!cola.EstaVacia())
        {
            NodoTurno alumno = cola.Desencolar();
            int inicio = reloj;
            int termina = reloj + alumno.Minutos;
            esperaTotal += inicio;
            reloj = termina;
            Console.WriteLine(alumno.Nombre + ": inicia " + inicio + ", termina " + termina);
        }

        Console.WriteLine("Espera total: " + esperaTotal);
    }
}`,
        hints: [
          "¿Cuánto espera el primer alumno de la fila?",
          "El inicio de cada alumno es el valor actual del reloj; después el reloj avanza a su minuto de término.",
          "En `Desencolar`, si el frente queda en null, el final también.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            {
              name: "NodoTurno",
              fields: [
                { name: "Nombre", type: "string" },
                { name: "Minutos", type: "int" },
                { name: "Siguiente", type: "NodoTurno" },
              ],
            },
            {
              name: "ColaTurnos",
              fields: [
                { name: "frente", type: "NodoTurno" },
                { name: "final", type: "NodoTurno" },
              ],
              methods: [
                { name: "Encolar", paramCount: 2 },
                { name: "Desencolar", returnType: "NodoTurno", paramCount: 0 },
                { name: "EstaVacia", returnType: "bool", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "3\nAna 5\nLuis 3\nEva 2\n",
            expectedStdout:
              "Ana: inicia 0, termina 5\nLuis: inicia 5, termina 8\nEva: inicia 8, termina 10\nEspera total: 13\n",
          },
          {
            visible: false,
            stdin: "1\nSol 4\n",
            expectedStdout: "Sol: inicia 0, termina 4\nEspera total: 0\n",
          },
          {
            visible: false,
            stdin: "4\nA 1\nB 1\nC 10\nD 2\n",
            expectedStdout:
              "A: inicia 0, termina 1\nB: inicia 1, termina 2\nC: inicia 2, termina 12\nD: inicia 12, termina 14\nEspera total: 15\n",
          },
        ],
      },
    },
  ],
});
