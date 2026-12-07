import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "nand-nor-xor",
  title: "NAND, NOR y XOR",
  description:
    "Conoce las compuertas derivadas y construye cualquier otra usando sólo NAND.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Compuertas derivadas

| A | B | NAND | NOR | XOR | XNOR |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |

- **NAND** = NOT(AND), **NOR** = NOT(OR).
- **XOR** vale 1 cuando las entradas son **distintas**; XNOR cuando son iguales.

NAND es **universal**: con ella sola armas NOT (\`NAND(a, a)\`), AND (\`NOT(NAND(a, b))\`) y OR. Por eso las fábricas de chips la usan como bloque base.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int NAND(int a, int b) { return 1 - (a & b); }

int XOR(int a, int b) {
  int n1 = NAND(a, b);
  return NAND(NAND(a, n1), NAND(b, n1));
}

int main() {
  cout << "A B NAND XOR" << endl;
  for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
      cout << a << " " << b << " " << NAND(a, b) << " " << XOR(a, b) << endl;
    }
  }
  return 0;
}`,
      explanation:
        "Esta XOR está hecha con **cuatro** NAND y nada más: es el circuito clásico que encuentras en los manuales de compuertas.",
      runnable: true,
      expectedOutput: `A B NAND XOR
0 0 1 0
0 1 1 1
1 0 1 1
1 1 0 0`,
    },
    {
      type: "quiz",
      question: "¿Qué compuerta vale 1 exactamente cuando sus dos entradas son distintas?",
      options: ["NOR", "XNOR", "XOR", "NAND"],
      correctIndex: 2,
      feedbackPerOption: [
        "NOR sólo vale 1 con 0 y 0.",
        "XNOR es justo lo contrario: 1 cuando son iguales.",
        "",
        "NAND también vale 1 con 0 y 0, que son iguales.",
      ],
      explanation: "XOR (o exclusivo) detecta diferencia: por eso se usa en sumadores y comparadores.",
    },
    {
      type: "fill_blank",
      prompt:
        "Construye compuertas usando sólo `NAND`: el primer hueco es la variable que repites para hacer un NOT; el segundo, el nombre de la función que niegas para obtener AND.",
      template: `int NOT(int a) { return NAND(a, {{0}}); }
int AND(int a, int b) { return NOT({{1}}(a, b)); }`,
      blanks: [
        { answer: "a", hint: "NAND(x, x) = NOT x." },
        { answer: "NAND", hint: "AND = NOT de…" },
      ],
      explanation: "Doble negación: NOT(NAND(a, b)) = AND(a, b).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Tabla de cualquier compuerta

Lee el nombre de una compuerta de dos entradas: \`AND\`, \`OR\`, \`NAND\`, \`NOR\`, \`XOR\` o \`XNOR\`. Imprime su tabla de verdad con el encabezado \`A B S\` y las filas en orden 00, 01, 10, 11.

**Entrada**
\`\`\`
NOR
\`\`\`

**Salida**
\`\`\`
A B S
0 0 1
0 1 0
1 0 0
1 1 0
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string g;
  cin >> g;
  cout << "A B S" << endl;
  for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
      int s = 0;
      // TODO: calcula s según la compuerta g
      cout << a << " " << b << " " << s << endl;
    }
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string g;
  cin >> g;
  cout << "A B S" << endl;
  for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
      int s = 0;
      if (g == "AND") {
        s = a & b;
      } else if (g == "OR") {
        s = a | b;
      } else if (g == "NAND") {
        s = 1 - (a & b);
      } else if (g == "NOR") {
        s = 1 - (a | b);
      } else if (g == "XOR") {
        s = a ^ b;
      } else if (g == "XNOR") {
        s = 1 - (a ^ b);
      }
      cout << a << " " << b << " " << s << endl;
    }
  }
  return 0;
}`,
        hints: [
          "¿Cómo expresas NAND y NOR a partir de AND y OR?",
          "NAND = `1 - (a & b)`, NOR = `1 - (a | b)`.",
          "XOR es `a ^ b`; XNOR es su negación.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "NOR\n", expectedStdout: "A B S\n0 0 1\n0 1 0\n1 0 0\n1 1 0\n", visible: true, description: "NOR" },
          { stdin: "XOR\n", expectedStdout: "A B S\n0 0 0\n0 1 1\n1 0 1\n1 1 0\n", visible: false, description: "XOR" },
          { stdin: "NAND\n", expectedStdout: "A B S\n0 0 1\n0 1 1\n1 0 1\n1 1 0\n", visible: false, description: "NAND" },
          { stdin: "XNOR\n", expectedStdout: "A B S\n0 0 1\n0 1 0\n1 0 0\n1 1 1\n", visible: false, description: "XNOR" },
          { stdin: "OR\n", expectedStdout: "A B S\n0 0 0\n0 1 1\n1 0 1\n1 1 1\n", visible: false, description: "OR" },
        ],
      },
    },
  ],
});
