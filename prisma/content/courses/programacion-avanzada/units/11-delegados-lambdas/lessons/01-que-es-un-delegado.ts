import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "que-es-un-delegado",
  title: "Un delegado guarda un método",
  description:
    "Declara un tipo delegado, asígnale métodos con la misma firma y elige en tiempo de ejecución cuál se invoca.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Variables que guardan comportamiento

Hasta ahora una variable guardaba **datos**: un \`int\`, un \`string\`, un objeto. Un **delegado** es un tipo cuyas variables guardan **métodos**.

\`\`\`csharp
delegate int Operacion(int a, int b);
\`\`\`

Esa línea dice: "una \`Operacion\` es cualquier método que recibe dos \`int\` y devuelve un \`int\`". Después puedes escribir:

\`\`\`csharp
Operacion op = Sumar;     // sin paréntesis: no lo llamas, lo guardas
int r = op(6, 4);         // ahora sí se invoca Sumar(6, 4)
\`\`\`

La **firma** manda: si \`Sumar\` recibiera tres parámetros o devolviera \`double\`, no compilaría.`,
    },
    {
      type: "code_example",
      code: `using System;

delegate int Operacion(int a, int b);

class Program
{
    static int Sumar(int a, int b) { return a + b; }
    static int Multiplicar(int a, int b) { return a * b; }

    static void Main()
    {
        Operacion op = Sumar;
        Console.WriteLine(op(6, 4));

        op = Multiplicar;
        Console.WriteLine(op(6, 4));
    }
}`,
      explanation:
        "La misma variable `op` se invoca dos veces con los mismos argumentos, pero ejecuta un método distinto cada vez: primero `Sumar` y luego `Multiplicar`.",
      runnable: true,
      expectedOutput: `10
24`,
    },
    {
      type: "quiz",
      question:
        "Con `delegate int Operacion(int a, int b);`, ¿qué métodos puedes asignar a una variable `Operacion`?",
      options: [
        "Cualquier método estático, sin importar sus parámetros.",
        "Métodos que reciben dos `int` y devuelven un `int`.",
        "Sólo métodos que se llamen `Operacion`.",
        "Sólo métodos que devuelvan `void`.",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "La firma importa: un método con otros parámetros no compila al asignarlo.",
        "",
        "El nombre del método no importa; importa su firma.",
        "El delegado declara que devuelve `int`; un método `void` no encaja.",
      ],
      explanation:
        "Un delegado es un contrato de firma: tipos y número de parámetros más tipo de retorno.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la declaración del tipo delegado `Regla` y úsalo como tipo de la variable `r`.",
      template: `{{0}} bool Regla(int valor);

class Program
{
    static bool EsPar(int valor) { return valor % 2 == 0; }

    static void Main()
    {
        {{1}} r = EsPar;
        Console.WriteLine(r(8));
    }
}`,
      blanks: [{ answer: "delegate" }, { answer: "Regla" }],
      explanation:
        "`delegate` declara el tipo; después `Regla` se usa como cualquier otro tipo de variable.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada línea con lo que hace.",
      pairs: [
        { left: "delegate int Operacion(int a, int b);", right: "Declara un tipo de método" },
        { left: "Operacion op = Sumar;", right: "Guarda el método sin llamarlo" },
        { left: "op(6, 4)", right: "Invoca el método guardado" },
        { left: "op = Multiplicar;", right: "Cambia el comportamiento en ejecución" },
      ],
      explanation:
        "Sin paréntesis guardas el método; con paréntesis y argumentos lo ejecutas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Calculadora con delegados

Declara \`delegate int Operacion(int a, int b);\` y cuatro métodos estáticos: \`Sumar\`, \`Restar\`, \`Multiplicar\` y \`Mayor\` (devuelve el mayor de los dos).

Escribe \`static Operacion Elegir(string nombre)\` que devuelva el método que corresponde a \`SUMA\`, \`RESTA\`, \`MULT\` o \`MAX\`. \`Main\` no debe tener un \`if\` por operación: sólo llama a \`Elegir\` y luego invoca el delegado.

**Entrada**

- Línea 1: \`n\`, el número de operaciones.
- Siguientes \`n\` líneas: \`OPERACION a b\` (por ejemplo \`SUMA 7 3\`).

**Salida**

Una línea por operación con el resultado entero.

\`\`\`
10
4
20
\`\`\``,
        starterCode: `using System;

delegate int Operacion(int a, int b);

class Program
{
    // TODO: Sumar, Restar, Multiplicar y Mayor

    static Operacion Elegir(string nombre)
    {
        // TODO: devuelve el método que corresponde al nombre
        return null;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            // TODO: elige la operación e imprime op(a, b)
        }
    }
}`,
        solutionCode: `using System;

delegate int Operacion(int a, int b);

class Program
{
    static int Sumar(int a, int b) { return a + b; }
    static int Restar(int a, int b) { return a - b; }
    static int Multiplicar(int a, int b) { return a * b; }
    static int Mayor(int a, int b) { return a > b ? a : b; }

    static Operacion Elegir(string nombre)
    {
        if (nombre == "SUMA") return Sumar;
        if (nombre == "RESTA") return Restar;
        if (nombre == "MULT") return Multiplicar;
        return Mayor;
    }

    static void Main()
    {
        int n = int.Parse(Console.ReadLine());
        for (int i = 0; i < n; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');
            Operacion op = Elegir(partes[0]);
            int a = int.Parse(partes[1]);
            int b = int.Parse(partes[2]);
            Console.WriteLine(op(a, b));
        }
    }
}`,
        hints: [
          "¿Qué tipo de retorno tiene `Elegir` y qué escribes después de `return` para devolver un método sin llamarlo?",
          "`return Sumar;` (sin paréntesis) convierte el método en un `Operacion`.",
          "En `Main`: `Operacion op = Elegir(partes[0]);` y luego `Console.WriteLine(op(a, b));`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          {
            visible: true,
            stdin: "3\nSUMA 7 3\nRESTA 7 3\nMULT 4 5\n",
            expectedStdout: "10\n4\n20\n",
            description: "Suma, resta y multiplicación",
          },
          {
            visible: false,
            stdin: "2\nMAX 4 9\nRESTA 2 10\n",
            expectedStdout: "9\n-8\n",
            description: "Mayor y resta negativa",
          },
          {
            visible: false,
            stdin: "2\nMAX -5 -2\nSUMA -5 -2\n",
            expectedStdout: "-2\n-7\n",
            description: "Negativos",
          },
          {
            visible: false,
            stdin: "1\nMULT -3 0\n",
            expectedStdout: "0\n",
            description: "Multiplicar por cero",
          },
        ],
      },
    },
  ],
});
