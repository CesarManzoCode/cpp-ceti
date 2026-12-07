import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "latch-sr",
  title: "El latch SR: un bit de memoria",
  description:
    "Descubre cómo dos compuertas realimentadas recuerdan un valor y simula su comportamiento.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Circuitos con memoria

Un circuito **combinacional** sólo depende de sus entradas actuales. Uno **secuencial** también depende de lo que pasó antes: tiene **estado**.

El más simple es el **latch SR**: dos NOR cruzadas, donde la salida de cada una entra a la otra.

| S | R | Q siguiente |
| --- | --- | --- |
| 0 | 0 | Q (se conserva) |
| 1 | 0 | 1 (set) |
| 0 | 1 | 0 (reset) |
| 1 | 1 | prohibido |

Con S = R = 0 el latch **recuerda**: eso es un bit de memoria.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int s[4] = {1, 0, 0, 0};
  int r[4] = {0, 0, 1, 0};
  int q = 0;
  for (int t = 0; t < 4; t++) {
    if (s[t] == 1 && r[t] == 0) {
      q = 1;
    } else if (s[t] == 0 && r[t] == 1) {
      q = 0;
    }
    cout << "S=" << s[t] << " R=" << r[t] << " -> Q=" << q << endl;
  }
  return 0;
}`,
      explanation:
        "La variable `q` vive fuera del ciclo: es el estado. En el segundo y cuarto paso S = R = 0 y Q conserva lo último que se escribió.",
      runnable: true,
      expectedOutput: `S=1 R=0 -> Q=1
S=0 R=0 -> Q=1
S=0 R=1 -> Q=0
S=0 R=0 -> Q=0`,
    },
    {
      type: "quiz",
      question: "En un latch SR, ¿qué pasa con S = 0 y R = 0?",
      options: [
        "Q se pone en 0",
        "Q se pone en 1",
        "Q conserva su valor anterior",
        "El circuito se daña",
      ],
      correctIndex: 2,
      feedbackPerOption: [
        "Eso hace R = 1.",
        "Eso hace S = 1.",
        "",
        "La combinación problemática es S = R = 1.",
      ],
      explanation: "Sin orden de set ni de reset, la realimentación mantiene el valor: memoria.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la lógica del latch: el primer hueco es el valor de Q con set; el segundo, con reset.",
      template: `if (s == 1 && r == 0) q = {{0}};
else if (s == 0 && r == 1) q = {{1}};`,
      blanks: [
        { answer: "1", hint: "Set enciende." },
        { answer: "0", hint: "Reset apaga." },
      ],
      explanation: "Si ninguna condición se cumple, `q` no cambia.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Simulador de latch SR

Lee el valor inicial de Q, un número \`n\` de pasos y \`n\` líneas \`S R\`. Después de cada paso imprime el valor de Q. Si S = R = 1 imprime \`PROHIBIDO\` y deja Q sin cambio.

**Entrada**
\`\`\`
0
4
1 0
0 0
1 1
0 1
\`\`\`

**Salida**
\`\`\`
1
1
PROHIBIDO
0
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  int q, n;
  cin >> q >> n;
  for (int i = 0; i < n; i++) {
    int s, r;
    cin >> s >> r;
    // TODO: actualiza q o reporta PROHIBIDO
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
  int q, n;
  cin >> q >> n;
  for (int i = 0; i < n; i++) {
    int s, r;
    cin >> s >> r;
    if (s == 1 && r == 1) {
      cout << "PROHIBIDO" << endl;
      continue;
    }
    if (s == 1) {
      q = 1;
    } else if (r == 1) {
      q = 0;
    }
    cout << q << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué caso conviene revisar primero?",
          "Si S = R = 1, imprime PROHIBIDO y pasa al siguiente paso con `continue`.",
          "Si no, S = 1 pone 1, R = 1 pone 0 y si ambos son 0, Q no cambia.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "0\n4\n1 0\n0 0\n1 1\n0 1\n", expectedStdout: "1\n1\nPROHIBIDO\n0\n", visible: true, description: "Ejemplo" },
          { stdin: "1\n2\n0 0\n0 0\n", expectedStdout: "1\n1\n", visible: false, description: "Sólo memoria" },
          { stdin: "0\n3\n0 1\n1 0\n1 0\n", expectedStdout: "0\n1\n1\n", visible: false, description: "Reset y set" },
          { stdin: "1\n1\n1 1\n", expectedStdout: "PROHIBIDO\n", visible: false, description: "Combinación prohibida" },
        ],
      },
    },
  ],
});
