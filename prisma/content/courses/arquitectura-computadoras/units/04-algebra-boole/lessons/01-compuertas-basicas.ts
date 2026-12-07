import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "compuertas-basicas",
  title: "Compuertas AND, OR y NOT",
  description:
    "Simula las tres compuertas básicas con funciones de C++ y evalúa una expresión lógica.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Tres compuertas bastan para empezar

| A | B | AND (A·B) | OR (A+B) | NOT A (A') |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

Piensa en un foco: **AND** son dos interruptores en serie, **OR** dos en paralelo y **NOT** un relevador que apaga cuando lo activas. En C++, con bits 0/1, se escriben \`a & b\`, \`a | b\` y \`1 - a\`.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int AND(int a, int b) { return a & b; }
int OR(int a, int b) { return a | b; }
int NOT(int a) { return 1 - a; }

int main() {
  cout << "A B | AND OR NOT" << endl;
  for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
      cout << a << " " << b << " | " << AND(a, b) << " " << OR(a, b) << " " << NOT(a) << endl;
    }
  }
  return 0;
}`,
      explanation:
        "Dos ciclos anidados recorren las 4 combinaciones de A y B: así se genera una tabla de verdad. La columna NOT corresponde a A.",
      runnable: true,
      expectedOutput: `A B | AND OR NOT
0 0 | 0 0 1
0 1 | 0 1 1
1 0 | 0 1 0
1 1 | 1 1 0`,
    },
    {
      type: "quiz",
      question: "¿Cuándo vale 1 una compuerta AND de 3 entradas?",
      options: [
        "Cuando al menos una entrada vale 1",
        "Sólo cuando las tres entradas valen 1",
        "Cuando exactamente una entrada vale 1",
        "Cuando ninguna entrada vale 1",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Ésa es la OR.",
        "",
        "Eso se parece a una XOR, no a una AND.",
        "Ésa sería una NOR.",
      ],
      explanation: "AND es 1 únicamente si TODAS sus entradas son 1.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa las compuertas para bits 0/1: los dos primeros huecos son operadores de bits de C++; el tercero es el número del que restas `a` para invertirlo.",
      template: `int AND(int a, int b) { return a {{0}} b; }
int OR(int a, int b) { return a {{1}} b; }
int NOT(int a) { return {{2}} - a; }`,
      blanks: [
        { answer: "&", pattern: "&&?", hint: "Operador AND." },
        { answer: "|", pattern: "\\|\\|?", hint: "Operador OR." },
        { answer: "1", hint: "1 − 0 = 1 y 1 − 1 = 0." },
      ],
      explanation: "Con valores 0/1, `&` y `&&` dan el mismo resultado; en registros de varios bits sólo `&` opera bit a bit.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada expresión con su comportamiento.",
      pairs: [
        { left: "A · B", right: "1 sólo si ambas valen 1" },
        { left: "A + B", right: "1 si al menos una vale 1" },
        { left: "A'", right: "Invierte la entrada" },
        { left: "A · B'", right: "1 sólo con A = 1 y B = 0" },
      ],
      explanation: "En álgebra de Boole, `·` es AND, `+` es OR y el apóstrofo es NOT.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Alarma de taller

La alarma de un taller se activa con **F = (A · B) + C'**: puerta abierta (A) y movimiento (B), o sensor de humo C en 0 (falla).

Lee \`n\` y luego \`n\` líneas con tres bits \`A B C\`. Para cada línea imprime el valor de F.

**Entrada**
\`\`\`
3
1 1 0
0 0 1
0 1 1
\`\`\`

**Salida**
\`\`\`
1
0
0
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    int a, b, c;
    cin >> a >> b >> c;
    // TODO: F = (A AND B) OR (NOT C)
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int AND(int a, int b) { return a & b; }
int OR(int a, int b) { return a | b; }
int NOT(int a) { return 1 - a; }

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    int a, b, c;
    cin >> a >> b >> c;
    int f = OR(AND(a, b), NOT(c));
    cout << f << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué compuerta va más afuera en la expresión?",
          "F = OR( AND(a, b), NOT(c) ).",
          "NOT de un bit es `1 - c`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "3\n1 1 0\n0 0 1\n0 1 1\n", expectedStdout: "1\n0\n0\n", visible: true, description: "Ejemplo" },
          { stdin: "1\n1 1 1\n", expectedStdout: "1\n", visible: false, description: "Sólo AND" },
          { stdin: "4\n0 0 0\n1 0 1\n1 1 1\n0 1 0\n", expectedStdout: "1\n0\n1\n1\n", visible: false, description: "Mezcla" },
        ],
      },
    },
  ],
});
