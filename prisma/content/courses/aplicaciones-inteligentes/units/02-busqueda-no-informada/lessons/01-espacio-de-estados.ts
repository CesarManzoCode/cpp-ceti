import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "espacio-de-estados",
  title: "Espacio de estados",
  description:
    "Describe un problema con estados, acciones y meta, y genera los sucesores de una celda en un laberinto.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un problema como espacio de estados

Para que un agente **busque** una solución, el problema se describe con:

- **Estado inicial**: dónde empiezas.
- **Acciones**: qué puedes hacer en cada estado.
- **Modelo de transición**: a qué estado llegas con cada acción (los **sucesores**).
- **Prueba de meta**: cómo sabes que terminaste.
- **Costo de camino**: cuánto cuesta cada paso.

En un laberinto en cuadrícula, el **estado** es la celda \`(fila, columna)\`, las acciones son moverse **arriba, abajo, izquierda, derecha**, y un sucesor es válido si está dentro del mapa y no es pared (\`#\`).

En todo este curso los vecinos se generan en ese orden fijo: **arriba, abajo, izquierda, derecha**.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string[] mapa = {
        "...",
        ".#.",
        "..."
    };
    // arriba, abajo, izquierda, derecha
    static int[] df = { -1, 1, 0, 0 };
    static int[] dc = { 0, 0, -1, 1 };

    static void Sucesores(int f, int c)
    {
        Console.WriteLine("Sucesores de " + f + " " + c + ":");
        for (int k = 0; k < 4; k++)
        {
            int nf = f + df[k];
            int nc = c + dc[k];
            if (nf >= 0 && nf < mapa.Length && nc >= 0 && nc < mapa[0].Length && mapa[nf][nc] != '#')
            {
                Console.WriteLine(nf + " " + nc);
            }
        }
    }

    static void Main()
    {
        Sucesores(0, 1);
        Sucesores(1, 0);
    }
}`,
      explanation:
        "Los arreglos `df` y `dc` codifican las cuatro acciones. Desde (0,1) no se puede subir (fuera del mapa) ni bajar (pared); desde (1,0) no se puede ir a la izquierda ni a la derecha.",
      runnable: true,
      expectedOutput: `Sucesores de 0 1:
0 0
0 2
Sucesores de 1 0:
0 0
2 0`,
    },
    {
      type: "quiz",
      question: "En el problema del laberinto, ¿qué es un estado?",
      options: [
        "El mapa completo con todas sus paredes.",
        "La posición (fila, columna) del agente.",
        "La lista de movimientos ya hechos.",
        "El número de paredes del mapa.",
      ],
      correctIndex: 1,
      explanation:
        "El mapa no cambia; lo único que distingue una situación de otra es dónde está el agente.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada componente con su ejemplo en el laberinto.",
      pairs: [
        { left: "Estado inicial", right: "La celda marcada con S" },
        { left: "Acción", right: "Moverse una celda hacia abajo" },
        { left: "Prueba de meta", right: "¿La celda actual es G?" },
        { left: "Costo de camino", right: "Número de movimientos realizados" },
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la validación del sucesor: la nueva fila se calcula con el arreglo de desplazamientos de **filas**, y la celda no debe ser pared.",
      template: `int nf = f + {{0}}[k];
int nc = c + dc[k];
if (nf >= 0 && nf < filas && nc >= 0 && nc < columnas && mapa[nf][nc] {{1}} '#')
{
    // sucesor válido
}`,
      blanks: [
        { answer: "df", hint: "Desplazamientos de fila." },
        { answer: "!=", hint: "Distinto de." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Sucesores de una celda

Genera los sucesores válidos de una celda de un laberinto.

**Entrada**
- Línea 1: \`filas columnas\`.
- Siguientes \`filas\` líneas: el mapa (\`.\` libre, \`#\` pared).
- Última línea: \`f c\`, la celda actual (siempre libre).

**Salida**
- Un sucesor por línea, \`fila columna\`, en el orden **arriba, abajo, izquierda, derecha**.
- Al final: \`Total: k\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        int filas = int.Parse(dim[0]);
        int columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        for (int i = 0; i < filas; i++) mapa[i] = Console.ReadLine();
        string[] pos = Console.ReadLine().Split(' ');
        int f = int.Parse(pos[0]);
        int c = int.Parse(pos[1]);

        int[] df = { -1, 1, 0, 0 };
        int[] dc = { 0, 0, -1, 1 };
        // TODO: imprime los sucesores y el total
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        int filas = int.Parse(dim[0]);
        int columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        for (int i = 0; i < filas; i++) mapa[i] = Console.ReadLine();
        string[] pos = Console.ReadLine().Split(' ');
        int f = int.Parse(pos[0]);
        int c = int.Parse(pos[1]);

        int[] df = { -1, 1, 0, 0 };
        int[] dc = { 0, 0, -1, 1 };
        int total = 0;
        for (int k = 0; k < 4; k++)
        {
            int nf = f + df[k];
            int nc = c + dc[k];
            if (nf >= 0 && nf < filas && nc >= 0 && nc < columnas && mapa[nf][nc] != '#')
            {
                Console.WriteLine(nf + " " + nc);
                total++;
            }
        }
        Console.WriteLine("Total: " + total);
    }
}`,
        hints: [
          "¿Qué cuatro desplazamientos corresponden a arriba, abajo, izquierda y derecha?",
          "Revisa los límites ANTES de leer `mapa[nf][nc]`, o tendrás un índice fuera de rango.",
          "Un ciclo `for (int k = 0; k < 4; k++)` con `df[k]` y `dc[k]` respeta el orden pedido.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "3 4\n....\n.#..\n....\n1 2\n",
            expectedStdout: "0 2\n2 2\n1 3\nTotal: 3\n",
            visible: true,
            description: "Pared a la izquierda",
          },
          {
            stdin: "2 2\n..\n..\n0 0\n",
            expectedStdout: "1 0\n0 1\nTotal: 2\n",
            visible: false,
            description: "Esquina superior izquierda",
          },
          {
            stdin: "3 3\n.#.\n#.#\n.#.\n1 1\n",
            expectedStdout: "Total: 0\n",
            visible: false,
            description: "Celda encerrada",
          },
          {
            stdin: "1 5\n..#..\n0 3\n",
            expectedStdout: "0 4\nTotal: 1\n",
            visible: false,
            description: "Mapa de una fila",
          },
        ],
      },
    },
  ],
});
