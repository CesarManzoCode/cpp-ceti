import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "mapas-de-karnaugh",
  title: "Mapas de Karnaugh de 2 y 3 variables",
  description:
    "Acomoda la tabla de verdad en código Gray y agrupa unos vecinos para simplificar.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Simplificar viendo vecinos

Un mapa de Karnaugh es la tabla de verdad acomodada para que **celdas vecinas difieran en un solo bit**. Por eso las columnas siguen el código Gray: \`00, 01, 11, 10\` (y la última es vecina de la primera).

| A \\ BC | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | **1** | **1** |
| 1 | 0 | 0 | **1** | **1** |

Agrupa unos en bloques de 1, 2, 4 u 8 celdas. En el bloque de 4 de arriba, A y C cambian y **B** se mantiene en 1: la función es simplemente **F = B**.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string f = "00110101";   // F = suma de m(2, 3, 5, 7)
  int gray[4] = {0, 1, 3, 2};
  cout << "A/BC 00 01 11 10" << endl;
  for (int a = 0; a <= 1; a++) {
    cout << a << "   ";
    for (int j = 0; j < 4; j++) {
      int fila = a * 4 + gray[j];
      cout << "  " << f[fila];
    }
    cout << endl;
  }
  return 0;
}`,
      explanation:
        "`gray[j]` convierte la columna visual (0 a 3) en el valor de BC. En el mapa resultante hay dos grupos de 2: `A'B` (fila 0, columnas 11 y 10) y `AC` (columnas 01 y 11 de la fila 1). Así F = A'B + AC.",
      runnable: true,
      expectedOutput: `A/BC 00 01 11 10
0     0  0  1  1
1     0  1  1  0`,
    },
    {
      type: "quiz",
      question: "¿Por qué las columnas de un mapa de Karnaugh siguen el orden 00, 01, 11, 10?",
      options: [
        "Porque es el orden numérico",
        "Para que dos celdas vecinas difieran en un solo bit",
        "Para que el mapa quede simétrico",
        "Porque así lo pide C++",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "El orden numérico sería 00, 01, 10, 11: 01 y 10 difieren en dos bits.",
        "",
        "La simetría no es el objetivo.",
        "Es una regla del método, no del lenguaje.",
      ],
      explanation:
        "Si dos celdas vecinas sólo difieren en una variable, al agruparlas esa variable desaparece: A·B + A·B' = A.",
    },
    {
      type: "fill_blank",
      prompt:
        "El código Gray de `n` se obtiene haciendo XOR de `n` con `n` corrido una posición a la derecha. Completa con los dos operadores.",
      template: `int gray = n {{0}} (n {{1}} 1);`,
      blanks: [
        { answer: "^", hint: "O exclusivo." },
        { answer: ">>", hint: "Corrimiento a la derecha." },
      ],
      explanation: "Para n = 0, 1, 2, 3 obtienes 0, 1, 3, 2: el orden de las columnas.",
    },
    {
      type: "quiz",
      question:
        "En un mapa de 3 variables, los unos ocupan las columnas BC = 01 y BC = 11 en AMBAS filas. ¿Cuál es la expresión mínima?",
      options: ["B", "C", "A'C", "BC"],
      correctIndex: 1,
      feedbackPerOption: [
        "En esas columnas B cambia (0 y 1).",
        "",
        "El grupo abarca también la fila A = 1.",
        "BC cubriría sólo la columna 11.",
      ],
      explanation: "En el bloque de 4 celdas A y B cambian; sólo C se mantiene en 1.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Dibuja el mapa

Lee \`k\` (0 a 8) y, si k > 0, una línea con \`k\` mintérminos distintos (0 a 7) de una función F(A, B, C). Imprime su mapa de Karnaugh con **exactamente** este formato: encabezado \`A/BC 00 01 11 10\`, y por cada fila el valor de A, tres espacios, y cada celda precedida de dos espacios, con columnas en orden Gray.

**Entrada**
\`\`\`
4
2 3 5 7
\`\`\`

**Salida**
\`\`\`
A/BC 00 01 11 10
0     0  0  1  1
1     0  1  1  0
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int k;
  cin >> k;
  string f = "00000000";
  // TODO: marca los mintérminos e imprime el mapa en orden Gray

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int k;
  cin >> k;
  string f = "00000000";
  for (int i = 0; i < k; i++) {
    int m;
    cin >> m;
    f[m] = '1';
  }
  int gray[4] = {0, 1, 3, 2};
  cout << "A/BC 00 01 11 10" << endl;
  for (int a = 0; a <= 1; a++) {
    cout << a << "   ";
    for (int j = 0; j < 4; j++) {
      int fila = a * 4 + gray[j];
      cout << "  " << f[fila];
    }
    cout << endl;
  }
  return 0;
}`,
        hints: [
          "¿Cómo guardas la columna F completa a partir de la lista de mintérminos?",
          "Empieza con \"00000000\" y pon '1' en cada posición leída.",
          "La celda de la fila A y la columna j es `f[a * 4 + gray[j]]` con `gray = {0, 1, 3, 2}`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "4\n2 3 5 7\n",
            expectedStdout: "A/BC 00 01 11 10\n0     0  0  1  1\n1     0  1  1  0\n",
            visible: true,
            description: "Ejemplo",
          },
          {
            stdin: "0\n",
            expectedStdout: "A/BC 00 01 11 10\n0     0  0  0  0\n1     0  0  0  0\n",
            visible: false,
            description: "Sin mintérminos",
          },
          {
            stdin: "8\n0 1 2 3 4 5 6 7\n",
            expectedStdout: "A/BC 00 01 11 10\n0     1  1  1  1\n1     1  1  1  1\n",
            visible: false,
            description: "Todos",
          },
          {
            stdin: "3\n0 4 6\n",
            expectedStdout: "A/BC 00 01 11 10\n0     1  0  0  0\n1     1  0  0  1\n",
            visible: false,
            description: "Columna 10 al final",
          },
        ],
      },
    },
  ],
});
