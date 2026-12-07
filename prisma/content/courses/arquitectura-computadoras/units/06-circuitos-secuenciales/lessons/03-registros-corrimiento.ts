import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "registros-corrimiento",
  title: "Registros y registros de corrimiento",
  description:
    "Agrupa flip-flops en registros y simula cómo un registro de corrimiento mueve bits en cada ciclo.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Varios flip-flops, un mismo reloj

Un **registro** de n bits son n flip-flops D que comparten el reloj: en cada flanco guardan n bits a la vez (**carga en paralelo**). Así son los registros de la CPU.

En un **registro de corrimiento** la salida de cada flip-flop alimenta al vecino. En cada flanco todos los bits se mueven una posición y entra un bit nuevo por un extremo (**entrada serial**):

\`\`\`
entra 1:  0000 → 1000
entra 0:  1000 → 0100
entra 1:  0100 → 1010
\`\`\`

Así funcionan los puertos serie (UART, SPI): el dato llega bit por bit y se convierte a paralelo.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string reg = "0000";
  string entrada = "1011";
  for (size_t ciclo = 0; ciclo < entrada.size(); ciclo++) {
    reg = string(1, entrada[ciclo]) + reg.substr(0, 3);
    cout << "Ciclo " << ciclo + 1 << ": " << reg << endl;
  }
  return 0;
}`,
      explanation:
        "Corrimiento a la derecha: el bit nuevo entra por la izquierda y `substr(0, 3)` conserva los 3 bits de la izquierda; el de la derecha se pierde (sale del registro).",
      runnable: true,
      expectedOutput: `Ciclo 1: 1000
Ciclo 2: 0100
Ciclo 3: 1010
Ciclo 4: 1101`,
    },
    {
      type: "quiz",
      question: "Un registro de corrimiento de 8 bits recibe un byte por su entrada serial. ¿Cuántos ciclos de reloj tarda en tenerlo completo?",
      options: ["1", "4", "8", "16"],
      correctIndex: 2,
      feedbackPerOption: [
        "En un ciclo sólo entra un bit.",
        "Eso alcanza para un nibble.",
        "",
        "Con 16 ciclos el primer byte ya habría salido.",
      ],
      explanation: "Un bit por flanco: 8 bits, 8 ciclos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Simula con un entero un registro de 4 bits que corre a la IZQUIERDA y recibe `bit` por la derecha. El primer hueco es cuántas posiciones corre; el segundo, la máscara de 4 unos en hexadecimal.",
      template: `reg = ((reg << {{0}}) | bit) & {{1}};`,
      blanks: [
        { answer: "1", hint: "Una posición por ciclo." },
        { answer: "0xF", pattern: "0[xX]0?[fF]|15", hint: "Cuatro unos." },
      ],
      explanation: "La máscara descarta el bit que sale por la izquierda.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Registro de corrimiento bidireccional

Lee el ancho \`n\` (1 a 16), el estado inicial (cadena de n bits), un número \`q\` de ciclos y \`q\` líneas \`D b\`:

- \`L b\`: corre a la izquierda; el bit \`b\` entra por la derecha.
- \`R b\`: corre a la derecha; el bit \`b\` entra por la izquierda.

Imprime el estado después de cada ciclo.

**Entrada**
\`\`\`
4
0000
3
L 1
L 1
R 0
\`\`\`

**Salida**
\`\`\`
0001
0011
0001
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n, q;
  string reg;
  cin >> n >> reg >> q;
  for (int i = 0; i < q; i++) {
    char dir, bit;
    cin >> dir >> bit;
    // TODO: corre según dir y mete bit por el extremo correcto

    cout << reg << endl;
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n, q;
  string reg;
  cin >> n >> reg >> q;
  for (int i = 0; i < q; i++) {
    char dir, bit;
    cin >> dir >> bit;
    if (dir == 'L') {
      reg = reg.substr(1) + bit;
    } else {
      reg = bit + reg.substr(0, n - 1);
    }
    cout << reg << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué bit se pierde en cada dirección?",
          "Izquierda: quita el primer carácter y agrega `bit` al final.",
          "Derecha: pon `bit` al inicio y conserva los primeros n − 1 caracteres.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "4\n0000\n3\nL 1\nL 1\nR 0\n", expectedStdout: "0001\n0011\n0001\n", visible: true, description: "Ejemplo" },
          { stdin: "8\n10000001\n2\nL 0\nR 1\n", expectedStdout: "00000010\n10000001\n", visible: false, description: "Byte" },
          { stdin: "3\n101\n4\nR 1\nR 1\nL 0\nL 0\n", expectedStdout: "110\n111\n110\n100\n", visible: false, description: "Ida y vuelta" },
          { stdin: "1\n0\n2\nL 1\nR 0\n", expectedStdout: "1\n0\n", visible: false, description: "Un bit" },
        ],
      },
    },
  ],
});
