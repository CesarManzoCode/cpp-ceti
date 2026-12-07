import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-resta-complemento",
    title: "Restar sumando el complemento",
    description: "Calcula a - b en 8 bits como a + C2(b), igual que la ALU.",
    prompt: `## Resta con complemento a dos

Lee dos enteros \`a\` y \`b\` (0 a 127). Calcula \`a - b\` **sumando** \`a\` y el complemento a dos de \`b\` en 8 bits (descarta lo que no quepa en 8 bits).

Imprime el resultado en binario de 8 bits y, en otra línea, su valor con signo.

**Entrada**
\`\`\`
5 7
\`\`\`

**Salida**
\`\`\`
11111110
-2
\`\`\``,
    starterCode: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  // TODO: complemento a dos de b en 8 bits, suma y lectura con signo

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  int c2b = (~b + 1) & 0xFF;
  int r = (a + c2b) & 0xFF;
  int conSigno = (r >= 128) ? r - 256 : r;
  cout << bitset<8>(r) << endl;
  cout << conSigno << endl;
  return 0;
}`,
    hints: [
      "¿Cómo obtienes el C2 de b con operadores de bits?",
      "`(~b + 1) & 0xFF` es el C2 en 8 bits; súmalo a `a` y vuelve a enmascarar con `0xFF`.",
      "Si el resultado es ≥ 128, como número con signo vale `r - 256`.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "5 7\n", expectedStdout: "11111110\n-2\n", visible: true, description: "Resultado negativo" },
      { stdin: "100 1\n", expectedStdout: "01100011\n99\n", visible: false, description: "Resultado positivo" },
      { stdin: "0 0\n", expectedStdout: "00000000\n0\n", visible: false, description: "Cero" },
      { stdin: "0 127\n", expectedStdout: "10000001\n-127\n", visible: false, description: "Extremo" },
    ],
  },
  {
    slug: "aoc-desbordamiento-8bits",
    title: "Detector de desbordamiento",
    description: "Suma enteros con signo de 8 bits y reporta si hubo overflow.",
    prompt: `## ¿Cabe en 8 bits?

