import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-forma-producto",
    title: "Producto de maxtérminos",
    description: "Escribe una función como producto de sumas a partir de sus ceros.",
    prompt: `## Producto de sumas

Lee la columna F de una tabla de verdad de 3 variables (8 caracteres, fila 000 a 111). Cada fila con F = 0 aporta un **maxtérmino**: una suma \`(A + B + C)\` donde se niega con \`'\` cada variable que vale **1** en esa fila.

Imprime los maxtérminos pegados, en orden de fila. Si F nunca vale 0, imprime \`1\`.

**Entrada**
\`\`\`
11101111
\`\`\`

**Salida**
\`\`\`
(A + B' + C')
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string tabla;
  cin >> tabla;
  string resultado = "";
  // TODO: un maxtérmino por cada fila con '0'

  if (resultado == "") resultado = "1";
  cout << resultado << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string tabla;
  cin >> tabla;
  string resultado = "";
  for (int fila = 0; fila < 8; fila++) {
    if (tabla[fila] == '0') {
      int a = (fila >> 2) & 1;
      int b = (fila >> 1) & 1;
      int c = fila & 1;
      string t = "(A";
      if (a == 1) t += "'";
      t += " + B";
      if (b == 1) t += "'";
      t += " + C";
      if (c == 1) t += "'";
      t += ")";
      resultado += t;
    }
  }
  if (resultado == "") resultado = "1";
  cout << resultado << endl;
  return 0;
}`,
    hints: [
      "¿En qué se parece a la forma canónica de mintérminos y en qué es al revés?",
      "Recorres las filas con '0' y niegas las variables que valen 1.",
      "Los maxtérminos se escriben uno tras otro, sin espacio entre paréntesis.",
    ],
    difficulty: "medium",
    xpReward: 25,
    testCases: [
      { stdin: "11101111\n", expectedStdout: "(A + B' + C')\n", visible: true, description: "Un cero" },
      { stdin: "11111111\n", expectedStdout: "1\n", visible: false, description: "Función uno" },
      { stdin: "01111110\n", expectedStdout: "(A + B + C)(A' + B' + C')\n", visible: false, description: "Extremos" },
      { stdin: "00111111\n", expectedStdout: "(A + B + C)(A + B + C')\n", visible: false, description: "Dos ceros seguidos" },
      {
        stdin: "00000000\n",
        expectedStdout: "(A + B + C)(A + B + C')(A + B' + C)(A + B' + C')(A' + B + C)(A' + B + C')(A' + B' + C)(A' + B' + C')\n",
        visible: false,
        description: "Función cero",
      },
    ],
  },
  {
    slug: "aoc-verificar-simplificacion",
    title: "Verificador de simplificaciones",
    description: "Evalúa una suma de productos escrita como texto y compárala con una tabla de verdad.",
    prompt: `## ¿Tu simplificación es correcta?

Primera línea: la columna F de una tabla de 3 variables (8 caracteres, filas 000 a 111). Segunda línea: una expresión en suma de productos con las letras \`A\`, \`B\`, \`C\`, el apóstrofo \`'\` como negación (después de la letra) y \`+\` entre términos; puede tener espacios.

Evalúa la expresión en las 8 filas. Imprime \`CORRECTA\` si coincide con F en todas, o \`INCORRECTA fila ABC\` con los bits de la **primera** fila donde difiere.

**Entrada**
\`\`\`
00110101
A'B + AC
\`\`\`

**Salida**
\`\`\`
CORRECTA
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int evaluar(const string& expr, int a, int b, int c) {
  // TODO: recorre la expresión término por término
  return 0;
}

int main() {
  string tabla, expr;
  cin >> tabla;
  getline(cin >> ws, expr);
  // TODO: compara fila por fila
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int evaluar(const string& expr, int a, int b, int c) {
  const char APOSTROFO = '\\'';
  int resultado = 0;
  int termino = 1;
  bool hayTermino = false;
  for (size_t i = 0; i < expr.size(); i++) {
    char ch = expr[i];
    if (ch == '+') {
      if (hayTermino) resultado = resultado | termino;
      termino = 1;
      hayTermino = false;
      continue;
    }
    int v = 0;
    if (ch == 'A') v = a;
    else if (ch == 'B') v = b;
    else if (ch == 'C') v = c;
    else continue;
    if (i + 1 < expr.size() && expr[i + 1] == APOSTROFO) {
      v = 1 - v;
      i++;
    }
    termino = termino & v;
    hayTermino = true;
  }
  if (hayTermino) resultado = resultado | termino;
  return resultado;
}

int main() {
  string tabla, expr;
  cin >> tabla;
  getline(cin >> ws, expr);
  for (int fila = 0; fila < 8; fila++) {
    int a = (fila >> 2) & 1;
    int b = (fila >> 1) & 1;
    int c = fila & 1;
    if (evaluar(expr, a, b, c) != tabla[fila] - '0') {
      cout << "INCORRECTA fila " << a << b << c << endl;
      return 0;
    }
  }
  cout << "CORRECTA" << endl;
  return 0;
}`,
    hints: [
      "¿Qué operación combina las letras de un término y cuál combina los términos?",
      "Dentro de un término haces AND; al encontrar '+' haces OR del término con el resultado y empiezas otro.",
      "Si después de una letra viene un apóstrofo, niega su valor y salta ese carácter.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      { stdin: "00110101\nA'B + AC\n", expectedStdout: "CORRECTA\n", visible: true, description: "Simplificación válida" },
      { stdin: "00110101\nB + AC\n", expectedStdout: "INCORRECTA fila 110\n", visible: false, description: "Sobra un uno" },
      { stdin: "11110000\nA'\n", expectedStdout: "CORRECTA\n", visible: false, description: "Una sola literal" },
      { stdin: "01010101\nC + AB\n", expectedStdout: "INCORRECTA fila 110\n", visible: false, description: "Término de más" },
      { stdin: "00000011\nAB\n", expectedStdout: "CORRECTA\n", visible: false, description: "Un producto" },
    ],
  },
  {
    slug: "aoc-bit-paridad",
    title: "Bit de paridad par",
    description: "Calcula el bit de paridad con XOR y arma la trama a transmitir.",
    prompt: `## Paridad par

Antes de enviar datos por un puerto serie se agrega un **bit de paridad** para que el total de unos sea par. Ese bit es la XOR de todos los bits del dato.

Lee una cadena binaria (1 a 32 bits). Imprime el bit de paridad y la trama completa (dato seguido del bit de paridad).

**Entrada**
\`\`\`
1011001
\`\`\`

**Salida**
\`\`\`
Paridad: 0
Trama: 10110010
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string dato;
  cin >> dato;
  int paridad = 0;
  // TODO: XOR de todos los bits

  cout << "Paridad: " << paridad << endl;
  cout << "Trama: " << dato << paridad << endl;
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string dato;
  cin >> dato;
  int paridad = 0;
  for (char c : dato) {
    paridad = paridad ^ (c - '0');
  }
  cout << "Paridad: " << paridad << endl;
  cout << "Trama: " << dato << paridad << endl;
  return 0;
}`,
    hints: [
      "¿Qué vale la XOR de una cantidad par de unos?",
      "Acumula `paridad = paridad ^ bit` para cada bit.",
      "Imprime la cadena y luego el número, sin espacio entre ellos.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      { stdin: "1011001\n", expectedStdout: "Paridad: 0\nTrama: 10110010\n", visible: true, description: "Cuatro unos" },
      { stdin: "1\n", expectedStdout: "Paridad: 1\nTrama: 11\n", visible: false, description: "Un bit" },
      { stdin: "0000\n", expectedStdout: "Paridad: 0\nTrama: 00000\n", visible: false, description: "Sin unos" },
      { stdin: "1110\n", expectedStdout: "Paridad: 1\nTrama: 11101\n", visible: false, description: "Tres unos" },
    ],
  },
] satisfies PracticeExerciseDefinition[];
