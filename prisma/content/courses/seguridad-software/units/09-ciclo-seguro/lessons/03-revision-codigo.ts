import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "revision-codigo",
  title: "Revisión de código con lista de verificación",
  description:
    "Automatiza una primera pasada de revisión buscando patrones de riesgo conocidos línea por línea.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Revisar con lista, no de memoria

Una **revisión de código** de seguridad funciona mejor con una **lista de verificación**:

- ¿Hay SQL armado con \`+\`? → inyección.
- ¿Se usa \`MD5\` o \`SHA1\` para contraseñas? → hash débil.
- ¿Se usa \`new Random\` para tokens? → aleatorio predecible.
- ¿Hay contraseñas o llaves escritas en el código? → secreto expuesto.
- ¿Hay \`catch\` vacíos que esconden errores?

Las herramientas de **análisis estático** automatizan esta primera pasada buscando patrones. No sustituyen a una persona —dan falsos positivos y no entienden el contexto—, pero hacen que nada obvio se escape.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] codigo =
        {
            "var h = MD5.Create();",
            "var r = new Random();",
            "int total = a + b;"
        };
        for (int i = 0; i < codigo.Length; i++)
        {
            string linea = codigo[i];
            if (linea.Contains("MD5")) Console.WriteLine("#" + (i + 1) + " HASH DEBIL");
            if (linea.Contains("new Random")) Console.WriteLine("#" + (i + 1) + " ALEATORIO PREDECIBLE");
        }
        Console.WriteLine("Revisadas: " + codigo.Length);
    }
}`,
      explanation:
        "Cada regla es una búsqueda de texto. La línea 3 tiene un `+`, pero no hay SQL: por eso la regla de SQL debe exigir ambas cosas.",
      runnable: true,
      expectedOutput: `#1 HASH DEBIL
#2 ALEATORIO PREDECIBLE
Revisadas: 3`,
    },
    {
      type: "quiz",
      question: "Un analizador estático marca `int total = a + b;` como \"SQL concatenado\". ¿Qué es esto?",
      options: [
        "Una vulnerabilidad real",
        "Un falso positivo: la regla es demasiado amplia y hay que afinarla o revisarla a mano",
        "Un error de compilación",
        "Prueba de que el analizador no sirve",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "No hay ninguna consulta en esa línea.",
        "",
        "La línea compila sin problema.",
        "Todos los analizadores tienen falsos positivos; por eso existe la revisión humana.",
      ],
      explanation: "Las reglas por patrones son rápidas pero imprecisas: el revisor decide.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la regla de SQL concatenado: la línea debe contener `SELECT` **y** un `+`.",
      template: `if (linea.Contains("{{0}}") {{1}} linea.Contains("+"))
{
    Console.WriteLine("#" + i + " SQL CONCATENADO");
}`,
      blanks: [{ answer: "SELECT" }, { answer: "&&" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Revisor automático

Lee \`n\` y después \`n\` líneas de código C#. Revisa cada línea \`i\` (empezando en 1) con estas reglas, **en este orden**, y reporta **todas** las que apliquen:

1. Contiene \`SELECT\` **y** contiene \`+\` → \`#<i> SQL CONCATENADO\`
2. Contiene \`MD5\` → \`#<i> HASH DEBIL\`
3. Contiene \`new Random\` → \`#<i> ALEATORIO PREDECIBLE\`
4. Contiene \`Password =\` → \`#<i> SECRETO EN CODIGO\`

Al final imprime \`Hallazgos: <total>\`. Las búsquedas distinguen mayúsculas.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int hallazgos = 0;
        for (int i = 1; i <= n; i++)
        {
            string linea = Console.ReadLine() ?? "";
            // TODO: cuatro reglas independientes
        }
        Console.WriteLine("Hallazgos: " + hallazgos);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int hallazgos = 0;
        for (int i = 1; i <= n; i++)
        {
            string linea = Console.ReadLine() ?? "";
            if (linea.Contains("SELECT") && linea.Contains("+"))
            {
                Console.WriteLine("#" + i + " SQL CONCATENADO");
                hallazgos++;
            }
            if (linea.Contains("MD5"))
            {
                Console.WriteLine("#" + i + " HASH DEBIL");
                hallazgos++;
            }
            if (linea.Contains("new Random"))
            {
                Console.WriteLine("#" + i + " ALEATORIO PREDECIBLE");
                hallazgos++;
            }
            if (linea.Contains("Password ="))
            {
                Console.WriteLine("#" + i + " SECRETO EN CODIGO");
                hallazgos++;
            }
        }
        Console.WriteLine("Hallazgos: " + hallazgos);
    }
}`,
        hints: [
          "¿Deben ser `if` independientes o una cadena `else if`?",
          "Independientes: una misma línea puede tener varios problemas.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nstring q = \"SELECT * FROM alumnos WHERE id=\" + id;\nvar h = MD5.Create();\nint x = 5;\n",
            expectedStdout: "#1 SQL CONCATENADO\n#2 HASH DEBIL\nHallazgos: 2\n",
            visible: true,
            description: "SQL concatenado y hash débil",
          },
          {
            stdin: "2\nvar r = new Random();\nstring Password = \"1234\"; var s = \"SELECT\" + t;\n",
            expectedStdout:
              "#1 ALEATORIO PREDECIBLE\n#2 SQL CONCATENADO\n#2 SECRETO EN CODIGO\nHallazgos: 3\n",
            visible: false,
            description: "Dos hallazgos en la misma línea",
          },
          {
            stdin: "1\nConsole.WriteLine(\"hola\");\n",
            expectedStdout: "Hallazgos: 0\n",
            visible: false,
            description: "Código limpio",
          },
        ],
      },
    },
  ],
});
