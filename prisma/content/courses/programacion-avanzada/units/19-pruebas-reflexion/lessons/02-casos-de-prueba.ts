import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "casos-de-prueba",
  title: "Casos de prueba y excepciones esperadas",
  description:
    "Diseña casos normales, de borde e inválidos, ejecútalos en tabla y verifica que el código lance la excepción correcta.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Elegir bien los casos

Probar sólo el "caso feliz" deja huecos. Para cada método piensa en tres familias:

- **Normales**: valores típicos (\`85\`).
- **De borde**: justo en los límites (\`0\`, \`100\`, \`101\`, \`-1\`). Ahí viven los errores de \`<\` contra \`<=\`.
- **Inválidos**: entradas que deben **lanzar** una excepción (\`"abc"\`).

Para no repetir código se escribe **una** rutina de prueba y se alimenta con una **tabla de casos** (en NUnit: \`[TestCase(85, 85)]\`).

¿Y cómo se prueba que algo **lanza**? Ejecutándolo dentro de un \`try\` y revisando el tipo de la excepción:

\`\`\`csharp
static bool Lanza<T>(Action accion) where T : Exception
{
    try { accion(); }
    catch (Exception e) { return e is T; }
    return false;
}
\`\`\`

Si no lanzó nada, la prueba **falla**: esperabas un error.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static bool Lanza<T>(Action accion) where T : Exception
    {
        try
        {
            accion();
        }
        catch (Exception e)
        {
            return e is T;
        }
        return false;
    }

    static int Dividir(int a, int b) { return a / b; }

    static void Main()
    {
        Console.WriteLine(Lanza<DivideByZeroException>(() => Dividir(1, 0)));
        Console.WriteLine(Lanza<FormatException>(() => int.Parse("x1")));
        Console.WriteLine(Lanza<FormatException>(() => int.Parse("12")));
    }
}`,
      explanation:
        "Las dos primeras lanzan lo esperado. La tercera convierte sin error, así que `Lanza` devuelve `False`: la prueba de \"debe lanzar\" falla.",
      runnable: true,
      expectedOutput: `True
True
False`,
    },
    {
      type: "quiz",
      question:
        "`Validar(int calif)` acepta 0 a 100. ¿Qué conjunto de casos detecta mejor un `<` puesto donde iba `<=`?",
      options: [
        "50, 60, 70",
        "-1, 0, 100, 101",
        "85 solamente",
        "1000, 2000",
      ],
      correctIndex: 1,
      explanation:
        "Los errores de comparación aparecen justo en los bordes y en el valor inmediato fuera de ellos.",
      feedbackPerOption: [
        "Todos son casos normales; ninguno toca un límite.",
        "Correcto: bordes por dentro y por fuera.",
        "Un solo caso feliz no revisa los límites.",
        "Muy lejos del límite: cualquier comparación los rechaza.",
      ],
    },
    {
      type: "fill_blank",
      prompt: "Completa `Lanza<T>`: devuelve si la excepción atrapada es del tipo esperado.",
      template: `try
{
    accion();
}
catch ({{0}} e)
{
    return e {{1}} T;
}
return false;`,
      blanks: [{ answer: "Exception" }, { answer: "is" }],
      explanation: "Se atrapa cualquier excepción y luego se pregunta su tipo con `is`.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tabla de casos para el convertidor de calificaciones

\`Convertidor.ACalificacion(string texto)\`:

- usa \`int.Parse\` (si el texto no es número, deja que salga la \`FormatException\`);
- si el número es menor que 0 o mayor que 100 lanza \`FueraDeRangoException\` (créala, hereda de \`Exception\`);
- si no, lo devuelve.

Cada caso trae la entrada y el resultado esperado: un número, \`ERROR_FORMATO\` o \`ERROR_RANGO\`. Ejecuta el convertidor, traduce el resultado a ese mismo formato y compara. Imprime \`PASA caso i\` o \`FALLA caso i: esperado E, obtenido O\` (i desde 1) y al final \`Resumen: pasadas/total\`.

**Entrada**: línea 1 \`n\`; luego \`n\` líneas \`entrada esperado\`.

**Salida** (ejemplo)

\`\`\`
PASA caso 1
PASA caso 2
PASA caso 3
FALLA caso 4: esperado ERROR_RANGO, obtenido 100
FALLA caso 5: esperado 0, obtenido ERROR_RANGO
Resumen: 3/5
\`\`\``,
        starterCode: `using System;

// TODO: FueraDeRangoException

class Convertidor
{
    public static int ACalificacion(string texto)
    {
        // TODO
        return 0;
    }
}

class Program
{
    static string Obtener(string entrada)
    {
        // TODO: devuelve el número como texto, ERROR_FORMATO o ERROR_RANGO
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pasadas = 0;
        for (int i = 1; i <= n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: compara y reporta
        }
        Console.WriteLine("Resumen: " + pasadas + "/" + n);
    }
}`,
        solutionCode: `using System;

class FueraDeRangoException : Exception
{
    public FueraDeRangoException(string mensaje) : base(mensaje) { }
}

class Convertidor
{
    public static int ACalificacion(string texto)
    {
        int valor = int.Parse(texto);
        if (valor < 0 || valor > 100)
        {
            throw new FueraDeRangoException("Fuera de 0 a 100: " + valor);
        }
        return valor;
    }
}

class Program
{
    static string Obtener(string entrada)
    {
        try
        {
            return Convertidor.ACalificacion(entrada).ToString();
        }
        catch (FormatException)
        {
            return "ERROR_FORMATO";
        }
        catch (FueraDeRangoException)
        {
            return "ERROR_RANGO";
        }
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pasadas = 0;
        for (int i = 1; i <= n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            string esperado = partes[1];
            string obtenido = Obtener(partes[0]);
            if (esperado == obtenido)
            {
                pasadas++;
                Console.WriteLine("PASA caso " + i);
            }
            else
            {
                Console.WriteLine("FALLA caso " + i + ": esperado " + esperado + ", obtenido " + obtenido);
            }
        }
        Console.WriteLine("Resumen: " + pasadas + "/" + n);
    }
}`,
        hints: [
          "¿Cómo conviertes tanto un resultado normal como una excepción a un mismo tipo para poder compararlos?",
          "`Obtener` usa un `try` con dos `catch`: uno por `FormatException` y otro por `FueraDeRangoException`.",
          "Ojo con los bordes: 100 es válido y -1 no.",
        ],
        difficulty: "medium",
        xpReward: 30,
        structure: {
          classes: [
            { name: "FueraDeRangoException", extends: "Exception" },
            {
              name: "Convertidor",
              methods: [{ name: "ACalificacion", paramCount: 1, returnType: "int" }],
              requiresConstructs: ["throw"],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin: "5\n85 85\nabc ERROR_FORMATO\n101 ERROR_RANGO\n100 ERROR_RANGO\n-1 0\n",
            expectedStdout:
              "PASA caso 1\nPASA caso 2\nPASA caso 3\nFALLA caso 4: esperado ERROR_RANGO, obtenido 100\nFALLA caso 5: esperado 0, obtenido ERROR_RANGO\nResumen: 3/5\n",
            description: "Casos normales, inválidos y de borde",
          },
          {
            visible: false,
            stdin: "2\n0 0\n7x ERROR_FORMATO\n",
            expectedStdout: "PASA caso 1\nPASA caso 2\nResumen: 2/2\n",
            description: "Cero y texto mixto",
          },
          {
            visible: false,
            stdin: "3\n50 ERROR_FORMATO\n200 100\n-5 ERROR_RANGO\n",
            expectedStdout:
              "FALLA caso 1: esperado ERROR_FORMATO, obtenido 50\nFALLA caso 2: esperado 100, obtenido ERROR_RANGO\nPASA caso 3\nResumen: 1/3\n",
            description: "Esperados equivocados",
          },
        ],
      },
    },
  ],
});
