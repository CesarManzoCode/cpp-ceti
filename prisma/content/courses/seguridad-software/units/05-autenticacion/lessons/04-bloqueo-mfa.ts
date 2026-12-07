import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "bloqueo-mfa",
  title: "Bloqueo por intentos y segundo factor",
  description:
    "Frena la fuerza bruta contando intentos fallidos y entiende cómo un código TOTP agrega un segundo factor.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Limitar intentos

Sin límite, un atacante prueba contraseñas sin parar. Un **bloqueo por intentos** cuenta fallos **consecutivos** por cuenta:

- un acceso correcto **reinicia** el contador;
- al llegar al umbral (aquí, 3) la cuenta se **bloquea**;
- mientras está bloqueada, **ni siquiera la contraseña correcta** entra.

Cuidado: un bloqueo permanente permite que cualquiera bloquee cuentas ajenas a propósito. En la práctica se usa un bloqueo **temporal** o retrasos crecientes.`,
    },
    {
      type: "theory",
      markdown: `# Segundo factor: TOTP

Factores: algo que **sabes** (contraseña), algo que **tienes** (teléfono), algo que **eres** (huella).

Una app autenticadora genera códigos **TOTP**: el servidor y el teléfono comparten un secreto y calculan

\`código = HMAC(secreto, ventana)\` recortado a 6 dígitos, con \`ventana = segundos / 30\` (división entera).

Ambos llegan al mismo código sin comunicarse. El servidor suele aceptar la ventana actual y la anterior para tolerar relojes desfasados. Robar la contraseña ya no basta: falta el teléfono.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        int[] segundos = { 0, 29, 30, 95 };
        foreach (int t in segundos)
        {
            Console.WriteLine("t=" + t + " -> ventana " + (t / 30));
        }
    }
}`,
      explanation:
        "La división entera agrupa el tiempo en bloques de 30 segundos: del 0 al 29 es la ventana 0, del 30 al 59 la 1, y así sucesivamente.",
      runnable: true,
      expectedOutput: `t=0 -> ventana 0
t=29 -> ventana 0
t=30 -> ventana 1
t=95 -> ventana 3`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada factor de autenticación con su categoría.",
      pairs: [
        { left: "Contraseña", right: "Algo que sabes" },
        { left: "Código TOTP en el teléfono", right: "Algo que tienes" },
        { left: "Huella digital", right: "Algo que eres" },
      ],
    },
    {
      type: "quiz",
      question:
        "Una cuenta acumula 2 fallos, luego un acceso correcto y luego 1 fallo. Con umbral de 3 fallos consecutivos, ¿cuántos fallos lleva?",
      options: ["3, y queda bloqueada", "1", "2", "0"],
      correctIndex: 1,
      feedbackPerOption: [
        "El acceso correcto reinició el contador.",
        "",
        "Los dos primeros fallos se olvidaron con el acceso correcto.",
        "El último fallo sí cuenta.",
      ],
      explanation: "Se cuentan fallos consecutivos: el acceso correcto regresa el contador a 0.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: el acceso correcto reinicia el contador y al tercer fallo la cuenta se bloquea.",
      template: `if (resultado == "OK")
{
    fallos[usuario] = {{0}};
}
else
{
    fallos[usuario]++;
    if (fallos[usuario] {{1}} 3) bloqueadas.Add(usuario);
}`,
      blanks: [{ answer: "0" }, { answer: ">=", pattern: ">=|==" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Bloqueo tras 3 fallos

Lee \`n\` y después \`n\` eventos \`usuario resultado\`, donde \`resultado\` es \`OK\` o \`FALLO\`. Lleva un contador de fallos consecutivos por usuario.

- Si la cuenta ya está bloqueada: \`<usuario>: BLOQUEADA\` (sin importar el resultado).
- \`OK\`: el contador vuelve a 0 e imprime \`<usuario>: ACCESO\`.
- \`FALLO\`: suma 1 e imprime \`<usuario>: FALLO <k>/3\`. Si llega a 3, bloquea la cuenta e imprime además \`<usuario>: BLOQUEADA\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> fallos = new Dictionary<string, int>();
        HashSet<string> bloqueadas = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string usuario = p[0];
            string resultado = p[1];
            // TODO
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> fallos = new Dictionary<string, int>();
        HashSet<string> bloqueadas = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string usuario = p[0];
            string resultado = p[1];

            if (bloqueadas.Contains(usuario))
            {
                Console.WriteLine(usuario + ": BLOQUEADA");
                continue;
            }
            if (!fallos.ContainsKey(usuario)) fallos[usuario] = 0;

            if (resultado == "OK")
            {
                fallos[usuario] = 0;
                Console.WriteLine(usuario + ": ACCESO");
            }
            else
            {
                fallos[usuario]++;
                Console.WriteLine(usuario + ": FALLO " + fallos[usuario] + "/3");
                if (fallos[usuario] >= 3)
                {
                    bloqueadas.Add(usuario);
                    Console.WriteLine(usuario + ": BLOQUEADA");
                }
            }
        }
    }
}`,
        hints: [
          "¿Qué debe revisarse antes que el resultado del intento?",
          "Si la cuenta está en `bloqueadas`, imprime y `continue`.",
          "Inicializa el contador con 0 la primera vez que ves a un usuario.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "5\nana FALLO\nana FALLO\nana OK\nana FALLO\nluis OK\n",
            expectedStdout: "ana: FALLO 1/3\nana: FALLO 2/3\nana: ACCESO\nana: FALLO 1/3\nluis: ACCESO\n",
            visible: true,
            description: "El acceso correcto reinicia",
          },
          {
            stdin: "5\nbeto FALLO\nbeto FALLO\nbeto FALLO\nbeto OK\neva FALLO\n",
            expectedStdout:
              "beto: FALLO 1/3\nbeto: FALLO 2/3\nbeto: FALLO 3/3\nbeto: BLOQUEADA\nbeto: BLOQUEADA\neva: FALLO 1/3\n",
            visible: false,
            description: "Bloqueo y contraseña correcta rechazada",
          },
          {
            stdin: "4\nana FALLO\nluis FALLO\nana FALLO\nluis OK\n",
            expectedStdout: "ana: FALLO 1/3\nluis: FALLO 1/3\nana: FALLO 2/3\nluis: ACCESO\n",
            visible: false,
            description: "Contadores independientes por usuario",
          },
        ],
      },
    },
  ],
});