Lee dos enteros con signo \`a\` y \`b\` (−128 a 127). Calcula su suma como lo haría un registro de 8 bits en complemento a dos (quédate con los 8 bits bajos y léelos con signo).

Imprime ese valor, un espacio y \`OK\` si la suma real cabe en el rango −128..127, o \`DESBORDAMIENTO\` si no cabe.

**Entrada**
\`\`\`
100 50
\`\`\`

**Salida**
\`\`\`
-106 DESBORDAMIENTO
\`\`\``,
    starterCode: `#include <iostream>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  // TODO

  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  int s = a + b;
  int r = s & 0xFF;
  if (r >= 128) {
    r -= 256;
  }
  bool desborda = (s < -128 || s > 127);
  cout << r << (desborda ? " DESBORDAMIENTO" : " OK") << endl;
  return 0;
}`,
    hints: [
      "¿Qué rango cabe en 8 bits con signo?",
      "`s & 0xFF` funciona también con negativos: da los 8 bits bajos del C2.",
      "Si los 8 bits valen 128 o más, réstale 256 para leerlos con signo.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "100 50\n", expectedStdout: "-106 DESBORDAMIENTO\n", visible: true, description: "Positivo que se desborda" },
      { stdin: "-100 -50\n", expectedStdout: "106 DESBORDAMIENTO\n", visible: false, description: "Negativo que se desborda" },
      { stdin: "60 -70\n", expectedStdout: "-10 OK\n", visible: false, description: "Signos distintos" },
      { stdin: "127 0\n", expectedStdout: "127 OK\n", visible: false, description: "Justo en el límite" },
      { stdin: "-128 -1\n", expectedStdout: "127 DESBORDAMIENTO\n", visible: false, description: "Por debajo del mínimo" },
    ],
  },
  {
    slug: "aoc-contar-unos",
    title: "Contar unos y paridad",
    description: "Cuenta los bits encendidos de un número de 32 bits.",
    prompt: `## Bits encendidos

Lee un entero sin signo \`x\` (0 a 4 294 967 295). Imprime cuántos bits valen 1 y si esa cantidad es \`par\` o \`impar\` (paridad usada para detectar errores en transmisiones).

**Entrada**
\`\`\`
7
\`\`\`

**Salida**
\`\`\`
Unos: 3
Paridad: impar
\`\`\``,
    starterCode: `#include <iostream>
using namespace std;

int main() {
  unsigned long long x;
  cin >> x;
  int unos = 0;
  // TODO: revisa el bit 0 y corre a la derecha

  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
  unsigned long long x;
  cin >> x;
  int unos = 0;
  while (x > 0) {
    if ((x & 1) == 1) {
      unos++;
    }
    x >>= 1;
  }
  cout << "Unos: " << unos << endl;
  cout << "Paridad: " << (unos % 2 == 0 ? "par" : "impar") << endl;
  return 0;
}`,
    hints: [
      "¿Qué expresión te dice si el bit menos significativo vale 1?",
      "`x & 1` lee el bit 0; `x >>= 1` descarta ese bit.",
      "Repite hasta que x valga 0.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "7\n", expectedStdout: "Unos: 3\nParidad: impar\n", visible: true, description: "Siete" },
      { stdin: "0\n", expectedStdout: "Unos: 0\nParidad: par\n", visible: false, description: "Cero" },
      { stdin: "255\n", expectedStdout: "Unos: 8\nParidad: par\n", visible: false, description: "Byte lleno" },
      { stdin: "4294967295\n", expectedStdout: "Unos: 32\nParidad: par\n", visible: false, description: "32 unos" },
      { stdin: "1024\n", expectedStdout: "Unos: 1\nParidad: impar\n", visible: false, description: "Potencia de 2" },
    ],
  },
  {
    slug: "aoc-extraer-campo",
    title: "Extraer un campo de bits",
    description: "Lee un grupo de bits contiguos de un registro con corrimiento y máscara.",
    prompt: `## Campo de un registro

Los registros de un microcontrolador empacan varios datos en un mismo número. Lee \`x\` (0 a 65535), la posición \`p\` del bit menos significativo del campo y su largo \`L\` (1 a 16 bits). Imprime el valor del campo: los bits \`p\` a \`p + L - 1\` de \`x\`.

**Entrada**
\`\`\`
54 1 3
\`\`\`

**Salida**
\`\`\`
3
\`\`\`

(54 = 110110; los bits 1 a 3 son 011 = 3.)`,
    starterCode: `#include <iostream>
using namespace std;

int main() {
  unsigned int x;
  int p, L;
  cin >> x >> p >> L;
  // TODO: corre p posiciones y aplica una máscara de L unos

  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
  unsigned int x;
  int p, L;
  cin >> x >> p >> L;
  unsigned int mascara = (1u << L) - 1;
  unsigned int campo = (x >> p) & mascara;
  cout << campo << endl;
  return 0;
}`,
    hints: [
      "¿Cómo dejas el campo pegado a la derecha?",
      "Corre `x >> p`; luego necesitas una máscara con L unos.",
      "`(1u << L) - 1` tiene exactamente L unos.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "54 1 3\n", expectedStdout: "3\n", visible: true, description: "Ejemplo" },
      { stdin: "65535 4 8\n", expectedStdout: "255\n", visible: false, description: "Todo en uno" },
      { stdin: "4660 8 4\n", expectedStdout: "2\n", visible: false, description: "Nibble de 0x1234" },
      { stdin: "4660 0 4\n", expectedStdout: "4\n", visible: false, description: "Nibble bajo" },
      { stdin: "0 3 5\n", expectedStdout: "0\n", visible: false, description: "Cero" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
