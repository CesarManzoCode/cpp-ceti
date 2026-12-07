import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "canonicalizacion",
  title: "Canonicalizar antes de validar",
  description:
    "Lleva cada entrada a una sola forma canónica para que las comparaciones no se puedan esquivar.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una entrada, muchas formas

\`admin\`, \` Admin\`, \`ADMIN \` y \`aDmIn\` son, para una persona, el mismo nombre. Para \`==\` son cuatro textos distintos.

**Canonicalizar** es convertir la entrada a una forma única **antes** de validarla o compararla:

1. Quitar espacios de los extremos (\`Trim()\`).
2. Unificar mayúsculas y minúsculas (\`ToLowerInvariant()\`).
3. En rutas o URLs, decodificar **una sola vez** (\`%2e\` → \`.\`) y después validar.

Si validas primero y canonicalizas después, alguien registra \` Admin\` y termina siendo \`admin\`.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Canonizar(string s)
    {
        return s.Trim().ToLowerInvariant();
    }

    static void Main()
    {
        string[] entradas = { "admin", " Admin", "ADMIN " };
        foreach (string e in entradas)
        {
            bool directo = e == "admin";
            bool canonico = Canonizar(e) == "admin";
            Console.WriteLine("[" + e + "] directo=" + directo + " canonico=" + canonico);
        }
    }
}`,
      explanation:
        "La comparación directa sólo detecta la primera forma; la comparación sobre el texto canónico las detecta todas. Los corchetes dejan ver los espacios.",
      runnable: true,
      expectedOutput: `[admin] directo=True canonico=True
[ Admin] directo=False canonico=True
[ADMIN ] directo=False canonico=True`,
    },
    {
      type: "quiz",
      question: "¿En qué orden van estas operaciones?",
      options: [
        "Validar, guardar y después canonicalizar",
        "Canonicalizar, validar y después usar",
        "Validar dos veces y no canonicalizar",
        "Da igual el orden",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Si canonicalizas al final, lo que guardaste ya no es lo que validaste.",
        "",
        "Validar dos veces la forma equivocada no ayuda.",
        "El orden es justo lo que evita el bypass.",
      ],
      explanation: "Lo que validas debe ser exactamente lo que vas a usar.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el flujo: leer, canonicalizar, validar y responder.",
      lines: [
        "string entrada = Console.ReadLine();",
        "string canon = entrada.Trim().ToLowerInvariant();",
        "bool reservado = canon == \"admin\" || canon == \"root\";",
        "Console.WriteLine(reservado ? \"RESERVADO\" : \"LIBRE: \" + canon);",
      ],
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la canonicalización: primero quita los espacios de los extremos y después pasa a minúsculas sin depender de la cultura.",
      template: `string canon = entrada.{{0}}().{{1}}();`,
      blanks: [
        { answer: "Trim" },
        { answer: "ToLowerInvariant", pattern: "ToLowerInvariant|ToLower" },
      ],
      explanation:
        "`ToLowerInvariant` no depende del idioma del servidor; `ToLower` puede comportarse distinto en algunas culturas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Registro de nombres de usuario

Lee \`n\` y después \`n\` nombres. Canonicaliza cada uno con \`Trim()\` y \`ToLowerInvariant()\` y decide, en este orden:

1. Si el nombre canónico es \`admin\`, \`root\` o \`soporte\` → \`RESERVADO: <canon>\`.
2. Si ya se registró antes (en su forma canónica) → \`DUPLICADO: <canon>\`.
3. Si no → regístralo e imprime \`LIBRE: <canon>\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> reservados = new HashSet<string> { "admin", "root", "soporte" };
        HashSet<string> registrados = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string entrada = Console.ReadLine();
            // TODO: canonicaliza y decide
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> reservados = new HashSet<string> { "admin", "root", "soporte" };
        HashSet<string> registrados = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string canon = Console.ReadLine().Trim().ToLowerInvariant();
            if (reservados.Contains(canon))
            {
                Console.WriteLine("RESERVADO: " + canon);
            }
            else if (registrados.Contains(canon))
            {
                Console.WriteLine("DUPLICADO: " + canon);
            }
            else
            {
                registrados.Add(canon);
                Console.WriteLine("LIBRE: " + canon);
            }
        }
    }
}`,
        hints: [
          "¿Sobre qué texto haces todas las comparaciones: el original o el canónico?",
          "Guarda en `registrados` la forma canónica, no la que escribió el usuario.",
          "Revisa reservados antes que duplicados.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\n  Admin\nluis\nLUIS \nmaria\n",
            expectedStdout: "RESERVADO: admin\nLIBRE: luis\nDUPLICADO: luis\nLIBRE: maria\n",
            visible: true,
            description: "Reservado disfrazado y duplicado",
          },
          {
            stdin: "3\nROOT\nSoporte\nana\n",
            expectedStdout: "RESERVADO: root\nRESERVADO: soporte\nLIBRE: ana\n",
            visible: false,
            description: "Reservados en mayúsculas",
          },
          {
            stdin: "3\nPepe\npepe\n PEPE\n",
            expectedStdout: "LIBRE: pepe\nDUPLICADO: pepe\nDUPLICADO: pepe\n",
            visible: false,
            description: "Tres formas del mismo nombre",
          },
        ],
      },
    },
  ],
});
