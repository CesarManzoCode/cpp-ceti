import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "agente-y-entorno",
  title: "Agente, entorno, percepción y acción",
  description:
    "Modela un agente como una función de percepciones a acciones e impleméntalo con una tabla en un Dictionary.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El agente y su entorno

Un **agente** es cualquier cosa que **percibe** su entorno mediante **sensores** y **actúa** sobre él mediante **actuadores**.

| Agente | Sensores | Actuadores |
| --- | --- | --- |
| Aspiradora robot | Cámara, detector de polvo | Ruedas, succión |
| Chatbot de control escolar | Texto que escribe el alumno | Texto de respuesta |

La **función del agente** dice qué acción tomar para cada percepción. La forma más directa de programarla es una **tabla**: percepción → acción. En C#, un \`Dictionary<string, string>\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // Función del agente escrita como tabla
        Dictionary<string, string> tabla = new Dictionary<string, string>();
        tabla["A SUCIO"] = "ASPIRAR";
        tabla["A LIMPIO"] = "DERECHA";
        tabla["B SUCIO"] = "ASPIRAR";
        tabla["B LIMPIO"] = "IZQUIERDA";

        string[] percepciones = { "A SUCIO", "A LIMPIO", "B SUCIO", "B LIMPIO" };
        foreach (string p in percepciones)
        {
            Console.WriteLine(p + " -> " + tabla[p]);
        }
    }
}`,
      explanation:
        "La aspiradora vive en dos celdas, A y B. Cada percepción es \"dónde estoy + cómo está la celda\" y la tabla devuelve la acción. Cambiar el comportamiento es cambiar la tabla, no el código.",
      runnable: true,
      expectedOutput: `A SUCIO -> ASPIRAR
A LIMPIO -> DERECHA
B SUCIO -> ASPIRAR
B LIMPIO -> IZQUIERDA`,
    },
    {
      type: "matching",
      prompt: "Un robot de almacén recorre pasillos. Clasifica cada elemento.",
      pairs: [
        { left: "Cámara frontal del robot", right: "Sensor" },
        { left: "Ruedas del robot", right: "Actuador" },
        { left: "\"Pasillo 3 bloqueado\"", right: "Percepción" },
        { left: "Girar a la izquierda", right: "Acción" },
      ],
      explanation: "Los sensores producen percepciones; los actuadores ejecutan acciones.",
    },
    {
      type: "quiz",
      question:
        "Si un agente por tabla tuviera que considerar TODA la historia de percepciones (no sólo la última), ¿cuál sería el problema principal?",
      options: [
        "La tabla crecería de forma enorme: una fila por cada secuencia posible.",
        "El Dictionary no acepta cadenas como llave.",
        "El agente dejaría de tener sensores.",
        "Las acciones tendrían que ser números.",
      ],
      correctIndex: 0,
      explanation:
        "Con k percepciones posibles y secuencias de largo T hay k^T filas. Por eso, en vez de tablas gigantes, se escriben programas compactos: reglas, búsqueda o modelos aprendidos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Busca la percepción en la tabla **sin** lanzar excepción si no existe: usa el método de `Dictionary` que devuelve `bool` y entrega el valor en un parámetro de salida.",
      template: `string accion;
if (tabla.{{0}}(percepcion, {{1}} accion))
    Console.WriteLine(accion);
else
    Console.WriteLine("SIN_ACCION");`,
      blanks: [
        { answer: "TryGetValue", hint: "Intenta obtener el valor." },
        { answer: "out", hint: "Modificador de parámetro de salida." },
      ],
      explanation: "`tabla[p]` lanza `KeyNotFoundException` si la llave no existe; `TryGetValue` no.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Robot clasificador de piezas

En el taller, un brazo robótico percibe el **color** de cada pieza y la deja en un contenedor. Su función está dada como tabla.

**Entrada**
- Línea 1: \`m\`, filas de la tabla.
- Siguientes \`m\` líneas: \`percepcion accion\` (dos palabras, sin espacios internos).
- Línea siguiente: \`n\`, número de piezas.
- Siguientes \`n\` líneas: la percepción de cada pieza.

**Salida**
- Por cada pieza, la acción de la tabla o \`SIN_ACCION\` si la percepción no está en la tabla.
- Al final: \`Desconocidas: k\`, donde \`k\` es cuántas piezas no estaban en la tabla.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> tabla = new Dictionary<string, string>();
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: guarda la fila en la tabla
        }

        int n = int.Parse(Console.ReadLine());
        int desconocidas = 0;
        for (int i = 0; i < n; i++)
        {
            string percepcion = Console.ReadLine().Trim();
            // TODO: imprime la acción o SIN_ACCION
        }
        // TODO: imprime Desconocidas: k
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> tabla = new Dictionary<string, string>();
        int m = int.Parse(Console.ReadLine());
        for (int i = 0; i < m; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            tabla[partes[0]] = partes[1];
        }

        int n = int.Parse(Console.ReadLine());
        int desconocidas = 0;
        for (int i = 0; i < n; i++)
        {
            string percepcion = Console.ReadLine().Trim();
            string accion;
            if (tabla.TryGetValue(percepcion, out accion))
            {
                Console.WriteLine(accion);
            }
            else
            {
                Console.WriteLine("SIN_ACCION");
                desconocidas++;
            }
        }
        Console.WriteLine("Desconocidas: " + desconocidas);
    }
}`,
        hints: [
          "¿Qué estructura de C# relaciona una llave con un valor?",
          "Guarda cada fila con `tabla[partes[0]] = partes[1];`.",
          "Usa `TryGetValue` y suma 1 a un contador cuando devuelva `false`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "3\nROJA CAJA1\nAZUL CAJA2\nVERDE CAJA3\n4\nAZUL\nROJA\nNEGRA\nAZUL\n",
            expectedStdout: "CAJA2\nCAJA1\nSIN_ACCION\nCAJA2\nDesconocidas: 1\n",
            visible: true,
            description: "Una pieza fuera de la tabla",
          },
          {
            stdin: "1\nCHICA DESCARTAR\n2\nCHICA\nGRANDE\n",
            expectedStdout: "DESCARTAR\nSIN_ACCION\nDesconocidas: 1\n",
            visible: false,
            description: "Tabla de una fila",
          },
          {
            stdin: "2\nA X\nB Y\n3\nB\nB\nA\n",
            expectedStdout: "Y\nY\nX\nDesconocidas: 0\n",
            visible: false,
            description: "Todas conocidas",
          },
          {
            stdin: "2\nROJA CAJA1\nAZUL CAJA2\n0\n",
            expectedStdout: "Desconocidas: 0\n",
            visible: false,
            description: "Sin piezas",
          },
        ],
      },
    },
  ],
});
