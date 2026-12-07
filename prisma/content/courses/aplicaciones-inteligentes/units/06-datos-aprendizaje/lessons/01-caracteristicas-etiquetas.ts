import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "caracteristicas-y-etiquetas",
  title: "Características, etiquetas y ejemplos",
  description:
    "Lee un conjunto de datos en CSV, separa características de etiqueta y cuenta cuántos ejemplos hay por clase.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Aprender de ejemplos

En el **aprendizaje supervisado** el programa no recibe reglas: recibe **ejemplos** resueltos.

| horas | asistencia | resultado |
| --- | --- | --- |
| 6 | 90 | APROBADO |
| 1 | 60 | REPROBADO |

- Cada fila es un **ejemplo**.
- Las columnas que describen al ejemplo son **características** (*features*): \`horas\`, \`asistencia\`.
- La columna que queremos predecir es la **etiqueta** (*label*): \`resultado\`.

Antes de entrenar cualquier cosa, revisa **cuántos ejemplos hay de cada clase**: si 95 % son APROBADO, un modelo que siempre diga "APROBADO" parecerá excelente sin haber aprendido nada.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Globalization;
using System.Linq;

class Program
{
    static void Main()
    {
        string linea = "6,90,APROBADO";
        string[] partes = linea.Split(',');

        double[] x = new double[partes.Length - 1];
        for (int i = 0; i < x.Length; i++)
        {
            x[i] = double.Parse(partes[i], CultureInfo.InvariantCulture);
        }
        string etiqueta = partes[partes.Length - 1];

        Console.WriteLine("Características: " + string.Join(" | ", x.Select(v => v.ToString(CultureInfo.InvariantCulture))));
        Console.WriteLine("Etiqueta: " + etiqueta);
    }
}`,
      explanation:
        "Convención del curso: la **última** columna es la etiqueta y todas las anteriores son características. Se convierten a `double` con la cultura invariante para que `6.5` no se lea como 65 en un servidor configurado en otro idioma.",
      runnable: true,
      expectedOutput: `Características: 6 | 90
Etiqueta: APROBADO`,
    },
    {
      type: "quiz",
      question: "Quieres predecir si un camión llegará tarde. ¿Cuál columna es la etiqueta?",
      options: ["Ruta", "Hora de salida", "¿Llegó tarde? (SI/NO)", "Número de paradas"],
      correctIndex: 2,
      explanation: "La etiqueta es lo que quieres predecir; las demás columnas son características.",
    },
    {
      type: "matching",
      prompt: "Clasifica cada columna de un conjunto de datos de frutas para predecir el tipo.",
      pairs: [
        { left: "peso en gramos", right: "Característica numérica" },
        { left: "color (rojo, verde…)", right: "Característica categórica" },
        { left: "tipo (manzana, plátano)", right: "Etiqueta" },
        { left: "Una fila completa", right: "Ejemplo" },
      ],
    },
    {
      type: "fill_blank",
      prompt: "Separa la línea por comas y toma la **última** posición como etiqueta.",
      template: `string[] partes = linea.{{0}}(',');
string etiqueta = partes[partes.{{1}} - 1];`,
      blanks: [
        { answer: "Split", hint: "Divide una cadena." },
        { answer: "Length", hint: "Tamaño de un arreglo." },
      ],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Resumen de un conjunto de datos

**Entrada**
- Línea 1: encabezado CSV con los nombres de las columnas (la última es la etiqueta).
- Línea 2: \`n\`.
- Siguientes \`n\` líneas: ejemplos en CSV.

**Salida**
\`\`\`
Características: col1, col2
Etiqueta: nombre
Ejemplos: n
CLASE_A: k
CLASE_B: k
\`\`\`
Las clases van en orden **ordinal** (\`StringComparer.Ordinal\`: mayúsculas antes que minúsculas). Si \`n = 0\` no se imprimen clases.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] encabezado = Console.ReadLine().Split(',');
        int n = int.Parse(Console.ReadLine());
        SortedDictionary<string, int> conteo = new SortedDictionary<string, int>(StringComparer.Ordinal);
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(',');
            // TODO: cuenta la etiqueta
        }
        // TODO: imprime el resumen
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] encabezado = Console.ReadLine().Split(',');
        int n = int.Parse(Console.ReadLine());
        SortedDictionary<string, int> conteo = new SortedDictionary<string, int>(StringComparer.Ordinal);
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(',');
            string etiqueta = partes[partes.Length - 1];
            if (conteo.ContainsKey(etiqueta)) conteo[etiqueta]++;
            else conteo[etiqueta] = 1;
        }

        string[] caracteristicas = new string[encabezado.Length - 1];
        Array.Copy(encabezado, caracteristicas, caracteristicas.Length);
        Console.WriteLine("Características: " + string.Join(", ", caracteristicas));
        Console.WriteLine("Etiqueta: " + encabezado[encabezado.Length - 1]);
        Console.WriteLine("Ejemplos: " + n);
        foreach (KeyValuePair<string, int> par in conteo)
        {
            Console.WriteLine(par.Key + ": " + par.Value);
        }
    }
}`,
        hints: [
          "¿Qué estructura cuenta por llave y además las mantiene ordenadas?",
          "`SortedDictionary` con `StringComparer.Ordinal` recorre las llaves en orden ordinal.",
          "Las características son todas las columnas del encabezado menos la última.",
        ],
        difficulty: "easy",
        xpReward: 22,
        testCases: [
          {
            stdin: "horas,asistencia,resultado\n5\n6,90,APROBADO\n1,60,REPROBADO\n4,85,APROBADO\n2,70,REPROBADO\n5,95,APROBADO\n",
            expectedStdout: "Características: horas, asistencia\nEtiqueta: resultado\nEjemplos: 5\nAPROBADO: 3\nREPROBADO: 2\n",
            visible: true,
            description: "Calificaciones",
          },
          {
            stdin: "peso,color,tamano,fruta\n3\n150,rojo,mediano,manzana\n120,amarillo,mediano,platano\n160,rojo,grande,manzana\n",
            expectedStdout: "Características: peso, color, tamano\nEtiqueta: fruta\nEjemplos: 3\nmanzana: 2\nplatano: 1\n",
            visible: false,
            description: "Tres características",
          },
          {
            stdin: "x,y\n0\n",
            expectedStdout: "Características: x\nEtiqueta: y\nEjemplos: 0\n",
            visible: false,
            description: "Conjunto vacío",
          },
          {
            stdin: "a,b,clase\n3\n1,2,Z\n3,4,B\n5,6,a\n",
            expectedStdout: "Características: a, b\nEtiqueta: clase\nEjemplos: 3\nB: 1\nZ: 1\na: 1\n",
            visible: false,
            description: "Orden ordinal",
          },
        ],
      },
    },
  ],
});
