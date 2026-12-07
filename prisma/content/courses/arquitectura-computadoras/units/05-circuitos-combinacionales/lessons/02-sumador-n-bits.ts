import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "sumador-n-bits",
  title: "Sumador de n bits en cascada",
  description:
    "Encadena sumadores completos para sumar números de varios bits, como hace un procesador.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Sumadores en cadena (ripple carry)

Para sumar números de n bits se conectan n sumadores completos: el acarreo de salida de uno es el acarreo de entrada del siguiente.

\`\`\`
 A3 B3      A2 B2      A1 B1      A0 B0
  |  |       |  |       |  |       |  |
 [ SC ] <-- [ SC ] <-- [ SC ] <-- [ SC ] <-- 0
   |          |          |          |
   S3         S2         S1         S0
\`\`\`

Es simple, pero **lento**: el bit 3 no puede dar un resultado definitivo hasta que el acarreo recorrió los bits 0, 1 y 2.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string a = "1011", b = "0110";
  string r = "0000";
  int acarreo = 0;
  for (int bit = 0; bit < 4; bit++) {
    int i = 3 - bit;
    int x = a[i] - '0';
    int y = b[i] - '0';
    int s = x ^ y ^ acarreo;
    acarreo = (x & y) | (acarreo & (x ^ y));
    r[i] = char('0' + s);
    cout << "Bit " << bit << ": S=" << s << " C=" << acarreo << endl;
  }
  cout << "Resultado: " << r << " acarreo " << acarreo << endl;
  return 0;
}`,
      explanation:
        "11 + 6 = 17, que no cabe en 4 bits: quedan `0001` y un acarreo final de 1. El acarreo de cada etapa entra a la siguiente.",
      runnable: true,
      expectedOutput: `Bit 0: S=1 C=0
Bit 1: S=0 C=1
Bit 2: S=0 C=1
Bit 3: S=0 C=1
Resultado: 0001 acarreo 1`,
    },
    {
      type: "quiz",
      question: "¿Por qué un sumador ripple carry se vuelve lento al aumentar el número de bits?",
      options: [
        "Porque usa más memoria RAM",
        "Porque cada etapa debe esperar el acarreo de la etapa anterior",
        "Porque las compuertas XOR son lentas",
        "Porque sólo funciona con números positivos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Un sumador es un circuito combinacional: no usa RAM.",
        "",
        "Todas las etapas usan las mismas compuertas; el problema es la espera en cadena.",
        "Con complemento a dos suma también negativos.",
      ],
      explanation:
        "El retardo crece con n. Los sumadores con acarreo anticipado (carry lookahead) calculan los acarreos en paralelo para evitarlo.",
    },
    {
      type: "fill_blank",
      prompt:
        "El ciclo recorre la cadena desde el índice `n - 1` (bit 0) hasta el índice 0. Completa la condición del ciclo y el operador que falta en el acarreo.",
      template: `for (int i = n - 1; i {{0}} 0; i--) {
  int x = a[i] - '0', y = b[i] - '0';
  int s = x ^ y ^ acarreo;
  acarreo = (x & y) | (acarreo & (x {{1}} y));
  r[i] = char('0' + s);
}`,
      blanks: [
        { answer: ">=", hint: "El índice 0 también se procesa." },
        { answer: "^", hint: "Hay acarreo si llega uno y exactamente un bit vale 1." },
      ],
      explanation: "Es el mismo sumador completo, repetido n veces.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Sumador de n bits

Lee \`n\` (1 a 32) y dos enteros sin signo \`a\` y \`b\` que caben en n bits. Súmalos **bit por bit** con sumadores completos en cascada (acarreo inicial 0).

Imprime el resultado en binario de n bits, el acarreo final y el valor decimal de esos n bits.

**Entrada**
\`\`\`
4 11 6
\`\`\`

**Salida**
\`\`\`
Suma: 0001
Acarreo: 1
Decimal: 1
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  unsigned long long a, b;
  cin >> n >> a >> b;
  string r(n, '0');
  int acarreo = 0;
  unsigned long long valor = 0;
  for (int bit = 0; bit < n; bit++) {
    int x = (a >> bit) & 1;
    int y = (b >> bit) & 1;
    // TODO: sumador completo; guarda el bit en r[n - 1 - bit] y en valor
  }
  cout << "Suma: " << r << endl;
  cout << "Acarreo: " << acarreo << endl;
  cout << "Decimal: " << valor << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  unsigned long long a, b;
  cin >> n >> a >> b;
  string r(n, '0');
  int acarreo = 0;
  unsigned long long valor = 0;
  for (int bit = 0; bit < n; bit++) {
    int x = (a >> bit) & 1;
    int y = (b >> bit) & 1;
    int s = x ^ y ^ acarreo;
    acarreo = (x & y) | (acarreo & (x ^ y));
    r[n - 1 - bit] = char('0' + s);
    if (s == 1) {
      valor = valor | (1ULL << bit);
    }
  }
  cout << "Suma: " << r << endl;
  cout << "Acarreo: " << acarreo << endl;
  cout << "Decimal: " << valor << endl;
  return 0;
}`,
        hints: [
          "¿Qué necesita cada etapa además de sus dos bits?",
          "Calcula s con el acarreo ANTERIOR y luego actualiza el acarreo.",
          "El bit `bit` va en `r[n - 1 - bit]` y vale `1ULL << bit` en decimal.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          { stdin: "4 11 6\n", expectedStdout: "Suma: 0001\nAcarreo: 1\nDecimal: 1\n", visible: true, description: "Se desborda" },
          { stdin: "8 100 27\n", expectedStdout: "Suma: 01111111\nAcarreo: 0\nDecimal: 127\n", visible: false, description: "Sin acarreo" },
          { stdin: "8 200 100\n", expectedStdout: "Suma: 00101100\nAcarreo: 1\nDecimal: 44\n", visible: false, description: "Byte con acarreo" },
          { stdin: "1 1 1\n", expectedStdout: "Suma: 0\nAcarreo: 1\nDecimal: 0\n", visible: false, description: "Un bit" },
          { stdin: "16 65535 1\n", expectedStdout: "Suma: 0000000000000000\nAcarreo: 1\nDecimal: 0\n", visible: false, description: "Acarreo que recorre todo" },
        ],
      },
    },
  ],
});
