import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "flip-flops",
  title: "Flip-flops D, JK y T con reloj",
  description:
    "Simula flip-flops que sólo cambian en el flanco de subida del reloj.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# El reloj pone orden

Un **flip-flop** es un latch que sólo cambia en el **flanco de subida** del reloj (cuando CLK pasa de 0 a 1). Entre flancos, aunque las entradas cambien, Q se queda quieta. Así todo el procesador avanza al mismo ritmo.

| Tipo | En cada flanco de subida |
| --- | --- |
| **D** | Q = D |
| **T** | si T = 1, Q se invierte |
| **JK** | 00 conserva · 01 pone 0 · 10 pone 1 · 11 invierte |

En simulación, un flanco es: \`anterior == 0 && clk == 1\`.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int clk[7] = {0, 1, 1, 0, 1, 0, 1};
  int d[7]   = {1, 1, 0, 0, 0, 1, 1};
  int q = 0, anterior = 0;
  for (int t = 0; t < 7; t++) {
    if (anterior == 0 && clk[t] == 1) {
      q = d[t];
    }
    anterior = clk[t];
    cout << "t=" << t << " CLK=" << clk[t] << " D=" << d[t] << " Q=" << q << endl;
  }
  return 0;
}`,
      explanation:
        "En t=2 D cambia a 0 pero el reloj ya estaba en 1: no hay flanco, Q sigue en 1. En t=5 D sube a 1 con el reloj en 0: tampoco cambia Q. Sólo t=1, t=4 y t=6 son flancos.",
      runnable: true,
      expectedOutput: `t=0 CLK=0 D=1 Q=0
t=1 CLK=1 D=1 Q=1
t=2 CLK=1 D=0 Q=1
t=3 CLK=0 D=0 Q=1
t=4 CLK=1 D=0 Q=0
t=5 CLK=0 D=1 Q=0
t=6 CLK=1 D=1 Q=1`,
    },
    {
      type: "quiz",
      question: "Un flip-flop T recibe T = 1 en cada flanco de subida. ¿Qué hace su salida?",
      options: [
        "Se queda en 1",
        "Alterna en cada flanco: su frecuencia es la mitad del reloj",
        "Copia el reloj",
        "Se queda en 0",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Con T = 1 nunca se queda quieta.",
        "",
        "Cambia una vez por ciclo de reloj, no dos.",
        "Con T = 1 nunca se queda quieta.",
      ],
      explanation: "0, 1, 0, 1… un ciclo completo de Q tarda dos ciclos de reloj: divisor de frecuencia entre 2.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa: en el JK con J = K = 1 la salida se invierte restándola de un número; en el T se invierte con un operador de bits.",
      template: `// flip-flop JK
if (j == 1 && k == 0) q = 1;
else if (j == 0 && k == 1) q = 0;
else if (j == 1 && k == 1) q = {{0}} - q;

// flip-flop T
if (t == 1) q = q {{1}} 1;`,
      blanks: [
        { answer: "1", hint: "1 - 0 = 1 y 1 - 1 = 0." },
        { answer: "^", hint: "XOR con 1 invierte." },
      ],
      explanation: "Dos formas de escribir NOT para un bit: `1 - q` y `q ^ 1`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada flip-flop con su comportamiento en el flanco.",
      pairs: [
        { left: "D", right: "Copia la entrada" },
        { left: "T con T = 1", right: "Invierte la salida" },
        { left: "JK con J = 1, K = 0", right: "Pone Q en 1" },
        { left: "JK con J = 0, K = 0", right: "Conserva Q" },
      ],
      explanation: "El JK resuelve la combinación prohibida del SR: con 11 invierte.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Flip-flop JK

Lee el valor inicial de Q, un número \`n\` de flancos de reloj y \`n\` líneas \`J K\`. Aplica cada flanco y escribe el valor de Q después de cada uno, todos en una línea separados por espacios.

**Entrada**
\`\`\`
0
5
1 0
1 1
0 0
1 1
0 1
\`\`\`

**Salida**
\`\`\`
1 0 0 1 0
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  int q, n;
  cin >> q >> n;
  for (int i = 0; i < n; i++) {
    int j, k;
    cin >> j >> k;
    // TODO: tabla del JK

    if (i > 0) cout << " ";
    cout << q;
  }
  cout << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
  int q, n;
  cin >> q >> n;
  for (int i = 0; i < n; i++) {
    int j, k;
    cin >> j >> k;
    if (j == 1 && k == 0) {
      q = 1;
    } else if (j == 0 && k == 1) {
      q = 0;
    } else if (j == 1 && k == 1) {
      q = 1 - q;
    }
    if (i > 0) cout << " ";
    cout << q;
  }
  cout << endl;
  return 0;
}`,
        hints: [
          "¿Cuántos casos distintos tiene la tabla del JK?",
          "10 pone 1, 01 pone 0, 11 invierte y 00 no hace nada.",
          "Invertir un bit: `q = 1 - q`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "0\n5\n1 0\n1 1\n0 0\n1 1\n0 1\n", expectedStdout: "1 0 0 1 0\n", visible: true, description: "Ejemplo" },
          { stdin: "1\n3\n0 0\n0 0\n0 0\n", expectedStdout: "1 1 1\n", visible: false, description: "Sólo conserva" },
          { stdin: "0\n4\n1 1\n1 1\n1 1\n1 1\n", expectedStdout: "1 0 1 0\n", visible: false, description: "Modo T" },
          { stdin: "1\n2\n0 1\n1 0\n", expectedStdout: "0 1\n", visible: false, description: "Reset y set" },
        ],
      },
    },
  ],
});
