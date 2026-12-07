import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "idor",
  title: "IDOR: verificar al dueño del recurso",
  description:
    "Comprueba en el servidor que el recurso pedido pertenezca a quien lo pide, aunque el identificador venga en la URL.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cambiar un número en la URL

Ana entra a \`/boletas/1043\` y ve su boleta. Cambia la URL a \`/boletas/1044\` y… ve la de Luis. Eso es **IDOR** (*Insecure Direct Object Reference*): el servidor confió en el identificador y no preguntó **de quién** es el recurso.

La defensa no es esconder los números ni hacerlos difíciles de adivinar: es **verificar en cada petición** que el usuario de la sesión sea el dueño (o tenga un rol que le permita verlo).

Detalle útil: responder igual "no existe" y "no es tuyo" evita que alguien descubra qué identificadores existen.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<int, string> duenoBoleta = new Dictionary<int, string>();
        duenoBoleta[1043] = "ana";
        duenoBoleta[1044] = "luis";

        string usuarioSesion = "ana";
        int[] pedidas = { 1043, 1044 };
        foreach (int id in pedidas)
        {
            bool esDueno = duenoBoleta[id] == usuarioSesion;
            Console.WriteLine("/boletas/" + id + " -> " + (esDueno ? "200 OK" : "403 Prohibido"));
        }
    }
}`,
      explanation:
        "El identificador viene del cliente, pero el usuario viene de la sesión del servidor. La decisión compara ambos.",
      runnable: true,
      expectedOutput: `/boletas/1043 -> 200 OK
/boletas/1044 -> 403 Prohibido`,
    },
    {
      type: "quiz",
      question: "¿Cuál es la defensa correcta contra IDOR?",
      options: [
        "Usar identificadores aleatorios largos en lugar de números",
        "Verificar en el servidor, en cada petición, que el recurso pertenezca al usuario de la sesión",
        "Ocultar el identificador en un campo oculto del formulario",
        "Cifrar la URL",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Ayuda a no adivinar, pero un identificador filtrado sigue funcionando sin verificación.",
        "",
        "Los campos ocultos se editan igual que la URL.",
        "El usuario sigue pudiendo reenviar URLs ajenas que obtuvo.",
      ],
      explanation: "Lo que decide es la verificación de propiedad, no lo difícil que sea el identificador.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la verificación: el administrador puede ver cualquiera; los demás, sólo las suyas.",
      template: `if (rol != "admin" && dueno[id] != {{0}})
{
    return "{{1}}";
}`,
      blanks: [{ answer: "usuario" }, { answer: "DENEGADO" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Descarga de boletas

Lee \`b\` y después \`b\` boletas \`id dueno\`. Luego lee \`q\` y \`q\` peticiones \`usuario rol id\`.

Para cada petición, en este orden:

1. Si la boleta no existe → \`<usuario> -> <id>: NO EXISTE\`
2. Si el rol es \`admin\` o el usuario es el dueño → \`<usuario> -> <id>: PERMITIDO\`
3. Si no → \`<usuario> -> <id>: DENEGADO\``,
        starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> dueno = new Dictionary<string, string>();
        int b = int.Parse(Console.ReadLine());
        for (int k = 0; k < b; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            dueno[p[0]] = p[1];
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string usuario = p[0];
            string rol = p[1];
            string id = p[2];
            // TODO
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Decidir(Dictionary<string, string> dueno, string usuario, string rol, string id)
    {
        if (!dueno.ContainsKey(id)) return "NO EXISTE";
        if (rol == "admin" || dueno[id] == usuario) return "PERMITIDO";
        return "DENEGADO";
    }

    static void Main()
    {
        Dictionary<string, string> dueno = new Dictionary<string, string>();
        int b = int.Parse(Console.ReadLine());
        for (int k = 0; k < b; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            dueno[p[0]] = p[1];
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string usuario = p[0];
            string rol = p[1];
            string id = p[2];
            Console.WriteLine(usuario + " -> " + id + ": " + Decidir(dueno, usuario, rol, id));
        }
    }
}`,
        hints: [
          "¿Qué pasa si consultas `dueno[id]` con un id que no existe?",
          "Revisa `ContainsKey` antes: si no, `Dictionary` lanza una excepción.",
          "El docente no es admin: sólo ve las boletas que son suyas.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\n101 ana\n102 luis\n103 ana\n3\nana alumno 103\nana alumno 102\nluis alumno 999\n",
            expectedStdout: "ana -> 103: PERMITIDO\nana -> 102: DENEGADO\nluis -> 999: NO EXISTE\n",
            visible: true,
            description: "Propia, ajena e inexistente",
          },
          {
            stdin: "2\n5 eva\n6 beto\n2\nadmin admin 6\nbeto alumno 6\n",
            expectedStdout: "admin -> 6: PERMITIDO\nbeto -> 6: PERMITIDO\n",
            visible: false,
            description: "Administrador y dueño",
          },
          {
            stdin: "1\n7 eva\n2\neva alumno 8\nbeto docente 7\n",
            expectedStdout: "eva -> 8: NO EXISTE\nbeto -> 7: DENEGADO\n",
            visible: false,
            description: "Un docente no es dueño",
          },
        ],
      },
    },
  ],
});
