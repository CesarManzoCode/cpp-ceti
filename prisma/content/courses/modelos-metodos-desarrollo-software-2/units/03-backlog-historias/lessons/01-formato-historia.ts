import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "formato-historia",
  title: "Como…, quiero…, para…",
  description:
    "Escribe historias de usuario con quién, qué y para qué, y modela la historia como una clase en C#.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `En MM I escribiste requisitos funcionales. En Scrum, los elementos del **Product Backlog** suelen escribirse como **historias de usuario**:

> **Como** alumno, **quiero** consultar mis calificaciones **para** saber si debo presentar extraordinario.

- **Como** → quién obtiene el valor (un rol real, no "el sistema").
- **Quiero** → qué necesita hacer.
- **Para** → por qué le importa. Sin el "para", el equipo no puede proponer una mejor solución.

Una historia es una **promesa de conversación**: la tarjeta es corta y los detalles se acuerdan con el PO y se confirman con criterios de aceptación.`,
    },
    {
      type: "code_example",
      code: `using System;

class HistoriaUsuario
{
    public string Rol { get; private set; }
    public string Accion { get; private set; }
    public string Beneficio { get; private set; }

    public HistoriaUsuario(string rol, string accion, string beneficio)
    {
        Rol = rol;
        Accion = accion;
        Beneficio = beneficio;
    }

    public string Texto()
    {
        return "Como " + Rol + ", quiero " + Accion + " para " + Beneficio + ".";
    }
}

