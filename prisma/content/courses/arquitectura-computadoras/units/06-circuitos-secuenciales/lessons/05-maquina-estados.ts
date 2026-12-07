import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "maquina-estados",
  title: "Máquinas de estados finitos",
  description:
    "Modela un circuito secuencial como estados y transiciones, y simúlalo bit por bit.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Estados y transiciones

Una **máquina de estados finitos** (FSM) tiene:

- un conjunto de **estados** (guardados en flip-flops),
- una **función de transición**: estado actual + entrada → siguiente estado,
- una **salida**. En una máquina de **Moore** la salida depende sólo del estado; en una de **Mealy**, del estado y la entrada.

Ejemplo: detectar dos unos seguidos.

| Estado | Significa | Con 0 | Con 1 | Salida |
| --- | --- | --- | --- | --- |
| S0 | no hay unos recientes | S0 | S1 | 0 |
| S1 | llegó un 1 | S0 | S2 | 0 |
| S2 | llegaron 2 o más | S0 | S2 | 1 |

Los semáforos, las máquinas expendedoras y la unidad de control de la CPU son FSM.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string entrada = "0110111";
  string salida = "";
  int estado = 0;
  for (char c : entrada) {
    int bit = c - '0';
    if (bit == 0) {
      estado = 0;
    } else if (estado == 0) {
      estado = 1;
    } else {
      estado = 2;
    }
    salida += (estado == 2) ? '1' : '0';
  }
  cout << "Entrada: " << entrada << endl;
  cout << "Salida:  " << salida << endl;
  return 0;
}`,
      explanation:
        "Es la tabla de arriba traducida a `if`. La salida es de Moore: sólo mira `estado`, por eso se calcula después de la transición.",
      runnable: true,
      expectedOutput: `Entrada: 0110111
Salida:  0010011`,
    },
    {
      type: "quiz",
      question: "En una máquina de Moore, la salida depende de…",
      options: [
        "Sólo de la entrada actual",
        "Sólo del estado actual",
        "Del estado y de la entrada actual",
        "Del número de ciclos transcurridos",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "Eso sería un circuito combinacional.",
        "",
        "Ésa es la máquina de Mealy.",
        "Un contador cuenta ciclos, pero también lo hace a través de su estado.",
      ],
      explanation: "Moore: salida = f(estado). Mealy: salida = f(estado, entrada).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la transición del detector de \"11\" (estados 0, 1 y 2): desde el estado 0 un 1 lleva al estado del primer hueco; desde el estado 1 un 0 regresa al estado del segundo hueco.",
      template: `if (estado == 0) estado = (bit == 1) ? {{0}} : 0;
else if (estado == 1) estado = (bit == 1) ? 2 : {{1}};
else estado = (bit == 1) ? 2 : 0;`,
      blanks: [
        { answer: "1", hint: "Llegó el primer 1." },
        { answer: "0", hint: "Un 0 rompe la racha." },
      ],
      explanation: "Cada línea es una fila de la tabla de transiciones.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el ciclo principal de una simulación de FSM.",
      lines: [
        "int estado = 0;",
        "for (char c : entrada) {",
        "  int bit = c - '0';",
        "  estado = siguiente(estado, bit);",
        "  cout << salidaDe(estado);",
        "}",
      ],
      explanation: "Leer entrada → calcular el siguiente estado → producir la salida, una vez por ciclo de reloj.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Detector de la secuencia 101

Un receptor serie debe avisar cada vez que llegan los bits \`1\`, \`0\`, \`1\` seguidos (las secuencias pueden **traslaparse**: en \`10101\` hay dos).

Lee una cadena de bits (1 a 100). Imprime otra cadena del mismo largo con \`1\` en cada posición donde **termina** una secuencia 101 y \`0\` en las demás. Resuélvelo con una FSM de 3 estados: S0 (nada), S1 (vi "1"), S2 (vi "10").

**Entrada**
\`\`\`
0101010
\`\`\`

**Salida**
\`\`\`
0001010
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string s;
  cin >> s;
  int estado = 0;
  string salida = "";
  for (char c : s) {
    int bit = c - '0';
    char out = '0';
    // TODO: transiciones de S0, S1 y S2 (Mealy: out depende del estado y del bit)

    salida += out;
  }
  cout << salida << endl;
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string s;
  cin >> s;
  int estado = 0;
  string salida = "";
  for (char c : s) {
    int bit = c - '0';
    char out = '0';
    if (estado == 0) {
      estado = (bit == 1) ? 1 : 0;
    } else if (estado == 1) {
      estado = (bit == 1) ? 1 : 2;
    } else {
      if (bit == 1) {
        out = '1';
        estado = 1;
      } else {
        estado = 0;
      }
    }
    salida += out;
  }
  cout << salida << endl;
  return 0;
}`,
        hints: [
          "Si estás en S1 (viste un 1) y llega otro 1, ¿pierdes lo que llevabas?",
          "S0: 1→S1. S1: 1→S1, 0→S2. S2: 1→salida 1 y S1, 0→S0.",
          "Desde S2 con un 1 vas a S1 (no a S0): ese 1 puede iniciar la siguiente secuencia.",
        ],
        difficulty: "hard",
        xpReward: 30,
        testCases: [
          { stdin: "0101010\n", expectedStdout: "0001010\n", visible: true, description: "Traslape" },
          { stdin: "101101\n", expectedStdout: "001001\n", visible: false, description: "Dos detecciones" },
          { stdin: "111\n", expectedStdout: "000\n", visible: false, description: "Sin ceros" },
          { stdin: "1\n", expectedStdout: "0\n", visible: false, description: "Un bit" },
          { stdin: "10101\n", expectedStdout: "00101\n", visible: false, description: "Traslape doble" },
        ],
      },
    },
  ],
});
