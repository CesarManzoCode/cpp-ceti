import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "politica-contrasenas",
  title: "Políticas de contraseña razonables",
  description:
    "Prioriza longitud y listas de contraseñas filtradas sobre reglas de composición que nadie recuerda.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Largas, únicas y no filtradas

Las guías actuales (por ejemplo, NIST SP 800-63B) cambiaron el consejo de siempre:

- **La longitud manda.** Una frase como \`mi gato come tacos\` es más fuerte y más fácil de recordar que \`P@ss1\`.
- **Permite espacios y frases**, y un máximo generoso (64 caracteres o más).
- **Rechaza contraseñas filtradas o comunes** comparándolas contra una lista.
- **No fuerces reglas de composición** ("una mayúscula, un símbolo…") ni cambios periódicos sin motivo: producen \`Verano2024!\`, \`Otoño2024!\`…
- **No permitas que contenga el nombre de usuario.**

En este curso usaremos: mínimo 12 caracteres, máximo 64.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string usuario = "ana";
        string[] candidatas = { "P@ss1", "mi gato come tacos", "AnaLopez2024!" };
        foreach (string c in candidatas)
        {
            bool larga = c.Length >= 12;
            bool contieneUsuario = c.ToLowerInvariant().Contains(usuario);
            Console.WriteLine(c.Length + " caracteres | larga=" + larga + " | contiene usuario=" + contieneUsuario);
        }
    }
}`,
      explanation:
        "La frase con espacios es la única larga que no contiene el usuario. `AnaLopez2024!` cumple la longitud, pero empieza con el nombre de la cuenta.",
      runnable: true,
      expectedOutput: `5 caracteres | larga=False | contiene usuario=False
18 caracteres | larga=True | contiene usuario=False
13 caracteres | larga=True | contiene usuario=True`,
    },
    {
      type: "quiz",
      question: "¿Cuál regla mejora más la seguridad real de las contraseñas?",
      options: [
        "Obligar a cambiarla cada 30 días",
        "Exigir exactamente un símbolo y una mayúscula",
        "Rechazar contraseñas que aparecen en listas de filtraciones",
        "Limitar la longitud a 8 caracteres",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Los cambios forzados generan patrones predecibles.",
        "Las reglas de composición producen variantes fáciles de adivinar.",
        "",
        "Un máximo bajo impide usar frases largas.",
      ],
      explanation: "Los atacantes prueban primero las contraseñas filtradas: bloquearlas corta ese ataque.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa las dos primeras reglas: menos de 12 caracteres es corta y más de 64 es larga.",
      template: `if (clave.Length < {{0}}) return "RECHAZADA: muy corta";
if (clave.Length > {{1}}) return "RECHAZADA: muy larga";`,
      blanks: [{ answer: "12" }, { answer: "64" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Validador de contraseñas

Primera línea: el nombre de usuario (canonicalízalo con \`Trim()\` y \`ToLowerInvariant()\`). Segunda línea: \`n\`. Después \`n\` contraseñas candidatas (pueden tener espacios; **no** las recortes).

Revisa **en este orden** y reporta la primera regla que falla:

1. Menos de 12 caracteres → \`RECHAZADA: muy corta\`
2. Más de 64 caracteres → \`RECHAZADA: muy larga\`
3. En minúsculas, está en la lista \`123456789012\`, \`contrasena123\`, \`password1234\`, \`qwertyuiopas\` → \`RECHAZADA: filtrada\`
4. En minúsculas, contiene el usuario → \`RECHAZADA: contiene el usuario\`

Si pasa todo: \`ACEPTADA\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        HashSet<string> filtradas = new HashSet<string> { "123456789012", "contrasena123", "password1234", "qwertyuiopas" };
        string usuario = Console.ReadLine().Trim().ToLowerInvariant();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string clave = Console.ReadLine();
            // TODO: cuatro reglas en orden
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Revisar(string clave, string usuario, HashSet<string> filtradas)
    {
        if (clave.Length < 12) return "RECHAZADA: muy corta";
        if (clave.Length > 64) return "RECHAZADA: muy larga";
        string minus = clave.ToLowerInvariant();
        if (filtradas.Contains(minus)) return "RECHAZADA: filtrada";
        if (minus.Contains(usuario)) return "RECHAZADA: contiene el usuario";
        return "ACEPTADA";
    }

    static void Main()
    {
        HashSet<string> filtradas = new HashSet<string> { "123456789012", "contrasena123", "password1234", "qwertyuiopas" };
        string usuario = Console.ReadLine().Trim().ToLowerInvariant();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string clave = Console.ReadLine();
            Console.WriteLine(Revisar(clave, usuario, filtradas));
        }
    }
}`,
        hints: [
          "¿Por qué conviene comparar con la lista usando la clave en minúsculas?",
          "`Password1234` y `password1234` son la misma contraseña filtrada para un atacante.",
          "Una función con un `return` por regla deja claro el orden.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "ana\n3\nsol\nmi gato come tacos\nAnaAnaAna2024\n",
            expectedStdout: "RECHAZADA: muy corta\nACEPTADA\nRECHAZADA: contiene el usuario\n",
            visible: true,
            description: "Corta, frase y usuario incluido",
          },
          {
            stdin: "luis\n2\nPassword1234\ncafe con pan dulce\n",
            expectedStdout: "RECHAZADA: filtrada\nACEPTADA\n",
            visible: false,
            description: "Filtrada con mayúscula",
          },
          {
            stdin: "Beto\n2\n123456789012\nelbetoesgenial\n",
            expectedStdout: "RECHAZADA: filtrada\nRECHAZADA: contiene el usuario\n",
            visible: false,
            description: "Usuario en mayúsculas",
          },
        ],
      },
    },
  ],
});
