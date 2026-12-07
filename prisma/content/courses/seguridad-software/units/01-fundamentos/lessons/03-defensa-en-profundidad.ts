import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "defensa-en-profundidad",
  title: "Defensa en profundidad",
  description:
    "Encadena capas independientes para que la falla de una no exponga todo el sistema.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Ninguna capa es perfecta

**Defensa en profundidad** = varias capas independientes, para que la falla de una no deje todo expuesto.

Para capturar calificaciones en línea:

1. **Red:** sólo se acepta tráfico de la red del plantel.
2. **Sesión:** el usuario inició sesión.
3. **Rol:** el usuario tiene permiso para esa acción.
4. **Bitácora:** queda registro de quién hizo qué.

Si alguien roba una sesión, todavía lo detiene el rol; si el rol está mal configurado, la bitácora lo deja en evidencia.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Evaluar(bool redOk, bool sesionOk, bool rolOk)
    {
        if (!redOk) return "BLOQUEADO EN RED";
        if (!sesionOk) return "BLOQUEADO EN SESION";
        if (!rolOk) return "BLOQUEADO EN ROL";
        return "PERMITIDO";
    }

    static void Main()
    {
        Console.WriteLine(Evaluar(true, true, true));
        Console.WriteLine(Evaluar(true, false, true));
        Console.WriteLine(Evaluar(false, true, true));
    }
}`,
      explanation:
        "Cada capa se revisa por separado y la primera que falla detiene la petición. Sólo cuando todas pasan se permite la acción.",
      runnable: true,
      expectedOutput: `PERMITIDO
BLOQUEADO EN SESION
BLOQUEADO EN RED`,
    },
    {
      type: "code_completion",
      prompt:
        "Ordena la función para que revise las capas de afuera hacia adentro (red, sesión, rol) y permita sólo al final.",
      lines: [
        "static string Evaluar(bool redOk, bool sesionOk, bool rolOk)",
        "{",
        "    if (!redOk) return \"BLOQUEADO EN RED\";",
        "    if (!sesionOk) return \"BLOQUEADO EN SESION\";",
        "    if (!rolOk) return \"BLOQUEADO EN ROL\";",
        "    return \"PERMITIDO\";",
        "}",
      ],
      explanation:
        "El `return \"PERMITIDO\"` va al final: si lo pones antes, las capas siguientes nunca se evalúan.",
    },
    {
      type: "quiz",
      question:
        "Un atacante obtiene la cookie de sesión válida de un alumno. ¿Qué capa todavía le impide capturar calificaciones?",
      options: [
        "La red",
        "El rol: un alumno no tiene permiso de captura",
        "Ninguna: con la sesión ya puede todo",
        "La bitácora lo impide",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Si el atacante está dentro de la red del plantel, esa capa ya no lo detiene.",
        "",
        "Justo para esto existen varias capas: la sesión es sólo una.",
        "La bitácora registra y ayuda a detectar, pero no bloquea.",
      ],
      explanation:
        "La sesión robada pasa la capa de sesión, pero sigue siendo la sesión de un alumno: el rol lo frena.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa los nombres de las capas y el segundo rol permitido. Sólo pueden capturar los roles `admin` y `docente`.",
      template: `if (!ip.StartsWith("192.168.", StringComparison.Ordinal)) return "BLOQUEADO EN {{0}}";
if (sesion != "SI") return "BLOQUEADO EN {{1}}";
if (rol != "admin" && rol != "{{2}}") return "BLOQUEADO EN ROL";
return "PERMITIDO";`,
      blanks: [{ answer: "RED" }, { answer: "SESION" }, { answer: "docente" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tres capas antes de capturar

Lee un entero \`n\` y después \`n\` peticiones con el formato \`ip sesion rol\`. Evalúa las capas **en este orden** y reporta la primera que falla:

1. **Red:** la IP debe empezar con \`192.168.\` → si no, \`BLOQUEADO EN RED\`.
2. **Sesión:** \`sesion\` debe ser \`SI\` → si no, \`BLOQUEADO EN SESION\`.
3. **Rol:** el rol debe ser \`admin\` o \`docente\` → si no, \`BLOQUEADO EN ROL\`.

Si pasa las tres, imprime \`PERMITIDO\`. Al final imprime \`Permitidas: <k> de <n>\`.`,
        starterCode: `using System;

class Program
{
    static string Evaluar(string ip, string sesion, string rol)
    {
        // TODO: revisa red, sesion y rol en ese orden
        return "PERMITIDO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int permitidas = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string r = Evaluar(p[0], p[1], p[2]);
            Console.WriteLine(r);
            // TODO: cuenta las permitidas
        }
        Console.WriteLine("Permitidas: " + permitidas + " de " + n);
    }
}`,
        solutionCode: `using System;

class Program
{
    static string Evaluar(string ip, string sesion, string rol)
    {
        if (!ip.StartsWith("192.168.", StringComparison.Ordinal)) return "BLOQUEADO EN RED";
        if (sesion != "SI") return "BLOQUEADO EN SESION";
        if (rol != "admin" && rol != "docente") return "BLOQUEADO EN ROL";
        return "PERMITIDO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int permitidas = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string r = Evaluar(p[0], p[1], p[2]);
            Console.WriteLine(r);
            if (r == "PERMITIDO") permitidas++;
        }
        Console.WriteLine("Permitidas: " + permitidas + " de " + n);
    }
}`,
        hints: [
          "¿Qué método de `string` te dice si un texto comienza con otro?",
          "Usa `StartsWith(\"192.168.\", StringComparison.Ordinal)` para comparar carácter por carácter.",
          "Cada capa es un `if` con `return`: el primero que falla termina la función.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\n192.168.1.10 SI docente\n10.0.0.5 SI admin\n192.168.1.20 NO admin\n",
            expectedStdout:
              "PERMITIDO\nBLOQUEADO EN RED\nBLOQUEADO EN SESION\nPermitidas: 1 de 3\n",
            visible: true,
            description: "Una petición por capa",
          },
          {
            stdin: "2\n192.168.0.7 SI alumno\n192.168.0.8 SI admin\n",
            expectedStdout: "BLOQUEADO EN ROL\nPERMITIDO\nPermitidas: 1 de 2\n",
            visible: false,
            description: "Falla en la capa de rol",
          },
          {
            stdin: "1\n8.8.8.8 NO alumno\n",
            expectedStdout: "BLOQUEADO EN RED\nPermitidas: 0 de 1\n",
            visible: false,
            description: "Falla todo: se reporta la primera capa",
          },
        ],
      },
    },
  ],
});
