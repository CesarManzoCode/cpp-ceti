import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "superficie-ataque",
  title: "Superficie de ataque",
  description:
    "Cuenta los puntos de entrada de un sistema y reduce los que no necesitas.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cada puerta es una oportunidad

La **superficie de ataque** es el conjunto de lugares por donde un atacante puede interactuar con tu sistema: formularios, APIs, puertos abiertos, archivos que se suben, cuentas por defecto, paneles de administración.

Reglas prácticas:

- **Lo que no se usa, se apaga.** Un servicio FTP olvidado es una puerta sin vigilancia.
- **Lo público pesa más** que lo interno.
- **Lo público sin autenticación pesa todavía más.**

Reducir la superficie no arregla vulnerabilidades, pero deja menos lugares donde puedan existir.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] nombres = { "login", "api_reportes", "panel_admin", "ftp_viejo" };
        bool[] publico = { true, false, true, true };
        bool[] enUso = { true, true, true, false };

        int expuestos = 0;
        for (int i = 0; i < nombres.Length; i++)
        {
            if (!enUso[i])
            {
                Console.WriteLine("Desactivar: " + nombres[i]);
                continue;
            }
            if (publico[i]) expuestos++;
        }
        Console.WriteLine("Puntos publicos activos: " + expuestos);
    }
}`,
      explanation:
        "El servicio que nadie usa se marca para apagarse y no cuenta. De lo que sí se usa, se cuentan los puntos públicos: `login` y `panel_admin`.",
      runnable: true,
      expectedOutput: `Desactivar: ftp_viejo
Puntos publicos activos: 2`,
    },
    {
      type: "quiz",
      question: "¿Cuál acción reduce la superficie de ataque?",
      options: [
        "Agregar un antivirus al servidor",
        "Apagar el servicio FTP que nadie usa desde hace un año",
        "Cambiar el color del formulario de inicio de sesión",
        "Duplicar el servidor web",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Es un control útil, pero no quita puntos de entrada.",
        "",
        "La apariencia no cambia por dónde se puede entrar.",
        "Duplicar mejora disponibilidad, pero agrega otra cosa que proteger.",
      ],
      explanation: "Quitar un punto de entrada que no aporta nada es la reducción más directa.",
    },
    {
      type: "fill_blank",
      prompt:
        "Regla de puntaje: cada punto activo vale 1; si es público suma 2 más; si además **no** requiere autenticación suma 3 más. Completa el valor y la variable.",
      template: `int puntos = 1;
if (publico) puntos += {{0}};
if (publico && !{{1}}) puntos += 3;`,
      blanks: [{ answer: "2" }, { answer: "autenticado" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Puntaje de superficie

Lee \`n\` y después \`n\` líneas \`nombre publico autenticado enUso\` (las tres banderas valen \`SI\` o \`NO\`).

- Si el punto **no** está en uso, imprime \`DESACTIVAR: nombre\` y no lo cuentes.
- Si está en uso, su puntaje es 1, más 2 si es público, más 3 si es público **y** no está autenticado.

Al final imprime \`Puntaje de superficie: <total>\`.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int total = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string nombre = p[0];
            // TODO: lee las tres banderas, descarta lo que no se usa y suma el puntaje
        }
        Console.WriteLine("Puntaje de superficie: " + total);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int total = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string nombre = p[0];
            bool publico = p[1] == "SI";
            bool autenticado = p[2] == "SI";
            bool enUso = p[3] == "SI";

            if (!enUso)
            {
                Console.WriteLine("DESACTIVAR: " + nombre);
                continue;
            }

            int puntos = 1;
            if (publico) puntos += 2;
            if (publico && !autenticado) puntos += 3;
            total += puntos;
        }
        Console.WriteLine("Puntaje de superficie: " + total);
    }
}`,
        hints: [
          "¿Qué instrucción salta al siguiente punto de entrada sin sumar nada?",
          "`continue` después de imprimir `DESACTIVAR`.",
          "Un punto público y sin autenticación vale 1 + 2 + 3 = 6.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          {
            stdin: "4\nlogin SI NO SI\nadmin SI SI SI\nftp_viejo SI NO NO\nreportes NO SI SI\n",
            expectedStdout: "DESACTIVAR: ftp_viejo\nPuntaje de superficie: 10\n",
            visible: true,
            description: "6 + 3 + 1, y uno desactivado",
          },
          {
            stdin: "2\napi NO NO SI\nbackup NO SI NO\n",
            expectedStdout: "DESACTIVAR: backup\nPuntaje de superficie: 1\n",
            visible: false,
            description: "Interno sin autenticación no suma extra",
          },
          {
            stdin: "1\nformulario SI NO SI\n",
            expectedStdout: "Puntaje de superficie: 6\n",
            visible: false,
            description: "Público y sin autenticación",
          },
        ],
      },
    },
  ],
});
