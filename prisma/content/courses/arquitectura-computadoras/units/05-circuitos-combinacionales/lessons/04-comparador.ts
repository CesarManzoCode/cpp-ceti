import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "comparador",
  title: "Comparador de magnitud",
  description:
    "Decide si A es mayor, menor o igual que B revisando bits desde el más significativo.",
  estimatedMinutes: 13,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Quién es mayor?

Un comparador revisa los bits **del más significativo al menos significativo**:

- Mientras los bits sean iguales, sigue.
- En el **primer** bit distinto, el número que tiene 1 es el mayor. Los bits de la derecha ya no importan.
- Si nunca difieren, A = B.

La igualdad de cada par se detecta con **XNOR** (1 si son iguales); A = B cuando todas las XNOR valen 1.

\`1010\` vs \`1001\`: bits 3 y 2 iguales, el bit 1 decide → A > B.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a = "1010", b = "1001";
  string resultado = "A = B";
  for (int i = 0; i < 4; i++) {
    int pos = 3 - i;
    if (a[i] == b[i]) {
      cout << "Bit " << pos << ": iguales" << endl;
    } else {
      cout << "Bit " << pos << ": decide" << endl;
      resultado = (a[i] == '1') ? "A > B" : "A < B";
      break;
    }
  }
  cout << resultado << endl;
  return 0;
}`,
      explanation:
        "El índice 0 de la cadena es el bit más significativo (posición 3). En cuanto un bit decide, el `break` termina la comparación.",
      runnable: true,
      expectedOutput: `Bit 3: iguales
Bit 2: iguales
Bit 1: decide
A > B`,
    },
    {
      type: "quiz",
      question: "Dos números de 4 bits son iguales cuando…",
      options: [
        "La XOR de cada par de bits vale 1",
        "La XNOR de cada par de bits vale 1",
        "El bit más significativo coincide",
        "Tienen la misma cantidad de unos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "XOR vale 1 cuando los bits son DISTINTOS.",
        "",
        "Los demás bits también deben coincidir.",
        "0011 y 0101 tienen dos unos y no son iguales.",
      ],
      explanation: "XNOR = 1 en cada posición significa que todos los bits coinciden.",
    },
    {
      type: "fill_blank",
      prompt:
        "Detecta si los bits de la posición `i` difieren: el primer hueco es el operador de bits que vale 1 cuando son distintos; el segundo, el valor de `x` que indica diferencia.",
      template: `int x = (a[i] - '0') {{0}} (b[i] - '0');
if (x == {{1}}) {
  // este bit decide
}`,
      blanks: [
        { answer: "^", hint: "O exclusivo." },
        { answer: "1", hint: "XOR de bits distintos." },
      ],
      explanation: "La XOR detecta diferencia; su negación (XNOR) detecta igualdad.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Comparador de n bits

Lee dos cadenas binarias \`A\` y \`B\` del mismo largo (1 a 32). Imprime \`A > B\`, \`A < B\` o \`A = B\` y, en otra línea, la posición del bit que decidió (contando desde 0 por la derecha) o \`ninguno\` si son iguales.

**Entrada**
\`\`\`
1010 1001
\`\`\`

**Salida**
\`\`\`
A > B
Bit decisivo: 1
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a, b;
  cin >> a >> b;
  int n = a.size();
  string resultado = "A = B";
  int decisivo = -1;
  // TODO: busca el primer bit distinto desde la izquierda

  cout << resultado << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a, b;
  cin >> a >> b;
  int n = a.size();
  string resultado = "A = B";
  int decisivo = -1;
  for (int i = 0; i < n; i++) {
    if (a[i] != b[i]) {
      resultado = (a[i] == '1') ? "A > B" : "A < B";
      decisivo = n - 1 - i;
      break;
    }
  }
  cout << resultado << endl;
  if (decisivo >= 0) {
    cout << "Bit decisivo: " << decisivo << endl;
  } else {
    cout << "Bit decisivo: ninguno" << endl;
  }
  return 0;
}`,
        hints: [
          "¿Desde qué lado de la cadena empiezas a comparar?",
          "Recorre desde el índice 0 y detente en el primer par distinto.",
          "El índice i corresponde a la posición `n - 1 - i`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "1010 1001\n", expectedStdout: "A > B\nBit decisivo: 1\n", visible: true, description: "Ejemplo" },
          { stdin: "0111 1000\n", expectedStdout: "A < B\nBit decisivo: 3\n", visible: false, description: "Decide el más significativo" },
          { stdin: "1100 1100\n", expectedStdout: "A = B\nBit decisivo: ninguno\n", visible: false, description: "Iguales" },
          { stdin: "1 0\n", expectedStdout: "A > B\nBit decisivo: 0\n", visible: false, description: "Un bit" },
          { stdin: "00000001 00000011\n", expectedStdout: "A < B\nBit decisivo: 1\n", visible: false, description: "8 bits" },
        ],
      },
    },
  ],
});
