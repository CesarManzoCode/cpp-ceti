import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "moscow",
  title: "MoSCoW: Must, Should, Could, Won't",
  description:
    "Clasifica el backlog con MoSCoW y detecta cuando todo se volvió \"obligatorio\".",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `**MoSCoW** clasifica cada elemento para una entrega:

- **Must** (debe): sin esto la entrega no sirve.
- **Should** (debería): importante, pero hay un rodeo temporal.
- **Could** (podría): deseable si sobra capacidad.
- **Won't** (no esta vez): acordado explícitamente que queda fuera de esta entrega.

Trampa clásica: si todo es Must, nada lo es. Una guía común es que los **Must no pasen del 60 %** del esfuerzo de la entrega, para dejar margen ante imprevistos.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Nombre(char categoria)
    {
        if (categoria == 'M') return "Must";
        if (categoria == 'S') return "Should";
        if (categoria == 'C') return "Could";
        return "Won't";
    }

    static void Main()
    {
        string[] ids = { "H1", "H2", "H3", "H4" };
        char[] categorias = { 'M', 'S', 'M', 'W' };

        for (int i = 0; i < ids.Length; i++)
        {
            Console.WriteLine(ids[i] + " -> " + Nombre(categorias[i]));
        }
    }
}`,
      explanation: "Cada historia lleva una letra; la función la traduce a la categoría completa.",
      runnable: true,
      expectedOutput: `H1 -> Must
H2 -> Should
H3 -> Must
H4 -> Won't`,
    },
    {
      type: "matching",
      prompt: "Empareja cada categoría con un ejemplo de la app de la cafetería.",
      pairs: [
        { left: "Must", right: "Registrar el pedido" },
        { left: "Should", right: "Pagar con tarjeta (por ahora se paga en caja)" },
        { left: "Could", right: "Tema oscuro" },
        { left: "Won't", right: "Programa de puntos de lealtad (siguiente semestre)" },
      ],
      explanation: "Sin registrar pedidos no hay producto; lo demás puede esperar en distinto grado.",
    },
    {
      type: "quiz",
      question: "¿Qué significa que una historia quede como Won't?",
      options: [
        "Que se borra para siempre",
        "Que se acordó dejarla fuera de esta entrega",
        "Que es la más importante",
        "Que el equipo no sabe hacerla",
      ],
      correctIndex: 1,
      explanation: "Won't hace explícito lo que NO entra ahora; puede volver en otra entrega.",
    },
    {
      type: "fill_blank",
      prompt: "Completa el porcentaje entero de esfuerzo que se llevan los Must.",
      template: `int porcentajeMust = puntosMust * {{0}} / {{1}};
if (porcentajeMust > 60)
{
    Console.WriteLine("ALERTA: demasiados Must");
}`,
      blanks: [{ answer: "100" }, { answer: "puntosRelease" }],
      explanation: "Multiplica primero por 100 para que la división entera no se vuelva 0.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tablero MoSCoW

**Entrada:** una línea con \`n\`; después \`n\` líneas \`id|categoria|puntos\`, con categoría \`M\`, \`S\`, \`C\` o \`W\`. Siempre hay al menos un elemento que no es \`W\`.

**Salida:**
1. Cuatro líneas, en este orden: \`MUST: ...\`, \`SHOULD: ...\`, \`COULD: ...\`, \`WONT: ...\`, cada una con los ids de esa categoría en orden de entrada separados por espacio, o \`(ninguna)\` si está vacía.
2. \`Must: X% del esfuerzo\`, donde X = puntos Must × 100 / puntos de M+S+C (división entera; los W no entran a la entrega).
3. Si X es mayor que 60: \`ALERTA: demasiados Must\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Imprimir(string nombre, List<string> ids)
    {
        // TODO: imprime NOMBRE: ids o (ninguna)
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> must = new List<string>();
        List<string> should = new List<string>();
        List<string> could = new List<string>();
        List<string> wont = new List<string>();
        int puntosMust = 0;
        int puntosRelease = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO: clasifica y acumula
        }

        // TODO: imprime las cuatro listas y el porcentaje
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Imprimir(string nombre, List<string> ids)
    {
        string contenido = ids.Count == 0 ? "(ninguna)" : string.Join(" ", ids);
        Console.WriteLine(nombre + ": " + contenido);
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> must = new List<string>();
        List<string> should = new List<string>();
        List<string> could = new List<string>();
        List<string> wont = new List<string>();
        int puntosMust = 0;
        int puntosRelease = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string id = p[0];
            string categoria = p[1];
            int puntos = int.Parse(p[2]);

            if (categoria == "M")
            {
                must.Add(id);
                puntosMust += puntos;
                puntosRelease += puntos;
            }
            else if (categoria == "S")
            {
                should.Add(id);
                puntosRelease += puntos;
            }
            else if (categoria == "C")
            {
                could.Add(id);
                puntosRelease += puntos;
            }
            else
            {
                wont.Add(id);
            }
        }

        Imprimir("MUST", must);
        Imprimir("SHOULD", should);
        Imprimir("COULD", could);
        Imprimir("WONT", wont);

        int porcentajeMust = puntosMust * 100 / puntosRelease;
        Console.WriteLine("Must: " + porcentajeMust + "% del esfuerzo");
        if (porcentajeMust > 60)
        {
            Console.WriteLine("ALERTA: demasiados Must");
        }
    }
}`,
        hints: [
          "¿Los puntos de un Won't cuentan para el esfuerzo de la entrega?",
          "Usa una lista por categoría y una función que las imprima igual.",
          "`string.Join(\" \", lista)` une los ids con espacios.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "5\nH1|M|5\nH2|S|3\nH3|C|2\nH4|M|3\nH5|W|8\n",
            expectedStdout:
              "MUST: H1 H4\nSHOULD: H2\nCOULD: H3\nWONT: H5\nMust: 61% del esfuerzo\nALERTA: demasiados Must\n",
            visible: true,
            description: "Los Must se llevan más del 60 %",
          },
          {
            stdin: "3\nA|S|5\nB|C|5\nC|M|5\n",
            expectedStdout: "MUST: C\nSHOULD: A\nCOULD: B\nWONT: (ninguna)\nMust: 33% del esfuerzo\n",
            visible: false,
            description: "Entrega balanceada",
          },
          {
            stdin: "2\nX|M|3\nY|M|2\n",
            expectedStdout:
              "MUST: X Y\nSHOULD: (ninguna)\nCOULD: (ninguna)\nWONT: (ninguna)\nMust: 100% del esfuerzo\nALERTA: demasiados Must\n",
            visible: false,
            description: "Todo es Must",
          },
        ],
      },
    },
  ],
});
