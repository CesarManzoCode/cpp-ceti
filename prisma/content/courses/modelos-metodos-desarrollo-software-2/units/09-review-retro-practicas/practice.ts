import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-start-stop-continue",
    title: "Retro Empezar / Dejar / Continuar",
    description: "Agrupa las notas de una retrospectiva en el formato Start / Stop / Continue.",
    prompt: `## Tablero de la retro

**Entrada:** una línea con \`n\`; después \`n\` notas \`TIPO|texto\`, con TIPO \`START\`, \`STOP\` o \`CONTINUE\`.

**Salida:** tres secciones, siempre en este orden y aunque estén vacías:
\`\`\`
EMPEZAR (k):
- texto
DEJAR (k):
- texto
CONTINUAR (k):
- texto
\`\`\`
\`k\` es el número de notas de la sección; las notas van en orden de entrada.`,
    starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Imprimir(string titulo, List<string> notas)
    {
        // TODO: imprime el encabezado y cada nota
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> empezar = new List<string>();
        List<string> dejar = new List<string>();
        List<string> continuar = new List<string>();

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO: agrega la nota a su lista
        }

        Imprimir("EMPEZAR", empezar);
        Imprimir("DEJAR", dejar);
        Imprimir("CONTINUAR", continuar);
    }
}`,
    solutionCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Imprimir(string titulo, List<string> notas)
    {
        Console.WriteLine(titulo + " (" + notas.Count + "):");
        foreach (string nota in notas)
        {
            Console.WriteLine("- " + nota);
        }
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        List<string> empezar = new List<string>();
        List<string> dejar = new List<string>();
        List<string> continuar = new List<string>();

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            if (p[0] == "START") empezar.Add(p[1]);
            else if (p[0] == "STOP") dejar.Add(p[1]);
            else if (p[0] == "CONTINUE") continuar.Add(p[1]);
        }

        Imprimir("EMPEZAR", empezar);
        Imprimir("DEJAR", dejar);
        Imprimir("CONTINUAR", continuar);
    }
}`,
    hints: [
      "¿Cuántas listas necesitas?",
      "Una función que imprime encabezado y notas evita repetir código tres veces.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4\nSTOP|Llegar tarde a la daily\nSTART|Revisar PR en pareja\nCONTINUE|Demo con el cliente\nSTART|Escribir pruebas primero\n",
        expectedStdout:
          "EMPEZAR (2):\n- Revisar PR en pareja\n- Escribir pruebas primero\nDEJAR (1):\n- Llegar tarde a la daily\nCONTINUAR (1):\n- Demo con el cliente\n",
        visible: true,
        description: "Las tres secciones con notas",
      },
      {
        stdin: "1\nCONTINUE|Tablero actualizado\n",
        expectedStdout: "EMPEZAR (0):\nDEJAR (0):\nCONTINUAR (1):\n- Tablero actualizado\n",
        visible: false,
        description: "Secciones vacías",
      },
      {
        stdin: "2\nSTOP|A\nSTOP|B\n",
        expectedStdout: "EMPEZAR (0):\nDEJAR (2):\n- A\n- B\nCONTINUAR (0):\n",
        visible: false,
        description: "Sólo cosas por dejar",
      },
    ],
  },
  {
    slug: "mm2-acciones-retro",
    title: "Seguimiento de acciones de la retro",
    description: "Revisa si las acciones de la retrospectiva anterior se cumplieron y si tienen responsable.",
    prompt: `## ¿Cumplimos lo que acordamos?

**Entrada:** una línea con \`n\`; después \`n\` líneas \`accion|responsable|estado\`, donde responsable es \`-\` si nadie la tomó y estado es \`HECHA\` o \`PENDIENTE\`.

**Salida, en orden de entrada:**
- Si responsable es \`-\`: \`Sin responsable: accion\` (sin importar su estado).
- Si no, y está \`PENDIENTE\`: \`Pendiente: accion (responsable)\`.
- Las HECHA con responsable no imprimen nada.

**Al final:** \`Cumplidas: h de n (P%)\` con \`P = h * 100 / n\` (división entera).`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int hechas = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            // TODO
        }

        // TODO: imprime el porcentaje
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int hechas = 0;

        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split('|');
            string accion = p[0];
            string responsable = p[1];
            string estado = p[2];

            if (estado == "HECHA")
            {
                hechas++;
            }

            if (responsable == "-")
            {
                Console.WriteLine("Sin responsable: " + accion);
            }
            else if (estado == "PENDIENTE")
            {
                Console.WriteLine("Pendiente: " + accion + " (" + responsable + ")");
            }
        }

        Console.WriteLine("Cumplidas: " + hechas + " de " + n + " (" + (hechas * 100 / n) + "%)");
    }
}`,
    hints: [
      "¿Qué revisas primero: el responsable o el estado?",
      "Cuenta las HECHA aunque no tengan responsable.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\nRevisar PR diario|Ana|HECHA\nActualizar tablero|-|PENDIENTE\nAutomatizar pruebas|Luis|PENDIENTE\n",
        expectedStdout:
          "Sin responsable: Actualizar tablero\nPendiente: Automatizar pruebas (Luis)\nCumplidas: 1 de 3 (33%)\n",
        visible: true,
        description: "Una hecha, una sin responsable y una pendiente",
      },
      {
        stdin: "2\nA|Mara|HECHA\nB|Ivan|HECHA\n",
        expectedStdout: "Cumplidas: 2 de 2 (100%)\n",
        visible: false,
        description: "Todo cumplido",
      },
      {
        stdin: "1\nC|-|HECHA\n",
        expectedStdout: "Sin responsable: C\nCumplidas: 1 de 1 (100%)\n",
        visible: false,
        description: "Hecha pero sin responsable",
      },
    ],
  },
  {
    slug: "mm2-ci-tiempo-rojo",
    title: "¿Cuánto tiempo estuvo roto main?",
    description: "Mide el tiempo que la rama principal pasó en rojo a partir de los eventos de la integración continua.",
    prompt: `## Tiempo en rojo

