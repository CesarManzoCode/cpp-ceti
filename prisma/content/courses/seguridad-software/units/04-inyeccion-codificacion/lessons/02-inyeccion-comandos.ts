import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "inyeccion-comandos",
  title: "Inyección de comandos",
  description:
    "Valida con lista blanca cualquier dato que vaya a terminar en un comando del sistema.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El shell también interpreta

Un respaldo que arma el comando así:

\`\`\`csharp
string comando = "tar -czf respaldo.tgz " + archivo;
\`\`\`

Si \`archivo\` es \`notas.txt; rm -rf /\`, el shell ve **dos** comandos: \`;\` separa instrucciones, igual que \`&&\`, \`|\` o \`$(...)\`.

Defensas, de mejor a peor:

1. **No uses un comando externo**: usa una biblioteca (por ejemplo, \`System.IO.Compression\`).
2. Si no hay otra opción, **no pases por el shell** y entrega cada argumento por separado.
3. **Valida con lista blanca** el argumento: caracteres permitidos, longitud, que no empiece con \`-\` (sería una opción) y que no contenga \`..\`.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string archivo = "notas.txt; rm -rf /";
        string comando = "tar -czf respaldo.tgz " + archivo;
        Console.WriteLine("Texto que recibe el shell: " + comando);
        Console.WriteLine("Comandos: " + comando.Split(';').Length);
    }
}`,
      explanation:
        "El programa no ejecuta nada: sólo muestra que, al concatenar, el punto y coma parte la línea en dos instrucciones.",
      runnable: true,
      expectedOutput: `Texto que recibe el shell: tar -czf respaldo.tgz notas.txt; rm -rf /
Comandos: 2`,
    },
    {
      type: "quiz",
      question: "¿Por qué hay que rechazar un nombre de archivo que empieza con `-`?",
      options: [
        "Porque los guiones no se permiten en Linux",
        "Porque el programa lo interpretaría como una opción, no como un archivo",
        "Porque ocupa más espacio",
        "No hace falta rechazarlo",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Linux permite guiones en nombres de archivo.",
        "",
        "El tamaño no es el problema.",
        "Un argumento como `--checkpoint-action=...` cambia lo que hace el programa.",
      ],
      explanation: "Aunque no haya shell de por medio, un argumento que parece opción altera el comportamiento.",
    },
    {
      type: "fill_blank",
      prompt: "Completa las dos guardas: rechaza lo que empieza con guion y lo que contiene `..`.",
      template: `if (nombre[0] == '{{0}}') return "BLOQUEADO: parece opcion";
if (nombre.Contains("{{1}}")) return "BLOQUEADO: ruta no permitida";`,
      blanks: [{ answer: "-" }, { answer: ".." }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Argumento seguro para el respaldo

Lee \`n\` y después \`n\` nombres de archivo (pueden venir vacíos). Revisa **en este orden**:

1. Longitud 0 o mayor que 40 → \`BLOQUEADO: longitud\`
2. Empieza con \`-\` → \`BLOQUEADO: parece opcion\`
3. Contiene \`..\` → \`BLOQUEADO: ruta no permitida\`
4. Algún carácter fuera de \`A\`–\`Z\`, \`a\`–\`z\`, \`0\`–\`9\`, \`.\`, \`_\`, \`-\` → \`BLOQUEADO: caracter no permitido\`

Si pasa todo: \`SEGURO: tar -czf respaldo.tgz <nombre>\`.

El programa **no ejecuta** el comando: sólo decide si el argumento es aceptable.`,
        starterCode: `using System;

class Program
{
    static bool CaracterPermitido(char c)
    {
        // TODO: lista blanca
        return false;
    }

    static string Revisar(string nombre)
    {
        // TODO: cuatro guardas en orden
        return "SEGURO: tar -czf respaldo.tgz " + nombre;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string nombre = Console.ReadLine() ?? "";
            Console.WriteLine(Revisar(nombre));
        }
    }
}`,
        solutionCode: `using System;

class Program
{
    static bool CaracterPermitido(char c)
    {
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')
            || c == '.' || c == '_' || c == '-';
    }

    static string Revisar(string nombre)
    {
        if (nombre.Length == 0 || nombre.Length > 40) return "BLOQUEADO: longitud";
        if (nombre[0] == '-') return "BLOQUEADO: parece opcion";
        if (nombre.Contains("..")) return "BLOQUEADO: ruta no permitida";
        foreach (char c in nombre)
        {
            if (!CaracterPermitido(c)) return "BLOQUEADO: caracter no permitido";
        }
        return "SEGURO: tar -czf respaldo.tgz " + nombre;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string nombre = Console.ReadLine() ?? "";
            Console.WriteLine(Revisar(nombre));
        }
    }
}`,
        hints: [
          "¿Por qué la guarda de longitud debe ir antes de revisar `nombre[0]`?",
          "Con un texto vacío, `nombre[0]` lanzaría una excepción: la longitud lo protege.",
          "La lista blanca incluye el guion en medio del nombre; sólo se prohíbe al inicio.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "3\nreporte.txt\nnotas.txt; rm -rf /\n-rf\n",
            expectedStdout:
              "SEGURO: tar -czf respaldo.tgz reporte.txt\nBLOQUEADO: caracter no permitido\nBLOQUEADO: parece opcion\n",
            visible: true,
            description: "Seguro, separador de comandos y opción",
          },
          {
            stdin: "3\n../../etc/passwd\nfoto_2024-01.png\n$(whoami)\n",
            expectedStdout:
              "BLOQUEADO: ruta no permitida\nSEGURO: tar -czf respaldo.tgz foto_2024-01.png\nBLOQUEADO: caracter no permitido\n",
            visible: false,
            description: "Ruta, guion intermedio y sustitución de comando",
          },
          {
            stdin: "2\n\nabcdefghijabcdefghijabcdefghijabcdefghijk\n",
            expectedStdout: "BLOQUEADO: longitud\nBLOQUEADO: longitud\n",
            visible: false,
            description: "Vacío y 41 caracteres",
          },
        ],
      },
    },
  ],
});
