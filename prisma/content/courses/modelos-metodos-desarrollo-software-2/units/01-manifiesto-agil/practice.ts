import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "mm2-stacey-clasificar",
    title: "¿Predictivo o empírico?",
    description: "Clasifica proyectos según la incertidumbre de requisitos y de tecnología.",
    prompt: `## Clasifica proyectos por incertidumbre

Para cada proyecto recibes la incertidumbre de requisitos \`r\` y de tecnología \`t\` (ambas de 1 a 10).

**Entrada:** una línea con \`n\`; después \`n\` líneas \`nombre r t\`.

**Reglas (aplica la primera que se cumpla):**
1. \`r >= 8\` y \`t >= 8\` → \`CAÓTICO\`
2. \`r <= 3\` y \`t <= 3\` → \`SIMPLE\`
3. \`r <= 5\` y \`t <= 5\` → \`COMPLICADO\`
4. En otro caso → \`COMPLEJO\`

**Salida:** una línea por proyecto: \`nombre -> CATEGORIA\`.

Los proyectos COMPLEJOS son el terreno natural de Scrum; los SIMPLES pueden planearse de forma predictiva.`,
    starterCode: `using System;

class Program
{
    static string Clasificar(int r, int t)
    {
        // TODO: aplica las reglas en orden
        return "";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            // TODO: imprime nombre -> categoría
        }
    }
}`,
    solutionCode: `using System;

class Program
{
    static string Clasificar(int r, int t)
    {
        if (r >= 8 && t >= 8)
        {
            return "CAÓTICO";
        }
        if (r <= 3 && t <= 3)
        {
            return "SIMPLE";
        }
        if (r <= 5 && t <= 5)
        {
            return "COMPLICADO";
        }
        return "COMPLEJO";
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] datos = Console.ReadLine().Split(' ');
            string nombre = datos[0];
            int r = int.Parse(datos[1]);
            int t = int.Parse(datos[2]);
            Console.WriteLine(nombre + " -> " + Clasificar(r, t));
        }
    }
}`,
    hints: [
      "¿Por qué importa el orden en que revisas las reglas?",
      "Un `return` en cada regla hace que sólo se aplique la primera que se cumple.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "3\nNomina 2 2\nAppCafeteria 7 4\nRobotTaller 9 9\n",
        expectedStdout: "Nomina -> SIMPLE\nAppCafeteria -> COMPLEJO\nRobotTaller -> CAÓTICO\n",
        visible: true,
        description: "Una categoría de cada tipo",
      },
      {
        stdin: "2\nInventario 4 5\nPortal 3 6\n",
        expectedStdout: "Inventario -> COMPLICADO\nPortal -> COMPLEJO\n",
        visible: false,
        description: "Fronteras de COMPLICADO",
      },
      {
        stdin: "2\nKiosco 3 3\nDron 8 7\n",
        expectedStdout: "Kiosco -> SIMPLE\nDron -> COMPLEJO\n",
        visible: false,
        description: "Fronteras de SIMPLE y CAÓTICO",
      },
    ],
  },
  {
    slug: "mm2-entregas-frecuentes",
    title: "Entregas frecuentes",
    description: "Mide el mayor intervalo entre entregas de software funcionando.",
    prompt: `## ¿Entregamos con frecuencia?

El equipo acordó no pasar más de \`L\` días sin entregar software funcionando. El proyecto inicia el día 0.

**Entrada:**
1. Una línea con \`L\`.
2. Una línea con \`n\`.
3. Una línea con \`n\` días de entrega en orden ascendente (todos mayores que 0).

**Cálculo:** los intervalos son del día 0 a la primera entrega y entre cada entrega y la siguiente.

**Salida (exacta):**
\`\`\`
Mayor intervalo: X días
CUMPLE
\`\`\`
o, si \`X > L\`, la segunda línea es \`NO CUMPLE: entrega más seguido\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] dias = Console.ReadLine().Split(' ');

        int anterior = 0;
        int mayor = 0;
        // TODO: recorre las entregas y guarda el intervalo más grande

        Console.WriteLine("Mayor intervalo: " + mayor + " días");
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int limite = int.Parse(Console.ReadLine());
        int n = int.Parse(Console.ReadLine());
        string[] dias = Console.ReadLine().Split(' ');

        int anterior = 0;
        int mayor = 0;
        for (int i = 0; i < n; i++)
        {
            int dia = int.Parse(dias[i]);
            int intervalo = dia - anterior;
            if (intervalo > mayor)
            {
                mayor = intervalo;
            }
            anterior = dia;
        }

        Console.WriteLine("Mayor intervalo: " + mayor + " días");
        if (mayor > limite)
        {
            Console.WriteLine("NO CUMPLE: entrega más seguido");
        }
        else
        {
            Console.WriteLine("CUMPLE");
        }
    }
}`,
    hints: [
      "¿Desde qué día se mide el primer intervalo?",
      "Guarda el día de la entrega anterior en una variable que empieza en 0.",
    ],
    difficulty: "easy",
    xpReward: 22,
    testCases: [
      {
        stdin: "30\n4\n14 28 70 84\n",
        expectedStdout: "Mayor intervalo: 42 días\nNO CUMPLE: entrega más seguido\n",
        visible: true,
        description: "Un hueco largo a mitad del proyecto",
      },
      {
        stdin: "30\n3\n30 60 90\n",
        expectedStdout: "Mayor intervalo: 30 días\nCUMPLE\n",
        visible: false,
        description: "Justo en el límite",
      },
      {
        stdin: "15\n1\n10\n",
        expectedStdout: "Mayor intervalo: 10 días\nCUMPLE\n",
        visible: false,
        description: "Una sola entrega",
      },
    ],
  },
  {
    slug: "mm2-avance-real",
    title: "Avance reportado vs. software funcionando",
    description: "Compara el porcentaje que reporta el equipo con lo que realmente funciona.",
    prompt: `## El software funcionando es la medida del progreso

Cada función tiene un porcentaje de código escrito y dos banderas: si ya está probada y si ya está integrada.

**Entrada:** una línea con \`n\`; después \`n\` líneas \`nombre|porcentaje|probada|integrada\` (las banderas son \`SI\` o \`NO\`).

Una función **funciona** sólo si su porcentaje es 100, está probada (\`SI\`) e integrada (\`SI\`).

**Salida:**
1. \`Avance reportado: X%\`, donde X es el promedio entero (división entera) de los porcentajes.
2. \`Funcionando: k de n\`.
3. Por cada función que no funciona, en el orden de entrada: \`No cuenta: nombre\`.`,
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] nombres = new string[n];
        bool[] funciona = new bool[n];
        int suma = 0;

        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            nombres[i] = partes[0];
            // TODO: acumula el porcentaje y decide si funciona
        }

        // TODO: imprime el reporte
    }
}`,
    solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        string[] nombres = new string[n];
        bool[] funciona = new bool[n];
        int suma = 0;
        int funcionando = 0;

        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split('|');
            nombres[i] = partes[0];
            int porcentaje = int.Parse(partes[1]);
            suma += porcentaje;
            funciona[i] = porcentaje == 100 && partes[2] == "SI" && partes[3] == "SI";
            if (funciona[i])
            {
                funcionando++;
            }
        }

        Console.WriteLine("Avance reportado: " + (suma / n) + "%");
        Console.WriteLine("Funcionando: " + funcionando + " de " + n);
        for (int i = 0; i < n; i++)
        {
            if (!funciona[i])
            {
                Console.WriteLine("No cuenta: " + nombres[i]);
            }
        }
    }
}`,
    hints: [
      "¿Qué tres condiciones deben cumplirse a la vez para que una función cuente?",
      "Guarda los nombres y un `bool` por función para listarlas después del resumen.",
    ],
    difficulty: "medium",
    xpReward: 28,
    testCases: [
      {
        stdin: "3\nInscripcion|100|SI|SI\nHorario|100|SI|NO\nBoleta|20|NO|NO\n",
        expectedStdout:
          "Avance reportado: 73%\nFuncionando: 1 de 3\nNo cuenta: Horario\nNo cuenta: Boleta\n",
        visible: true,
        description: "El reporte exagera el avance",
      },
      {
        stdin: "2\nLogin|100|SI|SI\nPerfil|100|SI|SI\n",
        expectedStdout: "Avance reportado: 100%\nFuncionando: 2 de 2\n",
        visible: false,
        description: "Todo funciona",
      },
      {
        stdin: "1\nPagos|90|SI|SI\n",
        expectedStdout: "Avance reportado: 90%\nFuncionando: 0 de 1\nNo cuenta: Pagos\n",
        visible: false,
        description: "Casi terminado no cuenta",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