La rama principal empieza **VERDE** en el minuto 0. La integración continua reporta cambios de estado.

**Entrada:**
1. Una línea con \`T\`, el total de minutos observados.
2. Una línea con \`n\`.
3. \`n\` eventos en orden de tiempo: \`minuto ESTADO\` (\`ROJO\` o \`VERDE\`). Un evento que repite el estado actual no cambia nada.

**Cálculo:** un periodo rojo va del evento que la pone en ROJO al siguiente que la pone en VERDE; si sigue roja al final, el periodo termina en \`T\`.

**Salida:**
\`\`\`
Minutos en rojo: X
Porcentaje: P%
Peor racha: Y min
\`\`\`
con \`P = X * 100 / T\` (división entera) y \`Y\` el periodo rojo más largo (0 si no hubo).`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int total = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        bool rojo = false;
        int inicioRojo = 0;
        int suma = 0;
        int peor = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int minuto = int.Parse(d[0]);
            string estado = d[1];
            // TODO: abre o cierra periodos rojos
        }

        // TODO: cierra el periodo abierto e imprime
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int total = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        bool rojo = false;
        int inicioRojo = 0;
        int suma = 0;
        int peor = 0;

        for (int i = 0; i < n; i++)
        {
            string[] d = Console.ReadLine().Split(' ');
            int minuto = int.Parse(d[0]);
            string estado = d[1];

            if (estado == "ROJO" && !rojo)
            {
                rojo = true;
                inicioRojo = minuto;
            }
            else if (estado == "VERDE" && rojo)
            {
                int duracion = minuto - inicioRojo;
                suma += duracion;
                if (duracion > peor) peor = duracion;
                rojo = false;
            }
        }

        if (rojo)
        {
            int duracion = total - inicioRojo;
            suma += duracion;
            if (duracion > peor) peor = duracion;
        }

        Console.WriteLine("Minutos en rojo: " + suma);
        Console.WriteLine("Porcentaje: " + (suma * 100 / total) + "%");
        Console.WriteLine("Peor racha: " + peor + " min");
    }
}`,
    hints: [
      "¿Qué necesitas recordar cuando main pasa a ROJO?",
      "Guarda el minuto de inicio y súmalo al cerrar el periodo con un VERDE.",
      "No olvides el periodo que sigue abierto al final.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: "480\n4\n60 ROJO\n90 VERDE\n200 ROJO\n320 VERDE\n",
        expectedStdout: "Minutos en rojo: 150\nPorcentaje: 31%\nPeor racha: 120 min\n",
        visible: true,
        description: "Dos periodos rojos",
      },
      {
        stdin: "100\n1\n40 ROJO\n",
        expectedStdout: "Minutos en rojo: 60\nPorcentaje: 60%\nPeor racha: 60 min\n",
        visible: false,
        description: "Termina en rojo",
      },
      {
        stdin: "60\n2\n10 VERDE\n20 VERDE\n",
        expectedStdout: "Minutos en rojo: 0\nPorcentaje: 0%\nPeor racha: 0 min\n",
        visible: false,
        description: "Siempre verde",
      },
      {
        stdin: "100\n3\n10 ROJO\n20 ROJO\n50 VERDE\n",
        expectedStdout: "Minutos en rojo: 40\nPorcentaje: 40%\nPeor racha: 40 min\n",
        visible: false,
        description: "Evento rojo repetido",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
