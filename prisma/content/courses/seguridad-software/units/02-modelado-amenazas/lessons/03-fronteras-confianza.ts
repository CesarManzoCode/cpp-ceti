import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "fronteras-confianza",
  title: "Flujo de datos y fronteras de confianza",
  description:
    "Marca dónde cambia el nivel de confianza y decide si un dato se valida o se filtra.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Dónde cambia la confianza?

Un **diagrama de flujo de datos** tiene entidades externas (el alumno), procesos (el servicio de calificaciones), almacenes (la base) y flujos (las flechas).

Una **frontera de confianza** es la línea donde un dato pasa de una zona a otra con distinto nivel de confianza. Usaremos:

| Zona | Confianza |
| --- | --- |
| \`INTERNET\` | 0 |
| \`DMZ\` | 1 |
| \`APP\` | 2 |
| \`BD\` | 3 |

- Dato que **sube** de confianza (INTERNET → APP): se **valida** antes de usarlo.
- Dato que **baja** (BD → INTERNET): se **filtra**, para no entregar más de lo necesario.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static int Confianza(string zona)
    {
        if (zona == "INTERNET") return 0;
        if (zona == "DMZ") return 1;
        if (zona == "APP") return 2;
        if (zona == "BD") return 3;
        return -1;
    }

    static void Main()
    {
        Console.WriteLine("INTERNET=" + Confianza("INTERNET"));
        Console.WriteLine("APP=" + Confianza("APP"));
        Console.WriteLine("Cruza frontera INTERNET->APP: " + (Confianza("INTERNET") != Confianza("APP")));
    }
}`,
      explanation:
        "Al convertir cada zona en un número, decidir si un flujo cruza una frontera es comparar dos enteros. Un `bool` concatenado se imprime como `True` o `False`.",
      runnable: true,
      expectedOutput: `INTERNET=0
APP=2
Cruza frontera INTERNET->APP: True`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada elemento del diagrama con su ejemplo.",
      pairs: [
        { left: "Entidad externa", right: "El alumno con su navegador" },
        { left: "Proceso", right: "El servicio que calcula promedios" },
        { left: "Almacén de datos", right: "La tabla de calificaciones" },
        { left: "Frontera de confianza", right: "La línea entre Internet y el servidor del plantel" },
      ],
    },
    {
      type: "quiz",
      question:
        "Un dato viaja de la base de datos (BD) hacia el navegador del alumno (INTERNET). ¿Qué debe hacer el sistema?",
      options: [
        "Nada: los datos de la base son confiables",
        "Filtrar lo que sale: enviar sólo los campos necesarios",
        "Validar el dato como si viniera de Internet",
        "Cifrarlo con César",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Que el origen sea confiable no significa que el destino deba verlo todo.",
        "",
        "Validar es para lo que entra a una zona más confiable.",
        "César no protege nada; además, el problema es cuánto se entrega.",
      ],
      explanation: "Hacia una zona de menos confianza, el riesgo es la divulgación: se filtra la salida.",
    },
    {
      type: "fill_blank",
      prompt: "Completa las dos acciones según la dirección del flujo.",
      template: `if (Confianza(origen) < Confianza(destino)) accion = "{{0}}";
else if (Confianza(origen) > Confianza(destino)) accion = "{{1}}";
else accion = "SIN FRONTERA";`,
      blanks: [{ answer: "VALIDAR" }, { answer: "FILTRAR" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Revisión de flujos

Lee \`n\` y después \`n\` flujos \`origen destino dato\`, con zonas \`INTERNET\` (0), \`DMZ\` (1), \`APP\` (2) y \`BD\` (3).

Por cada flujo imprime:

- \`VALIDAR <dato>\` si la confianza del origen es **menor** que la del destino.
- \`FILTRAR <dato>\` si es **mayor**.
- \`SIN FRONTERA <dato>\` si es igual.

Al final imprime \`Fronteras cruzadas: <k>\`, donde \`k\` cuenta los flujos que validan o filtran.`,
        starterCode: `using System;

class Program
{
    static int Confianza(string zona)
    {
        // TODO: INTERNET 0, DMZ 1, APP 2, BD 3
        return -1;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int cruces = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            // TODO: compara la confianza de origen y destino
        }
        Console.WriteLine("Fronteras cruzadas: " + cruces);
    }
}`,
        solutionCode: `using System;

class Program
{
    static int Confianza(string zona)
    {
        if (zona == "INTERNET") return 0;
        if (zona == "DMZ") return 1;
        if (zona == "APP") return 2;
        if (zona == "BD") return 3;
        return -1;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int cruces = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int origen = Confianza(p[0]);
            int destino = Confianza(p[1]);
            string dato = p[2];

            if (origen < destino)
            {
                Console.WriteLine("VALIDAR " + dato);
                cruces++;
            }
            else if (origen > destino)
            {
                Console.WriteLine("FILTRAR " + dato);
                cruces++;
            }
            else
            {
                Console.WriteLine("SIN FRONTERA " + dato);
            }
        }
        Console.WriteLine("Fronteras cruzadas: " + cruces);
    }
}`,
        hints: [
          "¿Qué te dice comparar los dos números de confianza?",
          "Menor → sube de confianza → `VALIDAR`; mayor → baja → `FILTRAR`.",
          "Sólo los flujos entre zonas distintas suman a `cruces`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nINTERNET APP formulario\nAPP BD consulta\nAPP INTERNET respuesta\n",
            expectedStdout: "VALIDAR formulario\nVALIDAR consulta\nFILTRAR respuesta\nFronteras cruzadas: 3\n",
            visible: true,
            description: "Entrada, consulta y respuesta",
          },
          {
            stdin: "2\nAPP APP cache\nBD APP filas\n",
            expectedStdout: "SIN FRONTERA cache\nFILTRAR filas\nFronteras cruzadas: 1\n",
            visible: false,
            description: "Misma zona y salida de la base",
          },
          {
            stdin: "1\nDMZ APP peticion\n",
            expectedStdout: "VALIDAR peticion\nFronteras cruzadas: 1\n",
            visible: false,
            description: "Desde la DMZ",
          },
        ],
      },
    },
  ],
});
