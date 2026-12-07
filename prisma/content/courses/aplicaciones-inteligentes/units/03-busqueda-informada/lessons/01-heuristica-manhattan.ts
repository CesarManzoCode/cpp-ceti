import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "heuristica-manhattan",
  title: "Heurísticas y distancia Manhattan",
  description:
    "Estima cuánto falta para la meta con una heurística admisible y úsala para elegir el siguiente destino.",
  estimatedMinutes: 13,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Una estimación de lo que falta

BFS y DFS buscan "a ciegas". Una **heurística** \`h(n)\` estima el costo que falta desde el estado \`n\` hasta la meta, y le da **dirección** a la búsqueda.

En una cuadrícula donde sólo te mueves en 4 direcciones con costo 1, la **distancia Manhattan** es la heurística natural:

\`h = |fila - filaMeta| + |columna - columnaMeta|\`

Es **admisible**: nunca sobreestima el costo real, porque ningún camino puede ser más corto que avanzar en línea recta en filas y columnas. Las paredes sólo pueden hacer el camino real más largo, nunca más corto.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Manhattan(int f1, int c1, int f2, int c2)
    {
        return Math.Abs(f1 - f2) + Math.Abs(c1 - c2);
    }

    static void Main()
    {
        int metaF = 4, metaC = 4;
        int[,] celdas = { { 0, 0 }, { 2, 3 }, { 4, 1 } };
        for (int i = 0; i < celdas.GetLength(0); i++)
        {
            int f = celdas[i, 0];
            int c = celdas[i, 1];
            Console.WriteLine("h(" + f + "," + c + ") = " + Manhattan(f, c, metaF, metaC));
        }
    }
}`,
      explanation:
        "Desde (0,0) faltan al menos 4 filas y 4 columnas: 8 movimientos. (2,3) y (4,1) empatan con 3 aunque estén en lugares distintos.",
      runnable: true,
      expectedOutput: `h(0,0) = 8
h(2,3) = 3
h(4,1) = 3`,
    },
    {
      type: "quiz",
      question: "¿Cuánto vale una heurística admisible en la meta misma?",
      options: ["0", "1", "Infinito", "Depende del número de paredes"],
      correctIndex: 0,
      explanation:
        "Si ya estás en la meta el costo real restante es 0, y una heurística admisible no puede superarlo.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto con su descripción.",
      pairs: [
        { left: "Heurística", right: "Estimación del costo que falta a la meta" },
        { left: "Admisible", right: "Nunca sobreestima el costo real" },
        { left: "Distancia Manhattan", right: "Suma de diferencias absolutas en filas y columnas" },
        { left: "Distancia euclidiana", right: "Línea recta: raíz de la suma de cuadrados" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la distancia Manhattan entre `(f1, c1)` y `(f2, c2)`.",
      template: `static int Manhattan(int f1, int c1, int f2, int c2)
{
    return Math.{{0}}(f1 - f2) + Math.Abs(c1 - {{1}});
}`,
      blanks: [
        { answer: "Abs", hint: "Valor absoluto." },
        { answer: "c2", hint: "La columna del otro punto." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿A qué pedido voy primero?

Un repartidor en bicicleta se mueve por calles en cuadrícula. Calcula la distancia Manhattan a cada pedido y elige el más cercano.

**Entrada**
- Línea 1: \`f c\`, posición del repartidor.
- Línea 2: \`n\`, número de pedidos.
- Siguientes \`n\` líneas: \`nombre f c\`.

**Salida**
- Por pedido, en el orden de entrada: \`nombre: d\`.
- Al final: \`Siguiente: nombre\` con la menor distancia; si hay empate, el que apareció **primero**.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] pos = Console.ReadLine().Split(' ');
        int f = int.Parse(pos[0]);
        int c = int.Parse(pos[1]);
        int n = int.Parse(Console.ReadLine());
        string mejor = "";
        int mejorDist = int.MaxValue;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO: calcula la distancia, imprime y actualiza el mejor
        }
        // TODO: imprime Siguiente
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Manhattan(int f1, int c1, int f2, int c2)
    {
        return Math.Abs(f1 - f2) + Math.Abs(c1 - c2);
    }

    static void Main()
    {
        string[] pos = Console.ReadLine().Split(' ');
        int f = int.Parse(pos[0]);
        int c = int.Parse(pos[1]);
        int n = int.Parse(Console.ReadLine());
        string mejor = "";
        int mejorDist = int.MaxValue;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            string nombre = p[0];
            int d = Manhattan(f, c, int.Parse(p[1]), int.Parse(p[2]));
            Console.WriteLine(nombre + ": " + d);
            if (d < mejorDist)
            {
                mejorDist = d;
                mejor = nombre;
            }
        }
        Console.WriteLine("Siguiente: " + mejor);
    }
}`,
        hints: [
          "¿Qué comparación conserva al primero cuando hay empate: `<` o `<=`?",
          "Empieza `mejorDist` en `int.MaxValue` para que el primer pedido siempre lo reemplace.",
          "La distancia es `Math.Abs(df) + Math.Abs(dc)`.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "2 3\n3\nAna 0 0\nBeto 4 4\nCarla 2 5\n",
            expectedStdout: "Ana: 5\nBeto: 3\nCarla: 2\nSiguiente: Carla\n",
            visible: true,
            description: "Tres pedidos",
          },
          {
            stdin: "0 0\n2\nX 1 2\nY 2 1\n",
            expectedStdout: "X: 3\nY: 3\nSiguiente: X\n",
            visible: false,
            description: "Empate: gana el primero",
          },
          {
            stdin: "5 5\n1\nZ 5 5\n",
            expectedStdout: "Z: 0\nSiguiente: Z\n",
            visible: false,
            description: "Pedido en la misma esquina",
          },
          {
            stdin: "1 1\n3\nP 3 0\nQ 0 0\nR 1 4\n",
            expectedStdout: "P: 3\nQ: 2\nR: 3\nSiguiente: Q\n",
            visible: false,
            description: "El más cercano en medio",
          },
        ],
      },
    },
  ],
});
