import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "modos-direccionamiento",
  title: "Modos de direccionamiento",
  description:
    "Distingue operandos inmediatos, directos e indirectos y calcula el valor efectivo de cada uno.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Dónde está el dato?

El **modo de direccionamiento** dice cómo interpretar el operando:

| Modo | Sintaxis | Valor que usa la instrucción |
| --- | --- | --- |
| Inmediato | \`LOAD #5\` | el número 5 |
| Directo | \`LOAD 5\` | M[5] |
| Indirecto | \`LOAD @5\` | M[M[5]] |

Si M[5] = 3 y M[3] = 7: \`#5\` da 5, \`5\` da 3 y \`@5\` da 7.

El indirecto es la base de los **apuntadores**: M[5] guarda una dirección, no un dato. Recorrer un arreglo es incrementar ese apuntador.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int memoria[10] = {0, 0, 0, 7, 0, 3, 0, 0, 0, 0};

int valorOperando(const string& op) {
  if (op[0] == '#') return stoi(op.substr(1));
  if (op[0] == '@') return memoria[memoria[stoi(op.substr(1))]];
  return memoria[stoi(op)];
}

int main() {
  cout << "LOAD #5 -> " << valorOperando("#5") << endl;
  cout << "LOAD 5 -> " << valorOperando("5") << endl;
  cout << "LOAD @5 -> " << valorOperando("@5") << endl;
  return 0;
}`,
      explanation:
        "El primer carácter decide el modo; `stoi(op.substr(1))` convierte el resto a número. El indirecto hace DOS accesos a memoria: por eso es más lento.",
      runnable: true,
      expectedOutput: `LOAD #5 -> 5
LOAD 5 -> 3
LOAD @5 -> 7`,
    },
    {
      type: "quiz",
      question: "Si M[4] = 9 y M[9] = 2, ¿qué valor deja `LOAD @4` en el ACC?",
      options: ["4", "9", "2", "0"],
      correctIndex: 2,
      feedbackPerOption: [
        "4 sería con modo inmediato (#4).",
        "9 sería con modo directo (LOAD 4).",
        "",
        "Sigue los dos pasos: M[4] y luego M[9].",
      ],
      explanation: "M[4] = 9 es una dirección; el dato está en M[9] = 2.",
    },
    {
      type: "fill_blank",
      prompt:
        "`n` es el número que sigue al prefijo (o el operando completo si no hay prefijo). Completa los índices de los modos indirecto y directo.",
      template: `if (operando[0] == '#') valor = n;
else if (operando[0] == '@') valor = memoria[memoria[{{0}}]];
else valor = memoria[{{1}}];`,
      blanks: [
        { answer: "n", hint: "Primero lees la celda n…" },
        { answer: "n", hint: "En directo, el dato está en la celda n." },
      ],
      explanation: "Inmediato: 0 accesos a memoria; directo: 1; indirecto: 2.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada operando con el modo que usa.",
      pairs: [
        { left: "#10", right: "Inmediato: el valor está en la instrucción" },
        { left: "10", right: "Directo: el valor está en M[10]" },
        { left: "@10", right: "Indirecto: M[10] apunta al valor" },
      ],
      explanation: "El prefijo cambia cuántas veces se consulta la memoria.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Valor efectivo

Lee 10 enteros con el contenido de M[0] a M[9]. Luego \`q\` y \`q\` operandos: \`#n\` (inmediato), \`n\` (directo) o \`@n\` (indirecto), con 0 ≤ n ≤ 9. En los indirectos, M[n] siempre es una dirección válida (0 a 9).

Imprime el valor que obtendría un \`LOAD\` con cada operando.

**Entrada**
\`\`\`
0 0 0 7 0 3 0 0 0 0
3
#5
5
@5
\`\`\`

**Salida**
\`\`\`
5
3
7
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int memoria[10];
  for (int i = 0; i < 10; i++) {
    cin >> memoria[i];
  }
  int q;
  cin >> q;
  for (int i = 0; i < q; i++) {
    string op;
    cin >> op;
    // TODO: revisa op[0] y calcula el valor
  }
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int memoria[10];
  for (int i = 0; i < 10; i++) {
    cin >> memoria[i];
  }
  int q;
  cin >> q;
  for (int i = 0; i < q; i++) {
    string op;
    cin >> op;
    int valor;
    if (op[0] == '#') {
      valor = stoi(op.substr(1));
    } else if (op[0] == '@') {
      valor = memoria[memoria[stoi(op.substr(1))]];
    } else {
      valor = memoria[stoi(op)];
    }
    cout << valor << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué carácter te dice el modo?",
          "`stoi(op.substr(1))` convierte lo que sigue al prefijo.",
          "Indirecto: usa el número para leer una dirección y luego lee esa dirección.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "0 0 0 7 0 3 0 0 0 0\n3\n#5\n5\n@5\n", expectedStdout: "5\n3\n7\n", visible: true, description: "Los tres modos" },
          { stdin: "9 8 7 6 5 4 3 2 1 0\n4\n@0\n@9\n#0\n2\n", expectedStdout: "0\n9\n0\n7\n", visible: false, description: "Indirectos cruzados" },
          { stdin: "1 2 3 4 5 6 7 8 9 0\n2\n@1\n#9\n", expectedStdout: "3\n9\n", visible: false, description: "Apuntador" },
          { stdin: "5 5 5 5 5 5 5 5 5 5\n1\n@3\n", expectedStdout: "5\n", visible: false, description: "Memoria uniforme" },
        ],
      },
    },
  ],
});
