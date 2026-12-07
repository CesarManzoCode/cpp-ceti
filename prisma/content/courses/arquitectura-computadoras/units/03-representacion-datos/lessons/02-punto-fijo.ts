import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "punto-fijo",
  title: "Punto fijo: fracciones con enteros",
  description:
    "Guarda decimales en un entero reservando bits para la parte fraccionaria, como hacen muchos microcontroladores.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un punto que no se guarda

En **punto fijo** decides de antemano cuántos bits son fracción. En formato **Q4.4** (8 bits) hay 4 enteros y 4 fraccionarios:

| Bit | 3 | 2 | 1 | 0 | . | -1 | -2 | -3 | -4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Peso | 8 | 4 | 2 | 1 | . | 0.5 | 0.25 | 0.125 | 0.0625 |

\`0101.1000\` = 4 + 1 + 0.5 = **5.5**. El truco: guardas el entero 88 (\`01011000\`) y lo divides entre 2⁴ = 16 al leerlo.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <iomanip>
#include <bitset>
using namespace std;

int main() {
  int crudo1 = 88;   // 0101.1000 en Q4.4
  int crudo2 = 12;   // 0000.1100 en Q4.4
  cout << fixed << setprecision(4);
  cout << bitset<8>(crudo1) << " = " << crudo1 / 16.0 << endl;
  cout << bitset<8>(crudo2) << " = " << crudo2 / 16.0 << endl;
  return 0;
}`,
      explanation:
        "El hardware sólo suma y compara enteros; el punto es una convención. Dividir entre 16.0 (no 16) evita la división entera.",
      runnable: true,
      expectedOutput: `01011000 = 5.5000
00001100 = 0.7500`,
    },
    {
      type: "quiz",
      question: "En Q4.4, ¿cuál es el paso más pequeño entre dos valores representables?",
      options: ["0.1", "0.0625", "0.25", "1"],
      correctIndex: 1,
      feedbackPerOption: [
        "0.1 no es potencia de 2: ni siquiera se representa exacto.",
        "",
        "Eso tendrías con sólo 2 bits fraccionarios.",
        "Ése es el paso de los enteros.",
      ],
      explanation: "El bit fraccionario más bajo vale 2⁻⁴ = 1/16 = 0.0625.",
    },
    {
      type: "fill_blank",
      prompt:
        "Con `f` bits fraccionarios, el valor real es el entero guardado entre 2ᶠ. Completa con el operador de división y el de corrimiento.",
      template: `double valor = crudo {{0}} double(1 {{1}} f);`,
      blanks: [
        { answer: "/", hint: "Divides entre 2ᶠ." },
        { answer: "<<", hint: "`1 ... f` vale 2ᶠ." },
      ],
      explanation: "Con f = 4: `1 << 4` = 16.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Lector de punto fijo

Lee una cadena de bits (1 a 16 bits) y \`f\`, el número de bits fraccionarios (0 ≤ f ≤ 4, f no mayor que el largo). Imprime el valor representado con **4 decimales**.

**Entrada**
\`\`\`
01011000 4
\`\`\`

**Salida**
\`\`\`
5.5000
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  string bits;
  int f;
  cin >> bits >> f;
  long long crudo = 0;
  // TODO: entero guardado y división entre 2^f

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
  string bits;
  int f;
  cin >> bits >> f;
  long long crudo = 0;
  for (char c : bits) {
    crudo = crudo * 2 + (c - '0');
  }
  double valor = crudo / double(1LL << f);
  cout << fixed << setprecision(4) << valor << endl;
  return 0;
}`,
        hints: [
          "¿Qué entero guardan esos bits si ignoras el punto?",
          "Calcula el entero con Horner y divídelo entre 2ᶠ.",
          "Usa `fixed << setprecision(4)`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "01011000 4\n", expectedStdout: "5.5000\n", visible: true, description: "Q4.4" },
          { stdin: "1 1\n", expectedStdout: "0.5000\n", visible: false, description: "Medio" },
          { stdin: "11111111 4\n", expectedStdout: "15.9375\n", visible: false, description: "Máximo Q4.4" },
          { stdin: "101 2\n", expectedStdout: "1.2500\n", visible: false, description: "Q1.2" },
          { stdin: "1100100 3\n", expectedStdout: "12.5000\n", visible: false, description: "Q4.3" },
          { stdin: "0000 0\n", expectedStdout: "0.0000\n", visible: false, description: "Sin fracción" },
        ],
      },
    },
  ],
});
