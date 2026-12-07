import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "k-vecinos-mas-cercanos",
  title: "k vecinos más cercanos (k‑NN)",
  description:
    "Generaliza 1‑NN a k vecinos con votación por mayoría y desempates definidos tanto en distancias como en votos.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Que voten los k más cercanos

Un solo vecino puede ser ruido. **k‑NN** busca los \`k\` ejemplos más cercanos y predice la etiqueta **más votada**.

Desempates del curso (para que el resultado sea único):

1. **Distancias iguales**: ordena por distancia y, si empatan, por **orden de entrada** (el que apareció primero va antes).
2. **Votos iguales**: entre las clases empatadas gana la del **vecino más cercano** (la que aparece primero en la lista ordenada de vecinos).

Elegir \`k\`: con \`k = 1\` el modelo es sensible al ruido; con \`k\` muy grande todo se parece a la clase mayoritaria. En problemas de dos clases se prefiere \`k\` impar para reducir empates.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Ejemplo
{
    public double X, Y, Distancia;
    public string Etiqueta;
    public int Indice;
}

class Program
{
    static void Main()
    {
        double[,] puntos = { { 1, 1 }, { 2, 2 }, { 5, 5 }, { 6, 5 }, { 1, 2 } };
        string[] etiquetas = { "A", "A", "B", "B", "B" };
        double qx = 2, qy = 1;
        int k = 3;

        List<Ejemplo> ejemplos = new List<Ejemplo>();
        for (int i = 0; i < etiquetas.Length; i++)
        {
            Ejemplo e = new Ejemplo();
            e.X = puntos[i, 0];
            e.Y = puntos[i, 1];
            e.Etiqueta = etiquetas[i];
            e.Indice = i;
            e.Distancia = Math.Sqrt((e.X - qx) * (e.X - qx) + (e.Y - qy) * (e.Y - qy));
            ejemplos.Add(e);
        }

        List<Ejemplo> vecinos = ejemplos.OrderBy(x => x.Distancia).ThenBy(x => x.Indice).Take(k).ToList();
        Dictionary<string, int> votos = new Dictionary<string, int>();
        foreach (Ejemplo v in vecinos)
        {
            Console.WriteLine(v.Distancia.ToString("F2", CultureInfo.InvariantCulture) + " " + v.Etiqueta);
            if (!votos.ContainsKey(v.Etiqueta)) votos[v.Etiqueta] = 0;
            votos[v.Etiqueta]++;
        }

        string ganador = null;
        foreach (Ejemplo v in vecinos)
        {
            if (ganador == null || votos[v.Etiqueta] > votos[ganador]) ganador = v.Etiqueta;
        }
        Console.WriteLine("Voto: " + ganador);
    }
}`,
      explanation:
        "Los 3 más cercanos a (2,1) son dos A a distancia 1 y una B a 1.41. Recorrer los vecinos en orden y cambiar de ganador sólo con `>` implementa el desempate: en un empate de votos se queda la clase que apareció primero, es decir, la del vecino más cercano.",
      runnable: true,
      expectedOutput: `1.00 A
1.00 A
1.41 B
Voto: A`,
    },
    {
      type: "quiz",
      question: "En un problema con dos clases, ¿por qué se suele elegir k impar?",
      options: [
        "Porque el algoritmo no funciona con k par.",
        "Para que no pueda haber empate de votos entre las dos clases.",
        "Porque la distancia euclidiana sólo acepta números impares.",
        "Para entrenar más rápido.",
      ],
      correctIndex: 1,
      explanation: "Con dos clases y k impar, una siempre tiene más votos. Con más clases el empate sigue siendo posible.",
    },
    {
      type: "code_completion",
      prompt: "Ordena los pasos de k‑NN para un ejemplo nuevo.",
      lines: [
        "// 1. Calcular la distancia a cada ejemplo de entrenamiento",
        "// 2. Ordenar por distancia y luego por orden de entrada",
        "// 3. Tomar los k primeros",
        "// 4. Contar votos por etiqueta",
        "// 5. Elegir la más votada (empate: la del vecino más cercano)",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Ordena por distancia, desempata por índice y quédate con los primeros `k`.",
      template: `var vecinos = ejemplos.OrderBy(e => e.Distancia).{{0}}(e => e.Indice).{{1}}(k);`,
      blanks: [
        { answer: "ThenBy", hint: "Segundo criterio de orden." },
        { answer: "Take", hint: "Toma los primeros k." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## k‑NN para varias consultas

**Entrada**
- Línea 1: \`n k\`.
- Siguientes \`n\` líneas: \`x y etiqueta\` (entrenamiento).
- Línea siguiente: \`m\`.
- Siguientes \`m\` líneas: \`x y\` (consultas).

Usa distancia euclidiana y los desempates de la lección (distancia → orden de entrada; votos → clase del vecino más cercano).

**Salida**
- Una línea por consulta con la etiqueta predicha.`,
        starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] nk = Console.ReadLine().Split(' ');
        int n = int.Parse(nk[0]);
        int k = int.Parse(nk[1]);
        double[] xs = new double[n];
        double[] ys = new double[n];
        string[] etiquetas = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            xs[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            ys[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
            etiquetas[i] = p[2];
        }
        int m = int.Parse(Console.ReadLine());
        for (int j = 0; j < m; j++)
        {
            string[] q = Console.ReadLine().Split(' ');
            double qx = double.Parse(q[0], CultureInfo.InvariantCulture);
            double qy = double.Parse(q[1], CultureInfo.InvariantCulture);
            // TODO: k-NN para esta consulta
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        string[] nk = Console.ReadLine().Split(' ');
        int n = int.Parse(nk[0]);
        int k = int.Parse(nk[1]);
        double[] xs = new double[n];
        double[] ys = new double[n];
        string[] etiquetas = new string[n];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            xs[i] = double.Parse(p[0], CultureInfo.InvariantCulture);
            ys[i] = double.Parse(p[1], CultureInfo.InvariantCulture);
            etiquetas[i] = p[2];
        }
        int m = int.Parse(Console.ReadLine());
        for (int j = 0; j < m; j++)
        {
            string[] q = Console.ReadLine().Split(' ');
            double qx = double.Parse(q[0], CultureInfo.InvariantCulture);
            double qy = double.Parse(q[1], CultureInfo.InvariantCulture);

            double[] dist = new double[n];
            for (int i = 0; i < n; i++)
            {
                dist[i] = Math.Sqrt((xs[i] - qx) * (xs[i] - qx) + (ys[i] - qy) * (ys[i] - qy));
            }
            List<int> vecinos = Enumerable.Range(0, n)
                .OrderBy(i => dist[i])
                .ThenBy(i => i)
                .Take(k)
                .ToList();

            Dictionary<string, int> votos = new Dictionary<string, int>();
            foreach (int v in vecinos)
            {
                if (!votos.ContainsKey(etiquetas[v])) votos[etiquetas[v]] = 0;
                votos[etiquetas[v]]++;
            }
            string ganador = null;
            foreach (int v in vecinos)
            {
                if (ganador == null || votos[etiquetas[v]] > votos[ganador]) ganador = etiquetas[v];
            }
            Console.WriteLine(ganador);
        }
    }
}`,
        hints: [
          "¿Qué tienes que recalcular para cada consulta y qué se queda igual?",
          "Ordena los índices `0..n-1` con `OrderBy(i => dist[i]).ThenBy(i => i)`.",
          "Para el desempate de votos recorre los vecinos en orden y cambia de ganador sólo con `>`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "6 3\n1 1 ROJO\n1 2 ROJO\n2 1 ROJO\n6 6 AZUL\n6 7 AZUL\n7 6 AZUL\n2\n2 2\n6 5\n",
            expectedStdout: "ROJO\nAZUL\n",
            visible: true,
            description: "Dos grupos bien separados",
          },
          {
            stdin: "4 2\n0 0 A\n4 0 B\n10 0 B\n-10 0 A\n2\n1 0\n3 0\n",
            expectedStdout: "A\nB\n",
            visible: false,
            description: "Empate de votos con k par",
          },
          {
            stdin: "3 1\n0 0 X\n5 5 Y\n10 10 Z\n2\n4 4\n9 9\n",
            expectedStdout: "Y\nZ\n",
            visible: false,
            description: "k = 1",
          },
          {
            stdin: "5 5\n0 0 S\n1 1 S\n9 9 N\n8 8 N\n7 7 N\n1\n0 1\n",
            expectedStdout: "N\n",
            visible: false,
            description: "k = n: gana la mayoría global",
          },
          {
            stdin: "3 1\n2 0 P\n0 2 Q\n5 5 R\n1\n0 0\n",
            expectedStdout: "P\n",
            visible: false,
            description: "Empate de distancias: gana el primero",
          },
        ],
      },
    },
  ],
});
