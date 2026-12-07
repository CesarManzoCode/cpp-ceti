import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "tipos-de-controles",
  title: "Controles preventivos, detectivos y correctivos",
  description:
    "Clasifica controles por el momento en que actúan y detecta huecos de cobertura.",
  estimatedMinutes: 13,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Antes, durante y después

Un buen plan de seguridad combina tres tipos de control:

- **Preventivo:** evita que el incidente ocurra. *Ejemplo:* contraseña, cerradura del site, validación de entradas.
- **Detectivo:** avisa que algo está ocurriendo u ocurrió. *Ejemplo:* bitácora, alerta por intentos fallidos, cámara.
- **Correctivo:** reduce el daño y restaura. *Ejemplo:* respaldo, plan de recuperación, parche de emergencia.

Si sólo tienes preventivos, cuando uno falle **nadie se va a enterar** y no habrá cómo recuperarse.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> tipo = new Dictionary<string, string>();
        tipo["contrasena"] = "PREVENTIVO";
        tipo["bitacora"] = "DETECTIVO";
        tipo["respaldo"] = "CORRECTIVO";

        string[] orden = { "contrasena", "bitacora", "respaldo" };
        foreach (string control in orden)
        {
            Console.WriteLine(control + ": " + tipo[control]);
        }
    }
}`,
      explanation:
        "Un diccionario asocia cada control con su tipo. Se recorre un arreglo con orden fijo porque el orden de un `Dictionary` no está garantizado.",
      runnable: true,
      expectedOutput: `contrasena: PREVENTIVO
bitacora: DETECTIVO
respaldo: CORRECTIVO`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada control con su tipo.",
      pairs: [
        { left: "Cerradura del cuarto de servidores", right: "Preventivo" },
        { left: "Alerta por 10 inicios de sesión fallidos", right: "Detectivo" },
        { left: "Restaurar la base desde el respaldo nocturno", right: "Correctivo" },
      ],
      explanation: "Prevenir, detectar y corregir son momentos distintos del mismo incidente.",
    },
    {
      type: "quiz",
      question:
        "El plantel tiene firewall, contraseñas robustas y antivirus, pero no guarda bitácoras ni respaldos. ¿Qué le falta?",
      options: [
        "Nada: con buenos preventivos basta",
        "Controles detectivos y correctivos",
        "Más controles preventivos",
        "Sólo controles correctivos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Todo preventivo puede fallar; entonces necesitas enterarte y recuperarte.",
        "",
        "Ya hay varios preventivos; el hueco está en detectar y recuperar.",
        "También falta detectar: sin bitácora no sabrás cuándo restaurar.",
      ],
      explanation: "Los tres controles listados son preventivos. Bitácoras (detectivo) y respaldos (correctivo) cierran el hueco.",
    },
    {
      type: "fill_blank",
      prompt:
        "Los contadores se llaman `pre`, `det` y `cor`. Completa el contador del primer caso y el tipo del tercero.",
      template: `if (tipo == "PREVENTIVO") {{0}}++;
else if (tipo == "DETECTIVO") det++;
else if (tipo == "{{1}}") cor++;`,
      blanks: [{ answer: "pre" }, { answer: "CORRECTIVO" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Cobertura de controles

Lee un entero \`n\` y después \`n\` líneas \`nombre tipo\`, donde \`tipo\` es \`PREVENTIVO\`, \`DETECTIVO\` o \`CORRECTIVO\` (puede venir en minúsculas; normalízalo con \`ToUpperInvariant()\`).

**Salida:**

1. Una línea \`PREVENTIVO=<p> DETECTIVO=<d> CORRECTIVO=<c>\`.
2. Si los tres tipos tienen al menos un control: \`Cobertura completa\`. Si no: \`Falta: \` seguido de los tipos sin controles, en el orden PREVENTIVO, DETECTIVO, CORRECTIVO, separados por \`, \`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pre = 0, det = 0, cor = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string tipo = p[1].ToUpperInvariant();
            // TODO: cuenta por tipo
        }
        Console.WriteLine("PREVENTIVO=" + pre + " DETECTIVO=" + det + " CORRECTIVO=" + cor);
        // TODO: imprime "Cobertura completa" o "Falta: ..."
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int pre = 0, det = 0, cor = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string tipo = p[1].ToUpperInvariant();
            if (tipo == "PREVENTIVO") pre++;
            else if (tipo == "DETECTIVO") det++;
            else if (tipo == "CORRECTIVO") cor++;
        }
        Console.WriteLine("PREVENTIVO=" + pre + " DETECTIVO=" + det + " CORRECTIVO=" + cor);

        List<string> faltan = new List<string>();
        if (pre == 0) faltan.Add("PREVENTIVO");
        if (det == 0) faltan.Add("DETECTIVO");
        if (cor == 0) faltan.Add("CORRECTIVO");

        if (faltan.Count == 0)
            Console.WriteLine("Cobertura completa");
        else
            Console.WriteLine("Falta: " + string.Join(", ", faltan));
    }
}`,
        hints: [
          "¿Cómo guardarías los tipos que faltan para imprimirlos juntos?",
          "Una `List<string>` y `string.Join(\", \", lista)` arman la línea `Falta:`.",
          "Revisa los tres contadores en el orden que pide el enunciado.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\ncontrasena PREVENTIVO\nbitacora DETECTIVO\nrespaldo CORRECTIVO\nantivirus PREVENTIVO\n",
            expectedStdout: "PREVENTIVO=2 DETECTIVO=1 CORRECTIVO=1\nCobertura completa\n",
            visible: true,
            description: "Los tres tipos presentes",
          },
          {
            stdin: "2\nfirewall preventivo\ncifrado PREVENTIVO\n",
            expectedStdout: "PREVENTIVO=2 DETECTIVO=0 CORRECTIVO=0\nFalta: DETECTIVO, CORRECTIVO\n",
            visible: false,
            description: "Sólo preventivos, uno en minúsculas",
          },
          {
            stdin: "1\nalarma DETECTIVO\n",
            expectedStdout: "PREVENTIVO=0 DETECTIVO=1 CORRECTIVO=0\nFalta: PREVENTIVO, CORRECTIVO\n",
            visible: false,
            description: "Sólo detectivo",
          },
          {
            stdin: "0\n",
            expectedStdout:
              "PREVENTIVO=0 DETECTIVO=0 CORRECTIVO=0\nFalta: PREVENTIVO, DETECTIVO, CORRECTIVO\n",
            visible: false,
            description: "Sin controles",
          },
        ],
      },
    },
  ],
});
