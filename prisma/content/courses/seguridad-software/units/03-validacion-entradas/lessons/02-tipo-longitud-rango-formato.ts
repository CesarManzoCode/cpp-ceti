import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "tipo-longitud-rango-formato",
  title: "Tipo, longitud, rango y formato",
  description:
    "Aplica las cuatro revisiones básicas a cada campo y reporta exactamente cuál falla.",
  estimatedMinutes: 16,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Cuatro preguntas por campo

| Revisión | Pregunta | Ejemplo |
| --- | --- | --- |
| **Tipo** | ¿Es del tipo esperado? | La edad es un entero, no \`"diecisiete"\`. |
| **Longitud** | ¿Tiene el tamaño correcto? | El número de control tiene 8 caracteres. |
| **Rango** | ¿Está entre los límites? | La edad va de 15 a 60. |
| **Formato** | ¿Coincide con el patrón? | El número de control son sólo dígitos. |

En C#, \`int.Parse\` **lanza una excepción** con texto no numérico; \`int.TryParse\` regresa \`false\` y te deja decidir qué responder.`,
    },
    {
      type: "code_example",
      code: `using System;

class Program
{
    static void Main()
    {
        string[] entradas = { "17", "diecisiete", "200", "-5" };
        foreach (string e in entradas)
        {
            int edad;
            if (!int.TryParse(e, out edad))
                Console.WriteLine(e + ": ERROR TIPO");
            else if (edad < 15 || edad > 60)
                Console.WriteLine(e + ": ERROR RANGO");
            else
                Console.WriteLine(e + ": OK");
        }
    }
}`,
      explanation:
        "Primero el tipo (si no es número, no tiene sentido hablar de rango) y después el rango. `-5` sí es un entero válido, pero está fuera de los límites.",
      runnable: true,
      expectedOutput: `17: OK
diecisiete: ERROR TIPO
200: ERROR RANGO
-5: ERROR RANGO`,
    },
    {
      type: "matching",
      prompt: "Relaciona cada revisión con su pregunta.",
      pairs: [
        { left: "Tipo", right: "¿Se puede convertir a entero?" },
        { left: "Longitud", right: "¿Tiene exactamente 8 caracteres?" },
        { left: "Rango", right: "¿Está entre 15 y 60?" },
        { left: "Formato", right: "¿Son sólo dígitos?" },
      ],
    },
    {
      type: "quiz",
      question: "¿Qué ocurre con `int.Parse(\"abc\")`?",
      options: [
        "Regresa 0",
        "Lanza una excepción `FormatException`",
        "Regresa -1",
        "Regresa `false`",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso sería lo que deja `TryParse` en su variable `out`, no lo que hace `Parse`.",
        "",
        "Ninguno de los dos métodos usa -1 como señal de error.",
        "Quien regresa `bool` es `int.TryParse`.",
      ],
      explanation:
        "Una excepción no atrapada tumba la petición. Con datos del usuario usa `TryParse` y responde un error controlado.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la conversión segura que no lanza excepciones.",
      template: `if (!int.{{0}}(texto, {{1}} int edad))
{
    return "ERROR TIPO";
}`,
      blanks: [{ answer: "TryParse" }, { answer: "out" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Registro de alumno

Lee tres líneas: número de control, edad y semestre (aplica \`Trim()\` a cada una).

Reglas, en este orden:

- **control:** si no mide exactamente 8 caracteres → \`ERROR LONGITUD\`; si algún carácter no es dígito \`0\`–\`9\` → \`ERROR FORMATO\`; si no → \`OK\`.
- **edad:** si no es entero → \`ERROR TIPO\`; si no está entre 15 y 60 → \`ERROR RANGO\`; si no → \`OK\`.
- **semestre:** si no es entero → \`ERROR TIPO\`; si no está entre 1 y 8 → \`ERROR RANGO\`; si no → \`OK\`.

**Salida:**

\`\`\`
control: <resultado>
edad: <resultado>
semestre: <resultado>
REGISTRO VALIDO
\`\`\`

La última línea es \`REGISTRO VALIDO\` si los tres son \`OK\`, o \`REGISTRO RECHAZADO\` si no.`,
        starterCode: `using System;

class Program
{
    static string ValidarControl(string s)
    {
        // TODO: longitud y formato
        return "OK";
    }

    static string ValidarEntero(string s, int min, int max)
    {
        // TODO: tipo y rango
        return "OK";
    }

    static void Main()
    {
        string control = Console.ReadLine().Trim();
        string edad = Console.ReadLine().Trim();
        string semestre = Console.ReadLine().Trim();
        // TODO: valida e imprime
    }
}`,
        solutionCode: `using System;

class Program
{
    static string ValidarControl(string s)
    {
        if (s.Length != 8) return "ERROR LONGITUD";
        foreach (char c in s)
        {
            if (c < '0' || c > '9') return "ERROR FORMATO";
        }
        return "OK";
    }

    static string ValidarEntero(string s, int min, int max)
    {
        int valor;
        if (!int.TryParse(s, out valor)) return "ERROR TIPO";
        if (valor < min || valor > max) return "ERROR RANGO";
        return "OK";
    }

    static void Main()
    {
        string control = Console.ReadLine().Trim();
        string edad = Console.ReadLine().Trim();
        string semestre = Console.ReadLine().Trim();

        string r1 = ValidarControl(control);
        string r2 = ValidarEntero(edad, 15, 60);
        string r3 = ValidarEntero(semestre, 1, 8);

        Console.WriteLine("control: " + r1);
        Console.WriteLine("edad: " + r2);
        Console.WriteLine("semestre: " + r3);

        if (r1 == "OK" && r2 == "OK" && r3 == "OK")
            Console.WriteLine("REGISTRO VALIDO");
        else
            Console.WriteLine("REGISTRO RECHAZADO");
    }
}`,
        hints: [
          "¿Puedes reutilizar una sola función para la edad y el semestre?",
          "`ValidarEntero(s, min, max)` recibe los límites como parámetros.",
          "Valida los tres campos siempre: el usuario necesita saber todos sus errores, no sólo el primero.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "21300456\n17\n3\n",
            expectedStdout: "control: OK\nedad: OK\nsemestre: OK\nREGISTRO VALIDO\n",
            visible: true,
            description: "Todo correcto",
          },
          {
            stdin: "2130045\ndiecisiete\n9\n",
            expectedStdout:
              "control: ERROR LONGITUD\nedad: ERROR TIPO\nsemestre: ERROR RANGO\nREGISTRO RECHAZADO\n",
            visible: false,
            description: "Un error distinto en cada campo",
          },
          {
            stdin: "2130A456\n70\n8\n",
            expectedStdout:
              "control: ERROR FORMATO\nedad: ERROR RANGO\nsemestre: OK\nREGISTRO RECHAZADO\n",
            visible: false,
            description: "Letra en el control y edad alta",
          },
          {
            stdin: "00000000\n15\n1\n",
            expectedStdout: "control: OK\nedad: OK\nsemestre: OK\nREGISTRO VALIDO\n",
            visible: false,
            description: "Fronteras inferiores",
          },
        ],
      },
    },
  ],
});
