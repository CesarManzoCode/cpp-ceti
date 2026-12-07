import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "leyes-de-boole",
  title: "Leyes de Boole y De Morgan",
  description:
    "Transforma expresiones lógicas con las leyes del álgebra de Boole y comprueba De Morgan con código.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Reglas para simplificar

| Ley | Forma |
| --- | --- |
| Identidad | A + 0 = A ; A · 1 = A |
| Nulo | A + 1 = 1 ; A · 0 = 0 |
| Complemento | A + A' = 1 ; A · A' = 0 |
| Absorción | A + A·B = A |
| **De Morgan** | (A·B)' = A' + B' ; (A+B)' = A'·B' |

De Morgan se recuerda así: **rompe la barra y cambia el signo**. Por eso una NAND equivale a una OR con las entradas negadas.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  bool ley1 = true, ley2 = true;
  for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
      bool izq1 = !(a && b), der1 = !a || !b;
      bool izq2 = !(a || b), der2 = !a && !b;
      if (izq1 != der1) ley1 = false;
      if (izq2 != der2) ley2 = false;
    }
  }
  cout << "(AB)' = A' + B' -> " << (ley1 ? "se cumple" : "falla") << endl;
  cout << "(A + B)' = A'B' -> " << (ley2 ? "se cumple" : "falla") << endl;
  return 0;
}`,
      explanation:
        "Con 2 variables sólo hay 4 combinaciones: probarlas todas ES una demostración. Así se verifica cualquier ley de Boole con fuerza bruta.",
      runnable: true,
      expectedOutput: `(AB)' = A' + B' -> se cumple
(A + B)' = A'B' -> se cumple`,
    },
    {
      type: "quiz",
      question: "Por De Morgan, (A + B)' es igual a…",
      options: ["A' + B'", "A' · B'", "A · B", "(A · B)'"],
      correctIndex: 1,
      feedbackPerOption: [
        "Rompiste la barra pero no cambiaste el signo.",
        "",
        "Te faltó negar cada variable.",
        "Ésa es una NAND, no una NOR.",
      ],
      explanation: "Rompe la barra (niega cada variable) y cambia + por ·.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la comprobación de la segunda ley de De Morgan, (A + B)' = A' · B'. Usa los operadores lógicos de C++.",
      template: `bool izquierda = !(a {{0}} b);
bool derecha = !a {{1}} !b;`,
      blanks: [
        { answer: "||", hint: "Lado izquierdo: un OR negado." },
        { answer: "&&", hint: "Lado derecho: el signo cambia." },
      ],
      explanation: "Si `izquierda == derecha` en las 4 combinaciones, la ley se cumple.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada expresión con su forma simplificada.",
      pairs: [
        { left: "A + A'", right: "1" },
        { left: "A · A'", right: "0" },
        { left: "A + A·B", right: "A" },
        { left: "(A·B)'", right: "A' + B'" },
        { left: "(A+B)'", right: "A' · B'" },
      ],
      explanation: "Complemento, absorción y las dos formas de De Morgan.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## NAND y NOR por De Morgan

Lee dos cadenas binarias \`X\` y \`Y\` del mismo largo (1 a 32). Calcula bit a bit **sin usar AND ni OR negados directamente**, aplicando De Morgan:

- NAND = X' + Y'
- NOR = X' · Y'

**Entrada**
\`\`\`
11001010 10100110
\`\`\`

**Salida**
\`\`\`
NAND 01111101
NOR 00010001
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string x, y;
  cin >> x >> y;
  string nand = x, nor = x;
  for (size_t i = 0; i < x.size(); i++) {
    int a = x[i] - '0';
    int b = y[i] - '0';
    // TODO: niega a y b, luego usa | para NAND y & para NOR
  }
  cout << "NAND " << nand << endl;
  cout << "NOR " << nor << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string x, y;
  cin >> x >> y;
  string nand = x, nor = x;
  for (size_t i = 0; i < x.size(); i++) {
    int a = x[i] - '0';
    int b = y[i] - '0';
    int na = 1 - a;
    int nb = 1 - b;
    nand[i] = char('0' + (na | nb));
    nor[i] = char('0' + (na & nb));
  }
  cout << "NAND " << nand << endl;
  cout << "NOR " << nor << endl;
  return 0;
}`,
        hints: [
          "¿Qué obtienes al negar cada bit antes de operar?",
          "NAND = (NOT a) OR (NOT b); NOR = (NOT a) AND (NOT b).",
          "Convierte el resultado a carácter con `char('0' + valor)`.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "11001010 10100110\n", expectedStdout: "NAND 01111101\nNOR 00010001\n", visible: true, description: "Ejemplo" },
          { stdin: "0000 0000\n", expectedStdout: "NAND 1111\nNOR 1111\n", visible: false, description: "Todo en cero" },
          { stdin: "1111 1111\n", expectedStdout: "NAND 0000\nNOR 0000\n", visible: false, description: "Todo en uno" },
          { stdin: "1010 0110\n", expectedStdout: "NAND 1101\nNOR 0001\n", visible: false, description: "Mezcla" },
          { stdin: "1 0\n", expectedStdout: "NAND 1\nNOR 0\n", visible: false, description: "Un bit" },
        ],
      },
    },
  ],
});
