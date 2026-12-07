import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "errores-sin-filtrar",
  title: "Mensajes de error que no filtran detalles",
  description:
    "Responde al usuario con mensajes genéricos y guarda el detalle sólo en la bitácora interna.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Dos audiencias, dos mensajes

Un error tiene dos lectores:

- **El usuario** necesita saber que algo falló y qué hacer. Nada más.
- **El equipo** necesita el detalle técnico para corregirlo.

Mostrar al usuario el *stack trace*, la consulta SQL o la versión del servidor le regala información al atacante.

Caso clásico: el inicio de sesión. Si respondes "usuario no existe" y "contraseña incorrecta" por separado, cualquiera puede **enumerar** qué cuentas existen. Responde siempre lo mismo ("Usuario o clave incorrectos") y deja la razón real en la bitácora.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        try
        {
            int[] calificaciones = { 90, 85 };
            Console.WriteLine(calificaciones[5]);
        }
        catch (Exception ex)
        {
            // Al usuario: mensaje generico con folio. A la bitacora: el detalle.
            Console.WriteLine("USUARIO: No pudimos completar la solicitud. Folio E-1001");
            Console.WriteLine("LOG: E-1001 " + ex.GetType().Name);
        }
    }
}`,
      explanation:
        "El folio une ambos mensajes: si el usuario reporta `E-1001`, el equipo encuentra el detalle en la bitácora sin que el usuario haya visto nada técnico.",
      runnable: true,
      expectedOutput: `USUARIO: No pudimos completar la solicitud. Folio E-1001
LOG: E-1001 IndexOutOfRangeException`,
    },
    {
      type: "matching",
      prompt: "¿Dónde va cada dato?",
      pairs: [
        { left: "\"Usuario o clave incorrectos\"", right: "Respuesta al usuario" },
        { left: "Nombre de la excepción y línea", right: "Bitácora interna" },
        { left: "Folio del error", right: "En ambos lugares" },
        { left: "La contraseña que se intentó", right: "En ninguno" },
      ],
      explanation: "La contraseña nunca se registra, ni siquiera la incorrecta: suele ser una variante de la real.",
    },
    {
      type: "quiz",
      question: "¿Qué problema tiene responder \"El usuario pepe no existe\"?",
      options: [
        "Ninguno, es más amigable",
        "Permite enumerar cuentas: el atacante sabe cuáles existen y concentra sus intentos",
        "Es muy largo",
        "Rompe la base de datos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La amabilidad no debe costar información útil para un atacante.",
        "",
        "La longitud no es el problema.",
        "No afecta la base; afecta lo que revelas.",
      ],
      explanation: "Una respuesta idéntica para ambos fallos no le da pistas a nadie.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: se atrapa cualquier excepción y a la bitácora va sólo el nombre de su tipo.",
      template: `catch ({{0}} ex)
{
    Console.WriteLine("LOG: E-1001 " + ex.GetType().{{1}});
}`,
      blanks: [{ answer: "Exception" }, { answer: "Name" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Inicio de sesión sin enumeración

Lee \`n\` y después \`n\` usuarios \`usuario clave\` (en este reto las claves vienen en claro para simplificar). Luego \`m\` y \`m\` intentos \`usuario clave\`.

Por cada intento imprime **dos** líneas:

| Caso | Línea al usuario | Línea a la bitácora |
| --- | --- | --- |
| Correcto | \`USUARIO: Bienvenido, <usuario>\` | \`LOG: acceso usuario=<usuario>\` |
| Clave incorrecta | \`USUARIO: Usuario o clave incorrectos\` | \`LOG: clave_incorrecta usuario=<usuario>\` |
| Usuario inexistente | \`USUARIO: Usuario o clave incorrectos\` | \`LOG: usuario_inexistente usuario=<usuario>\` |

La clave **nunca** aparece en la salida. Los usuarios distinguen mayúsculas.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> claves = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            claves[p[0]] = p[1];
        }
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: mensaje al usuario y linea de bitacora
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> claves = new Dictionary<string, string>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            claves[p[0]] = p[1];
        }
        int m = int.Parse(Console.ReadLine());
        for (int k = 0; k < m; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string usuario = p[0];
            string clave = p[1];

            if (!claves.ContainsKey(usuario))
            {
                Console.WriteLine("USUARIO: Usuario o clave incorrectos");
                Console.WriteLine("LOG: usuario_inexistente usuario=" + usuario);
            }
            else if (claves[usuario] != clave)
            {
                Console.WriteLine("USUARIO: Usuario o clave incorrectos");
                Console.WriteLine("LOG: clave_incorrecta usuario=" + usuario);
            }
            else
            {
                Console.WriteLine("USUARIO: Bienvenido, " + usuario);
                Console.WriteLine("LOG: acceso usuario=" + usuario);
            }
        }
    }
}`,
        hints: [
          "¿Qué tienen en común las dos respuestas de error que ve el usuario?",
          "Son idénticas: la diferencia sólo existe en la línea `LOG:`.",
          "Revisa primero si el usuario existe antes de leer `claves[usuario]`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "2\nana gato123\nluis perro456\n3\nana gato123\nana gato\npepe gato123\n",
            expectedStdout:
              "USUARIO: Bienvenido, ana\nLOG: acceso usuario=ana\nUSUARIO: Usuario o clave incorrectos\nLOG: clave_incorrecta usuario=ana\nUSUARIO: Usuario o clave incorrectos\nLOG: usuario_inexistente usuario=pepe\n",
            visible: true,
            description: "Acceso, clave incorrecta y usuario inexistente",
          },
          {
            stdin: "1\nx y\n1\nx z\n",
            expectedStdout: "USUARIO: Usuario o clave incorrectos\nLOG: clave_incorrecta usuario=x\n",
            visible: false,
            description: "Sólo clave incorrecta",
          },
          {
            stdin: "1\nx y\n2\nX y\nx y\n",
            expectedStdout:
              "USUARIO: Usuario o clave incorrectos\nLOG: usuario_inexistente usuario=X\nUSUARIO: Bienvenido, x\nLOG: acceso usuario=x\n",
            visible: false,
            description: "Mayúsculas en el usuario",
          },
        ],
      },
    },
  ],
});
