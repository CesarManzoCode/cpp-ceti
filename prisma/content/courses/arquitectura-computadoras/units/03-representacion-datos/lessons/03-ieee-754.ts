import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "ieee-754",
  title: "IEEE 754 de precisión simple",
  description:
    "Desarma un float en signo, exponente y mantisa, y reconstruye su valor a mano.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Notación científica en binario

Un \`float\` ocupa 32 bits:

| Signo | Exponente | Mantisa |
| --- | --- | --- |
| 1 bit | 8 bits (sesgo 127) | 23 bits |

**Valor = (−1)ˢ × 1.mantisa × 2^(exponente − 127)**

Ejemplo: 5.0 = 101₂ = 1.01 × 2². Signo 0, exponente 2 + 127 = 129 = \`10000001\`, mantisa \`0100…0\` (el "1." no se guarda: es implícito).

\`0 10000001 01000000000000000000000\` = \`0x40A00000\`.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <bitset>
#include <cstring>
#include <cstdint>
using namespace std;

int main() {
  float f = 5.0f;
  uint32_t bits;
  memcpy(&bits, &f, sizeof bits);
  uint32_t signo = bits >> 31;
  uint32_t exponente = (bits >> 23) & 0xFF;
  uint32_t mantisa = bits & 0x7FFFFF;
  cout << "Bits: " << bitset<32>(bits) << endl;
  cout << "Signo: " << signo << endl;
  cout << "Exponente: " << exponente << " (real " << (int)exponente - 127 << ")" << endl;
  cout << "Mantisa: " << bitset<23>(mantisa) << endl;
  cout << "Hex: " << uppercase << hex << bits << endl;
  return 0;
}`,
      explanation:
        "`memcpy` copia los 4 bytes del `float` a un entero sin convertir el valor: así vemos los bits crudos. Luego cada campo se separa con corrimientos y máscaras.",
      runnable: true,
      expectedOutput: `Bits: 01000000101000000000000000000000
Signo: 0
Exponente: 129 (real 2)
Mantisa: 01000000000000000000000
Hex: 40A00000`,
    },
    {
      type: "quiz",
      question: "¿Cuál es el sesgo (bias) del exponente en precisión simple?",
      options: ["0", "127", "128", "255"],
      correctIndex: 1,
      feedbackPerOption: [
        "Sin sesgo no podrías comparar exponentes negativos como enteros sin signo.",
        "",
        "Casi: es 2⁷ − 1.",
        "255 está reservado para infinito y NaN.",
      ],
      explanation: "Exponente guardado = exponente real + 127, así 2⁻¹ se guarda como 126.",
    },
    {
      type: "fill_blank",
      prompt:
        "`bits` contiene los 32 bits de un `float`. El primer hueco es cuántas posiciones corres para dejar el exponente abajo; el segundo, la máscara en hexadecimal con 23 unos.",
      template: `uint32_t exponente = (bits >> {{0}}) & 0xFF;
uint32_t mantisa = bits & {{1}};`,
      blanks: [
        { answer: "23", hint: "La mantisa ocupa los bits 0 a 22." },
        {
          answer: "0x7FFFFF",
          pattern: "0[xX]7[fF]{6}|8388607",
          hint: "23 unos = 7 seguido de cinco F… ¿cuántas F?",
        },
      ],
      explanation: "23 unos = `111 1111 1111 1111 1111 1111` = `0x7FFFFF`.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada parte con su descripción.",
      pairs: [
        { left: "Signo", right: "1 bit: 0 positivo, 1 negativo" },
        { left: "Exponente", right: "8 bits con sesgo de 127" },
        { left: "Mantisa", right: "23 bits; el 1 inicial es implícito" },
        { left: "0x40A00000", right: "5.0f" },
      ],
      explanation: "Signo y exponente juntos caben en los primeros 9 bits (3 dígitos hex y un poco).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Decodificador de float

Lee una cadena de **32 bits** con un \`float\` normalizado (el exponente guardado no es 0 ni 255). Imprime el signo, el exponente **real** (guardado − 127) y el valor con 4 decimales.

Valor = (−1)ˢ × (1 + mantisa / 2²³) × 2^(exponente real).

**Entrada**
\`\`\`
01000000101000000000000000000000
\`\`\`

**Salida**
\`\`\`
Signo: 0
Exponente: 2
Valor: 5.0000
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
#include <string>
#include <cmath>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  int signo = bits[0] - '0';
  int exponente = 0;
  long long mantisa = 0;
  // TODO: exponente = bits 1..8, mantisa = bits 9..31

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#include <string>
#include <cmath>
using namespace std;

int main() {
  string bits;
  cin >> bits;
  int signo = bits[0] - '0';
  int exponente = 0;
  for (int i = 1; i <= 8; i++) {
    exponente = exponente * 2 + (bits[i] - '0');
  }
  long long mantisa = 0;
  for (int i = 9; i < 32; i++) {
    mantisa = mantisa * 2 + (bits[i] - '0');
  }
  int real = exponente - 127;
  double valor = (1.0 + mantisa / 8388608.0) * pow(2.0, real);
  if (signo == 1) {
    valor = -valor;
  }
  cout << "Signo: " << signo << endl;
  cout << "Exponente: " << real << endl;
  cout << "Valor: " << fixed << setprecision(4) << valor << endl;
  return 0;
}`,
        hints: [
          "¿Qué índices de la cadena forman cada campo?",
          "Índice 0: signo; 1 a 8: exponente; 9 a 31: mantisa. Convierte cada tramo con Horner.",
          "2²³ = 8388608. Usa `pow(2.0, real)` para la potencia.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "01000000101000000000000000000000\n",
            expectedStdout: "Signo: 0\nExponente: 2\nValor: 5.0000\n",
            visible: true,
            description: "5.0",
          },
          {
            stdin: "11000001010000000000000000000000\n",
            expectedStdout: "Signo: 1\nExponente: 3\nValor: -12.0000\n",
            visible: false,
            description: "Negativo",
          },
          {
            stdin: "00111111000000000000000000000000\n",
            expectedStdout: "Signo: 0\nExponente: -1\nValor: 0.5000\n",
            visible: false,
            description: "Exponente negativo",
          },
          {
            stdin: "00111111110000000000000000000000\n",
            expectedStdout: "Signo: 0\nExponente: 0\nValor: 1.5000\n",
            visible: false,
            description: "Exponente cero",
          },
          {
            stdin: "01000010110010000000000000000000\n",
            expectedStdout: "Signo: 0\nExponente: 6\nValor: 100.0000\n",
            visible: false,
            description: "Mantisa con dos unos",
          },
        ],
      },
    },
  ],
});
