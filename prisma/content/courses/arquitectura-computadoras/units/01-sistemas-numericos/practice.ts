import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-bits-necesarios",
    title: "¿Cuántos bits necesito?",
    description: "Calcula el ancho mínimo en bits para guardar un número.",
    prompt: `## Bits necesarios

Un registro de un controlador debe guardar el número \`n\` (0 ≤ n ≤ 1 000 000 000). Imprime cuántos bits se necesitan como mínimo para representarlo en binario sin signo. El 0 necesita **1** bit.

**Entrada**
\`\`\`
13
\`\`\`

**Salida**
\`\`\`
4
\`\`\``,
    starterCode: `#include <iostream>
using namespace std;

int main() {
  long long n;
  cin >> n;
  int bits = 0;
  // TODO: cuenta cuántas veces puedes dividir entre 2

  cout << bits << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
  long long n;
  cin >> n;
  int bits = 0;
  do {
    bits++;
    n /= 2;
  } while (n > 0);
  cout << bits << endl;
  return 0;
}`,
    hints: [
      "¿Cuántos residuos obtienes al convertir n por divisiones sucesivas?",
      "Cuenta las divisiones entre 2 hasta llegar a 0.",
      "Un `do-while` cubre el caso n = 0 sin un `if` extra.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "13\n", expectedStdout: "4\n", visible: true, description: "13 = 1101" },
      { stdin: "0\n", expectedStdout: "1\n", visible: false, description: "Cero" },
      { stdin: "1\n", expectedStdout: "1\n", visible: false, description: "Uno" },
      { stdin: "256\n", expectedStdout: "9\n", visible: false, description: "Potencia de 2" },
      { stdin: "255\n", expectedStdout: "8\n", visible: false, description: "Justo antes de la potencia" },
    ],
  },
  {
    slug: "aoc-binario-ancho-fijo",
    title: "Byte con nibbles separados",
    description: "Imprime un byte en binario de 8 bits, separado en dos nibbles.",
    prompt: `## Byte legible

Lee un entero \`n\` (0 ≤ n ≤ 255) e imprímelo en binario con **exactamente 8 bits** (con ceros a la izquierda), separando los dos nibbles con un espacio.

**Entrada**
\`\`\`
214
\`\`\`

**Salida**
\`\`\`
1101 0110
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  string bits = "";
  // TODO: obtén exactamente 8 bits

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  string bits = "";
  for (int i = 0; i < 8; i++) {
    bits = char('0' + n % 2) + bits;
    n /= 2;
  }
  cout << bits.substr(0, 4) << " " << bits.substr(4) << endl;
  return 0;
}`,
    hints: [
      "¿Cuántas divisiones entre 2 necesitas para obtener exactamente 8 bits?",
      "Haz siempre 8 divisiones aunque n llegue a 0: así salen los ceros a la izquierda.",
      "`substr(0, 4)` y `substr(4)` te dan los dos nibbles.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "214\n", expectedStdout: "1101 0110\n", visible: true, description: "Ejemplo" },
      { stdin: "0\n", expectedStdout: "0000 0000\n", visible: false, description: "Cero" },
      { stdin: "255\n", expectedStdout: "1111 1111\n", visible: false, description: "Máximo" },
      { stdin: "5\n", expectedStdout: "0000 0101\n", visible: false, description: "Ceros a la izquierda" },
      { stdin: "160\n", expectedStdout: "1010 0000\n", visible: false, description: "Nibble bajo en cero" },
    ],
  },
  {
    slug: "aoc-tabla-bases",
    title: "Tabla de bases",
    description: "Muestra un número en decimal, binario, octal y hexadecimal.",
    prompt: `## Tabla de bases

Lee un entero \`n\` (0 ≤ n ≤ 1 000 000) e imprime cuatro líneas: el número en decimal, binario, octal y hexadecimal (letras en mayúsculas, sin ceros a la izquierda).

**Entrada**
\`\`\`
47
\`\`\`

**Salida**
\`\`\`
DEC 47
BIN 101111
OCT 57
HEX 2F
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

string enBase(long long n, int base) {
  // TODO
  return "";
}

int main() {
  long long n;
  cin >> n;
  cout << "DEC " << n << endl;
  // TODO: BIN, OCT y HEX
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

string enBase(long long n, int base) {
  const string digitos = "0123456789ABCDEF";
  string resultado = "";
  while (n > 0) {
    resultado = digitos[n % base] + resultado;
    n /= base;
  }
  if (resultado == "") {
    resultado = "0";
  }
  return resultado;
}

int main() {
  long long n;
  cin >> n;
  cout << "DEC " << n << endl;
  cout << "BIN " << enBase(n, 2) << endl;
  cout << "OCT " << enBase(n, 8) << endl;
  cout << "HEX " << enBase(n, 16) << endl;
  return 0;
}`,
    hints: [
      "¿Puedes escribir UNA función que convierta a cualquier base?",
      "Divisiones sucesivas con la base como parámetro.",
      "Llama a la función tres veces: con 2, 8 y 16.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "47\n", expectedStdout: "DEC 47\nBIN 101111\nOCT 57\nHEX 2F\n", visible: true, description: "Ejemplo" },
      { stdin: "0\n", expectedStdout: "DEC 0\nBIN 0\nOCT 0\nHEX 0\n", visible: false, description: "Cero" },
      { stdin: "255\n", expectedStdout: "DEC 255\nBIN 11111111\nOCT 377\nHEX FF\n", visible: false, description: "Byte lleno" },
      { stdin: "4096\n", expectedStdout: "DEC 4096\nBIN 1000000000000\nOCT 10000\nHEX 1000\n", visible: false, description: "Potencia de 2" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
