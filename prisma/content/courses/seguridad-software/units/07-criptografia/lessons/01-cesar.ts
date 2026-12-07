import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "cesar",
  title: "César: clave y espacio de claves",
  description:
    "Implementa el cifrado César para entender qué es una clave y por qué 26 claves no protegen nada.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Recorrer el alfabeto

El cifrado César recorre cada letra \`k\` posiciones: con \`k = 3\`, \`A → D\`, \`B → E\`, …, \`Z → C\` (da la vuelta).

- **Algoritmo:** recorrer letras. Es público.
- **Clave:** el número \`k\`. Es lo único secreto.
- **Espacio de claves:** cuántas claves distintas existen. En César son **26**.

Con 26 claves, un atacante las prueba todas en un instante (**fuerza bruta**). Por eso César sirve para entender conceptos, nunca para proteger datos.

Fórmula para mayúsculas: \`nueva = 'A' + (c - 'A' + k) % 26\`.`,
    },
    {
      type: "code_example",
      code: `using System;
using System.Text;

class Program
{
    static string Cifrar(string texto, int k)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in texto)
        {
            if (c >= 'A' && c <= 'Z') sb.Append((char)('A' + (c - 'A' + k) % 26));
            else sb.Append(c);
        }
        return sb.ToString();
    }

    static void Main()
    {
        Console.WriteLine(Cifrar("HOLA", 3));
        Console.WriteLine(Cifrar("XYZ", 3));
        Console.WriteLine("Claves posibles: 26");
    }
}`,
      explanation:
        "`c - 'A'` convierte la letra en un número de 0 a 25; `% 26` da la vuelta al alfabeto; sumar `'A'` y convertir a `char` regresa a letra.",
      runnable: true,
      expectedOutput: `KROD
ABC
Claves posibles: 26`,
    },
    {
      type: "quiz",
      question: "¿Por qué el cifrado César es inseguro aunque el algoritmo fuera secreto?",
      options: [
        "Porque usa letras mayúsculas",
        "Porque sólo hay 26 claves y probarlas todas es inmediato",
        "Porque no tiene sal",
        "Porque es muy lento",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Las mayúsculas no son el problema.",
        "",
        "La sal es un concepto de hash de contraseñas, no de este cifrado.",
        "Es rapidísimo; eso también ayuda al atacante.",
      ],
      explanation: "Un espacio de claves pequeño se agota por fuerza bruta. Además, el algoritmo nunca debe ser lo secreto.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: el corrimiento se normaliza para aceptar claves negativas o mayores que 26, y las minúsculas usan su propia base.",
      template: `int corrimiento = ((k % 26) + {{0}}) % 26;
if (c >= 'a' && c <= 'z') sb.Append((char)('a' + (c - '{{1}}' + corrimiento) % 26));`,
      blanks: [{ answer: "26" }, { answer: "a" }],
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Cifrar y descifrar con César

Lee tres líneas: el modo (\`C\` para cifrar, \`D\` para descifrar), la clave \`k\` (entero, puede ser negativo o mayor que 25) y el texto.

- Normaliza el corrimiento: \`((k % 26) + 26) % 26\`. Para descifrar usa \`(26 - corrimiento) % 26\`.
- Recorre las mayúsculas \`A\`–\`Z\` y las minúsculas \`a\`–\`z\`, **conservando** si eran mayúsculas o minúsculas.
- Cualquier otro carácter (espacios, signos, dígitos) se copia igual.

**Salida:** el texto resultante en una línea.`,
        starterCode: `using System;
using System.Text;

class Program
{
    static char Desplazar(char c, int corrimiento)
    {
        // TODO: mayusculas, minusculas y el resto
        return c;
    }

    static void Main()
    {
        string modo = Console.ReadLine().Trim();
        int k = int.Parse(Console.ReadLine());
        string texto = Console.ReadLine();
        // TODO: normaliza el corrimiento y transforma el texto
        Console.WriteLine(texto);
    }
}`,
        solutionCode: `using System;
using System.Text;

class Program
{
    static char Desplazar(char c, int corrimiento)
    {
        if (c >= 'A' && c <= 'Z') return (char)('A' + (c - 'A' + corrimiento) % 26);
        if (c >= 'a' && c <= 'z') return (char)('a' + (c - 'a' + corrimiento) % 26);
        return c;
    }

    static void Main()
    {
        string modo = Console.ReadLine().Trim();
        int k = int.Parse(Console.ReadLine());
        string texto = Console.ReadLine();

        int corrimiento = ((k % 26) + 26) % 26;
        if (modo == "D") corrimiento = (26 - corrimiento) % 26;

        StringBuilder sb = new StringBuilder();
        foreach (char c in texto)
        {
            sb.Append(Desplazar(c, corrimiento));
        }
        Console.WriteLine(sb.ToString());
    }
}`,
        hints: [
          "¿Cuánto vale `-1 % 26` en C#?",
          "Vale `-1`: por eso se suma 26 y se vuelve a aplicar `% 26`.",
          "Descifrar con `k` es lo mismo que cifrar con `26 - k`.",
        ],
        difficulty: "medium",
        xpReward: 28,
        testCases: [
          {
            stdin: "C\n3\nHola, CETI!\n",
            expectedStdout: "Krod, FHWL!\n",
            visible: true,
            description: "Mayúsculas, minúsculas y signos",
          },
          {
            stdin: "D\n3\nKrod, FHWL!\n",
            expectedStdout: "Hola, CETI!\n",
            visible: false,
            description: "Descifrar regresa el original",
          },
          {
            stdin: "C\n29\nxyz ABC\n",
            expectedStdout: "abc DEF\n",
            visible: false,
            description: "Clave mayor que 26 y vuelta al alfabeto",
          },
          {
            stdin: "D\n1\nA\n",
            expectedStdout: "Z\n",
            visible: false,
            description: "Vuelta hacia atrás",
          },
        ],
      },
    },
  ],
});
