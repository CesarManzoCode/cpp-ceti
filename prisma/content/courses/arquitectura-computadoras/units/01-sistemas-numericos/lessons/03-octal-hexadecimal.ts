import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "octal-hexadecimal",
  title: "Octal y hexadecimal: bits en grupos",
  description:
    "Escribe binarios largos en forma compacta agrupando de 3 en 3 (octal) o de 4 en 4 (hexadecimal).",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Agrupar bits

Leer \`11010110\` es incómodo. Como 8 = 2³ y 16 = 2⁴, cada dígito octal equivale a **3 bits** y cada dígito hexadecimal a **4 bits**:

- Hexadecimal: \`1101 0110\` → \`D 6\` → **D6₁₆**
- Octal: \`11 010 110\` → \`3 2 6\` → **326₈**

Los dígitos hex van de 0 a 9 y luego \`A=10, B=11, C=12, D=13, E=14, F=15\`. Los tres valen 214 en decimal.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int n = 214;
  cout << "Decimal: " << n << endl;
  cout << "Octal: " << oct << n << endl;
  cout << "Hex: " << uppercase << hex << n << endl;
  cout << dec;
  return 0;
}`,
      explanation:
        "`oct` y `hex` cambian la base en que `cout` imprime los enteros; `uppercase` pide letras mayúsculas (`D6` en vez de `d6`). Al final `dec` regresa a decimal: el cambio es permanente hasta que lo deshaces.",
      runnable: true,
      expectedOutput: `Decimal: 214
Octal: 326
Hex: D6`,
    },
    {
      type: "quiz",
      question: "¿Cuántos bits representa cada dígito hexadecimal?",
      options: ["2", "3", "4", "8"],
      correctIndex: 2,
      feedbackPerOption: [
        "Con 2 bits sólo tienes 4 combinaciones.",
        "3 bits es un dígito OCTAL (8 combinaciones).",
        "",
        "8 bits es un byte: dos dígitos hex.",
      ],
      explanation: "16 = 2⁴: cada dígito hex es exactamente un nibble.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la conversión de decimal a hexadecimal por divisiones sucesivas. Ambos huecos llevan el mismo número: la base.",
      template: `const string digitos = "0123456789ABCDEF";
while (n > 0) {
  resultado = digitos[n % {{0}}] + resultado;
  n /= {{1}};
}`,
      blanks: [
        { answer: "16", hint: "La base hexadecimal." },
        { answer: "16", hint: "Divides entre la misma base." },
      ],
      explanation:
        "Es el mismo algoritmo que con base 2: sólo cambia la base, y la tabla `digitos` traduce residuos de 10 a 15 en letras.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada nibble con su dígito hexadecimal.",
      pairs: [
        { left: "1010", right: "A" },
        { left: "1111", right: "F" },
        { left: "0111", right: "7" },
        { left: "1100", right: "C" },
      ],
      explanation: "8+2 = 10 (A), 8+4+2+1 = 15 (F), 4+2+1 = 7, 8+4 = 12 (C).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Decimal a cualquier base

Lee un entero \`n\` (0 ≤ n ≤ 1 000 000 000) y una base \`b\` (2 ≤ b ≤ 16). Imprime \`n\` en base \`b\`, con letras **mayúsculas** para los dígitos 10 a 15 y sin ceros a la izquierda (\`0\` si n es 0).

**Entrada**
\`\`\`
214 16
\`\`\`

**Salida**
\`\`\`
D6
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  long long n;
  int base;
  cin >> n >> base;
  const string digitos = "0123456789ABCDEF";
  string resultado = "";
  // TODO: divisiones sucesivas entre base

  cout << resultado << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  long long n;
  int base;
  cin >> n >> base;
  const string digitos = "0123456789ABCDEF";
  string resultado = "";
  while (n > 0) {
    resultado = digitos[n % base] + resultado;
    n /= base;
  }
  if (resultado == "") {
    resultado = "0";
  }
  cout << resultado << endl;
  return 0;
}`,
        hints: [
          "¿Qué cambia respecto a la conversión a binario además del divisor?",
          "El residuo puede valer hasta 15: tradúcelo con `digitos[residuo]`.",
          "Cubre el caso n = 0.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "214 16\n", expectedStdout: "D6\n", visible: true, description: "Hexadecimal" },
          { stdin: "214 8\n", expectedStdout: "326\n", visible: false, description: "Octal" },
          { stdin: "0 16\n", expectedStdout: "0\n", visible: false, description: "Cero" },
          { stdin: "4095 16\n", expectedStdout: "FFF\n", visible: false, description: "Tres F" },
          { stdin: "1000 2\n", expectedStdout: "1111101000\n", visible: false, description: "Binario" },
          { stdin: "255 8\n", expectedStdout: "377\n", visible: false, description: "Byte en octal" },
        ],
      },
    },
  ],
});
