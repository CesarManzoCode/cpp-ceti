import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "expiracion-invalidacion",
  title: "Expiración e invalidación de sesiones",
  description:
    "Haz que las sesiones caduquen por inactividad y por tiempo total, y que cerrar sesión las borre en el servidor.",
  estimatedMinutes: 17,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Toda sesión debe morir

Un token robado sirve mientras la sesión exista. Por eso:

- **Expiración por inactividad:** si no se usa en X minutos (aquí, 15), caduca. Protege la computadora que alguien dejó abierta en el laboratorio.
- **Expiración absoluta:** aunque se use sin parar, caduca a las Y horas o minutos desde el inicio (aquí, 60).
- **Cerrar sesión** borra la sesión **en el servidor**. Borrar sólo la cookie del navegador no basta: quien copió el token sigue entrando.
- Al iniciar sesión se genera un token **nuevo** (evita la fijación de sesión).`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Estado(int inicio, int ultimoUso, int ahora)
    {
        if (ahora - inicio > 60) return "EXPIRADA (absoluta)";
        if (ahora - ultimoUso > 15) return "EXPIRADA (inactividad)";
        return "VALIDA";
    }

    static void Main()
    {
        Console.WriteLine(Estado(0, 50, 55));
        Console.WriteLine(Estado(0, 10, 30));
        Console.WriteLine(Estado(0, 59, 61));
    }
}`,
      explanation:
        "Dos relojes distintos: desde el inicio de la sesión (absoluta) y desde el último uso (inactividad). Basta que uno se venza.",
      runnable: true,
      expectedOutput: `VALIDA
EXPIRADA (inactividad)
EXPIRADA (absoluta)`,
    },
    {
      type: "quiz",
      question: "Al presionar \"Cerrar sesión\", ¿qué es indispensable?",
      options: [
        "Borrar la cookie del navegador",
        "Eliminar la sesión en el servidor para que el token deje de funcionar",
        "Mostrar un mensaje de despedida",
        "Redirigir a la página de inicio",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Ayuda, pero si alguien copió el token, sigue siendo válido en el servidor.",
        "",
        "Es buena experiencia, pero no protege nada.",
        "No invalida el token.",
      ],
      explanation: "El servidor es quien decide si un token vale; ahí es donde se invalida.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: al cerrar sesión se elimina el token del diccionario de sesiones, y si se eliminó se confirma.",
      template: `if (sesiones.{{0}}(token))
{
    Console.WriteLine("SESION {{1}}");
}`,
      blanks: [{ answer: "Remove" }, { answer: "CERRADA" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Almacén de sesiones

Lee \`n\` y después \`n\` comandos (los minutos no decrecen):

- \`LOGIN usuario token minuto\` → crea la sesión (inicio y último uso = minuto) e imprime \`SESION CREADA: <usuario>\`.
- \`USAR token minuto\` →
  - si no existe: \`<token>: INVALIDA\`;
  - si \`minuto - inicio > 60\` o \`minuto - ultimoUso > 15\`: elimínala e imprime \`<token>: EXPIRADA\`;
  - si no: actualiza el último uso e imprime \`<token>: VALIDA (<usuario>)\`.
- \`LOGOUT token minuto\` → si existía, elimínala e imprime \`SESION CERRADA\`; si no, \`<token>: INVALIDA\`.`,
        starterCode: `using System;
using System.Collections.Generic;

class Sesion
{
    public string Usuario;
    public int Inicio;
    public int UltimoUso;
}

class Program
{
    static void Main()
    {
        Dictionary<string, Sesion> sesiones = new Dictionary<string, Sesion>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string comando = p[0];
            // TODO: LOGIN, USAR y LOGOUT
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Sesion
{
    public string Usuario;
    public int Inicio;
    public int UltimoUso;
}

class Program
{
    static void Main()
    {
        Dictionary<string, Sesion> sesiones = new Dictionary<string, Sesion>();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string comando = p[0];

            if (comando == "LOGIN")
            {
                Sesion nueva = new Sesion();
                nueva.Usuario = p[1];
                nueva.Inicio = int.Parse(p[3]);
                nueva.UltimoUso = nueva.Inicio;
                sesiones[p[2]] = nueva;
                Console.WriteLine("SESION CREADA: " + p[1]);
            }
            else if (comando == "USAR")
            {
                string token = p[1];
                int ahora = int.Parse(p[2]);
                Sesion s;
                if (!sesiones.TryGetValue(token, out s))
                {
                    Console.WriteLine(token + ": INVALIDA");
                }
                else if (ahora - s.Inicio > 60 || ahora - s.UltimoUso > 15)
                {
                    sesiones.Remove(token);
                    Console.WriteLine(token + ": EXPIRADA");
                }
                else
                {
                    s.UltimoUso = ahora;
                    Console.WriteLine(token + ": VALIDA (" + s.Usuario + ")");
                }
            }
            else if (comando == "LOGOUT")
            {
                string token = p[1];
                if (sesiones.Remove(token)) Console.WriteLine("SESION CERRADA");
                else Console.WriteLine(token + ": INVALIDA");
            }
        }
    }
}`,
        hints: [
          "¿Qué método de `Dictionary` te da la sesión y te dice si existe en una sola llamada?",
          "`TryGetValue(token, out s)`.",
          "`Remove` regresa `true` si la clave existía: úsalo directamente en el `if` de LOGOUT.",
        ],
        difficulty: "hard",
        xpReward: 32,
        testCases: [
          {
            stdin: "5\nLOGIN ana t1 0\nUSAR t1 10\nUSAR t1 30\nUSAR t1 31\nUSAR t9 31\n",
            expectedStdout:
              "SESION CREADA: ana\nt1: VALIDA (ana)\nt1: EXPIRADA\nt1: INVALIDA\nt9: INVALIDA\n",
            visible: true,
            description: "Inactividad y token inexistente",
          },
          {
            stdin: "6\nLOGIN luis a 0\nUSAR a 15\nUSAR a 30\nUSAR a 45\nUSAR a 60\nUSAR a 61\n",
            expectedStdout:
              "SESION CREADA: luis\na: VALIDA (luis)\na: VALIDA (luis)\na: VALIDA (luis)\na: VALIDA (luis)\na: EXPIRADA\n",
            visible: false,
            description: "Fronteras de 15 y 60 minutos",
          },
          {
            stdin: "4\nLOGIN eva z 5\nLOGOUT z 6\nUSAR z 7\nLOGOUT z 8\n",
            expectedStdout: "SESION CREADA: eva\nSESION CERRADA\nz: INVALIDA\nz: INVALIDA\n",
            visible: false,
            description: "Cerrar sesión invalida el token",
          },
        ],
      },
    },
  ],
});
