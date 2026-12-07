import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "kmeans-asignacion",
  title: "k-means: asignar puntos a centroides",
  description:
    "Conoce el aprendizaje no supervisado y programa el paso de asignación de k-means con distancia al cuadrado.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Aprender sin etiquetas

En **aprendizaje no supervisado** no hay respuesta correcta: el algoritmo busca **estructura** en los datos. El ejemplo clásico es el **agrupamiento** (*clustering*): juntar los puntos parecidos.

**k-means** representa cada grupo con un **centroide** (su punto promedio) y alterna dos pasos:

1. **Asignación**: cada punto va al centroide más cercano.
2. **Actualización**: cada centroide se mueve al promedio de sus puntos.

En esta lección programas el paso 1. Reglas del curso:

- Distancia euclidiana **al cuadrado** (\`dx² + dy²\`): ordena igual que la euclidiana y evita la raíz.
- Empate → el centroide de **menor índice**.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        double[,] centroides = { { 0, 0 }, { 10, 10 } };
        double[,] puntos = { { 1, 2 }, { 9, 8 }, { 5, 5 } };

        for (int i = 0; i < 3; i++)
        {
            int mejor = 0;
            double mejorD = double.MaxValue;
            for (int c = 0; c < 2; c++)
            {
                double dx = puntos[i, 0] - centroides[c, 0];
                double dy = puntos[i, 1] - centroides[c, 1];
                double d = dx * dx + dy * dy;
                if (d < mejorD)
                {
                    mejorD = d;
                    mejor = c;
                }
            }
            Console.WriteLine(puntos[i, 0] + " " + puntos[i, 1] + " -> " + mejor);
        }
    }
}`,
      explanation:
        "(5, 5) está a 50 de ambos centroides. Como sólo se cambia de centroide con `<` estricto, se queda con el de menor índice: 0.",
      runnable: true,
      expectedOutput: `1 2 -> 0
9 8 -> 1
5 5 -> 0`,
    },
    {
      type: "quiz",
      question: "¿Qué diferencia al agrupamiento de la clasificación?",
      options: [
        "El agrupamiento necesita más datos.",
        "En el agrupamiento los datos no traen etiqueta: el algoritmo forma los grupos.",
        "La clasificación no usa distancias.",
        "No hay diferencia.",
      ],
      correctIndex: 1,
      explanation: "Clasificar aprende de ejemplos etiquetados (supervisado); agrupar descubre grupos sin etiquetas (no supervisado).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto de k-means.",
      pairs: [
        { left: "k", right: "Número de grupos" },
        { left: "Centroide", right: "Punto promedio de un grupo" },
        { left: "Asignación", right: "Cada punto al centroide más cercano" },
        { left: "Actualización", right: "Mover cada centroide al promedio de sus puntos" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa la distancia al cuadrado y la comparación que respeta el empate (menor índice).",
      template: `double d = dx * dx + {{0}};
if (d {{1}} mejorD) { mejorD = d; mejor = c; }`,
      blanks: [
        { answer: "dy * dy", pattern: "\\s*dy\\s*\\*\\s*dy\\s*", hint: "La otra coordenada." },
        { answer: "<", hint: "Estricto." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Zonas de reparto

**Entrada**
- Línea 1: \`k\`.
- Siguientes \`k\` líneas: \`x y\` de cada centroide (índices 0 a k−1).
- Línea siguiente: \`n\`.
- Siguientes \`n\` líneas: \`x y\` de cada punto.

**Salida**
- \`n\` líneas: el índice del centroide asignado a cada punto (distancia al cuadrado; empate → menor índice).
- \`k\` líneas: \`Grupo i: cantidad\`.`,
        starterCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        double[] cx = new double[k];
        double[] cy = new double[k];
        for (int c = 0; c < k; c++)
        {
            string[] p = Console.ReadLine().Split(' ');
            cx[c] = double.Parse(p[0], CultureInfo.InvariantCulture);
            cy[c] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        int n = int.Parse(Console.ReadLine());
        int[] tam = new int[k];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            // TODO
        }
        // TODO
    }
}`,
        solutionCode: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        int k = int.Parse(Console.ReadLine());
        double[] cx = new double[k];
        double[] cy = new double[k];
        for (int c = 0; c < k; c++)
        {
            string[] p = Console.ReadLine().Split(' ');
            cx[c] = double.Parse(p[0], CultureInfo.InvariantCulture);
            cy[c] = double.Parse(p[1], CultureInfo.InvariantCulture);
        }
        int n = int.Parse(Console.ReadLine());
        int[] tam = new int[k];
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            double x = double.Parse(p[0], CultureInfo.InvariantCulture);
            double y = double.Parse(p[1], CultureInfo.InvariantCulture);
            int mejor = 0;
            double mejorD = double.MaxValue;
            for (int c = 0; c < k; c++)
            {
                double d = (x - cx[c]) * (x - cx[c]) + (y - cy[c]) * (y - cy[c]);
                if (d < mejorD)
                {
                    mejorD = d;
                    mejor = c;
                }
            }
            tam[mejor]++;
            Console.WriteLine(mejor);
        }
        for (int c = 0; c < k; c++)
        {
            Console.WriteLine("Grupo " + c + ": " + tam[c]);
        }
    }
}`,
        hints: [
          "¿Qué guardas por cada punto mientras recorres los centroides?",
          "Lleva la menor distancia vista y su índice; actualiza sólo con `<`.",
          "Incrementa `tam[mejor]` para contar cuántos puntos tiene cada grupo.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "2\n0 0\n10 10\n5\n1 1\n2 0\n9 9\n8 10\n5 5\n",
            expectedStdout: "0\n0\n1\n1\n0\nGrupo 0: 3\nGrupo 1: 2\n",
            visible: true,
            description: "Dos zonas con un empate",
          },
          {
            stdin: "3\n0 0\n5 0\n10 0\n4\n2 0\n3 0\n8 1\n10 5\n",
            expectedStdout: "0\n1\n2\n2\nGrupo 0: 1\nGrupo 1: 1\nGrupo 2: 2\n",
            visible: false,
            description: "Tres centroides",
          },
          {
            stdin: "2\n0 0\n100 100\n2\n1 1\n2 2\n",
            expectedStdout: "0\n0\nGrupo 0: 2\nGrupo 1: 0\n",
            visible: false,
            description: "Grupo vacío",
          },
          {
            stdin: "1\n3 3\n1\n-1 -1\n",
            expectedStdout: "0\nGrupo 0: 1\n",
            visible: false,
            description: "Un solo centroide",
          },
        ],
      },
    },
  ],
});
