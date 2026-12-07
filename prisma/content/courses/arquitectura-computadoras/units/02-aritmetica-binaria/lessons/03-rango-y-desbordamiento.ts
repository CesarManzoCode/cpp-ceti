import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "rango-y-desbordamiento",
  title: "Rango con n bits y desbordamiento",
  description:
    "Calcula qué números caben en n bits y detecta cuándo una suma se sale del rango.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Qué cabe en n bits?

| Interpretación | Mínimo | Máximo |
| --- | --- | --- |
| Sin signo | 0 | 2ⁿ − 1 |
| Con signo (C2) | −2ⁿ⁻¹ | 2ⁿ⁻¹ − 1 |

Con 8 bits: sin signo 0 a 255; con signo −128 a 127.

**Desbordamiento (overflow):** el resultado real no cabe. En 8 bits con signo, \`100 + 50 = 150\` no cabe en 127; los bits que quedan (\`10010110\`) se leen como **−106**. Señal típica: sumas dos positivos y obtienes un negativo.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  int a = 100, b = 50;
  int suma = (a + b) & 0xFF;   // sólo los 8 bits que caben
  int conSigno = (suma >= 128) ? suma - 256 : suma;
  cout << "Bits: " << bitset<8>(suma) << endl;
  cout << "Sin signo: " << suma << endl;
  cout << "Con signo: " << conSigno << endl;
  return 0;
}`,
      explanation:
        "`& 0xFF` se queda con los 8 bits bajos, como un registro de 8 bits. Si el bit 7 está encendido (valor ≥ 128), en C2 el número es negativo: se le resta 256.",
      runnable: true,
      expectedOutput: `Bits: 10010110
Sin signo: 150
Con signo: -106`,
    },
    {
      type: "quiz",
      question: "¿Cuál es el rango de un entero CON signo de 8 bits en complemento a dos?",
      options: ["0 a 255", "-127 a 127", "-128 a 127", "-256 a 255"],
      correctIndex: 2,
      feedbackPerOption: [
        "Ése es el rango sin signo.",
        "Eso pasaría con signo y magnitud, que tiene dos ceros.",
        "",
        "Necesitarías 9 bits para eso.",
      ],
      explanation:
        "En C2 hay un solo cero, así que sobra una combinación para los negativos: −128 (10000000).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el rango con signo de `n` bits: el primer hueco es la variable con el número de bits y el segundo, el operador que deja el máximo en 2ⁿ⁻¹ − 1.",
      template: `long long minimo = -(1LL << ({{0}} - 1));
long long maximo = (1LL << (n - 1)) {{1}} 1;`,
      blanks: [
        { answer: "n", hint: "El ancho en bits." },
        { answer: "-", hint: "El máximo es una potencia de 2 menos…" },
      ],
      explanation: "`1LL << k` vale 2ᵏ como `long long`, así no se desborda con n = 32.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada formato con su rango.",
      pairs: [
        { left: "4 bits sin signo", right: "0 a 15" },
        { left: "4 bits con signo", right: "-8 a 7" },
        { left: "8 bits sin signo", right: "0 a 255" },
        { left: "8 bits con signo", right: "-128 a 127" },
      ],
      explanation: "Con signo, la mitad de las combinaciones son negativas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Rangos de un registro

Lee el ancho \`n\` de un registro (1 ≤ n ≤ 32) e imprime sus rangos sin signo y con signo (complemento a dos).

**Entrada**
\`\`\`
8
\`\`\`

**Salida**
\`\`\`
Sin signo: 0 a 255
Con signo: -128 a 127
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

int main() {
  int n;
  cin >> n;
  // TODO: usa 1ULL << n y 1LL << (n - 1)

  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
  int n;
  cin >> n;
  unsigned long long maxSinSigno = (1ULL << n) - 1;
  long long minimo = -(1LL << (n - 1));
  long long maximo = (1LL << (n - 1)) - 1;
  cout << "Sin signo: 0 a " << maxSinSigno << endl;
  cout << "Con signo: " << minimo << " a " << maximo << endl;
  return 0;
}`,
        hints: [
          "¿Cuántas combinaciones hay con n bits?",
          "Sin signo: 2ⁿ − 1. Con signo: de −2ⁿ⁻¹ a 2ⁿ⁻¹ − 1.",
          "Con n = 32, `1 << 32` en `int` se desborda: usa `1ULL` y `1LL`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "8\n", expectedStdout: "Sin signo: 0 a 255\nCon signo: -128 a 127\n", visible: true, description: "Un byte" },
          { stdin: "4\n", expectedStdout: "Sin signo: 0 a 15\nCon signo: -8 a 7\n", visible: false, description: "Nibble" },
          { stdin: "1\n", expectedStdout: "Sin signo: 0 a 1\nCon signo: -1 a 0\n", visible: false, description: "Un bit" },
          { stdin: "16\n", expectedStdout: "Sin signo: 0 a 65535\nCon signo: -32768 a 32767\n", visible: false, description: "16 bits" },
          { stdin: "32\n", expectedStdout: "Sin signo: 0 a 4294967295\nCon signo: -2147483648 a 2147483647\n", visible: false, description: "32 bits" },
        ],
      },
    },
  ],
});
