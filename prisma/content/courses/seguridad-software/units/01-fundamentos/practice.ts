import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "seg-cid-impacto",
    title: "Impacto en C, I y D",
    description: "Reporta qué pilares afecta cada incidente y cuál es el más afectado.",
    prompt: `## Impacto por pilar

Lee \`n\` y después \`n\` líneas \`nombre c i d\`, donde \`c\`, \`i\` y \`d\` valen \`1\` si el incidente afecta confidencialidad, integridad o disponibilidad, y \`0\` si no.

**Salida:**

- Por incidente: \`nombre -> \` seguido de las letras afectadas en orden C, I, D separadas por coma (por ejemplo \`I,D\`), o \`NINGUNO\` si no afecta ninguna.
- Al final: \`Pilar mas afectado: <letra>\`, la letra con más incidentes. En empate gana la primera en el orden C, I, D. Si ningún incidente afecta nada: \`Pilar mas afectado: NINGUNO\`.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int c = 0, i = 0, d = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: arma la lista de letras afectadas y cuenta
        }
        // TODO: imprime el pilar mas afectado
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int c = 0, i = 0, d = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            List<string> afectados = new List<string>();
            if (p[1] == "1") { afectados.Add("C"); c++; }
            if (p[2] == "1") { afectados.Add("I"); i++; }
            if (p[3] == "1") { afectados.Add("D"); d++; }
            string texto = afectados.Count == 0 ? "NINGUNO" : string.Join(",", afectados);
            Console.WriteLine(p[0] + " -> " + texto);
        }

        string mayor = "NINGUNO";
        int max = 0;
        if (c > max) { max = c; mayor = "C"; }
        if (i > max) { max = i; mayor = "I"; }
        if (d > max) { max = d; mayor = "D"; }
        Console.WriteLine("Pilar mas afectado: " + mayor);
    }
}`,
    hints: [
      "¿Cómo eliges el máximo de tres contadores respetando el desempate?",
      "Compara con `>` estricto en el orden C, I, D: así el primero conserva el empate.",
      "Empieza con `max = 0` y `mayor = \"NINGUNO\"`.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\nransomware 0 1 1\nfuga 1 0 0\nddos 0 0 1\n",
        expectedStdout: "ransomware -> I,D\nfuga -> C\nddos -> D\nPilar mas afectado: D\n",
        visible: true,
        description: "Disponibilidad es la más afectada",
      },
      {
        stdin: "2\nphishing 1 1 0\nbackup 0 0 0\n",
        expectedStdout: "phishing -> C,I\nbackup -> NINGUNO\nPilar mas afectado: C\n",
        visible: false,
        description: "Empate entre C e I",
      },
      {
        stdin: "1\nnada 0 0 0\n",
        expectedStdout: "nada -> NINGUNO\nPilar mas afectado: NINGUNO\n",
        visible: false,
        description: "Ningún pilar afectado",
      },
    ],
  },
  {
    slug: "seg-inventario-activos",
    title: "Activos críticos expuestos",
    description: "Prioriza los activos valiosos que además están expuestos.",
    prompt: `## Inventario de activos

Lee \`n\` y después \`n\` líneas \`nombre valor expuesto\`, donde \`valor\` es un entero del 1 al 5 y \`expuesto\` es \`SI\` o \`NO\`.

Un activo es **prioridad** si su valor es 4 o más **y** está expuesto.

**Salida:** por cada activo prioritario, en el orden de entrada, \`PRIORIDAD: nombre\`. Al final \`Activos criticos expuestos: <k>\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int k = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO
        }
        Console.WriteLine("Activos criticos expuestos: " + k);
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int k = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int valor = int.Parse(p[1]);
            bool expuesto = p[2] == "SI";
            if (valor >= 4 && expuesto)
            {
                Console.WriteLine("PRIORIDAD: " + p[0]);
                k++;
            }
        }
        Console.WriteLine("Activos criticos expuestos: " + k);
    }
}`,
    hints: [
      "¿Qué dos condiciones deben cumplirse al mismo tiempo?",
      "`valor >= 4 && expuesto`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4\nbase_calificaciones 5 SI\nimpresora 1 SI\ncorreo 4 NO\nportal 4 SI\n",
        expectedStdout: "PRIORIDAD: base_calificaciones\nPRIORIDAD: portal\nActivos criticos expuestos: 2\n",
        visible: true,
        description: "Dos prioridades",
      },
      {
        stdin: "2\nwifi 3 SI\nnas 2 NO\n",
        expectedStdout: "Activos criticos expuestos: 0\n",
        visible: false,
        description: "Ninguno crítico",
      },
      {
        stdin: "1\nservidor 4 SI\n",
        expectedStdout: "PRIORIDAD: servidor\nActivos criticos expuestos: 1\n",
        visible: false,
        description: "Frontera: valor 4",
      },
    ],
  },
  {
    slug: "seg-capas-defensa",
    title: "Auditoría de capas",
    description: "Verifica que un sistema tenga las cuatro capas mínimas de defensa.",
    prompt: `## ¿Están todas las capas?

Las capas requeridas son, en este orden: \`firewall\`, \`autenticacion\`, \`autorizacion\`, \`bitacora\`.

Lee \`n\` y después \`n\` nombres de capas instaladas (pueden repetirse y venir con mayúsculas o espacios; normaliza con \`Trim()\` y \`ToLowerInvariant()\`). Las capas que no están en la lista se ignoran.

**Salida:**

- \`Capas: <k>/4\`, donde \`k\` cuenta las capas requeridas presentes (sin contar repetidas).
- Si \`k\` es 4: \`Defensa en profundidad OK\`. Si no, una línea \`Falta: <capa>\` por cada requerida ausente, en el orden de la lista.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] requeridas = { "firewall", "autenticacion", "autorizacion", "bitacora" };
        HashSet<string> presentes = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            // TODO: lee, normaliza y agrega
        }
        // TODO: cuenta e imprime
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        string[] requeridas = { "firewall", "autenticacion", "autorizacion", "bitacora" };
        HashSet<string> presentes = new HashSet<string>();
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            presentes.Add(Console.ReadLine().Trim().ToLowerInvariant());
        }

        int k = 0;
        foreach (string capa in requeridas)
        {
            if (presentes.Contains(capa)) k++;
        }
        Console.WriteLine("Capas: " + k + "/4");

        if (k == 4)
        {
            Console.WriteLine("Defensa en profundidad OK");
        }
        else
        {
            foreach (string capa in requeridas)
            {
                if (!presentes.Contains(capa)) Console.WriteLine("Falta: " + capa);
            }
        }
    }
}`,
    hints: [
      "¿Qué colección ignora repetidos automáticamente?",
      "Recorre `requeridas` (no el conjunto) para respetar el orden de salida.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "3\nfirewall\nautenticacion\nbitacora\n",
        expectedStdout: "Capas: 3/4\nFalta: autorizacion\n",
        visible: true,
        description: "Falta una capa",
      },
      {
        stdin: "5\nbitacora\nAutorizacion\nfirewall\nautenticacion\nfirewall\n",
        expectedStdout: "Capas: 4/4\nDefensa en profundidad OK\n",
        visible: false,
        description: "Completa con repetidos y mayúsculas",
      },
      {
        stdin: "2\nfirewall\nfirewall\n",
        expectedStdout: "Capas: 1/4\nFalta: autenticacion\nFalta: autorizacion\nFalta: bitacora\n",
        visible: false,
        description: "Repetido no cuenta doble",
      },
      {
        stdin: "1\nantivirus\n",
        expectedStdout:
          "Capas: 0/4\nFalta: firewall\nFalta: autenticacion\nFalta: autorizacion\nFalta: bitacora\n",
        visible: false,
        description: "Capa ajena a la lista",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
