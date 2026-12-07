import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "laberinto-y-camino",
  title: "Laberintos y reconstrucción del camino",
  description:
    "Guarda el padre de cada estado durante BFS y reconstruye el camino más corto en un laberinto en cuadrícula.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# De "sí llego" a "por dónde llego"

Saber que la meta es alcanzable no basta: el agente necesita la **secuencia de acciones**.

Truco: cuando BFS descubre un estado \`v\` desde \`u\`, guarda \`padre[v] = u\` (y, si quieres, la acción usada). Al llegar a la meta:

1. Parte de la meta y sigue los padres hasta el inicio.
2. Esa lista sale **al revés**: inviértela.

Como BFS descubre cada estado por primera vez a la menor distancia, el camino reconstruido es el **más corto en pasos**.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // padre[v] = nodo desde el que BFS descubrió a v (-1 para el inicio)
        int[] padre = { -1, 0, 0, 1, 2, 3 };
        int meta = 5;

        List<int> camino = new List<int>();
        int actual = meta;
        while (actual != -1)
        {
            camino.Add(actual);
            actual = padre[actual];
        }
        camino.Reverse();

        Console.WriteLine("Camino: " + string.Join(" -> ", camino));
        Console.WriteLine("Pasos: " + (camino.Count - 1));
    }
}`,
      explanation:
        "Desde 5 se sube a 3, luego a 1 y a 0, donde el padre es -1. La lista `5 3 1 0` se invierte para leerla del inicio a la meta.",
      runnable: true,
      expectedOutput: `Camino: 0 -> 1 -> 3 -> 5
Pasos: 3`,
    },
    {
      type: "quiz",
      question: "¿Por qué hay que invertir la lista al reconstruir el camino?",
      options: [
        "Porque BFS recorre los nodos al revés.",
        "Porque se arma siguiendo padres desde la meta hacia el inicio.",
        "Porque `List<int>` guarda los elementos en orden inverso.",
        "No hace falta: el camino ya sale en orden.",
      ],
      correctIndex: 1,
      explanation: "Los padres apuntan hacia atrás; al seguirlos obtienes meta → … → inicio.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la reconstrucción: el ciclo termina en el padre del inicio (`-1`) y al final se invierte la lista.",
      template: `int actual = meta;
while (actual != {{0}})
{
    camino.Add(actual);
    actual = padre[actual];
}
camino.{{1}}();`,
      blanks: [
        { answer: "-1", hint: "Valor centinela del inicio." },
        { answer: "Reverse", hint: "Método de List<T> que invierte el orden." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Ruta más corta en el laberinto

Encuentra con BFS el camino más corto de \`S\` a \`G\`.

Convenciones: vecinos en orden **arriba, abajo, izquierda, derecha**; una celda se marca visitada al meterla a la cola y su padre es la celda desde la que se descubrió.

Cada movimiento se escribe con una letra: \`A\` (arriba), \`B\` (abajo), \`I\` (izquierda), \`D\` (derecha).

**Entrada**
- Línea 1: \`filas columnas\`.
- Siguientes líneas: el mapa con \`.\` libre, \`#\` pared, una \`S\` y una \`G\`.

**Salida**
\`\`\`
Pasos: k
Camino: <letras sin espacios>
\`\`\`
o, si no hay camino, sólo \`SIN CAMINO\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        int filas = int.Parse(dim[0]);
        int columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        int sf = 0, sc = 0, gf = 0, gc = 0;
        for (int i = 0; i < filas; i++)
        {
            mapa[i] = Console.ReadLine();
            for (int j = 0; j < columnas; j++)
            {
                if (mapa[i][j] == 'S') { sf = i; sc = j; }
                if (mapa[i][j] == 'G') { gf = i; gc = j; }
            }
        }
        int[] df = { -1, 1, 0, 0 };
        int[] dc = { 0, 0, -1, 1 };
        char[] letra = { 'A', 'B', 'I', 'D' };

        bool[,] visitado = new bool[filas, columnas];
        int[,] padreF = new int[filas, columnas];
        int[,] padreC = new int[filas, columnas];
        char[,] mov = new char[filas, columnas];

        // TODO: BFS desde S guardando padre y movimiento
        // TODO: si G no fue visitada imprime SIN CAMINO
        // TODO: reconstruye desde G hasta S e imprime
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        int filas = int.Parse(dim[0]);
        int columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        int sf = 0, sc = 0, gf = 0, gc = 0;
        for (int i = 0; i < filas; i++)
        {
            mapa[i] = Console.ReadLine();
            for (int j = 0; j < columnas; j++)
            {
                if (mapa[i][j] == 'S') { sf = i; sc = j; }
                if (mapa[i][j] == 'G') { gf = i; gc = j; }
            }
        }
        int[] df = { -1, 1, 0, 0 };
        int[] dc = { 0, 0, -1, 1 };
        char[] letra = { 'A', 'B', 'I', 'D' };

        bool[,] visitado = new bool[filas, columnas];
        int[,] padreF = new int[filas, columnas];
        int[,] padreC = new int[filas, columnas];
        char[,] mov = new char[filas, columnas];

        Queue<int> cola = new Queue<int>();
        cola.Enqueue(sf * columnas + sc);
        visitado[sf, sc] = true;
        while (cola.Count > 0)
        {
            int x = cola.Dequeue();
            int f = x / columnas;
            int c = x % columnas;
            if (f == gf && c == gc) break;
            for (int k = 0; k < 4; k++)
            {
                int nf = f + df[k];
                int nc = c + dc[k];
                if (nf < 0 || nf >= filas || nc < 0 || nc >= columnas) continue;
                if (mapa[nf][nc] == '#' || visitado[nf, nc]) continue;
                visitado[nf, nc] = true;
                padreF[nf, nc] = f;
                padreC[nf, nc] = c;
                mov[nf, nc] = letra[k];
                cola.Enqueue(nf * columnas + nc);
            }
        }

        if (!visitado[gf, gc])
        {
            Console.WriteLine("SIN CAMINO");
            return;
        }

        StringBuilder camino = new StringBuilder();
        int cf = gf;
        int cc = gc;
        while (cf != sf || cc != sc)
        {
            camino.Insert(0, mov[cf, cc]);
            int pf = padreF[cf, cc];
            int pc = padreC[cf, cc];
            cf = pf;
            cc = pc;
        }
        Console.WriteLine("Pasos: " + camino.Length);
        Console.WriteLine("Camino: " + camino.ToString());
    }
}`,
        hints: [
          "¿Cómo guardas una celda (fila, columna) en una `Queue<int>`? Prueba con `fila * columnas + columna`.",
          "Al descubrir una celda, guarda de dónde vino (`padreF`, `padreC`) y con qué letra (`mov`).",
          "Para reconstruir, avanza de G a su padre hasta llegar a S, insertando cada letra al inicio.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "3 4\nS.#.\n.##.\n...G\n",
            expectedStdout: "Pasos: 5\nCamino: BBDDD\n",
            visible: true,
            description: "Rodeo por abajo",
          },
          {
            stdin: "2 3\nS#G\n.#.\n",
            expectedStdout: "SIN CAMINO\n",
            visible: false,
            description: "Muro que separa",
          },
          {
            stdin: "1 2\nSG\n",
            expectedStdout: "Pasos: 1\nCamino: D\n",
            visible: false,
            description: "Meta contigua",
          },
          {
            stdin: "3 3\nS..\n##.\nG..\n",
            expectedStdout: "Pasos: 6\nCamino: DDBBII\n",
            visible: false,
            description: "Serpiente",
          },
          {
            stdin: "3 1\nG\n.\nS\n",
            expectedStdout: "Pasos: 2\nCamino: AA\n",
            visible: false,
            description: "Meta arriba",
          },
        ],
      },
    },
  ],
});
