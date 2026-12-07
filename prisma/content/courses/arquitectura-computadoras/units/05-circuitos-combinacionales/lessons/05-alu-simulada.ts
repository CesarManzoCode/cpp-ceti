import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "alu-simulada",
  title: "Una ALU con banderas Z, N, C y V",
  description:
    "Junta sumador, restador y compuertas en una ALU de 8 bits que elige la operación con un código y reporta banderas.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# La ALU: el corazón del cálculo

La **ALU** (unidad aritmético-lógica) recibe dos operandos y un **código de operación** que elige qué circuito usa (un multiplexor elige la salida). Además del resultado R entrega **banderas**:

| Bandera | Se enciende cuando… |
| --- | --- |
| **Z** (cero) | R = 0 |
| **N** (negativo) | el bit 7 de R vale 1 |
| **C** (acarreo) | ADD: la suma sin signo pasa de 255. SUB: hubo préstamo (A < B sin signo) |
| **V** (overflow) | el resultado con signo no cabe en −128..127 |

Las instrucciones de salto condicional del procesador leen estas banderas.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

void alu(const string& op, int a, int b) {
  int r = 0, c = 0, v = 0;
  if (op == "ADD") {
    int suma = a + b;
    r = suma & 0xFF;
    c = (suma > 255) ? 1 : 0;
    v = (((a ^ r) & (b ^ r) & 0x80) != 0) ? 1 : 0;
  }
  int z = (r == 0) ? 1 : 0;
  int n = (r >> 7) & 1;
  cout << op << " " << a << " " << b << " -> R=" << r << " Z=" << z
       << " N=" << n << " C=" << c << " V=" << v << endl;
}

int main() {
  alu("ADD", 200, 100);
  alu("ADD", 100, 50);
  return 0;
}`,
      explanation:
        "200 + 100 = 300 no cabe sin signo (C = 1), pero con signo es −56 + 100 = 44 y sí cabe (V = 0). 100 + 50 es lo contrario: cabe sin signo pero no con signo. La fórmula de V detecta que el signo de R es distinto al de AMBOS operandos.",
      runnable: true,
      expectedOutput: `ADD 200 100 -> R=44 Z=0 N=0 C=1 V=0
ADD 100 50 -> R=150 Z=0 N=1 C=0 V=1`,
    },
    {
      type: "quiz",
      question: "La ALU de 8 bits suma 0x7F + 0x01 (127 + 1). ¿Qué banderas se encienden?",
      options: ["Sólo C", "N y V", "Z y C", "Ninguna"],
      correctIndex: 1,
      feedbackPerOption: [
        "127 + 1 = 128 cabe en 8 bits sin signo: no hay acarreo.",
        "",
        "El resultado es 0x80, no 0.",
        "El resultado 10000000 tiene el bit 7 encendido.",
      ],
      explanation:
        "R = 0x80: bit 7 en 1 (N = 1), y dos positivos dieron un negativo (V = 1). C = 0 porque 128 ≤ 255.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el cálculo de las banderas Z y N para un resultado `r` de 8 bits: el primer hueco es el valor que enciende Z; el segundo, la posición del bit de signo.",
      template: `int z = (r == {{0}}) ? 1 : 0;
