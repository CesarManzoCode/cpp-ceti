import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "rbac",
  title: "Control de acceso basado en roles",
  description:
    "Asigna permisos a roles, roles a usuarios, y decide cada acción con una matriz de permisos.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Autenticar no es autorizar

- **Autenticación:** ¿quién eres? (inicio de sesión).
- **Autorización:** ¿qué tienes permitido hacer?

En **RBAC** (*Role-Based Access Control*) los permisos se asignan a **roles** y los usuarios reciben roles. La **matriz de permisos** lo resume:

| Rol | ver_calificaciones | capturar_calificaciones | gestionar_usuarios |
| --- | --- | --- | --- |
| alumno | ✔ | | |
| docente | ✔ | ✔ | |
| admin | ✔ | ✔ | ✔ |

Cuando llega un docente nuevo, no se revisan permisos uno por uno: se le asigna el rol.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, HashSet<string>> permisos = new Dictionary<string, HashSet<string>>();
        permisos["alumno"] = new HashSet<string> { "ver_calificaciones" };
        permisos["docente"] = new HashSet<string> { "ver_calificaciones", "capturar_calificaciones" };

        Console.WriteLine("alumno captura: " + permisos["alumno"].Contains("capturar_calificaciones"));
        Console.WriteLine("docente captura: " + permisos["docente"].Contains("capturar_calificaciones"));
    }
}`,
      explanation:
        "Cada rol tiene un conjunto de permisos; autorizar es preguntar si el conjunto del rol contiene la acción.",
      runnable: true,
      expectedOutput: `alumno captura: False
docente captura: True`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto de RBAC con su ejemplo.",
      pairs: [
        { left: "Usuario", right: "profe.ramirez" },
        { left: "Rol", right: "docente" },
        { left: "Permiso", right: "capturar_calificaciones" },
        { left: "Asignación", right: "profe.ramirez tiene el rol docente" },
      ],
    },
    {
      type: "quiz",
      question: "¿Por qué asignar permisos a roles y no directamente a cada usuario?",
      options: [
        "Porque así no hace falta autenticar",
        "Porque es más fácil de revisar y mantener: cambias el rol una vez y aplica a todos",
        "Porque los roles son secretos",
        "Porque los usuarios no pueden tener permisos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La autenticación sigue siendo necesaria: el rol se asocia a una identidad.",
        "",
        "Los roles no son secretos; son una forma de organizar permisos.",
        "Los tienen, pero a través de sus roles.",
      ],
      explanation: "Con 300 alumnos y 20 docentes, revisar 3 roles es mucho más confiable que revisar 320 cuentas.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la función: el rol debe existir y su conjunto debe contener el permiso.",
      template: `public bool Puede(string rol, string permiso)
{
    return permisos.{{0}}(rol) && permisos[rol].{{1}}(permiso);
}`,
      blanks: [{ answer: "ContainsKey" }, { answer: "Contains" }],
      explanation: "Si no revisas `ContainsKey`, un rol desconocido lanzaría una excepción en vez de negar el acceso.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Clase ControlAcceso

Implementa \`ControlAcceso\` con la matriz de la teoría:

- \`alumno\`: \`ver_calificaciones\`
- \`docente\`: \`ver_calificaciones\`, \`capturar_calificaciones\`
- \`admin\`: \`ver_calificaciones\`, \`capturar_calificaciones\`, \`gestionar_usuarios\`

y el método \`bool Puede(string rol, string permiso)\`. Un rol desconocido no puede nada.

**Entrada:** \`n\` y después \`n\` líneas \`usuario rol permiso\`.

**Salida:** \`<usuario> (<rol>) <permiso>: PERMITIDO\` o \`... : DENEGADO\` con el mismo formato.`,
        starterCode: `using System;
using System.Collections.Generic;

class ControlAcceso
{
    private Dictionary<string, HashSet<string>> permisos = new Dictionary<string, HashSet<string>>();

    public ControlAcceso()
    {
        // TODO: llena la matriz de permisos
    }

    public bool Puede(string rol, string permiso)
    {
        // TODO
        return false;
    }
}

class Program
{
    static void Main()
    {
        ControlAcceso control = new ControlAcceso();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string decision = control.Puede(p[1], p[2]) ? "PERMITIDO" : "DENEGADO";
            Console.WriteLine(p[0] + " (" + p[1] + ") " + p[2] + ": " + decision);
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class ControlAcceso
{
    private Dictionary<string, HashSet<string>> permisos = new Dictionary<string, HashSet<string>>();

    public ControlAcceso()
    {
        permisos["alumno"] = new HashSet<string> { "ver_calificaciones" };
        permisos["docente"] = new HashSet<string> { "ver_calificaciones", "capturar_calificaciones" };
        permisos["admin"] = new HashSet<string> { "ver_calificaciones", "capturar_calificaciones", "gestionar_usuarios" };
    }

    public bool Puede(string rol, string permiso)
    {
        return permisos.ContainsKey(rol) && permisos[rol].Contains(permiso);
    }
}

class Program
{
    static void Main()
    {
        ControlAcceso control = new ControlAcceso();
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string decision = control.Puede(p[1], p[2]) ? "PERMITIDO" : "DENEGADO";
            Console.WriteLine(p[0] + " (" + p[1] + ") " + p[2] + ": " + decision);
        }
    }
}`,
        hints: [
          "¿Dónde conviene llenar la matriz para que esté lista antes de la primera consulta?",
          "En el constructor de `ControlAcceso`.",
          "`ContainsKey` primero: un rol inventado debe dar `false`, no una excepción.",
        ],
        difficulty: "medium",
        xpReward: 28,
        structure: {
          classes: [
            {
              name: "ControlAcceso",
              constructors: [{ paramCount: 0 }],
              methods: [{ name: "Puede", returnType: "bool", paramCount: 2 }],
            },
          ],
        },
        testCases: [
          {
            stdin: "3\nana alumno ver_calificaciones\nana alumno capturar_calificaciones\nprofe docente capturar_calificaciones\n",
            expectedStdout:
              "ana (alumno) ver_calificaciones: PERMITIDO\nana (alumno) capturar_calificaciones: DENEGADO\nprofe (docente) capturar_calificaciones: PERMITIDO\n",
            visible: true,
            description: "Alumno y docente",
          },
          {
            stdin: "2\nroot superusuario gestionar_usuarios\njefa admin gestionar_usuarios\n",
            expectedStdout:
              "root (superusuario) gestionar_usuarios: DENEGADO\njefa (admin) gestionar_usuarios: PERMITIDO\n",
            visible: false,
            description: "Rol inexistente y admin",
          },
          {
            stdin: "2\nprofe docente gestionar_usuarios\nana alumno borrar_todo\n",
            expectedStdout:
              "profe (docente) gestionar_usuarios: DENEGADO\nana (alumno) borrar_todo: DENEGADO\n",
            visible: false,
            description: "Permisos fuera del rol",
          },
        ],
      },
    },
  ],
});
