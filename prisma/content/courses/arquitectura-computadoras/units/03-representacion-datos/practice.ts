import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-ascii-codigos",
    title: "Códigos ASCII de un mensaje",
    description: "Muestra el número que la computadora guarda para cada carácter.",
    prompt: `## Mensaje en números

Lee una línea completa de texto ASCII (puede tener espacios) e imprime el código decimal de cada carácter, separados por un espacio.

**Entrada**
\`\`\`
CETI 1
\`\`\`

**Salida**
\`\`\`
67 69 84 73 32 49
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string linea;
  getline(cin, linea);
  // TODO: imprime (int) de cada carácter

  cout << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string linea;
  getline(cin, linea);
  for (size_t i = 0; i < linea.size(); i++) {
    if (i > 0) {
      cout << " ";
    }
    cout << (int)linea[i];
  }
  cout << endl;
  return 0;
}`,
    hints: [
      "¿Cómo lees una línea que incluye espacios?",
      "`getline(cin, linea)` y luego un ciclo sobre cada carácter.",
      "`(int)c` muestra el código; imprime el espacio ANTES de cada código excepto el primero.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "CETI 1\n", expectedStdout: "67 69 84 73 32 49\n", visible: true, description: "Con espacio y dígito" },
      { stdin: "Hola\n", expectedStdout: "72 111 108 97\n", visible: false, description: "Minúsculas" },
      { stdin: "A\n", expectedStdout: "65\n", visible: false, description: "Un carácter" },
      { stdin: "a Z~\n", expectedStdout: "97 32 90 126\n", visible: false, description: "Símbolos" },
    ],
  },
  {
    slug: "aoc-utf8-bytes",
    title: "Bytes contra caracteres en UTF-8",
    description: "Cuenta bytes y caracteres reales de un texto con acentos.",
    prompt: `## ¿Cuántas letras son?

Lee una línea en UTF-8. Imprime cuántos **bytes** ocupa y cuántos **caracteres** tiene.

En UTF-8, los bytes de continuación tienen la forma \`10xxxxxx\` (\`(b & 0xC0) == 0x80\`); cada carácter tiene exactamente un byte que NO es de continuación.

**Entrada**
\`\`\`
Año
\`\`\`

**Salida**
\`\`\`
Bytes: 4
Caracteres: 3
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string linea;
  getline(cin, linea);
  int caracteres = 0;
  // TODO: cuenta los bytes que no son de continuación

  cout << "Bytes: " << linea.size() << endl;
  cout << "Caracteres: " << caracteres << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string linea;
  getline(cin, linea);
  int caracteres = 0;
  for (size_t i = 0; i < linea.size(); i++) {
    unsigned char b = (unsigned char)linea[i];
    if ((b & 0xC0) != 0x80) {
      caracteres++;
    }
  }
  cout << "Bytes: " << linea.size() << endl;
  cout << "Caracteres: " << caracteres << endl;
  return 0;
}`,
    hints: [
      "¿Qué tienen en común los bytes que continúan un carácter de varios bytes?",
      "Sus dos bits altos son `10`: `(b & 0xC0) == 0x80`.",
      "Trabaja con `unsigned char` para que los bytes altos no sean negativos.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "Año\n", expectedStdout: "Bytes: 4\nCaracteres: 3\n", visible: true, description: "Con ñ" },
      { stdin: "CETI\n", expectedStdout: "Bytes: 4\nCaracteres: 4\n", visible: false, description: "Sólo ASCII" },
      { stdin: "Ñandú\n", expectedStdout: "Bytes: 7\nCaracteres: 5\n", visible: false, description: "Dos letras de 2 bytes" },
      { stdin: "€\n", expectedStdout: "Bytes: 3\nCaracteres: 1\n", visible: false, description: "Símbolo de 3 bytes" },
      { stdin: "canción ñ\n", expectedStdout: "Bytes: 11\nCaracteres: 9\n", visible: false, description: "Frase" },
    ],
  },
  {
    slug: "aoc-float-campos",
    title: "Campos de un float en hexadecimal",
    description: "Separa signo, exponente y mantisa a partir de los 8 dígitos hex de un float.",
    prompt: `## Float en hexadecimal

Lee los 32 bits de un \`float\` escritos como 8 dígitos hexadecimales en mayúsculas. Imprime, en una línea, el signo (\`S\`), el exponente guardado en 8 bits (\`E\`) y la mantisa en 23 bits (\`M\`).

**Entrada**
\`\`\`
40A00000
\`\`\`

**Salida**
\`\`\`
S=0 E=10000001 M=01000000000000000000000
\`\`\``,
    starterCode: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  unsigned int x;
  cin >> hex >> x;
  // TODO: separa los tres campos

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <bitset>
using namespace std;

int main() {
  unsigned int x;
  cin >> hex >> x;
  unsigned int s = x >> 31;
  unsigned int e = (x >> 23) & 0xFF;
  unsigned int m = x & 0x7FFFFF;
  cout << "S=" << s << " E=" << bitset<8>(e) << " M=" << bitset<23>(m) << endl;
  return 0;
}`,
    hints: [
      "¿Cuántas posiciones corres para que el signo quede en el bit 0?",
      "Signo: `x >> 31`; exponente: `(x >> 23) & 0xFF`; mantisa: `x & 0x7FFFFF`.",
      "`bitset<8>` y `bitset<23>` imprimen con el ancho exacto.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "40A00000\n", expectedStdout: "S=0 E=10000001 M=01000000000000000000000\n", visible: true, description: "5.0" },
      { stdin: "C1400000\n", expectedStdout: "S=1 E=10000010 M=10000000000000000000000\n", visible: false, description: "-12.0" },
      { stdin: "3F800000\n", expectedStdout: "S=0 E=01111111 M=00000000000000000000000\n", visible: false, description: "1.0" },
      { stdin: "BF000000\n", expectedStdout: "S=1 E=01111110 M=00000000000000000000000\n", visible: false, description: "-0.5" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
