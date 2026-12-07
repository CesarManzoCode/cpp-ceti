import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "operadores-de-bits",
  title: "Operadores de bits y máscaras",
  description:
    "Usa & | ^ ~ << >> de C++ para leer, encender, apagar e invertir bits individuales.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Operar bit por bit

| Operador | Hace | 1100 op 1010 |
| --- | --- | --- |
| \`&\` | AND | 1000 |
| \`\\|\` | OR | 1110 |
| \`^\` | XOR | 0110 |
| \`~\` | NOT (invierte) | — |
| \`<<\` / \`>>\` | corre a la izquierda / derecha | — |

Una **máscara** es un número con unos donde quieres actuar. \`1u << k\` tiene un solo 1 en la posición k:

\`\`\`cpp
(x >> k) & 1      // leer el bit k
x | (1u << k)     // encenderlo
x & ~(1u << k)    // apagarlo
x ^ (1u << k)     // invertirlo
\`\`\``,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  unsigned int a = 12, b = 10;   // 1100 y 1010
  cout << "a & b = " << (a & b) << endl;
  cout << "a | b = " << (a | b) << endl;
  cout << "a ^ b = " << (a ^ b) << endl;
  cout << "a << 1 = " << (a << 1) << endl;
  cout << "a >> 2 = " << (a >> 2) << endl;
  cout << "~a (4 bits) = " << (~a & 0xF) << endl;
  return 0;
}`,
      explanation:
        "Correr una posición a la izquierda multiplica por 2; a la derecha divide entre 2. `~a` invierte los 32 bits, por eso se enmascara con `0xF` para ver sólo 4.",
      runnable: true,
      expectedOutput: `a & b = 8
a | b = 14
a ^ b = 6
a << 1 = 24
a >> 2 = 3
~a (4 bits) = 3`,
    },
    {
      type: "quiz",
      question: "¿Qué expresión ENCIENDE el bit 3 de `x` sin tocar los demás?",
      options: ["x & (1 << 3)", "x | (1 << 3)", "x ^ (1 << 3)", "x << 3"],
      correctIndex: 1,
      feedbackPerOption: [
        "AND con la máscara deja sólo el bit 3: borra todos los demás.",
        "",
        "XOR lo invierte: si ya estaba en 1, lo apaga.",
        "Eso corre todos los bits, no enciende uno.",
      ],
      explanation: "OR con 1 fuerza un 1; OR con 0 deja el bit como estaba.",
    },
    {
      type: "fill_blank",
      prompt:
        "La primera línea revisa si el bit `k` está encendido; la segunda lo apaga. Ambos huecos son el mismo operador.",
      template: `bool encendido = ((x >> k) {{0}} 1) == 1;
x = x {{1}} ~(1u << k);`,
      blanks: [
        { answer: "&", hint: "Te quedas sólo con el bit de la derecha." },
        { answer: "&", hint: "AND con una máscara invertida." },
      ],
      explanation: "`~(1u << k)` tiene puros unos menos en k: el AND apaga sólo ese bit.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Panel de 8 LEDs

Un registro de 8 bits controla los LEDs de un tablero. Lee el valor inicial \`x\` (0 a 255), un número \`q\` de operaciones y luego \`q\` líneas \`OP k\` (0 ≤ k ≤ 7):

- \`SET k\` enciende el bit k
- \`CLR k\` apaga el bit k
- \`TGL k\` invierte el bit k

Imprime el estado final en binario de 8 bits, un espacio y su valor decimal.

**Entrada**
\`\`\`
0
3
SET 0
SET 3
TGL 0
\`\`\`

**Salida**
\`\`\`
00001000 8
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
#include <bitset>
using namespace std;

int main() {
  unsigned int x;
  int q;
  cin >> x >> q;
  for (int i = 0; i < q; i++) {
    string op;
    int k;
    cin >> op >> k;
    // TODO: aplica la máscara correcta según op
  }
  cout << bitset<8>(x) << " " << x << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
#include <bitset>
using namespace std;

int main() {
  unsigned int x;
  int q;
  cin >> x >> q;
  for (int i = 0; i < q; i++) {
    string op;
    int k;
    cin >> op >> k;
    unsigned int mascara = 1u << k;
    if (op == "SET") {
      x = x | mascara;
    } else if (op == "CLR") {
      x = x & ~mascara;
    } else if (op == "TGL") {
      x = x ^ mascara;
    }
  }
  x = x & 0xFF;
  cout << bitset<8>(x) << " " << x << endl;
  return 0;
}`,
        hints: [
          "¿Qué número tiene un único 1 en la posición k?",
          "La máscara es `1u << k`; SET usa `|`, CLR usa `& ~`, TGL usa `^`.",
          "`bitset<8>(x)` imprime los 8 bits con ceros a la izquierda.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          { stdin: "0\n3\nSET 0\nSET 3\nTGL 0\n", expectedStdout: "00001000 8\n", visible: true, description: "Ejemplo" },
          { stdin: "255\n2\nCLR 7\nCLR 0\n", expectedStdout: "01111110 126\n", visible: false, description: "Apagar extremos" },
          { stdin: "5\n0\n", expectedStdout: "00000101 5\n", visible: false, description: "Sin operaciones" },
          { stdin: "170\n3\nTGL 0\nTGL 1\nSET 6\n", expectedStdout: "11101001 233\n", visible: false, description: "Mezcla" },
        ],
      },
    },
  ],
});
