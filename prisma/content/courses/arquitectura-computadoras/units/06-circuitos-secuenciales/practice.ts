import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-flipflop-t",
    title: "Flip-flop T con señal de reloj",
    description: "Simula un flip-flop T muestreando el reloj instante por instante.",
    prompt: `## Flip-flop T y su forma de onda

Lee el valor inicial de Q, una cadena con el reloj CLK instante por instante y otra cadena, del mismo largo, con la entrada T. Antes del instante 0 el reloj valía 0.

En cada instante, si hay flanco de subida (CLK pasó de 0 a 1) y T vale 1, Q se invierte. Imprime la cadena con el valor de Q en cada instante.

**Entrada**
\`\`\`
0
01010101
11111111
\`\`\`

**Salida**
\`\`\`
01100110
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int q;
  string clk, t;
  cin >> q >> clk >> t;
  int anterior = 0;
  string salida = "";
  // TODO: recorre los instantes detectando flancos

  cout << salida << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int q;
  string clk, t;
  cin >> q >> clk >> t;
  int anterior = 0;
  string salida = "";
  for (size_t i = 0; i < clk.size(); i++) {
    int c = clk[i] - '0';
    if (anterior == 0 && c == 1 && t[i] == '1') {
      q = 1 - q;
    }
    anterior = c;
    salida += char('0' + q);
  }
  cout << salida << endl;
  return 0;
}`,
    hints: [
      "¿Qué dos valores del reloj forman un flanco de subida?",
      "Guarda el reloj del instante anterior en `anterior` (empieza en 0).",
      "Agrega Q a la salida en TODOS los instantes, haya flanco o no.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "0\n01010101\n11111111\n", expectedStdout: "01100110\n", visible: true, description: "Divisor entre 2" },
      { stdin: "1\n0110\n1111\n", expectedStdout: "1000\n", visible: false, description: "Reloj sostenido" },
      { stdin: "0\n0101\n0000\n", expectedStdout: "0000\n", visible: false, description: "T en cero" },
      { stdin: "0\n1111\n1010\n", expectedStdout: "1111\n", visible: false, description: "Flanco en el instante 0" },
    ],
  },
  {
    slug: "aoc-semaforo",
    title: "Semáforo con sensor",
    description: "Implementa una máquina de Moore para el semáforo de un crucero.",
    prompt: `## Semáforo de crucero

El semáforo de la avenida empieza en \`VERDE\`. En cada tic de reloj lee el sensor de la calle lateral (\`1\` = hay auto esperando):

- \`VERDE\`: si el sensor vale 1 pasa a \`AMARILLO\`; si no, sigue en \`VERDE\`.
- \`AMARILLO\`: siempre pasa a \`ROJO\`.
- \`ROJO\`: siempre regresa a \`VERDE\`.

Lee la cadena con el sensor en cada tic e imprime el estado después de cada uno.

**Entrada**
\`\`\`
0110
\`\`\`

**Salida**
\`\`\`
VERDE
AMARILLO
ROJO
VERDE
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string sensor;
  cin >> sensor;
  string estado = "VERDE";
  for (char c : sensor) {
    // TODO: transición según estado y c

    cout << estado << endl;
  }
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string sensor;
  cin >> sensor;
  string estado = "VERDE";
  for (char c : sensor) {
    if (estado == "VERDE") {
      if (c == '1') {
        estado = "AMARILLO";
      }
    } else if (estado == "AMARILLO") {
      estado = "ROJO";
    } else {
      estado = "VERDE";
    }
    cout << estado << endl;
  }
  return 0;
}`,
    hints: [
      "¿En qué estado importa el valor del sensor?",
      "Sólo en VERDE se revisa el sensor; AMARILLO y ROJO avanzan siempre.",
      "Cuida que en un mismo tic se haga UNA sola transición (usa `else if`).",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "0110\n", expectedStdout: "VERDE\nAMARILLO\nROJO\nVERDE\n", visible: true, description: "Un ciclo" },
      { stdin: "1111\n", expectedStdout: "AMARILLO\nROJO\nVERDE\nAMARILLO\n", visible: false, description: "Autos siempre" },
      { stdin: "000\n", expectedStdout: "VERDE\nVERDE\nVERDE\n", visible: false, description: "Sin autos" },
      { stdin: "1\n", expectedStdout: "AMARILLO\n", visible: false, description: "Un tic" },
    ],
  },
  {
    slug: "aoc-contador-johnson",
    title: "Contador Johnson",
    description: "Simula un registro de corrimiento con realimentación invertida.",
    prompt: `## Contador Johnson

Un contador Johnson de n bits es un registro de corrimiento a la derecha cuya entrada serial (por la izquierda) es el **inverso** del bit de la derecha. Empieza en puros ceros.

Lee \`n\` (1 a 16) y \`k\` (número de ciclos). Imprime el estado después de cada ciclo.

**Entrada**
\`\`\`
3 6
\`\`\`

**Salida**
\`\`\`
100
110
111
011
001
000
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n, k;
  cin >> n >> k;
  string reg(n, '0');
  for (int i = 0; i < k; i++) {
    // TODO: el bit que entra es el inverso de reg[n - 1]

    cout << reg << endl;
  }
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n, k;
  cin >> n >> k;
  string reg(n, '0');
  for (int i = 0; i < k; i++) {
    char nuevo = (reg[n - 1] == '0') ? '1' : '0';
    reg = nuevo + reg.substr(0, n - 1);
    cout << reg << endl;
  }
  return 0;
}`,
    hints: [
      "¿Qué bit sale del registro en un corrimiento a la derecha?",
      "Invierte `reg[n - 1]` y ponlo al inicio.",
      "Conserva los primeros n − 1 caracteres con `substr(0, n - 1)`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "3 6\n", expectedStdout: "100\n110\n111\n011\n001\n000\n", visible: true, description: "Ciclo completo de 3 bits" },
      { stdin: "2 5\n", expectedStdout: "10\n11\n01\n00\n10\n", visible: false, description: "Da la vuelta" },
      { stdin: "4 3\n", expectedStdout: "1000\n1100\n1110\n", visible: false, description: "Llenado" },
      { stdin: "1 3\n", expectedStdout: "1\n0\n1\n", visible: false, description: "Un bit" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
