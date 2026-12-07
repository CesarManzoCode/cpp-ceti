import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "minterminos",
  title: "Tablas de verdad y forma canónica",
  description:
    "Genera la tabla de verdad de una función y escríbela como suma de mintérminos.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# De la tabla a la expresión

Con 3 variables hay 2³ = 8 filas. El número de fila en binario son los valores de A, B y C: la fila 5 es \`101\` → A=1, B=0, C=1.

Un **mintérmino** es un producto con TODAS las variables que vale 1 sólo en su fila: la fila 5 da \`AB'C\` (se niega la variable que vale 0).

La **forma canónica** (suma de productos) es la OR de los mintérminos donde F = 1:

F = Σm(2, 3) → \`A'BC' + A'BC\``,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int f[8];
  cout << "ABC F" << endl;
  for (int fila = 0; fila < 8; fila++) {
    int a = (fila >> 2) & 1;
    int b = (fila >> 1) & 1;
    int c = fila & 1;
    f[fila] = ((1 - a) & b) | (a & c);   // F = A'B + AC
    cout << a << b << c << " " << f[fila] << endl;
  }
  cout << "Mintérminos:";
  for (int fila = 0; fila < 8; fila++) {
    if (f[fila] == 1) cout << " " << fila;
  }
  cout << endl;
  return 0;
}`,
      explanation:
        "Cada número de fila se descompone en sus 3 bits con corrimientos: así un solo ciclo recorre toda la tabla. Las filas con F = 1 son los mintérminos.",
      runnable: true,
      expectedOutput: `ABC F
000 0
001 0
010 1
011 1
100 0
101 1
110 0
111 1
Mintérminos: 2 3 5 7`,
    },
    {
      type: "quiz",
      question: "¿Qué mintérmino corresponde a la fila 6 de una tabla con variables A, B, C?",
      options: ["A'B'C", "ABC'", "AB'C", "A'BC'"],
      correctIndex: 1,
      feedbackPerOption: [
        "Ésa es la fila 1 (001).",
        "",
        "Ésa es la fila 5 (101).",
        "Ésa es la fila 2 (010).",
      ],
      explanation: "6 = 110: A = 1, B = 1, C = 0 → ABC'.",
    },
    {
      type: "fill_blank",
      prompt:
        "Extrae A, B y C del número de fila (A es el bit más significativo). El primer hueco es cuántas posiciones corres para obtener A; el segundo, el operador que deja sólo el bit 0.",
      template: `int a = (fila >> {{0}}) & 1;
int b = (fila >> 1) & 1;
int c = fila {{1}} 1;`,
      blanks: [
        { answer: "2", hint: "A está en el bit 2." },
        { answer: "&", hint: "Una máscara con un 1." },
      ],
      explanation: "fila = 5 (101): a = 1, b = 0, c = 1.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Forma canónica

Lee una cadena de 8 caracteres \`0\`/\`1\`: la columna F de una tabla de verdad con variables A, B, C (el carácter \`i\` es la fila \`i\`, de 000 a 111).

Imprime la suma de mintérminos en orden de fila, separados por \` + \`. Cada término lleva A, B y C en ese orden, con apóstrofo \`'\` en las variables que valen 0. Si F nunca vale 1, imprime \`0\`.

**Entrada**
\`\`\`
01000001
\`\`\`

**Salida**
\`\`\`
A'B'C + ABC
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string tabla;
  cin >> tabla;
  string resultado = "";
  for (int fila = 0; fila < 8; fila++) {
    if (tabla[fila] == '1') {
      // TODO: arma el mintérmino de esta fila y agrégalo
    }
  }
  if (resultado == "") resultado = "0";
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
    if (tabla[fila] == '1') {
      int a = (fila >> 2) & 1;
      int b = (fila >> 1) & 1;
      int c = fila & 1;
      string termino = "A";
      if (a == 0) termino += "'";
      termino += "B";
      if (b == 0) termino += "'";
      termino += "C";
      if (c == 0) termino += "'";
      if (resultado != "") resultado += " + ";
      resultado += termino;
    }
  }
  if (resultado == "") resultado = "0";
  cout << resultado << endl;
  return 0;
}`,
        hints: [
          "¿Qué valores tienen A, B y C en la fila número `fila`?",
          "Saca cada bit con corrimientos; agrega `'` después de la letra si el bit vale 0.",
          "Antes de agregar un término, pon \" + \" si ya había otro.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          { stdin: "01000001\n", expectedStdout: "A'B'C + ABC\n", visible: true, description: "Dos mintérminos" },
          { stdin: "00000000\n", expectedStdout: "0\n", visible: false, description: "Función cero" },
          {
            stdin: "11111111\n",
            expectedStdout: "A'B'C' + A'B'C + A'BC' + A'BC + AB'C' + AB'C + ABC' + ABC\n",
            visible: false,
            description: "Función uno",
          },
          { stdin: "00010110\n", expectedStdout: "A'BC + AB'C + ABC'\n", visible: false, description: "Tres mintérminos" },
          { stdin: "10000000\n", expectedStdout: "A'B'C'\n", visible: false, description: "Sólo la fila 0" },
        ],
      },
    },
  ],
});
