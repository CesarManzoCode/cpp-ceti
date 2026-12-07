import { defineLesson } from "../../../../../authoring";

export const leccion03 = defineLesson({
  slug: "interprete-ensamblador",
  title: "Escribe un intérprete de ensamblador",
  description:
    "Carga un programa en ensamblador línea por línea y ejecútalo con un ciclo de despacho.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Un intérprete en tres partes

1. **Cargar**: guardar cada instrucción (mnemónico y argumento) en un \`vector\`. El índice es su dirección.
2. **Ciclo**: tomar \`programa[pc]\`, incrementar el PC.
3. **Despachar**: un \`if / else if\` por mnemónico.

Para simplificar, aquí los **datos** viven en un arreglo aparte de 16 celdas y los saltos apuntan al **número de instrucción** (contando desde 0). Los argumentos de LOAD, ADD y SUB aceptan los tres modos (\`#n\`, \`n\`, \`@n\`); STORE acepta directo e indirecto.

Un programa puede quedarse en un ciclo infinito: un buen intérprete pone un **límite de pasos**.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Instruccion {
  string op;
  string arg;
};

int main() {
  vector<Instruccion> programa = {
    {"LOAD", "#3"}, {"ADD", "#4"}, {"OUT", ""}, {"HALT", ""}
  };
  int acc = 0, pc = 0;
  while (true) {
    Instruccion ins = programa[pc];
    pc++;
    if (ins.op == "LOAD") {
      acc = stoi(ins.arg.substr(1));
    } else if (ins.op == "ADD") {
      acc = acc + stoi(ins.arg.substr(1));
    } else if (ins.op == "OUT") {
      cout << acc << endl;
    } else if (ins.op == "HALT") {
      break;
    }
  }
  return 0;
}`,
      explanation:
        "Este mini intérprete sólo entiende operandos inmediatos, pero ya tiene la forma de cualquier intérprete: un ciclo que toma una instrucción y la despacha según su nombre.",
      runnable: true,
      expectedOutput: `7`,
    },
    {
      type: "quiz",
      question: "En el intérprete, el PC ya se incrementó al tomar la instrucción. ¿Qué debe hacer `JMP 0`?",
      options: [
        "pc = 0",
        "pc = pc + 0",
        "pc = pc - 1",
        "Nada: el ciclo ya avanza solo",
      ],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "Eso no cambia nada: seguirías a la instrucción siguiente.",
        "Eso regresaría a la misma instrucción del salto.",
        "Sin asignar el PC, el salto no ocurre.",
      ],
      explanation: "Un salto sobrescribe el PC con el destino; el incremento previo queda descartado.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el despacho: el primer hueco es el destino del salto condicional (variable `x`); el segundo, la palabra de C++ que termina el ciclo con HALT.",
      template: `} else if (op == "JZ") {
  if (acc == 0) pc = {{0}};
} else if (op == "HALT") {
  {{1}};
}`,
      blanks: [
        { answer: "x", hint: "El número de instrucción destino." },
        { answer: "break", hint: "Sale del while." },
      ],
      explanation: "Si JZ no salta, el PC ya apunta a la siguiente instrucción.",
    },
    {
      type: "code_completion",
      prompt: "Ordena el ciclo principal del intérprete.",
      lines: [
        "while (true) {",
        "  Instruccion ins = programa[pc];",
        "  pc++;",
        "  if (ins.op == \"HALT\") break;",
        "  ejecutar(ins);",
        "}",
      ],
      explanation: "Tomar, avanzar el PC, revisar si se detiene y ejecutar.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Intérprete completo

**Entrada:**
1. 16 enteros: los datos M[0] a M[15].
2. \`n\` y luego \`n\` instrucciones (una por línea, numeradas desde 0).

**Instrucciones:** \`LOAD a\`, \`ADD a\`, \`SUB a\` (con \`a\` = \`#n\`, \`n\` o \`@n\`); \`STORE a\` (\`n\` o \`@n\`); \`JMP k\`; \`JZ k\` (salta a la instrucción k si ACC = 0); \`OUT\` (imprime el ACC); \`HALT\`.

Empieza con PC = 0 y ACC = 0. Si ya se ejecutaron 1000 instrucciones sin llegar a HALT, imprime \`LIMITE\` y termina.

**Entrada** (suma 3 + 2 + 1)
\`\`\`
3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
11
LOAD 0
JZ 8
ADD 1
STORE 1
LOAD 0
SUB #1
STORE 0
JMP 0
LOAD 1
OUT
HALT
\`\`\`

**Salida**
\`\`\`
6
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int memoria[16];

int leer(const string& arg) {
  // TODO: valor según el modo (#n, n, @n)
  return 0;
}

int main() {
  for (int i = 0; i < 16; i++) {
    cin >> memoria[i];
  }
  int n;
  cin >> n;
  vector<string> ops(n), args(n);
  for (int i = 0; i < n; i++) {
    cin >> ops[i];
    if (ops[i] != "OUT" && ops[i] != "HALT") {
      cin >> args[i];
    }
  }
  int pc = 0, acc = 0, pasos = 0;
  // TODO: ciclo de ejecución con límite de 1000 pasos

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int memoria[16];

int leer(const string& arg) {
  if (arg[0] == '#') return stoi(arg.substr(1));
  if (arg[0] == '@') return memoria[memoria[stoi(arg.substr(1))]];
  return memoria[stoi(arg)];
}

int direccion(const string& arg) {
  if (arg[0] == '@') return memoria[stoi(arg.substr(1))];
  return stoi(arg);
}

int main() {
  for (int i = 0; i < 16; i++) {
    cin >> memoria[i];
  }
  int n;
  cin >> n;
  vector<string> ops(n), args(n);
  for (int i = 0; i < n; i++) {
    cin >> ops[i];
    if (ops[i] != "OUT" && ops[i] != "HALT") {
      cin >> args[i];
    }
  }
  int pc = 0, acc = 0, pasos = 0;
  while (true) {
    if (pasos == 1000) {
      cout << "LIMITE" << endl;
      break;
    }
    string op = ops[pc];
    string arg = args[pc];
    pc++;
    pasos++;
    if (op == "HALT") {
      break;
    } else if (op == "LOAD") {
      acc = leer(arg);
    } else if (op == "ADD") {
      acc = acc + leer(arg);
    } else if (op == "SUB") {
      acc = acc - leer(arg);
    } else if (op == "STORE") {
      memoria[direccion(arg)] = acc;
    } else if (op == "JMP") {
      pc = stoi(arg);
    } else if (op == "JZ") {
      if (acc == 0) pc = stoi(arg);
    } else if (op == "OUT") {
      cout << acc << endl;
    }
  }
  return 0;
}`,
        hints: [
          "¿Qué diferencia hay entre el VALOR de un operando y la DIRECCIÓN donde STORE escribe?",
          "Escribe `leer(arg)` para LOAD/ADD/SUB y `direccion(arg)` para STORE: con `@n` la dirección es M[n].",
          "Revisa `pasos == 1000` al inicio de cada vuelta, antes de ejecutar.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n11\nLOAD 0\nJZ 8\nADD 1\nSTORE 1\nLOAD 0\nSUB #1\nSTORE 0\nJMP 0\nLOAD 1\nOUT\nHALT\n",
            expectedStdout: "6\n",
            visible: true,
            description: "Suma 3 + 2 + 1",
          },
          {
            stdin: "5 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n11\nLOAD 0\nJZ 8\nADD 1\nSTORE 1\nLOAD 0\nSUB #1\nSTORE 0\nJMP 0\nLOAD 1\nOUT\nHALT\n",
            expectedStdout: "15\n",
            visible: false,
            description: "Suma 5 + 4 + 3 + 2 + 1",
          },
          {
            stdin: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n11\nLOAD 0\nJZ 8\nADD 1\nSTORE 1\nLOAD 0\nSUB #1\nSTORE 0\nJMP 0\nLOAD 1\nOUT\nHALT\n",
            expectedStdout: "0\n",
            visible: false,
            description: "Contador en cero",
          },
          {
            stdin: "2 5 9 0 0 0 0 0 0 0 0 0 0 0 0 0\n8\nLOAD #7\nSTORE @0\nLOAD 2\nOUT\nLOAD @0\nADD 1\nOUT\nHALT\n",
            expectedStdout: "7\n12\n",
            visible: false,
            description: "Modo indirecto",
          },
          {
            stdin: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n1\nJMP 0\n",
            expectedStdout: "LIMITE\n",
            visible: false,
            description: "Ciclo infinito",
          },
        ],
      },
    },
  ],
});
