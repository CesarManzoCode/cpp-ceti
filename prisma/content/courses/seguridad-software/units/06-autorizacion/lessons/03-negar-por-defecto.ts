import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "negar-por-defecto",
  title: "Negar por defecto",
  description:
    "Evalúa reglas de acceso donde lo que no está permitido explícitamente queda prohibido.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Si nadie dijo que sí, es no

Un sistema de reglas debe **negar por defecto**: si ninguna regla permite la acción, se rechaza. Lo contrario ("permitir salvo que algo lo prohíba") falla abierto cada vez que olvidas una regla.

Orden de evaluación habitual:

1. Si alguna regla **DENEGAR** aplica → denegado (la negación explícita gana).
2. Si alguna regla **PERMITIR** aplica → permitido.
3. Si ninguna aplica → **denegado por defecto**.

Un rol \`*\` en una regla significa "cualquier rol".`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static string Decidir(bool hayDenegacion, bool hayPermiso)
    {
        if (hayDenegacion) return "DENEGADO (regla explicita)";
        if (hayPermiso) return "PERMITIDO";
        return "DENEGADO (por defecto)";
    }

    static void Main()
    {
        Console.WriteLine(Decidir(false, true));
        Console.WriteLine(Decidir(true, true));
        Console.WriteLine(Decidir(false, false));
    }
}`,
      explanation:
        "La última línea de `Decidir` es la clave: si el código llega hasta ahí sin encontrar un permiso, la respuesta es no.",
      runnable: true,
      expectedOutput: `PERMITIDO
DENEGADO (regla explicita)
DENEGADO (por defecto)`,
    },
    {
      type: "code_completion",
      prompt: "Ordena la función para que la negación explícita gane y lo demás se niegue por defecto.",
      lines: [
        "static string Decidir(bool hayDenegacion, bool hayPermiso)",
        "{",
        "    if (hayDenegacion) return \"DENEGADO (regla explicita)\";",
        "    if (hayPermiso) return \"PERMITIDO\";",
        "    return \"DENEGADO (por defecto)\";",
        "}",
      ],
    },
    {
      type: "quiz",
      question:
        "Se agrega un recurso nuevo, `nominas`, y nadie escribe reglas para él. Con negar por defecto, ¿quién puede verlo?",
      options: [
        "Todos, hasta que alguien lo prohíba",
        "Nadie, hasta que alguien escriba una regla que lo permita",
        "Sólo los alumnos",
        "Depende del orden en que se creó",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso sería permitir por defecto: falla abierto.",
        "",
        "No hay ninguna regla que mencione a los alumnos.",
        "El orden de creación no participa en la decisión.",
      ],
      explanation: "Un olvido en un sistema que niega por defecto causa una queja; en uno que permite, causa una fuga.",
    },
    {
      type: "fill_blank",
      prompt: "Completa: una regla aplica si su rol es comodín o coincide, y además el recurso coincide.",
      template: `public bool Aplica(string rol, string recurso)
{
    return (Rol == "{{0}}" || Rol == rol) {{1}} Recurso == recurso;
}`,
      blanks: [{ answer: "*" }, { answer: "&&" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Motor de reglas

Lee \`r\` y después \`r\` reglas \`TIPO rol recurso\`, donde \`TIPO\` es \`PERMITIR\` o \`DENEGAR\` y \`rol\` puede ser \`*\` (cualquiera). Luego lee \`q\` y \`q\` consultas \`rol recurso\`.

Para cada consulta revisa **todas** las reglas que aplican:

- Si alguna es \`DENEGAR\` → \`DENEGADO (regla explicita)\`
- Si no, y alguna es \`PERMITIR\` → \`PERMITIDO\`
- Si ninguna aplica → \`DENEGADO (por defecto)\``,
        starterCode: `using System;
using System.Collections.Generic;

class Regla
{
    public string Tipo;
    public string Rol;
    public string Recurso;

    public bool Aplica(string rol, string recurso)
    {
        // TODO
        return false;
    }
}

class Program
{
    static void Main()
    {
        int r = int.Parse(Console.ReadLine());
        List<Regla> reglas = new List<Regla>();
        for (int k = 0; k < r; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: crea la regla
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: decide
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Regla
{
    public string Tipo;
    public string Rol;
    public string Recurso;

    public bool Aplica(string rol, string recurso)
    {
        return (Rol == "*" || Rol == rol) && Recurso == recurso;
    }
}

class Program
{
    static void Main()
    {
        int r = int.Parse(Console.ReadLine());
        List<Regla> reglas = new List<Regla>();
        for (int k = 0; k < r; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Regla nueva = new Regla();
            nueva.Tipo = p[0];
            nueva.Rol = p[1];
            nueva.Recurso = p[2];
            reglas.Add(nueva);
        }

        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            bool denegado = false;
            bool permitido = false;
            foreach (Regla regla in reglas)
            {
                if (!regla.Aplica(p[0], p[1])) continue;
                if (regla.Tipo == "DENEGAR") denegado = true;
                else if (regla.Tipo == "PERMITIR") permitido = true;
            }

            if (denegado) Console.WriteLine("DENEGADO (regla explicita)");
            else if (permitido) Console.WriteLine("PERMITIDO");
            else Console.WriteLine("DENEGADO (por defecto)");
        }
    }
}`,
        hints: [
          "¿Puedes decidir con la primera regla que aplica, o necesitas revisarlas todas?",
          "Todas: una regla DENEGAR al final de la lista debe ganarle a un PERMITIR del principio.",
          "Dos banderas (`denegado`, `permitido`) y la decisión después del ciclo.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "2\nPERMITIR docente actas\nDENEGAR * nominas\n3\ndocente actas\ndocente nominas\nalumno actas\n",
            expectedStdout: "PERMITIDO\nDENEGADO (regla explicita)\nDENEGADO (por defecto)\n",
            visible: true,
            description: "Los tres resultados posibles",
          },
          {
            stdin: "2\nPERMITIR * avisos\nDENEGAR alumno avisos\n2\nalumno avisos\ndocente avisos\n",
            expectedStdout: "DENEGADO (regla explicita)\nPERMITIDO\n",
            visible: false,
            description: "La negación posterior gana al comodín",
          },
          {
            stdin: "0\n1\nadmin todo\n",
            expectedStdout: "DENEGADO (por defecto)\n",
            visible: false,
            description: "Sin reglas",
          },
        ],
      },
    },
  ],
});
