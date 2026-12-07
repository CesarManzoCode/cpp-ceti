import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "ai-agente-semaforo",
    title: "Semáforo peatonal reactivo",
    description: "Un agente reactivo que decide a quién dar el paso con dos reglas en orden.",
    prompt: `## Semáforo peatonal reactivo

Frente al plantel hay un semáforo que percibe cuántos **autos** y cuántos **peatones** esperan. Decide con estas reglas, **en orden**:

1. Si hay peatones (más de 0) y no hay autos → \`PEATONES\`.
2. Si hay 5 o más peatones → \`PEATONES\`.
3. En otro caso → \`AUTOS\`.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: \`autos peatones\`.

**Salida**
- Una línea por lectura con \`PEATONES\` o \`AUTOS\`.
- Al final: \`Turnos peatonales: k\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int turnos = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            int autos = int.Parse(p[0]);
            int peatones = int.Parse(p[1]);
            // TODO: aplica las reglas, imprime y cuenta
        }
        // TODO: imprime el total
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Decidir(int autos, int peatones)
    {
        if (peatones > 0 && autos == 0) return "PEATONES";
        if (peatones >= 5) return "PEATONES";
        return "AUTOS";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int turnos = 0;
        for (int i = 0; i < n; i++)
        {
            string[] p = Console.ReadLine().Split(' ');
            int autos = int.Parse(p[0]);
            int peatones = int.Parse(p[1]);
            string accion = Decidir(autos, peatones);
            if (accion == "PEATONES") turnos++;
            Console.WriteLine(accion);
        }
        Console.WriteLine("Turnos peatonales: " + turnos);
    }
}`,
    hints: [
      "¿Qué pasa si no hay peatones y tampoco autos?",
      "Escribe un método `Decidir(autos, peatones)` con las reglas en orden y `return`.",
      "Cuenta cuántas veces la decisión fue `PEATONES`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "4\n3 0\n0 2\n4 6\n2 4\n",
        expectedStdout: "AUTOS\nPEATONES\nPEATONES\nAUTOS\nTurnos peatonales: 2\n",
        visible: true,
        description: "Casos mixtos",
      },
      {
        stdin: "1\n0 0\n",
        expectedStdout: "AUTOS\nTurnos peatonales: 0\n",
        visible: false,
        description: "Nadie espera",
      },
      {
        stdin: "3\n10 5\n0 1\n1 1\n",
        expectedStdout: "PEATONES\nPEATONES\nAUTOS\nTurnos peatonales: 2\n",
        visible: false,
        description: "Fronteras de las reglas",
      },
    ],
  },
  {
    slug: "ai-agente-con-memoria",
    title: "Termostato con memoria",
    description: "Un agente que guarda un estado interno y por eso responde distinto a la misma percepción.",
    prompt: `## Termostato con memoria (histéresis)

Un agente reactivo simple encendería y apagaría la calefacción a cada rato. Este agente **recuerda su modo** (empieza \`APAGADO\`):

- Si está \`APAGADO\` y la temperatura es menor que 18 → pasa a \`ENCENDIDO\`.
- Si está \`ENCENDIDO\` y la temperatura es 21 o más → pasa a \`APAGADO\`.
- En cualquier otro caso conserva su modo.

**Entrada**
- Línea 1: \`n\`.
- Siguientes \`n\` líneas: una temperatura entera.

**Salida**
- Por lectura: \`temperatura MODO\` (el modo después de decidir), por ejemplo \`17 ENCENDIDO\`.
- Al final: \`Encendidos: k\`, cuántas veces pasó de \`APAGADO\` a \`ENCENDIDO\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string modo = "APAGADO";
        int encendidos = 0;
        for (int i = 0; i < n; i++)
        {
            int t = int.Parse(Console.ReadLine());
            // TODO: actualiza el modo según las reglas
        }
        // TODO: imprime Encendidos
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string modo = "APAGADO";
        int encendidos = 0;
        for (int i = 0; i < n; i++)
        {
            int t = int.Parse(Console.ReadLine());
            if (modo == "APAGADO" && t < 18)
            {
                modo = "ENCENDIDO";
                encendidos++;
            }
            else if (modo == "ENCENDIDO" && t >= 21)
            {
                modo = "APAGADO";
            }
            Console.WriteLine(t + " " + modo);
        }
        Console.WriteLine("Encendidos: " + encendidos);
    }
}`,
    hints: [
      "¿Qué variable debe sobrevivir entre una lectura y la siguiente?",
      "Declara `modo` ANTES del ciclo y modifícalo sólo cuando se cumpla una transición.",
      "Con 19 °C el modo no cambia: depende de lo que el agente recuerda.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "5\n20\n17\n19\n21\n16\n",
        expectedStdout: "20 APAGADO\n17 ENCENDIDO\n19 ENCENDIDO\n21 APAGADO\n16 ENCENDIDO\nEncendidos: 2\n",
        visible: true,
        description: "Ciclo completo",
      },
      {
        stdin: "3\n18\n25\n30\n",
        expectedStdout: "18 APAGADO\n25 APAGADO\n30 APAGADO\nEncendidos: 0\n",
        visible: false,
        description: "Nunca enciende (18 no es menor que 18)",
      },
      {
        stdin: "4\n10\n20\n22\n17\n",
        expectedStdout: "10 ENCENDIDO\n20 ENCENDIDO\n22 APAGADO\n17 ENCENDIDO\nEncendidos: 2\n",
        visible: false,
        description: "La memoria mantiene encendido a 20",
      },
      {
        stdin: "2\n17\n18\n",
        expectedStdout: "17 ENCENDIDO\n18 ENCENDIDO\nEncendidos: 1\n",
        visible: false,
        description: "No se apaga antes de 21",
      },
    ],
  },
  {
    slug: "ai-medida-desempeno",
    title: "Medida de desempeño",
    description: "Evalúa una secuencia de acciones con una medida de desempeño que premia limpiar y castiga moverse.",
    prompt: `## Medida de desempeño de la aspiradora

Un agente se evalúa con una **medida de desempeño**. Calcula el puntaje de una secuencia de acciones en el mundo de dos celdas.

Después de **cada** acción:
1. Aplica la acción: \`ASPIRAR\` limpia la celda actual; \`DERECHA\` deja la aspiradora en B; \`IZQUIERDA\` la deja en A (aunque ya estuviera ahí).
2. Suma 1 punto por cada celda limpia (0, 1 o 2).
3. Si la acción fue \`DERECHA\` o \`IZQUIERDA\`, resta 1 punto (gasto de batería).

**Entrada**
- Línea 1: estado de A y de B (\`SUCIO\`/\`LIMPIO\`).
- Línea 2: ubicación inicial.
- Línea 3: \`n\`, número de acciones.
- Siguientes \`n\` líneas: una acción por línea.

**Salida**
- Una sola línea: \`Puntaje: p\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] estados = Console.ReadLine().Split(' ');
        bool limpiaA = estados[0] == "LIMPIO";
        bool limpiaB = estados[1] == "LIMPIO";
        string ubicacion = Console.ReadLine().Trim();
        int n = int.Parse(Console.ReadLine());
        int puntaje = 0;
        for (int i = 0; i < n; i++)
        {
            string accion = Console.ReadLine().Trim();
            // TODO: aplica la acción y actualiza el puntaje
        }
        Console.WriteLine("Puntaje: " + puntaje);
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        string[] estados = Console.ReadLine().Split(' ');
        bool limpiaA = estados[0] == "LIMPIO";
        bool limpiaB = estados[1] == "LIMPIO";
        string ubicacion = Console.ReadLine().Trim();
        int n = int.Parse(Console.ReadLine());
        int puntaje = 0;
        for (int i = 0; i < n; i++)
        {
            string accion = Console.ReadLine().Trim();
            if (accion == "ASPIRAR")
            {
                if (ubicacion == "A") limpiaA = true;
                else limpiaB = true;
            }
            else if (accion == "DERECHA")
            {
                ubicacion = "B";
                puntaje--;
            }
            else
            {
                ubicacion = "A";
                puntaje--;
            }
            if (limpiaA) puntaje++;
            if (limpiaB) puntaje++;
        }
        Console.WriteLine("Puntaje: " + puntaje);
    }
}`,
    hints: [
      "¿En qué momento se cuentan las celdas limpias: antes o después de aplicar la acción?",
      "Moverse cuesta 1 aunque no cambies de celda.",
      "Con 0 acciones el puntaje es 0.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      {
        stdin: "SUCIO SUCIO\nA\n4\nASPIRAR\nDERECHA\nASPIRAR\nIZQUIERDA\n",
        expectedStdout: "Puntaje: 4\n",
        visible: true,
        description: "Secuencia del agente reactivo",
      },
      {
        stdin: "LIMPIO SUCIO\nA\n3\nDERECHA\nASPIRAR\nASPIRAR\n",
        expectedStdout: "Puntaje: 4\n",
        visible: false,
        description: "Aspirar dos veces la misma celda",
      },
      {
        stdin: "SUCIO SUCIO\nB\n2\nIZQUIERDA\nIZQUIERDA\n",
        expectedStdout: "Puntaje: -2\n",
        visible: false,
        description: "Sólo moverse: puntaje negativo",
      },
      {
        stdin: "LIMPIO LIMPIO\nA\n0\n",
        expectedStdout: "Puntaje: 0\n",
        visible: false,
        description: "Sin acciones",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