int n = (r >> {{1}}) & 1;`,
      blanks: [
        { answer: "0", hint: "Z = zero." },
        { answer: "7", hint: "El bit más significativo de un byte." },
      ],
      explanation: "Z y N se calculan igual para cualquier operación; C y V dependen de si fue suma o resta.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada bandera con lo que indica.",
      pairs: [
        { left: "Z", right: "El resultado es cero" },
        { left: "N", right: "El bit más significativo es 1" },
        { left: "C", right: "Acarreo o préstamo sin signo" },
        { left: "V", right: "Desbordamiento con signo" },
      ],
      explanation: "C sirve para aritmética sin signo; V para aritmética con signo.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ALU de 8 bits

Lee \`q\` y luego \`q\` líneas \`OP A B\` con \`OP\` en \`ADD\`, \`SUB\`, \`AND\`, \`OR\`, \`XOR\` y \`A\`, \`B\` entre 0 y 255. Para cada una imprime \`R=… Z=… N=… C=… V=…\` (R en decimal, 0 a 255) con estas reglas:

- **ADD**: R = (A + B) & 255; C = 1 si A + B > 255; V = 1 si \`((A ^ R) & (B ^ R) & 0x80) != 0\`.
- **SUB**: R = (A − B) & 255; C = 1 si A < B; V = 1 si \`((A ^ B) & (A ^ R) & 0x80) != 0\`.
- **AND / OR / XOR**: R = A op B; C = 0; V = 0.
- Siempre: Z = 1 si R = 0; N = bit 7 de R.

**Entrada**
\`\`\`
3
ADD 200 100
SUB 5 7
AND 12 10
\`\`\`

**Salida**
\`\`\`
R=44 Z=0 N=0 C=1 V=0
R=254 Z=0 N=1 C=1 V=0
R=8 Z=0 N=0 C=0 V=0
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int q;
  cin >> q;
  for (int i = 0; i < q; i++) {
    string op;
    int a, b;
    cin >> op >> a >> b;
    int r = 0, c = 0, v = 0;
    // TODO: selecciona la operación según op y calcula r, c y v

    int z = (r == 0) ? 1 : 0;
    int n = (r >> 7) & 1;
    cout << "R=" << r << " Z=" << z << " N=" << n << " C=" << c << " V=" << v << endl;
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int q;
  cin >> q;
  for (int i = 0; i < q; i++) {
    string op;
    int a, b;
    cin >> op >> a >> b;
    int r = 0, c = 0, v = 0;
    if (op == "ADD") {
      int suma = a + b;
      r = suma & 0xFF;
      c = (suma > 255) ? 1 : 0;
      v = (((a ^ r) & (b ^ r) & 0x80) != 0) ? 1 : 0;
    } else if (op == "SUB") {
      r = (a - b) & 0xFF;
      c = (a < b) ? 1 : 0;
      v = (((a ^ b) & (a ^ r) & 0x80) != 0) ? 1 : 0;
    } else if (op == "AND") {
      r = a & b;
    } else if (op == "OR") {
      r = a | b;
    } else if (op == "XOR") {
      r = a ^ b;
    }
    int z = (r == 0) ? 1 : 0;
    int n = (r >> 7) & 1;
    cout << "R=" << r << " Z=" << z << " N=" << n << " C=" << c << " V=" << v << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué tienen que calcular TODAS las operaciones y qué sólo las aritméticas?",
          "Usa una cadena de `if / else if` según `op`; Z y N ya están calculadas al final.",
          "En SUB, `(a - b) & 0xFF` funciona aunque a - b sea negativo.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "3\nADD 200 100\nSUB 5 7\nAND 12 10\n",
            expectedStdout: "R=44 Z=0 N=0 C=1 V=0\nR=254 Z=0 N=1 C=1 V=0\nR=8 Z=0 N=0 C=0 V=0\n",
            visible: true,
            description: "Ejemplo",
          },
          {
            stdin: "2\nADD 100 50\nSUB 128 1\n",
            expectedStdout: "R=150 Z=0 N=1 C=0 V=1\nR=127 Z=0 N=0 C=0 V=1\n",
            visible: false,
            description: "Overflow con signo",
          },
          {
            stdin: "3\nXOR 85 85\nOR 0 0\nADD 255 1\n",
            expectedStdout: "R=0 Z=1 N=0 C=0 V=0\nR=0 Z=1 N=0 C=0 V=0\nR=0 Z=1 N=0 C=1 V=0\n",
            visible: false,
            description: "Bandera Z",
          },
          {
            stdin: "1\nSUB 50 50\n",
            expectedStdout: "R=0 Z=1 N=0 C=0 V=0\n",
            visible: false,
            description: "Resta igual a cero",
          },
          {
            stdin: "2\nOR 240 15\nSUB 0 1\n",
            expectedStdout: "R=255 Z=0 N=1 C=0 V=0\nR=255 Z=0 N=1 C=1 V=0\n",
            visible: false,
            description: "Préstamo",
          },
        ],
      },
    },
  ],
});
