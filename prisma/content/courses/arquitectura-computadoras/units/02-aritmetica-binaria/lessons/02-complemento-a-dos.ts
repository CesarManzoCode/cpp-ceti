import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "complemento-a-dos",
  title: "Complemento a uno y a dos",
  description:
    "Representa números negativos invirtiendo bits y sumando uno: así resta el hardware.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Negativos sin signo "-"

El hardware no tiene un símbolo \`-\`: usa **complemento a dos** (C2).

1. **Complemento a uno (C1):** invierte cada bit.
2. **Complemento a dos (C2):** C1 + 1.

Con 8 bits, el -5 se obtiene así:

\`\`\`
 5   = 00000101
 C1  = 11111010
 C2  = 11111011   ← así se guarda -5
\`\`\`

Ventaja: \`a - b\` se calcula como \`a + C2(b)\`, con el mismo sumador.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  bitset<8> cinco(5);
  bitset<8> c1 = ~cinco;
  bitset<8> c2(c1.to_ulong() + 1);
  cout << "5:  " << cinco << endl;
  cout << "C1: " << c1 << endl;
  cout << "C2: " << c2 << endl;
  cout << "-5: " << bitset<8>(-5) << endl;
  return 0;
}`,
      explanation:
        "`bitset<8>` imprime exactamente 8 bits. La última línea confirma que la computadora guarda -5 con el mismo patrón que calculamos a mano.",
      runnable: true,
      expectedOutput: `5:  00000101
C1: 11111010
C2: 11111011
-5: 11111011`,
    },
    {
      type: "quiz",
      question: "¿Cuál es el complemento a dos de 00000001 (8 bits)?",
      options: ["11111110", "11111111", "10000001", "00000000"],
      correctIndex: 1,
      feedbackPerOption: [
        "Ése es sólo el complemento a uno: falta sumar 1.",
        "",
        "Eso es \"signo y magnitud\", no complemento a dos.",
        "Sumaste 1 al número original, no a su C1.",
      ],
      explanation: "C1 = 11111110, +1 = 11111111. Por eso -1 son puros unos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cálculo del complemento a uno sobre una cadena: si el bit es `'0'` escribe el primer hueco; si no, el segundo. Usa caracteres con comillas simples.",
      template: `for (size_t i = 0; i < bits.size(); i++) {
  c1[i] = (bits[i] == '0') ? {{0}} : {{1}};
}`,
      blanks: [
        { answer: "'1'", hint: "Un 0 se vuelve…" },
        { answer: "'0'", hint: "Un 1 se vuelve…" },
      ],
      explanation: "Invertir cada bit es la operación NOT aplicada bit a bit.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## C1 y C2 de una cadena

Lee una cadena binaria de \`n\` bits (1 a 32). Imprime su complemento a uno y su complemento a dos, ambos con \`n\` bits (en C2, si el +1 produce un acarreo que sale del ancho, se descarta).

**Entrada**
\`\`\`
00000101
\`\`\`

**Salida**
\`\`\`
C1 11111010
C2 11111011
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  string c1 = bits;
  // TODO: invierte cada bit

  string c2 = c1;
  // TODO: suma 1 a c2 desde la derecha

  cout << "C1 " << c1 << endl;
  cout << "C2 " << c2 << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  string c1 = bits;
  for (size_t i = 0; i < c1.size(); i++) {
    c1[i] = (bits[i] == '0') ? '1' : '0';
  }

  string c2 = c1;
  int i = (int)c2.size() - 1;
  while (i >= 0 && c2[i] == '1') {
    c2[i] = '0';
    i--;
  }
  if (i >= 0) {
    c2[i] = '1';
  }

  cout << "C1 " << c1 << endl;
  cout << "C2 " << c2 << endl;
  return 0;
}`,
        hints: [
          "¿Qué pasa con los unos de la derecha cuando sumas 1?",
          "Sumar 1: cambia a '0' cada '1' desde la derecha hasta encontrar un '0', y ese '0' vuelve '1'.",
          "Si todos eran '1', el resultado son puros '0' (el acarreo se pierde).",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "00000101\n", expectedStdout: "C1 11111010\nC2 11111011\n", visible: true, description: "-5 en 8 bits" },
          { stdin: "0000\n", expectedStdout: "C1 1111\nC2 0000\n", visible: false, description: "C2 de cero" },
          { stdin: "1000\n", expectedStdout: "C1 0111\nC2 1000\n", visible: false, description: "El más negativo" },
          { stdin: "0110\n", expectedStdout: "C1 1001\nC2 1010\n", visible: false, description: "Seis" },
          { stdin: "1\n", expectedStdout: "C1 0\nC2 1\n", visible: false, description: "Un bit" },
        ],
      },
    },
  ],
});
