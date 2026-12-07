import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "lambdas-orden-superior",
  title: "Lambdas y funciones de orden superior",
  description:
    "Escribe lambdas de una línea y con cuerpo, y crea métodos que reciben funciones como parámetro.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Funciones sin nombre

Una **expresión lambda** es un método anónimo escrito en el lugar donde se usa:

\`\`\`csharp
x => x * 2                 // un parámetro, cuerpo de expresión
(a, b) => a + b            // dos parámetros
p =>                       // cuerpo de bloque: lleva llaves y return
{
    int resto = p % 50;
    return resto == 0 ? p : p + (50 - resto);
}
\`\`\`

El compilador **infiere** los tipos a partir del delegado destino: en \`Func<int, int> f = x => x * 2;\`, \`x\` es \`int\`.

Una **función de orden superior** es un método que recibe (o devuelve) otra función. Así escribes **una** vez el recorrido y dejas que quien llama decida qué hacer con cada elemento.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static List<int> Transformar(List<int> datos, Func<int, int> f)
    {
        List<int> resultado = new List<int>();
        foreach (int x in datos)
        {
            resultado.Add(f(x));
        }
        return resultado;
    }

    static void Main()
    {
        List<int> precios = new List<int> { 100, 250, 40 };

        List<int> conIva = Transformar(precios, p => p * 116 / 100);
        List<int> redondeados = Transformar(precios, p =>
        {
            int resto = p % 50;
            return resto == 0 ? p : p + (50 - resto);
        });

        Console.WriteLine(string.Join(" ", conIva));
        Console.WriteLine(string.Join(" ", redondeados));
    }
}`,
      explanation:
        "`Transformar` no sabe nada de IVA ni de redondeos: sólo recorre. La lambda decide la operación. Con enteros, `40 * 116 / 100` da 46 porque la división trunca.",
      runnable: true,
      expectedOutput: `116 290 46
100 250 50`,
    },
    {
      type: "quiz",
      question: "¿Cuál de estos métodos es una función de orden superior?",
      options: [
        "`static int Doble(int x)`",
        "`static List<int> Filtrar(List<int> datos, Func<int, bool> condicion)`",
        "`static void Imprimir(List<int> datos)`",
        "`static bool EsPar(int x)`",
      ],
      correctIndex: 1,
      explanation:
        "`Filtrar` recibe una función (`Func<int, bool>`) como parámetro; las demás sólo reciben datos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa `Aplicar` para que reciba una función de `int` a `int` y la invoque, y llama a `Aplicar` con una lambda que sume 1.",
      template: `static int Aplicar(int valor, {{0}}<int, int> f)
{
    return {{1}}(valor);
}

static void Main()
{
    Console.WriteLine(Aplicar(5, x {{2}} x + 1));   // 6
}`,
      blanks: [{ answer: "Func" }, { answer: "f" }, { answer: "=>" }],
      explanation:
        "El parámetro `f` es un `Func<int, int>`; dentro del método se invoca como cualquier método: `f(valor)`.",
    },
    {
      type: "code_completion",
      prompt:
        "Ordena la lambda con cuerpo de bloque para que 95 dé `Excelente`, 75 dé `Aprobado` y 50 dé `Reprobado`.",
      lines: [
        "Func<int, string> clasificar = cal =>",
        "{",
        '    if (cal >= 90) return "Excelente";',
        '    if (cal >= 70) return "Aprobado";',
        '    return "Reprobado";',
        "};",
      ],
      explanation:
        "La condición más estricta va primero; si `>= 70` fuera antes, 95 devolvería `Aprobado`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tubería de números

Escribe la función de orden superior:

\`\`\`csharp
static List<int> Aplicar(List<int> datos, Func<int, bool> filtro, Func<int, int> transformar)
\`\`\`

que devuelve, en orden, \`transformar(x)\` para cada \`x\` que cumple \`filtro\`. Escribe también \`ElegirFiltro(string)\` y \`ElegirTransformacion(string)\` que devuelvan lambdas:

| Filtro | Condición | | Transformación | Resultado |
| --- | --- | --- | --- | --- |
| \`PARES\` | \`x % 2 == 0\` | | \`DOBLE\` | \`x * 2\` |
| \`IMPARES\` | \`x % 2 != 0\` | | \`CUADRADO\` | \`x * x\` |
| \`POSITIVOS\` | \`x > 0\` | | \`INCREMENTO\` | \`x + 1\` |

**Entrada**

- Línea 1: enteros separados por espacio.
- Línea 2: nombre del filtro.
- Línea 3: nombre de la transformación.

**Salida**

Los resultados en una sola línea separados por un espacio, o \`VACIO\` si ninguno pasó el filtro.

\`\`\`
4 16 36
\`\`\``,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static List<int> Aplicar(List<int> datos, Func<int, bool> filtro, Func<int, int> transformar)
    {
        List<int> resultado = new List<int>();
        // TODO
        return resultado;
    }

    static Func<int, bool> ElegirFiltro(string nombre)
    {
        // TODO: devuelve una lambda según el nombre
        return x => true;
    }

    static Func<int, int> ElegirTransformacion(string nombre)
    {
        // TODO: devuelve una lambda según el nombre
        return x => x;
    }

    static void Main()
    {
        List<int> datos = new List<int>();
        foreach (string parte in Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries))
        {
            datos.Add(int.Parse(parte));
        }
        Func<int, bool> filtro = ElegirFiltro(Console.ReadLine().Trim());
        Func<int, int> transformar = ElegirTransformacion(Console.ReadLine().Trim());

        // TODO: aplica y muestra el resultado
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static List<int> Aplicar(List<int> datos, Func<int, bool> filtro, Func<int, int> transformar)
    {
        List<int> resultado = new List<int>();
        foreach (int x in datos)
        {
            if (filtro(x))
            {
                resultado.Add(transformar(x));
            }
        }
        return resultado;
    }

    static Func<int, bool> ElegirFiltro(string nombre)
    {
        if (nombre == "PARES") return x => x % 2 == 0;
        if (nombre == "IMPARES") return x => x % 2 != 0;
        return x => x > 0;
    }

    static Func<int, int> ElegirTransformacion(string nombre)
    {
        if (nombre == "DOBLE") return x => x * 2;
        if (nombre == "CUADRADO") return x => x * x;
        return x => x + 1;
    }

    static void Main()
    {
        List<int> datos = new List<int>();
        foreach (string parte in Console.ReadLine().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries))
        {
            datos.Add(int.Parse(parte));
        }
        Func<int, bool> filtro = ElegirFiltro(Console.ReadLine().Trim());
        Func<int, int> transformar = ElegirTransformacion(Console.ReadLine().Trim());

        List<int> resultado = Aplicar(datos, filtro, transformar);
        Console.WriteLine(resultado.Count == 0 ? "VACIO" : string.Join(" ", resultado));
    }
}`,
        hints: [
          "¿Qué tienes que comprobar con `filtro` antes de llamar a `transformar`?",
          "Un número impar negativo como -1 da `-1 % 2 == -1`, por eso el filtro de impares es `x % 2 != 0` y no `== 1`.",
          "`string.Join(\" \", resultado)` une la lista con espacios; revisa antes si `resultado.Count == 0`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            visible: true,
            stdin: "1 2 3 4 5 6\nPARES\nCUADRADO\n",
            expectedStdout: "4 16 36\n",
            description: "Pares al cuadrado",
          },
          {
            visible: false,
            stdin: "-3 -2 0 5\nPOSITIVOS\nDOBLE\n",
            expectedStdout: "10\n",
            description: "El cero no es positivo",
          },
          {
            visible: false,
            stdin: "2 4 8\nIMPARES\nDOBLE\n",
            expectedStdout: "VACIO\n",
            description: "Ninguno pasa",
          },
          {
            visible: false,
            stdin: "7 -1 3\nIMPARES\nINCREMENTO\n",
            expectedStdout: "8 0 4\n",
            description: "Impar negativo",
          },
        ],
      },
    },
  ],
});
