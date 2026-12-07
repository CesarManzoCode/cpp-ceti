import type { PracticeExerciseDefinition } from "../../../../exercises/types";

export const practice = [
  {
    slug: "aoc-ensamblador-etiquetas",
    title: "Ensamblador de dos pasadas",
    description: "Resuelve etiquetas de salto a números de instrucción.",
    prompt: `## Etiquetas

Escribir \`JMP 7\` es frágil: si insertas una línea, el 7 ya no apunta a donde debía. Los ensambladores usan **etiquetas**.

Lee \`n\` y \`n\` líneas. Una línea puede empezar con una etiqueta terminada en \`:\` (p. ej. \`fin: HALT\`). \`OUT\` y \`HALT\` no llevan operando; \`JMP\` y \`JZ\` llevan una etiqueta; las demás llevan su operando tal cual.

Imprime cada instrucción como \`i: MNEMONICO operando\`, sin etiquetas y con las etiquetas de salto cambiadas por su número de instrucción (desde 0). Una etiqueta puede usarse antes de definirse.

**Entrada**
\`\`\`
5
inicio: LOAD 0
JZ fin
SUB #1
JMP inicio
fin: HALT
\`\`\`

**Salida**
\`\`\`
0: LOAD 0
1: JZ 4
2: SUB #1
3: JMP 0
4: HALT
\`\`\``,
    starterCode: `#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

int main() {
  int n;
  cin >> n;
  vector<string> ops(n), args(n);
  map<string, int> etiquetas;
  // TODO: primera pasada (leer y registrar etiquetas)

  // TODO: segunda pasada (imprimir resolviendo saltos)

  return 0;
}`,
    solutionCode: `#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

bool llevaOperando(const string& m) {
  return m != "OUT" && m != "HALT";
}

int main() {
  int n;
  cin >> n;
  vector<string> ops(n), args(n);
  map<string, int> etiquetas;
  for (int i = 0; i < n; i++) {
    string t;
    cin >> t;
    if (t.back() == ':') {
      etiquetas[t.substr(0, t.size() - 1)] = i;
      cin >> t;
    }
    ops[i] = t;
    if (llevaOperando(t)) {
      cin >> args[i];
    }
  }
  for (int i = 0; i < n; i++) {
    cout << i << ": " << ops[i];
    if (llevaOperando(ops[i])) {
      if (ops[i] == "JMP" || ops[i] == "JZ") {
        cout << " " << etiquetas[args[i]];
      } else {
        cout << " " << args[i];
      }
    }
    cout << endl;
  }
  return 0;
}`,
    hints: [
      "¿Por qué no puedes resolver `JZ fin` en el momento en que lo lees?",
      "Primera pasada: guarda todo y registra cada etiqueta con su número en un `map`. Segunda pasada: imprime.",
      "Una palabra que termina en ':' es etiqueta: quítale el ':' y lee la siguiente palabra como mnemónico.",
    ],
    difficulty: "hard",
    xpReward: 35,
    testCases: [
      {
        stdin: "5\ninicio: LOAD 0\nJZ fin\nSUB #1\nJMP inicio\nfin: HALT\n",
        expectedStdout: "0: LOAD 0\n1: JZ 4\n2: SUB #1\n3: JMP 0\n4: HALT\n",
        visible: true,
        description: "Ciclo con salida",
      },
      { stdin: "3\nJMP salto\nOUT\nsalto: HALT\n", expectedStdout: "0: JMP 2\n1: OUT\n2: HALT\n", visible: false, description: "Salto hacia adelante" },
      {
        stdin: "4\nciclo: ADD #2\nOUT\nJZ ciclo\nHALT\n",
        expectedStdout: "0: ADD #2\n1: OUT\n2: JZ 0\n3: HALT\n",
        visible: false,
        description: "Salto hacia atrás",
      },
      { stdin: "1\nHALT\n", expectedStdout: "0: HALT\n", visible: false, description: "Sin etiquetas" },
    ],
  },
  {
    slug: "aoc-contar-modos",
    title: "Estadística de direccionamiento",
    description: "Cuenta los modos de direccionamiento de un programa y sus accesos a datos.",
    prompt: `## ¿Cuánto toca la memoria?

Lee \`n\` instrucciones del ensamblador de la unidad. Para \`LOAD\`, \`STORE\`, \`ADD\` y \`SUB\` clasifica el operando: \`#n\` inmediato, \`@n\` indirecto, \`n\` directo. \`JMP\`, \`JZ\`, \`OUT\` y \`HALT\` cuentan como \`Otras\`.

Imprime los cuatro conteos y los accesos a datos que haría el programa si cada instrucción se ejecutara una vez (directo = 1 acceso, indirecto = 2, inmediato = 0).

**Entrada**
\`\`\`
3
LOAD @2
ADD #5
STORE @3
\`\`\`

**Salida**
\`\`\`
Inmediato: 1
Directo: 0
Indirecto: 2
Otras: 0
Accesos a datos: 4
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  int inmediato = 0, directo = 0, indirecto = 0, otras = 0;
  for (int i = 0; i < n; i++) {
    string op;
    cin >> op;
    // TODO: lee el operando cuando exista y clasifícalo
  }
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  int n;
  cin >> n;
  int inmediato = 0, directo = 0, indirecto = 0, otras = 0;
  for (int i = 0; i < n; i++) {
    string op;
    cin >> op;
    if (op == "OUT" || op == "HALT") {
      otras++;
      continue;
    }
    string arg;
    cin >> arg;
    if (op == "JMP" || op == "JZ") {
      otras++;
    } else if (arg[0] == '#') {
      inmediato++;
    } else if (arg[0] == '@') {
      indirecto++;
    } else {
      directo++;
    }
  }
  cout << "Inmediato: " << inmediato << endl;
  cout << "Directo: " << directo << endl;
  cout << "Indirecto: " << indirecto << endl;
  cout << "Otras: " << otras << endl;
  cout << "Accesos a datos: " << directo + 2 * indirecto << endl;
  return 0;
}`,
    hints: [
      "¿Qué instrucciones NO traen operando y no debes intentar leerlo?",
      "OUT y HALT no tienen operando; JMP y JZ sí, pero cuentan como Otras.",
      "Accesos = directos + 2 × indirectos.",
    ],
    difficulty: "easy",
    xpReward: 20,
    testCases: [
      {
        stdin: "3\nLOAD @2\nADD #5\nSTORE @3\n",
        expectedStdout: "Inmediato: 1\nDirecto: 0\nIndirecto: 2\nOtras: 0\nAccesos a datos: 4\n",
        visible: true,
        description: "Ejemplo",
      },
      {
        stdin: "11\nLOAD 0\nJZ 8\nADD 1\nSTORE 1\nLOAD 0\nSUB #1\nSTORE 0\nJMP 0\nLOAD 1\nOUT\nHALT\n",
        expectedStdout: "Inmediato: 1\nDirecto: 6\nIndirecto: 0\nOtras: 4\nAccesos a datos: 6\n",
        visible: false,
        description: "Programa de suma",
      },
      {
        stdin: "2\nOUT\nHALT\n",
        expectedStdout: "Inmediato: 0\nDirecto: 0\nIndirecto: 0\nOtras: 2\nAccesos a datos: 0\n",
        visible: false,
        description: "Sin operandos",
      },
      {
        stdin: "4\nLOAD #1\nADD #2\nSUB 3\nJZ 0\n",
        expectedStdout: "Inmediato: 2\nDirecto: 1\nIndirecto: 0\nOtras: 1\nAccesos a datos: 1\n",
        visible: false,
        description: "Mezcla",
      },
    ],
  },
  {
    slug: "aoc-traza-ensamblador",
    title: "Traza de un programa en ensamblador",
    description: "Ejecuta ensamblador e imprime cada instrucción con el ACC resultante.",
    prompt: `## Traza

**Entrada:** 8 enteros con los datos M[0] a M[7]; luego \`n\` y \`n\` instrucciones: \`LOAD a\`, \`ADD a\`, \`SUB a\` (\`a\` = \`#n\` o \`n\`), \`STORE n\`, \`JMP k\`, \`JZ k\` y \`HALT\`.

Ejecuta desde PC = 0, ACC = 0. Por cada instrucción imprime \`pc MNEMONICO operando ACC=valor\` (ACC después de ejecutarla); para HALT imprime \`pc HALT\` y termina. Si ya se ejecutaron 12 instrucciones sin llegar a HALT, imprime \`LIMITE\` y termina.

**Entrada**
\`\`\`
2 0 0 0 0 0 0 0
6
LOAD 0
SUB #1
STORE 0
JZ 5
JMP 0
HALT
\`\`\`

**Salida**
\`\`\`
0 LOAD 0 ACC=2
1 SUB #1 ACC=1
2 STORE 0 ACC=1
3 JZ 5 ACC=1
4 JMP 0 ACC=1
0 LOAD 0 ACC=1
1 SUB #1 ACC=0
2 STORE 0 ACC=0
3 JZ 5 ACC=0
5 HALT
\`\`\``,
    starterCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int memoria[8];

int valor(const string& a) {
  // TODO: inmediato o directo
  return 0;
}

int main() {
  for (int i = 0; i < 8; i++) {
    cin >> memoria[i];
  }
  int n;
  cin >> n;
  vector<string> ops(n), args(n);
  for (int i = 0; i < n; i++) {
    cin >> ops[i];
    if (ops[i] != "HALT") {
      cin >> args[i];
    }
  }
  // TODO: ejecuta con traza y límite de 12 instrucciones
  return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int memoria[8];

int valor(const string& a) {
  if (a[0] == '#') return stoi(a.substr(1));
  return memoria[stoi(a)];
}

int main() {
  for (int i = 0; i < 8; i++) {
    cin >> memoria[i];
  }
  int n;
  cin >> n;
  vector<string> ops(n), args(n);
  for (int i = 0; i < n; i++) {
    cin >> ops[i];
    if (ops[i] != "HALT") {
      cin >> args[i];
    }
  }
  int pc = 0, acc = 0, pasos = 0;
  while (true) {
    if (pasos == 12) {
      cout << "LIMITE" << endl;
      break;
    }
    int actual = pc;
    string op = ops[pc];
    string arg = args[pc];
    pc++;
    pasos++;
    if (op == "HALT") {
      cout << actual << " HALT" << endl;
      break;
    }
    if (op == "LOAD") {
      acc = valor(arg);
    } else if (op == "ADD") {
      acc = acc + valor(arg);
    } else if (op == "SUB") {
      acc = acc - valor(arg);
    } else if (op == "STORE") {
      memoria[stoi(arg)] = acc;
    } else if (op == "JMP") {
      pc = stoi(arg);
    } else if (op == "JZ") {
      if (acc == 0) pc = stoi(arg);
    }
    cout << actual << " " << op << " " << arg << " ACC=" << acc << endl;
  }
  return 0;
}`,
    hints: [
      "¿Qué número de instrucción imprimes: el de antes o el de después de avanzar el PC?",
      "Guarda `actual = pc` antes de incrementarlo.",
      "Revisa el límite de 12 antes de ejecutar cada instrucción.",
    ],
    difficulty: "medium",
    xpReward: 30,
    testCases: [
      {
        stdin: "2 0 0 0 0 0 0 0\n6\nLOAD 0\nSUB #1\nSTORE 0\nJZ 5\nJMP 0\nHALT\n",
        expectedStdout: "0 LOAD 0 ACC=2\n1 SUB #1 ACC=1\n2 STORE 0 ACC=1\n3 JZ 5 ACC=1\n4 JMP 0 ACC=1\n0 LOAD 0 ACC=1\n1 SUB #1 ACC=0\n2 STORE 0 ACC=0\n3 JZ 5 ACC=0\n5 HALT\n",
        visible: true,
        description: "Cuenta regresiva",
      },
      {
        stdin: "1 0 0 0 0 0 0 0\n6\nLOAD 0\nSUB #1\nSTORE 0\nJZ 5\nJMP 0\nHALT\n",
        expectedStdout: "0 LOAD 0 ACC=1\n1 SUB #1 ACC=0\n2 STORE 0 ACC=0\n3 JZ 5 ACC=0\n5 HALT\n",
        visible: false,
        description: "Una vuelta",
      },
      {
        stdin: "0 0 0 0 0 0 0 0\n6\nLOAD 0\nSUB #1\nSTORE 0\nJZ 5\nJMP 0\nHALT\n",
        expectedStdout: "0 LOAD 0 ACC=0\n1 SUB #1 ACC=-1\n2 STORE 0 ACC=-1\n3 JZ 5 ACC=-1\n4 JMP 0 ACC=-1\n0 LOAD 0 ACC=-1\n1 SUB #1 ACC=-2\n2 STORE 0 ACC=-2\n3 JZ 5 ACC=-2\n4 JMP 0 ACC=-2\n0 LOAD 0 ACC=-2\n1 SUB #1 ACC=-3\nLIMITE\n",
        visible: false,
        description: "Nunca llega a cero",
      },
      {
        stdin: "10 20 0 0 0 0 0 0\n4\nLOAD 0\nADD 1\nSTORE 2\nHALT\n",
        expectedStdout: "0 LOAD 0 ACC=10\n1 ADD 1 ACC=30\n2 STORE 2 ACC=30\n3 HALT\n",
        visible: false,
        description: "Sin saltos",
      },
    ],
  },
] satisfies PracticeExerciseDefinition[];
