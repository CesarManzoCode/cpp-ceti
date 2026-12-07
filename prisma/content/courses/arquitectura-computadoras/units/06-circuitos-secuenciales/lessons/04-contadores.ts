import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "contadores",
  title: "Contadores síncronos",
  description:
    "Arma un contador con flip-flops T y simula contadores ascendentes, descendentes y de módulo N.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Contar con flip-flops

Un **contador binario síncrono** de 3 bits usa tres flip-flops T con el mismo reloj:

- Q0 se invierte siempre (T0 = 1).
- Q1 se invierte cuando Q0 = 1 (T1 = Q0).
- Q2 se invierte cuando Q0 = Q1 = 1 (T2 = Q0 · Q1).

Así recorre 000, 001, …, 111 y regresa a 000. Un contador **módulo N** regresa a 0 al llegar a N (un contador de décadas usa N = 10). Necesita ⌈log₂ N⌉ flip-flops. El contador de programa (PC) de la CPU es un contador con carga.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int q0 = 0, q1 = 0, q2 = 0;
  for (int ciclo = 0; ciclo <= 8; ciclo++) {
    cout << "Ciclo " << ciclo << ": " << q2 << q1 << q0 << endl;
    int t0 = 1;
    int t1 = q0;
    int t2 = q0 & q1;
    q0 ^= t0;
    q1 ^= t1;
    q2 ^= t2;
  }
  return 0;
}`,
      explanation:
        "Las tres entradas T se calculan con los valores ACTUALES y luego los tres flip-flops cambian juntos: eso es lo que significa síncrono.",
      runnable: true,
      expectedOutput: `Ciclo 0: 000
Ciclo 1: 001
Ciclo 2: 010
Ciclo 3: 011
Ciclo 4: 100
Ciclo 5: 101
Ciclo 6: 110
Ciclo 7: 111
Ciclo 8: 000`,
    },
    {
      type: "quiz",
      question: "¿Cuántos flip-flops necesita como mínimo un contador módulo 10 (0 a 9)?",
      options: ["3", "4", "5", "10"],
      correctIndex: 1,
      feedbackPerOption: [
        "Con 3 bits sólo llegas a 7.",
        "",
        "Con 5 bits podrías contar hasta 31: sobra uno.",
        "Cada flip-flop guarda un bit, no un número.",
      ],
      explanation: "9 = 1001 necesita 4 bits; con 4 flip-flops tienes 16 estados y usas 10.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa un contador módulo N de 4 bits: el primer hueco es el operador que regresa a 0 al llegar al módulo; el segundo, el ancho del `bitset` para imprimir.",
      template: `cuenta = (cuenta + 1) {{0}} modulo;
cout << bitset<{{1}}>(cuenta) << endl;`,
      blanks: [
        { answer: "%", hint: "El residuo da la vuelta." },
        { answer: "4", hint: "Contador de 4 bits." },
      ],
      explanation: "Con módulo 10: 9 + 1 = 10, 10 % 10 = 0.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Contador ascendente/descendente

Lee el módulo \`N\` (2 a 16), el ancho \`w\` en bits (suficiente para N − 1), el valor inicial (0 a N − 1) y una cadena de órdenes: \`U\` cuenta hacia arriba y \`D\` hacia abajo, ambas con vuelta (de N − 1 sube a 0; de 0 baja a N − 1).

Imprime el valor en binario de \`w\` bits después de cada orden.

**Entrada**
\`\`\`
10 4 8
UUUD
\`\`\`

**Salida**
\`\`\`
1001
0000
0001
0000
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int modulo, ancho, cuenta;
  string ordenes;
  cin >> modulo >> ancho >> cuenta >> ordenes;
  for (char o : ordenes) {
    // TODO: actualiza cuenta según o

    // TODO: imprime cuenta con 'ancho' bits
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int modulo, ancho, cuenta;
  string ordenes;
  cin >> modulo >> ancho >> cuenta >> ordenes;
  for (char o : ordenes) {
    if (o == 'U') {
      cuenta = (cuenta + 1) % modulo;
    } else {
      cuenta = (cuenta - 1 + modulo) % modulo;
    }
    string bits = "";
    int x = cuenta;
    for (int i = 0; i < ancho; i++) {
      bits = char('0' + x % 2) + bits;
      x /= 2;
    }
    cout << bits << endl;
  }
  return 0;
}`,
        hints: [
          "¿Cómo evitas que la cuenta descendente quede negativa?",
          "Bajar: `(cuenta - 1 + modulo) % modulo`.",
          "El ancho llega en tiempo de ejecución: arma la cadena con exactamente `ancho` divisiones entre 2.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "10 4 8\nUUUD\n", expectedStdout: "1001\n0000\n0001\n0000\n", visible: true, description: "Década" },
          { stdin: "4 2 0\nDDU\n", expectedStdout: "11\n10\n11\n", visible: false, description: "Bajar desde cero" },
          { stdin: "16 4 15\nU\n", expectedStdout: "0000\n", visible: false, description: "Vuelta completa" },
          { stdin: "6 3 5\nUUUUUUU\n", expectedStdout: "000\n001\n010\n011\n100\n101\n000\n", visible: false, description: "Módulo 6" },
        ],
      },
    },
  ],
});