class Program
{
    static void Main()
    {
        HistoriaUsuario h = new HistoriaUsuario(
            "alumno",
            "consultar mis calificaciones",
            "saber si debo presentar extraordinario");
        Console.WriteLine(h.Texto());
    }
}`,
      explanation: "La clase guarda las tres partes por separado; `Texto()` las arma con el formato estándar.",
      runnable: true,
      expectedOutput: "Como alumno, quiero consultar mis calificaciones para saber si debo presentar extraordinario.",
    },
    {
      type: "quiz",
      question: "¿Cuál es una historia de usuario bien formada?",
      options: [
        "Crear la tabla Alumnos en la base de datos",
        "Como sistema, quiero guardar datos para tener datos",
        "Como prefecto, quiero registrar retardos desde el celular para no capturarlos al final del día",
        "Hacer el módulo de reportes",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Es una tarea técnica: no dice quién gana ni por qué.",
        "\"El sistema\" no es un usuario y el beneficio es circular.",
        "",
        "Es un nombre de módulo, no una necesidad de alguien.",
      ],
      explanation: "Tiene un rol real, una acción concreta y un beneficio que explica el valor.",
    },
    {
      type: "fill_blank",
      prompt: "Completa `Texto()` con las propiedades que van después de \"quiero\" y de \"para\".",
      template: `public string Texto()
{
    return "Como " + Rol + ", quiero " + {{0}} + " para " + {{1}} + ".";
}`,
      blanks: [{ answer: "Accion" }, { answer: "Beneficio" }],
    },
    {
      type: "matching",
      prompt: "Empareja cada parte de la historia con la pregunta que responde.",
      pairs: [
        { left: "Como…", right: "¿Quién obtiene el valor?" },
        { left: "Quiero…", right: "¿Qué necesita hacer?" },
        { left: "Para…", right: "¿Por qué le importa?" },
        { left: "Criterios de aceptación", right: "¿Cómo sabremos que está terminada?" },
      ],
      explanation: "Las tres partes de la tarjeta, más la confirmación con criterios.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tarjetas de historia

Implementa la clase \`HistoriaUsuario\` con las propiedades \`Rol\`, \`Accion\` y \`Beneficio\`, un constructor de tres parámetros y dos métodos:
- \`string Texto()\` → \`Como ROL, quiero ACCION para BENEFICIO.\`
- \`string CampoFaltante()\` → \`"el rol"\`, \`"la acción"\` o \`"el beneficio"\` (el primero vacío en ese orden), o \`""\` si están completos.

**Entrada:** una línea con \`n\`; después \`n\` líneas \`rol|accion|beneficio\` (cualquier parte puede venir vacía).

**Salida:** por cada historia \`k\` (desde 1):
- si está completa, su \`Texto()\`;
- si no, \`Historia k incompleta: falta CAMPO\`.`,
        starterCode: `using System;

class HistoriaUsuario
{
    public string Rol { get; private set; }
    public string Accion { get; private set; }
    public string Beneficio { get; private set; }

    public HistoriaUsuario(string rol, string accion, string beneficio)
    {
        Rol = rol;
        Accion = accion;
        Beneficio = beneficio;
    }

    public string Texto()
    {
        // TODO
        return "";
    }

    public string CampoFaltante()
    {
        // TODO
        return "";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            HistoriaUsuario h = new HistoriaUsuario(partes[0], partes[1], partes[2]);
            // TODO: imprime la tarjeta o el campo que falta
        }
    }
}`,
        solutionCode: `using System;

class HistoriaUsuario
{
    public string Rol { get; private set; }
    public string Accion { get; private set; }
    public string Beneficio { get; private set; }

    public HistoriaUsuario(string rol, string accion, string beneficio)
    {
        Rol = rol;
        Accion = accion;
        Beneficio = beneficio;
    }

    public string Texto()
    {
        return "Como " + Rol + ", quiero " + Accion + " para " + Beneficio + ".";
    }

    public string CampoFaltante()
    {
        if (Rol.Trim() == "") return "el rol";
        if (Accion.Trim() == "") return "la acción";
        if (Beneficio.Trim() == "") return "el beneficio";
        return "";
    }
}

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            HistoriaUsuario h = new HistoriaUsuario(partes[0], partes[1], partes[2]);
            string falta = h.CampoFaltante();
            if (falta == "")
            {
                Console.WriteLine(h.Texto());
            }
            else
            {
                Console.WriteLine("Historia " + (i + 1) + " incompleta: falta " + falta);
            }
        }
    }
}`,
        hints: [
          "¿En qué orden debes revisar los campos para reportar el primero que falta?",
          "`\"maestro|capturar|\".Split('|')` produce tres partes; la última es `\"\"`.",
          "Imprime `Texto()` sólo cuando `CampoFaltante()` devuelve `\"\"`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        structure: {
          classes: [
            {
              name: "HistoriaUsuario",
              properties: [
                { name: "Rol", type: "string" },
                { name: "Accion", type: "string" },
                { name: "Beneficio", type: "string" },
              ],
              constructors: [{ paramCount: 3 }],
              methods: [
                { name: "Texto", returnType: "string", paramCount: 0 },
                { name: "CampoFaltante", returnType: "string", paramCount: 0 },
              ],
            },
          ],
        },
        testCases: [
          {
            stdin: "2\nalumno|consultar mi horario|llegar a tiempo a clase\nprefecto||registrar retardos\n",
            expectedStdout:
              "Como alumno, quiero consultar mi horario para llegar a tiempo a clase.\nHistoria 2 incompleta: falta la acción\n",
            visible: true,
            description: "Una completa y una sin acción",
          },
          {
            stdin: "1\n|pagar en linea|evitar filas\n",
            expectedStdout: "Historia 1 incompleta: falta el rol\n",
            visible: false,
            description: "Sin rol",
          },
          {
            stdin: "2\ncajero de la cafeteria|cobrar con tarjeta|atender mas rapido\nmaestro|capturar calificaciones|\n",
            expectedStdout:
              "Como cajero de la cafeteria, quiero cobrar con tarjeta para atender mas rapido.\nHistoria 2 incompleta: falta el beneficio\n",
            visible: false,
            description: "Sin beneficio",
          },
        ],
      },
    },
  ],
});
