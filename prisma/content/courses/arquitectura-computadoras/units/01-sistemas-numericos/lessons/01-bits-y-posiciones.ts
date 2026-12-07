import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "bits-y-posiciones",
  title: "Bits, bytes y valor posicional",
  description:
    "Lee un número binario como lo lee la computadora: cada posición vale el doble que la anterior.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# Todo es un bit

Un **bit** vale 0 o 1. Con 4 bits formas un **nibble** y con 8 bits un **byte**.

En binario cada posición vale una potencia de 2, igual que en decimal cada posición vale una potencia de 10:

| Posición | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- |
| Peso | 8 | 4 | 2 | 1 |
| Bit | 1 | 0 | 1 | 1 |

\`1011₂ = 8 + 0 + 2 + 1 = 11\`. Sólo sumas los pesos donde hay un 1.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits = "1011";
  int valor = 0;
  int peso = 1;
  for (int i = (int)bits.size() - 1; i >= 0; i--) {
    if (bits[i] == '1') {
      cout << "+" << peso << endl;
      valor += peso;
    }
    peso *= 2;
  }
  cout << "Total: " << valor << endl;
  return 0;
}`,
      explanation:
        "Recorremos la cadena de derecha a izquierda: el último carácter es el bit de peso 1 y el peso se duplica en cada paso. Sólo se suman los pesos de los bits en 1.",
      runnable: true,
      expectedOutput: `+1
+2
+8
Total: 11`,
    },
    {
      type: "quiz",
      question: "¿Cuántos valores distintos puede representar un byte?",
      options: ["8", "128", "255", "256"],
      correctIndex: 3,
      feedbackPerOption: [
        "8 es la cantidad de bits, no de combinaciones.",
        "128 = 2⁷: te falta un bit.",
        "255 es el valor MÁS GRANDE (11111111), pero también cuenta el 0.",
        "",
      ],
      explanation:
        "Con 8 bits hay 2⁸ = 256 combinaciones: del 00000000 (0) al 11111111 (255).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el **método de Horner**: al leer cada bit de izquierda a derecha, el valor acumulado se multiplica por la base y se le suma el dígito. El primer hueco es la base; el segundo, el carácter que restas para convertir `'0'`/`'1'` en el número 0/1.",
      template: `long long valor = 0;
for (char c : bits) {
  valor = valor * {{0}} + (c - {{1}});
}`,
      blanks: [
        { answer: "2", hint: "¿Cuál es la base del sistema binario?" },
        { answer: "'0'", hint: "Un carácter entre comillas simples." },
      ],
      explanation:
        "Para `1011`: 0·2+1 = 1, 1·2+0 = 2, 2·2+1 = 5, 5·2+1 = 11. Mismo resultado que sumar pesos, sin calcular potencias.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada unidad con su tamaño.",
      pairs: [
        { left: "Bit", right: "Un 0 o un 1" },
        { left: "Nibble", right: "4 bits" },
        { left: "Byte", right: "8 bits" },
        { left: "Palabra de 32 bits", right: "4 bytes" },
      ],
      explanation:
        "Un dígito hexadecimal ocupa exactamente un nibble; por eso dos dígitos hex describen un byte.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## De binario a decimal

Lee una cadena de bits (entre 1 y 31 caracteres, sólo \`0\` y \`1\`) e imprime su valor en decimal.

**Entrada**
\`\`\`
1011
\`\`\`

**Salida**
\`\`\`
11
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  long long valor = 0;
  // TODO: recorre los bits de izquierda a derecha y acumula el valor

  cout << valor << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  long long valor = 0;
  for (char c : bits) {
    valor = valor * 2 + (c - '0');
  }
  cout << valor << endl;
  return 0;
}`,
        hints: [
          "¿Qué le pasa al valor acumulado cada vez que lees un bit nuevo a la derecha?",
          "Multiplica lo acumulado por 2 y súmale el bit actual.",
          "El bit como número es `c - '0'`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "1011\n", expectedStdout: "11\n", visible: true, description: "Ejemplo del enunciado" },
          { stdin: "0\n", expectedStdout: "0\n", visible: false, description: "Cero" },
          { stdin: "11111111\n", expectedStdout: "255\n", visible: false, description: "Byte lleno" },
          { stdin: "10000000000\n", expectedStdout: "1024\n", visible: false, description: "Potencia de 2" },
        ],
      },
    },
  ],
});
