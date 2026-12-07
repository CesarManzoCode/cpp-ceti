import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "suma-binaria",
  title: "Suma binaria con acarreo",
  description:
    "Suma columna por columna, de derecha a izquierda, igual que en la primaria pero con dos dígitos.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Cuatro reglas

| Bits + acarreo | Resultado | Llevo |
| --- | --- | --- |
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 1 | 0 | 1 |
| 1 + 1 + 1 | 1 | 1 |

\`\`\`
  acarreo  110
     0110   (6)
   + 0111   (7)
   ------
     1101   (13)
\`\`\`

Si la columna suma \`s\` (0 a 3), el bit es \`s % 2\` y el acarreo \`s / 2\`.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a = "0110", b = "0111";
  string r = "0000";
  int acarreo = 0;
  for (int i = 3; i >= 0; i--) {
    int s = (a[i] - '0') + (b[i] - '0') + acarreo;
    r[i] = char('0' + s % 2);
    acarreo = s / 2;
  }
  cout << a << " + " << b << " = " << r << endl;
  cout << "Acarreo final: " << acarreo << endl;
  return 0;
}`,
      explanation:
        "El índice 3 es la columna de la derecha. En cada columna se suman los dos bits y el acarreo que viene de la columna anterior.",
      runnable: true,
      expectedOutput: `0110 + 0111 = 1101
Acarreo final: 0`,
    },
    {
      type: "quiz",
      question: "En una columna tienes 1 + 1 y además llega un acarreo de 1. ¿Qué escribes y qué llevas?",
      options: [
        "Escribo 0 y llevo 1",
        "Escribo 1 y llevo 1",
        "Escribo 1 y llevo 0",
        "Escribo 3",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso es 1 + 1 sin acarreo de entrada.",
        "",
        "1 + 1 + 1 = 3 = 11₂: sí hay acarreo.",
        "En binario no existe el dígito 3.",
      ],
      explanation: "1 + 1 + 1 = 3 = 11₂: escribes 1 y llevas 1.",
    },
    {
      type: "fill_blank",
      prompt:
        "`s` es la suma de la columna (0 a 3). Completa con los operadores que obtienen el bit resultado y el acarreo.",
      template: `int s = (a[i] - '0') + (b[i] - '0') + acarreo;
r[i] = char('0' + s {{0}} 2);
acarreo = s {{1}} 2;`,
      blanks: [
        { answer: "%", hint: "El residuo es el bit." },
        { answer: "/", hint: "El cociente es lo que llevas." },
      ],
      explanation: "s = 3 → bit 1, acarreo 1; s = 2 → bit 0, acarreo 1.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Sumador de cadenas binarias

Lee dos cadenas binarias **del mismo largo** (1 a 32 bits). Imprime su suma con el **mismo ancho** y, en otra línea, el acarreo final.

**Entrada**
\`\`\`
0110 0111
\`\`\`

**Salida**
\`\`\`
1101
Acarreo: 0
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a, b;
  cin >> a >> b;
  int n = a.size();
  string r(n, '0');
  int acarreo = 0;
  // TODO: suma columna por columna, de derecha a izquierda

  cout << r << endl;
  cout << "Acarreo: " << acarreo << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a, b;
  cin >> a >> b;
  int n = a.size();
  string r(n, '0');
  int acarreo = 0;
  for (int i = n - 1; i >= 0; i--) {
    int s = (a[i] - '0') + (b[i] - '0') + acarreo;
    r[i] = char('0' + s % 2);
    acarreo = s / 2;
  }
  cout << r << endl;
  cout << "Acarreo: " << acarreo << endl;
  return 0;
}`,
        hints: [
          "¿En qué índice está la columna de la derecha?",
          "Recorre de `n - 1` hasta 0 sumando los dos bits y el acarreo.",
          "Bit: `s % 2`; acarreo: `s / 2`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "0110 0111\n", expectedStdout: "1101\nAcarreo: 0\n", visible: true, description: "6 + 7" },
          { stdin: "1111 0001\n", expectedStdout: "0000\nAcarreo: 1\n", visible: false, description: "Se desborda" },
          { stdin: "1 1\n", expectedStdout: "0\nAcarreo: 1\n", visible: false, description: "Un bit" },
          { stdin: "10101010 01010101\n", expectedStdout: "11111111\nAcarreo: 0\n", visible: false, description: "Sin acarreos" },
          { stdin: "0011 0011\n", expectedStdout: "0110\nAcarreo: 0\n", visible: false, description: "Acarreo en cadena" },
        ],
      },
    },
  ],
});
