import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "sumadores",
  title: "Medio sumador y sumador completo",
  description:
    "Construye con compuertas el circuito que suma un bit: la pieza base de toda ALU.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Sumar un bit con compuertas

**Medio sumador** (2 entradas):
- S = A ⊕ B (XOR)
- C = A · B (AND)

**Sumador completo** (3 entradas: A, B y el acarreo de entrada Ci):
- S = A ⊕ B ⊕ Ci
- Co = A·B + Ci·(A ⊕ B)

El sumador completo es lo que hiciste a mano en cada columna de la suma binaria, ahora como circuito.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

void sumadorCompleto(int a, int b, int ci, int& s, int& co) {
  s = a ^ b ^ ci;
  co = (a & b) | (ci & (a ^ b));
}

int main() {
  cout << "A B Ci | S Co" << endl;
  for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
      for (int ci = 0; ci <= 1; ci++) {
        int s, co;
        sumadorCompleto(a, b, ci, s, co);
        cout << a << " " << b << " " << ci << "  | " << s << " " << co << endl;
      }
    }
  }
  return 0;
}`,
      explanation:
        "La función devuelve dos salidas por referencia (`int&`), igual que el circuito tiene dos cables de salida. Fíjate: S es 1 cuando hay un número impar de unos.",
      runnable: true,
      expectedOutput: `A B Ci | S Co
0 0 0  | 0 0
0 0 1  | 1 0
0 1 0  | 1 0
0 1 1  | 0 1
1 0 0  | 1 0
1 0 1  | 0 1
1 1 0  | 0 1
1 1 1  | 1 1`,
    },
    {
      type: "quiz",
      question: "En un medio sumador, ¿qué compuerta produce el acarreo?",
      options: ["XOR", "AND", "OR", "NOT"],
      correctIndex: 1,
      feedbackPerOption: [
        "XOR produce la suma S.",
        "",
        "OR daría 1 con 0 + 1, y ahí no hay acarreo.",
        "NOT sólo tiene una entrada.",
      ],
      explanation: "Sólo 1 + 1 produce acarreo: eso es exactamente una AND.",
    },
    {
      type: "fill_blank",
      prompt: "Completa la salida S del sumador completo. Ambos huecos son el mismo operador de bits.",
      template: `int s = a {{0}} b {{1}} ci;
int co = (a & b) | (ci & (a ^ b));`,
      blanks: [
        { answer: "^", hint: "Suma sin acarreo." },
        { answer: "^", hint: "Se encadena con el acarreo de entrada." },
      ],
      explanation: "La XOR de tres bits vale 1 cuando hay un número impar de unos.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada elemento con su descripción.",
      pairs: [
        { left: "Medio sumador", right: "2 entradas, sin acarreo de entrada" },
        { left: "Sumador completo", right: "3 entradas: A, B y Ci" },
        { left: "Salida S", right: "XOR de las entradas" },
        { left: "Acarreo del medio sumador", right: "AND de las entradas" },
      ],
      explanation: "Un sumador completo se arma con dos medios sumadores y una OR.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Probador de sumador completo

Lee \`n\` y luego \`n\` líneas con tres bits \`A B Ci\`. Para cada línea imprime \`S Co\`.

**Entrada**
\`\`\`
3
1 1 1
0 1 0
1 0 1
\`\`\`

**Salida**
\`\`\`
1 1
1 0
0 1
\`\`\``,
        starterCode: `#include <iostream>
using namespace std;

void sumadorCompleto(int a, int b, int ci, int& s, int& co) {
  // TODO
  s = 0;
  co = 0;
}

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    int a, b, ci, s, co;
    cin >> a >> b >> ci;
    sumadorCompleto(a, b, ci, s, co);
    cout << s << " " << co << endl;
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

void sumadorCompleto(int a, int b, int ci, int& s, int& co) {
  s = a ^ b ^ ci;
  co = (a & b) | (ci & (a ^ b));
}

int main() {
  int n;
  cin >> n;
  for (int i = 0; i < n; i++) {
    int a, b, ci, s, co;
    cin >> a >> b >> ci;
    sumadorCompleto(a, b, ci, s, co);
    cout << s << " " << co << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué compuerta te dice si hay un número impar de unos?",
          "S = a ^ b ^ ci.",
          "Co = (a & b) | (ci & (a ^ b)).",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "3\n1 1 1\n0 1 0\n1 0 1\n", expectedStdout: "1 1\n1 0\n0 1\n", visible: true, description: "Ejemplo" },
          { stdin: "1\n0 0 0\n", expectedStdout: "0 0\n", visible: false, description: "Ceros" },
          { stdin: "4\n1 1 0\n0 0 1\n0 1 1\n1 0 0\n", expectedStdout: "0 1\n1 0\n0 1\n1 0\n", visible: false, description: "Mezcla" },
        ],
      },
    },
  ],
});
