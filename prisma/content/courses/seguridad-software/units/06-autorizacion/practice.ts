import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-matriz-permisos",
    title: "Matriz de permisos",
    description: "Construye la matriz rol × permiso a partir de las asignaciones.",
    prompt: `## Imprimir la matriz

Primera línea: los permisos (columnas) separados por espacios. Segunda línea: \`r\`. Después \`r\` líneas \`rol permiso1 permiso2 ...\` (un rol puede no tener permisos).

**Salida:** por cada rol, en el orden de entrada, una línea con el nombre del rol seguido, para cada columna en orden, de \`S\` si el rol tiene ese permiso o \`-\` si no, todo separado por un espacio.

Ejemplo de línea: \`docente S S -\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] columnas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int r = int.Parse(Console.ReadLine());
        for (int k = 0; k < r; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: p[0] es el rol; el resto son sus permisos
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] columnas = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        int r = int.Parse(Console.ReadLine());
        for (int k = 0; k < r; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            HashSet<string> permisos = new HashSet<string>();
            for (int i = 1; i < p.Length; i++) permisos.Add(p[i]);

            List<string> fila = new List<string>();
            fila.Add(p[0]);
            foreach (string columna in columnas)
            {
                fila.Add(permisos.Contains(columna) ? "S" : "-");
            }
            Console.WriteLine(string.Join(" ", fila));
        }
    }
}`,
    hints: [
      "¿Desde qué posición del arreglo empiezan los permisos del rol?",
      "Desde `p[1]`: `p[0]` es el nombre del rol.",
      "Recorre las columnas, no los permisos del rol, para respetar el orden.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "ver capturar borrar\n3\nalumno ver\ndocente ver capturar\nadmin ver capturar borrar\n",
        expectedStdout: "alumno S - -\ndocente S S -\nadmin S S S\n",
        visible: true,
        description: "Matriz de tres roles",
      },
      {
        stdin: "leer escribir\n2\ninvitado\neditor escribir\n",
        expectedStdout: "invitado - -\neditor - S\n",
        visible: false,
        description: "Rol sin permisos",
      },
      {
        stdin: "a\n1\nx b c\n",
        expectedStdout: "x -\n",
        visible: false,
        description: "Permisos que no son columnas",
      },
    ],
  },
  {
    slug: "seg-escalada-privilegios",
    title: "Asignación de roles sin escalada",
    description: "Impide que alguien se otorgue privilegios a sí mismo o asigne roles sin autoridad.",
    prompt: `## Cambios de rol

Lee \`n\` y después \`n\` solicitudes \`solicitante rolSolicitante objetivo rolNuevo\`. Revisa **en este orden**:

1. \`rolNuevo\` no es \`alumno\`, \`docente\` ni \`admin\` → \`DENEGADO: rol invalido\`
2. \`rolSolicitante\` no es \`admin\` → \`DENEGADO: sin permiso\`
3. \`solicitante\` es igual a \`objetivo\` → \`DENEGADO: auto-asignacion\`

Si pasa todo: \`APLICADO: <objetivo> -> <rolNuevo>\`.`,
    starterCode: `using System;

class Program
{
    static string Revisar(string solicitante, string rolSolicitante, string objetivo, string rolNuevo)
    {
        // TODO
        return "APLICADO: " + objetivo + " -> " + rolNuevo;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Console.WriteLine(Revisar(p[0], p[1], p[2], p[3]));
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Revisar(string solicitante, string rolSolicitante, string objetivo, string rolNuevo)
    {
        if (rolNuevo != "alumno" && rolNuevo != "docente" && rolNuevo != "admin") return "DENEGADO: rol invalido";
        if (rolSolicitante != "admin") return "DENEGADO: sin permiso";
        if (solicitante == objetivo) return "DENEGADO: auto-asignacion";
        return "APLICADO: " + objetivo + " -> " + rolNuevo;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Console.WriteLine(Revisar(p[0], p[1], p[2], p[3]));
        }
    }
}`,
    hints: [
      "¿Por qué un administrador tampoco debería cambiar su propio rol?",
      "Separación de funciones: los cambios sobre la propia cuenta los aprueba otra persona.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\nana alumno ana admin\njefa admin luis docente\njefa admin jefa alumno\n",
        expectedStdout: "DENEGADO: sin permiso\nAPLICADO: luis -> docente\nDENEGADO: auto-asignacion\n",
        visible: true,
        description: "Escalada, cambio válido y autoasignación",
      },
      {
        stdin: "2\njefa admin beto root\nprofe docente beto docente\n",
        expectedStdout: "DENEGADO: rol invalido\nDENEGADO: sin permiso\n",
        visible: false,
        description: "Rol inventado y docente sin autoridad",
      },
      {
        stdin: "1\njefa admin eva alumno\n",
        expectedStdout: "APLICADO: eva -> alumno\n",
        visible: false,
        description: "Bajar privilegios también requiere admin",
      },
    ],
  },
  {
    slug: "seg-idor-calificaciones",
    title: "Captura de calificaciones sin IDOR",
    description: "Sólo el docente dueño del grupo puede capturar, y sólo valores válidos.",
    prompt: `## ¿Quién captura en qué grupo?

Lee \`g\` y después \`g\` líneas \`grupo docente\`. Luego \`q\` y \`q\` solicitudes \`usuario rol grupo calificacion\`. Revisa **en este orden**:

1. \`rol\` es \`alumno\` → \`DENEGADO\`
2. El grupo no existe → \`NO EXISTE\`
3. El usuario no es el docente del grupo → \`DENEGADO\`
4. La calificación no es un entero de 0 a 100 → \`INVALIDA\`
5. Si no → \`GUARDADA\``,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, string> docenteDe = new Dictionary<string, string>();
        int g = int.Parse(Console.ReadLine());
        for (int k = 0; k < g; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            docenteDe[p[0]] = p[1];
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static string Revisar(Dictionary<string, string> docenteDe, string usuario, string rol, string grupo, string calificacion)
    {
        if (rol == "alumno") return "DENEGADO";
        if (!docenteDe.ContainsKey(grupo)) return "NO EXISTE";
        if (docenteDe[grupo] != usuario) return "DENEGADO";
        int valor;
        if (!int.TryParse(calificacion, out valor) || valor < 0 || valor > 100) return "INVALIDA";
        return "GUARDADA";
    }

    static void Main()
    {
        Dictionary<string, string> docenteDe = new Dictionary<string, string>();
        int g = int.Parse(Console.ReadLine());
        for (int k = 0; k < g; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            docenteDe[p[0]] = p[1];
        }
        int q = int.Parse(Console.ReadLine());
        for (int k = 0; k < q; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            Console.WriteLine(Revisar(docenteDe, p[0], p[1], p[2], p[3]));
        }
    }
}`,
    hints: [
      "¿Qué revisión debe ir antes de usar `docenteDe[grupo]`?",
      "La autorización va antes que la validación del valor: a quien no tiene permiso no le das pistas sobre el formato.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "2\n3A profeana\n3B profeluis\n3\nprofeana docente 3A 95\nprofeana docente 3B 100\npepe alumno 3A 100\n",
        expectedStdout: "GUARDADA\nDENEGADO\nDENEGADO\n",
        visible: true,
        description: "Grupo propio, ajeno y alumno",
      },
      {
        stdin: "1\n5C profeeva\n3\nprofeeva docente 5C 101\nprofeeva docente 9Z 80\nprofeeva docente 5C 0\n",
        expectedStdout: "INVALIDA\nNO EXISTE\nGUARDADA\n",
        visible: false,
        description: "Fuera de rango, grupo inexistente y frontera 0",
      },
      {
        stdin: "1\n1A x\n1\nx docente 1A abc\n",
        expectedStdout: "INVALIDA\n",
        visible: false,
        description: "Calificación no numérica",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
