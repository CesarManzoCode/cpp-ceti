import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-multiplexor-8",
    title: "Multiplexor 8 a 1",
    description: "Elige una de ocho entradas con tres líneas de selección.",
    prompt: `## MUX 8:1

Primera línea: 8 caracteres \`0\`/\`1\` con las entradas; el carácter \`k\` es la entrada \`Ik\` (I0 es el primero). Luego \`q\` y \`q\` líneas con la selección \`S2S1S0\` en binario de 3 bits. Para cada selección imprime el bit que pasa a la salida.

**Entrada**
\`\`\`
01101001
3
000
001
111
\`\`\`

**Salida**
\`\`\`
0
1
1
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string entradas;
  int q;
  cin >> entradas >> q;
  for (int i = 0; i < q; i++) {
    string sel;
    cin >> sel;
    // TODO: convierte sel a número e imprime la entrada elegida
  }
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string entradas;
  int q;
  cin >> entradas >> q;
  for (int i = 0; i < q; i++) {
    string sel;
    cin >> sel;
    int k = (sel[0] - '0') * 4 + (sel[1] - '0') * 2 + (sel[2] - '0');
    cout << entradas[k] << endl;
  }
  return 0;
}`,
    hints: [
      "¿Qué número representa la selección S2S1S0?",
      "k = S2·4 + S1·2 + S0.",
      "La salida es `entradas[k]`.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "01101001\n3\n000\n001\n111\n", expectedStdout: "0\n1\n1\n", visible: true, description: "Ejemplo" },
      { stdin: "11110000\n4\n011\n100\n101\n000\n", expectedStdout: "1\n0\n0\n1\n", visible: false, description: "Mitades" },
      { stdin: "00000001\n1\n111\n", expectedStdout: "1\n", visible: false, description: "Última entrada" },
      { stdin: "10000000\n2\n000\n110\n", expectedStdout: "1\n0\n", visible: false, description: "Primera entrada" },
    ],
  },
  {
    slug: "aoc-codificador-prioridad",
    title: "Codificador con prioridad",
    description: "Reporta el número de la entrada activa más alta, como un controlador de interrupciones.",
    prompt: `## Codificador de prioridad 8 → 3

Lee 8 caracteres \`D7 D6 … D0\` (el primer carácter es D7). La salida es el número, en 3 bits, de la entrada en 1 con el índice **más alto**, y \`V=1\` indica que hubo alguna entrada activa. Si ninguna está activa la salida es \`000\` con \`V=0\`.

**Entrada**
\`\`\`
00100110
\`\`\`

**Salida**
\`\`\`
Salida: 101 V=1
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
#include <bitset>
using namespace std;

int main() {
  string d;
  cin >> d;
  int indice = -1;
  // TODO: busca el primer '1' desde la izquierda (mayor prioridad)

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <bitset>
using namespace std;

int main() {
  string d;
  cin >> d;
  int indice = -1;
  for (int i = 0; i < 8; i++) {
    if (d[i] == '1') {
      indice = 7 - i;
      break;
    }
  }
  if (indice < 0) {
    cout << "Salida: 000 V=0" << endl;
  } else {
    cout << "Salida: " << bitset<3>(indice) << " V=1" << endl;
  }
  return 0;
}`,
    hints: [
      "¿Qué carácter de la cadena corresponde a D7?",
      "Recorre de izquierda a derecha: el primer '1' es el de mayor prioridad, con índice `7 - i`.",
      "`bitset<3>(indice)` imprime el número en 3 bits.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "00100110\n", expectedStdout: "Salida: 101 V=1\n", visible: true, description: "Gana D5" },
      { stdin: "00000000\n", expectedStdout: "Salida: 000 V=0\n", visible: false, description: "Sin entradas" },
      { stdin: "10000001\n", expectedStdout: "Salida: 111 V=1\n", visible: false, description: "Gana D7" },
      { stdin: "00000001\n", expectedStdout: "Salida: 000 V=1\n", visible: false, description: "Sólo D0" },
      { stdin: "01000000\n", expectedStdout: "Salida: 110 V=1\n", visible: false, description: "Sólo D6" },
    ],
  },
  {
    slug: "aoc-sumador-restador",
    title: "Sumador-restador con señal M",
    description: "Usa el mismo sumador para restar invirtiendo B con XOR y metiendo M como acarreo.",
    prompt: `## Sumador-restador

Lee \`n\` (1 a 32), la señal \`M\` (0 = suma, 1 = resta) y dos cadenas \`A\` y \`B\` de n bits. El circuito hace XOR de cada bit de B con M y usa M como acarreo de entrada: así, con M = 1, calcula A + C2(B) = A − B.

Imprime el resultado de n bits y el acarreo final.

**Entrada**
\`\`\`
4 1 0111 0011
\`\`\`

**Salida**
\`\`\`
Resultado: 0100
Acarreo: 1
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n, m;
  string a, b;
  cin >> n >> m >> a >> b;
  string r(n, '0');
  int acarreo = m;
  // TODO: sumador completo en cascada con y = bit de B XOR m

  cout << "Resultado: " << r << endl;
  cout << "Acarreo: " << acarreo << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n, m;
  string a, b;
  cin >> n >> m >> a >> b;
  string r(n, '0');
  int acarreo = m;
  for (int i = n - 1; i >= 0; i--) {
    int x = a[i] - '0';
    int y = (b[i] - '0') ^ m;
    int s = x ^ y ^ acarreo;
    acarreo = (x & y) | (acarreo & (x ^ y));
    r[i] = char('0' + s);
  }
  cout << "Resultado: " << r << endl;
  cout << "Acarreo: " << acarreo << endl;
  return 0;
}`,
    hints: [
      "¿Qué le hace XOR con 1 a un bit? ¿Y XOR con 0?",
      "Con M = 1, B ^ M es el complemento a uno de B, y el acarreo inicial M aporta el +1.",
      "Recorre de derecha a izquierda como en el sumador en cascada.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      { stdin: "4 1 0111 0011\n", expectedStdout: "Resultado: 0100\nAcarreo: 1\n", visible: true, description: "7 - 3" },
      { stdin: "4 0 0111 0011\n", expectedStdout: "Resultado: 1010\nAcarreo: 0\n", visible: false, description: "7 + 3" },
      { stdin: "4 1 0011 0111\n", expectedStdout: "Resultado: 1100\nAcarreo: 0\n", visible: false, description: "3 - 7 = -4" },
      { stdin: "8 0 11111111 00000001\n", expectedStdout: "Resultado: 00000000\nAcarreo: 1\n", visible: false, description: "Suma con acarreo" },
      { stdin: "1 1 1 1\n", expectedStdout: "Resultado: 0\nAcarreo: 1\n", visible: false, description: "Un bit" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
