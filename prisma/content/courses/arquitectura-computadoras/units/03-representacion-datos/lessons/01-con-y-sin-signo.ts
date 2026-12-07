import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "con-y-sin-signo",
  title: "Los mismos bits, dos lecturas",
  description:
    "Un patrón de bits no trae su tipo: el programa decide si lo lee con o sin signo.",
  estimatedMinutes: 12,
  xpReward: 40,
  steps: [
    {
      type: "theory",
      markdown: `# El tipo lo pone quien lee

La memoria guarda bits, no "números negativos". \`11001000\` puede ser:

- **sin signo** (\`unsigned char\`): 128 + 64 + 8 = **200**
- **con signo** (\`signed char\`, C2): el bit 7 pesa **−128** → −128 + 64 + 8 = **−56**

Regla rápida con n bits: si el bit más significativo es 1, \`con signo = sin signo − 2ⁿ\`. 200 − 256 = −56.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  unsigned char u = 200;
  signed char s = (signed char)u;
  cout << "Bits: " << bitset<8>(u) << endl;
  cout << "Sin signo: " << (int)u << endl;
  cout << "Con signo: " << (int)s << endl;
  return 0;
}`,
      explanation:
        "El cast no cambia ni un bit: sólo cambia cómo se interpreta. Se convierte a `int` para que `cout` imprima un número y no un carácter.",
      runnable: true,
      expectedOutput: `Bits: 11001000
Sin signo: 200
Con signo: -56`,
    },
    {
      type: "quiz",
      question: "Los bits 10000000, leídos como entero CON signo de 8 bits, valen…",
      options: ["128", "-0", "-128", "-1"],
      correctIndex: 2,
      feedbackPerOption: [
        "Ésa es la lectura SIN signo.",
        "En complemento a dos sólo hay un cero: 00000000.",
        "",
        "-1 son puros unos: 11111111.",
      ],
      explanation: "128 − 256 = −128: el número más negativo de 8 bits.",
    },
    {
      type: "fill_blank",
      prompt:
        "`u` es el valor sin signo de 8 bits (0 a 255). Completa para obtener su lectura con signo: el primer hueco es el valor a partir del cual el bit 7 está encendido; el segundo, 2⁸.",
      template: `int conSigno = (u >= {{0}}) ? u - {{1}} : u;`,
      blanks: [
        { answer: "128", hint: "El peso del bit 7." },
        { answer: "256", hint: "2 elevado a 8." },
      ],
      explanation: "Si el bit de signo está encendido, al valor sin signo le restas 2ⁿ.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Doble lectura

Lee una cadena de \`n\` bits (1 a 31). Imprime su valor sin signo y su valor con signo en complemento a dos de \`n\` bits.

**Entrada**
\`\`\`
11001000
\`\`\`

**Salida**
\`\`\`
Sin signo: 200
Con signo: -56
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  int n = bits.size();
  long long valor = 0;
  // TODO: valor sin signo y lectura con signo

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  int n = bits.size();
  long long valor = 0;
  for (char c : bits) {
    valor = valor * 2 + (c - '0');
  }
  long long conSigno = valor;
  if (bits[0] == '1') {
    conSigno = valor - (1LL << n);
  }
  cout << "Sin signo: " << valor << endl;
  cout << "Con signo: " << conSigno << endl;
  return 0;
}`,
        hints: [
          "¿Qué bit decide si el número con signo es negativo?",
          "Calcula primero el valor sin signo con Horner.",
          "Si `bits[0]` es '1', resta `1LL << n`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "11001000\n", expectedStdout: "Sin signo: 200\nCon signo: -56\n", visible: true, description: "Ejemplo" },
          { stdin: "0111\n", expectedStdout: "Sin signo: 7\nCon signo: 7\n", visible: false, description: "Positivo" },
          { stdin: "1000\n", expectedStdout: "Sin signo: 8\nCon signo: -8\n", visible: false, description: "Mínimo de 4 bits" },
          { stdin: "1\n", expectedStdout: "Sin signo: 1\nCon signo: -1\n", visible: false, description: "Un bit" },
          { stdin: "11111111\n", expectedStdout: "Sin signo: 255\nCon signo: -1\n", visible: false, description: "Puros unos" },
        ],
      },
    },
  ],
});
