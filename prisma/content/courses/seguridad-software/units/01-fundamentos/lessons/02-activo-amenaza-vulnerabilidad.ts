import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "activo-amenaza-vulnerabilidad",
  title: "Activo, amenaza, vulnerabilidad y riesgo",
  description:
    "Distingue cuatro palabras que no son sinónimos y decide en código cuándo hay riesgo real.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cuatro palabras que no son sinónimos

- **Activo:** lo que vale y hay que proteger (la base de calificaciones, el servidor, la reputación del plantel).
- **Amenaza:** quién o qué podría causar daño (un alumno que quiere subir su promedio, un apagón).
- **Vulnerabilidad:** la debilidad que la amenaza aprovecharía (el panel con la contraseña por defecto \`admin/admin\`).
- **Riesgo:** la posibilidad de daño real. Existe cuando **una amenaza puede explotar una vulnerabilidad de un activo**.

Si cambias la contraseña por defecto, la amenaza sigue ahí (el alumno sigue queriendo su 10), pero el riesgo baja porque ya no hay por dónde entrar.`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto con su ejemplo en el sistema de control escolar.",
      pairs: [
        { left: "Activo", right: "La base de datos de calificaciones" },
        { left: "Amenaza", right: "Un alumno que quiere cambiar su promedio" },
        { left: "Vulnerabilidad", right: "El panel conserva la contraseña por defecto" },
        { left: "Riesgo", right: "Que ese alumno entre al panel y altere actas" },
      ],
      explanation:
        "El riesgo combina a los otros tres: alguien (amenaza) aprovecha una debilidad (vulnerabilidad) contra algo valioso (activo).",
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string activo = "portal_calificaciones";
        bool hayAmenaza = true;
        bool hayVulnerabilidad = false;

        Console.WriteLine("Activo: " + activo);
        if (hayAmenaza && hayVulnerabilidad)
            Console.WriteLine("Riesgo: SI");
        else
            Console.WriteLine("Riesgo: NO (falta amenaza o vulnerabilidad)");

        hayVulnerabilidad = true; // alguien dejo la clave por defecto
        Console.WriteLine("Tras el cambio: " + (hayAmenaza && hayVulnerabilidad ? "SI" : "NO"));
    }
}`,
      explanation:
        "La misma amenaza no produce riesgo mientras no exista una vulnerabilidad. En cuanto aparece la debilidad, la condición se cumple.",
      runnable: true,
      expectedOutput: `Activo: portal_calificaciones
Riesgo: NO (falta amenaza o vulnerabilidad)
Tras el cambio: SI`,
    },
    {
      type: "quiz",
      question:
        "Una PC del laboratorio no tiene parches, pero está desconectada de la red y no guarda ningún dato. ¿Qué describe mejor la situación?",
      options: [
        "Riesgo alto: toda vulnerabilidad es riesgo alto",
        "Hay vulnerabilidad, pero el riesgo es bajo: el activo vale poco y casi ninguna amenaza lo alcanza",
        "No hay vulnerabilidad porque está desconectada",
        "La PC es una amenaza",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Una vulnerabilidad sin amenaza que la alcance y sin activo valioso produce poco riesgo.",
        "",
        "La falta de parches sigue siendo una debilidad; lo que cambia es quién puede aprovecharla.",
        "La amenaza es quien causaría el daño, no el equipo.",
      ],
      explanation:
        "El riesgo depende de los tres elementos a la vez. Aquí hay vulnerabilidad, pero poco valor y poca exposición.",
    },
    {
      type: "fill_blank",
      prompt:
        "Sólo hay riesgo si existen amenaza **y** vulnerabilidad. Completa el operador lógico y la variable que decide si se suma el valor del activo.",
      template: `bool riesgo = hayAmenaza {{0}} hayVulnerabilidad;
if ({{1}})
{
    Console.WriteLine(activo + ": RIESGO " + valor);
    total += valor;
}`,
      blanks: [{ answer: "&&" }, { answer: "riesgo" }],
      explanation: "`&&` exige que ambas condiciones sean verdaderas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Dónde hay riesgo?

Lee un entero \`n\` y después \`n\` líneas con el formato:

\`activo amenaza vulnerabilidad valor\`

donde \`amenaza\` y \`vulnerabilidad\` valen \`SI\` o \`NO\`, y \`valor\` es un entero del 1 al 5 que indica cuánto vale el activo.

**Salida:** por cada activo imprime \`activo: RIESGO <valor>\` si hay amenaza **y** vulnerabilidad, o \`activo: SIN RIESGO\` en otro caso. Al final imprime \`Total expuesto: <suma>\`, la suma de los valores de los activos con riesgo.`,
        starterCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int total = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string activo = p[0];
            // TODO: interpreta amenaza, vulnerabilidad y valor; decide si hay riesgo
        }
        Console.WriteLine("Total expuesto: " + total);
    }
}`,
        solutionCode: `using System;

class Program
{
    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        int total = 0;
        for (int k = 0; k < n; k++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            string activo = p[0];
            bool amenaza = p[1] == "SI";
            bool vulnerabilidad = p[2] == "SI";
            int valor = int.Parse(p[3]);

            if (amenaza && vulnerabilidad)
            {
                Console.WriteLine(activo + ": RIESGO " + valor);
                total += valor;
            }
            else
            {
                Console.WriteLine(activo + ": SIN RIESGO");
            }
        }
        Console.WriteLine("Total expuesto: " + total);
    }
}`,
        hints: [
          "¿Qué posiciones del arreglo `p` tienen la amenaza, la vulnerabilidad y el valor?",
          "Convierte `\"SI\"` en `bool` comparando: `p[1] == \"SI\"`.",
          "Sólo sumas a `total` dentro de la rama con riesgo.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            stdin: "3\nservidor SI SI 5\nimpresora SI NO 2\nwifi SI SI 3\n",
            expectedStdout:
              "servidor: RIESGO 5\nimpresora: SIN RIESGO\nwifi: RIESGO 3\nTotal expuesto: 8\n",
            visible: true,
            description: "Mezcla de activos con y sin riesgo",
          },
          {
            stdin: "2\nbase NO SI 5\ncorreo NO NO 4\n",
            expectedStdout: "base: SIN RIESGO\ncorreo: SIN RIESGO\nTotal expuesto: 0\n",
            visible: false,
            description: "Sin amenaza no hay riesgo",
          },
          {
            stdin: "1\nportal SI SI 1\n",
            expectedStdout: "portal: RIESGO 1\nTotal expuesto: 1\n",
            visible: false,
            description: "Un solo activo con riesgo",
          },
        ],
      },
    },
  ],
});
