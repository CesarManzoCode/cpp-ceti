import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "a-estrella-cuadricula",
  title: "A* en cuadrícula con desempates",
  description:
    "Lleva A* a un laberinto con distancia Manhattan, desempates fijos y conteo de nodos expandidos.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# A* en el laberinto

En una cuadrícula con movimientos de costo 1:
- \`g\` = pasos dados desde \`S\`;
- \`h\` = distancia Manhattan a \`G\`;
- \`f = g + h\`.

Muchas celdas empatan en \`f\`. Para que el resultado sea **reproducible** (y calificable), el curso fija los desempates:

1. menor \`f\`;
2. menor \`h\` (la que parece más cerca de la meta);
3. menor fila;
4. menor columna.

Una medida útil de eficiencia es el número de **nodos expandidos** (celdas que salen de la lista abierta): A* con buena heurística expande muchas menos que BFS.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Celda
{
    public int Fila, Col, G, H;
    public int F { get { return G + H; } }

    public Celda(int fila, int col, int g, int h)
    {
        Fila = fila;
        Col = col;
        G = g;
        H = h;
    }
}

class Program
{
    static int Comparar(Celda a, Celda b)
    {
        if (a.F != b.F) return a.F.CompareTo(b.F);
        if (a.H != b.H) return a.H.CompareTo(b.H);
        if (a.Fila != b.Fila) return a.Fila.CompareTo(b.Fila);
        return a.Col.CompareTo(b.Col);
    }

    static void Main()
    {
        List<Celda> abierta = new List<Celda>();
        abierta.Add(new Celda(1, 2, 3, 2));
        abierta.Add(new Celda(2, 1, 2, 3));
        abierta.Add(new Celda(0, 3, 4, 1));

        abierta.Sort(Comparar);
        foreach (Celda c in abierta)
        {
            Console.WriteLine(c.Fila + " " + c.Col + " f=" + c.F + " h=" + c.H);
        }
        Console.WriteLine("Elegida: " + abierta[0].Fila + " " + abierta[0].Col);
    }
}`,
      explanation:
        "Las tres celdas tienen f=5, así que decide el segundo criterio: menor h. Un comparador escrito una vez sirve para ordenar o para elegir el mínimo.",
      runnable: true,
      expectedOutput: `0 3 f=5 h=1
1 2 f=5 h=2
2 1 f=5 h=3
Elegida: 0 3`,
    },
    {
      type: "quiz",
      question: "¿Para qué sirve fijar los desempates de A* en este curso?",
      options: [
        "Para que A* sea óptimo; sin desempates no lo es.",
        "Para que el recorrido y el conteo de expandidos sean únicos y reproducibles.",
        "Para que la heurística sea admisible.",
        "Para no necesitar la lista cerrada.",
      ],
      correctIndex: 1,
      explanation:
        "El costo óptimo no depende de los desempates, pero el orden de expansión sí. Fijarlos hace que todos obtengan la misma traza.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el comparador: usa el método que compara dos enteros y, en el último criterio, la columna de `b`.",
      template: `if (a.F != b.F) return a.F.{{0}}(b.F);
if (a.H != b.H) return a.H.CompareTo(b.H);
if (a.Fila != b.Fila) return a.Fila.CompareTo(b.Fila);
return a.Col.CompareTo(b.{{1}});`,
      blanks: [
        { answer: "CompareTo", hint: "Devuelve negativo, cero o positivo." },
        { answer: "Col", hint: "La propiedad de la columna." },
      ],
    },
    {
      type: "code_completion",
      prompt: "Ordena una vuelta del ciclo de A* en la cuadrícula.",
      lines: [
        "int actual = ElegirMejor(abierta);",
        "abierta.Remove(actual);",
        "expandidos++;",
        "if (actual == meta) break;",
        "cerrado[actual] = true;",
        "RelajarVecinos(actual);",
      ],
      explanation: "La meta se cuenta como expandida: sale de la abierta antes de compararla.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## A* en el laberinto

Implementa A* de \`S\` a \`G\` con costo 1 por movimiento y \`h\` = distancia Manhattan.

Reglas exactas:
- Saca de la abierta la celda con menor \`f\`; empate → menor \`h\`; → menor fila; → menor columna.
- Cada celda que sale de la abierta cuenta como **expandida** (incluida la meta). Si es \`G\`, termina; si no, ciérrala.
- Vecinos en orden arriba, abajo, izquierda, derecha. Para cada vecino libre y no cerrado: si \`g + 1\` mejora su \`g\`, actualiza \`g\`, padre y movimiento, y métela a la abierta si no estaba.
- Movimientos: \`A\` arriba, \`B\` abajo, \`I\` izquierda, \`D\` derecha.

**Entrada**
- Línea 1: \`filas columnas\`.
- Siguientes líneas: mapa con \`.\`, \`#\`, una \`S\` y una \`G\`.

**Salida**
\`\`\`
Costo: k
Camino: <letras>
Expandidos: e
\`\`\`
o sólo \`SIN CAMINO\`.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    static int filas, columnas, gf, gc;
    static int[] g;

    static int H(int id)
    {
        return Math.Abs(id / columnas - gf) + Math.Abs(id % columnas - gc);
    }

    // true si la celda a debe salir antes que la celda b
    static bool Antes(int a, int b)
    {
        // TODO: compara f, luego h, luego fila, luego columna
        return false;
    }

    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        filas = int.Parse(dim[0]);
        columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        int sf = 0, sc = 0;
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

        int total = filas * columnas;
        g = new int[total];
        int[] padre = new int[total];
        char[] mov = new char[total];
        bool[] cerrado = new bool[total];
        for (int i = 0; i < total; i++)
        {
            g[i] = int.MaxValue;
            padre[i] = -1;
        }
        int inicio = sf * columnas + sc;
        int meta = gf * columnas + gc;

        // TODO: A*, reconstrucción y salida
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    static int filas, columnas, gf, gc;
    static int[] g;

    static int H(int id)
    {
        return Math.Abs(id / columnas - gf) + Math.Abs(id % columnas - gc);
    }

    // true si la celda a debe salir antes que la celda b
    static bool Antes(int a, int b)
    {
        int fa = g[a] + H(a);
        int fb = g[b] + H(b);
        if (fa != fb) return fa < fb;
        if (H(a) != H(b)) return H(a) < H(b);
        if (a / columnas != b / columnas) return a / columnas < b / columnas;
        return a % columnas < b % columnas;
    }

    static void Main()
    {
        string[] dim = Console.ReadLine().Split(' ');
        filas = int.Parse(dim[0]);
        columnas = int.Parse(dim[1]);
        string[] mapa = new string[filas];
        int sf = 0, sc = 0;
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

        int total = filas * columnas;
        g = new int[total];
        int[] padre = new int[total];
        char[] mov = new char[total];
        bool[] cerrado = new bool[total];
        for (int i = 0; i < total; i++)
        {
            g[i] = int.MaxValue;
            padre[i] = -1;
        }
        int inicio = sf * columnas + sc;
        int meta = gf * columnas + gc;

        g[inicio] = 0;
        List<int> abierta = new List<int>();
        abierta.Add(inicio);
        int expandidos = 0;
        bool encontrado = false;
        while (abierta.Count > 0)
        {
            int actual = abierta[0];
            foreach (int x in abierta)
            {
                if (Antes(x, actual)) actual = x;
            }
            abierta.Remove(actual);
            expandidos++;
            if (actual == meta)
            {
                encontrado = true;
                break;
            }
            cerrado[actual] = true;
            int f = actual / columnas;
            int c = actual % columnas;
            for (int k = 0; k < 4; k++)
            {
                int nf = f + df[k];
                int nc = c + dc[k];
                if (nf < 0 || nf >= filas || nc < 0 || nc >= columnas) continue;
                if (mapa[nf][nc] == '#') continue;
                int v = nf * columnas + nc;
                if (cerrado[v]) continue;
                if (g[actual] + 1 < g[v])
                {
                    g[v] = g[actual] + 1;
                    padre[v] = actual;
                    mov[v] = letra[k];
                    if (!abierta.Contains(v)) abierta.Add(v);
                }
            }
        }

        if (!encontrado)
        {
            Console.WriteLine("SIN CAMINO");
            return;
        }
        StringBuilder camino = new StringBuilder();
        for (int x = meta; x != inicio; x = padre[x]) camino.Insert(0, mov[x]);
        Console.WriteLine("Costo: " + g[meta]);
        Console.WriteLine("Camino: " + camino.ToString());
        Console.WriteLine("Expandidos: " + expandidos);
    }
}`,
        hints: [
          "¿Cómo representas una celda con un solo entero para usar arreglos simples? `id = fila * columnas + columna`.",
          "Escribe primero `Antes(a, b)` con los cuatro criterios; el resto es el A* de la lección anterior.",
          "Incrementa `expandidos` justo después de sacar una celda, antes de revisar si es la meta.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "3 4\nS.#.\n.##.\n...G\n",
            expectedStdout: "Costo: 5\nCamino: BBDDD\nExpandidos: 7\n",
            visible: true,
            description: "Un callejón sin salida",
          },
          {
            stdin: "2 3\nS#G\n.#.\n",
            expectedStdout: "SIN CAMINO\n",
            visible: false,
            description: "Muro completo",
          },
          {
            stdin: "1 2\nSG\n",
            expectedStdout: "Costo: 1\nCamino: D\nExpandidos: 2\n",
            visible: false,
            description: "Meta contigua",
          },
          {
            stdin: "3 3\nS..\n##.\nG..\n",
            expectedStdout: "Costo: 6\nCamino: DDBBII\nExpandidos: 7\n",
            visible: false,
            description: "Pasillo obligado",
          },
          {
            stdin: "3 5\nS...#\n.##.G\n.....\n",
            expectedStdout: "Costo: 5\nCamino: DDDBD\nExpandidos: 6\n",
            visible: false,
            description: "A* ignora el rodeo de abajo",
          },
        ],
      },
    },
  ],
});
