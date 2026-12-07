import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "simulador-integrador",
  title: "Proyecto integrador: simulador de CPU",
  description:
    "Junta todo el curso en un simulador de CPU con acumulador, banderas, modos de direccionamiento y conteo de ciclos.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Una CPU completa en un programa

Nuestra máquina tiene:

- **ACC** (acumulador) y **PC**, ambos en 0 al inicio.
- **Banderas** Z (resultado cero) y N (resultado negativo), en 0 al inicio; sólo LOAD, ADD y SUB las actualizan.
- **Memoria de datos** de 16 celdas, separada del programa (arquitectura Harvard).
- Instrucciones: \`LOAD\`, \`ADD\`, \`SUB\` (modos \`#n\`, \`n\`, \`@n\`), \`STORE\` (modos \`n\`, \`@n\`), \`JMP\`, \`JZ\`, \`JN\`, \`OUT\`, \`HALT\`.

**Costo en ciclos**: 1 por instrucción + 1 por cada acceso a la memoria de datos.

| Operando | Accesos extra |
| --- | --- |
| \`#n\` inmediato | 0 |
| \`n\` directo | 1 |
| \`@n\` indirecto | 2 (leer el puntero y luego el dato) |

Así \`STORE 5\` cuesta 2 y \`STORE @5\` cuesta 3. Al final, **CPI = ciclos ÷ instrucciones ejecutadas**.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int datos[16] = {3};
int ciclos = 0;

int leer(string arg) {
  if (arg[0] == '#') {
    return stoi(arg.substr(1));
  }
  ciclos += 1;   // acceso directo a memoria
  return datos[stoi(arg)];
}

int main() {
  string op[4] = {"LOAD", "ADD", "OUT", "HALT"};
  string arg[4] = {"#5", "0", "", ""};
  int acc = 0, pc = 0, ejecutadas = 0;
  while (true) {
    string o = op[pc];
    string a = arg[pc];
    pc++;
    ejecutadas++;
    ciclos++;
    if (o == "LOAD") {
      acc = leer(a);
    } else if (o == "ADD") {
      acc += leer(a);
    } else if (o == "OUT") {
      cout << acc << endl;
    } else if (o == "HALT") {
      break;
    }
  }
  cout << "Instrucciones: " << ejecutadas << endl;
  cout << "Ciclos: " << ciclos << endl;
  cout << "CPI: " << fixed << setprecision(2) << (double)ciclos / ejecutadas << endl;
  return 0;
}`,
      explanation:
        "LOAD #5 cuesta 1, ADD 0 cuesta 2 (lee datos[0] = 3), OUT y HALT cuestan 1 cada una: 5 ciclos en 4 instrucciones.",
      runnable: true,
      expectedOutput: `8
Instrucciones: 4
Ciclos: 5
CPI: 1.25`,
    },
    {
      type: "quiz",
      question: "Con el modelo de costos de esta lección, ¿cuántos ciclos cuesta `STORE @3`?",
      options: ["1", "2", "3", "4"],
      correctIndex: 2,
      feedbackPerOption: [
        "Te faltan los accesos a memoria.",
        "Ese es el costo de `STORE 3` (directo).",
        "",
        "Sólo hay dos accesos: leer el puntero y escribir el dato.",
      ],
      explanation: "1 (instrucción) + 1 (leer datos[3], el puntero) + 1 (escribir en la dirección apuntada) = 3.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el manejo del modo indirecto y el CPI: el primer hueco es cuántos accesos a memoria cuesta `@n`; el segundo, el operador para calcular el CPI.",
      template: `if (arg[0] == '@') {
  ciclos += {{0}};
  return datos[datos[stoi(arg.substr(1))]];
}
double cpi = (double)ciclos {{1}} ejecutadas;`,
      blanks: [
        { answer: "2", hint: "Leer el puntero y luego el dato." },
        { answer: "/", hint: "Ciclos por instrucción." },
      ],
      explanation: "El modo indirecto es flexible (sirve para recorrer arreglos), pero cuesta un acceso más.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada pieza del simulador con lo que aprendiste en el curso.",
      pairs: [
        { left: "ACC y banderas Z/N", right: "Registros de la CPU" },
        { left: "Modo @n", right: "Direccionamiento indirecto" },
        { left: "JZ y JN", right: "Saltos condicionales del ciclo de instrucción" },
        { left: "Ciclos ÷ instrucciones", right: "CPI" },
      ],
      explanation: "Una CPU real hace lo mismo, sólo que con miles de millones de transistores.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Simulador de CPU

**Entrada**: 16 enteros (memoria de datos), luego \`n\` y \`n\` instrucciones, una por línea. Los operandos de salto son índices de instrucción (desde 0); el PC nunca sale del programa.

| Instrucción | Efecto |
| --- | --- |
| \`LOAD x\` | ACC = valor(x) |
| \`ADD x\` / \`SUB x\` | ACC += / −= valor(x) |
| \`STORE x\` | guarda ACC en la dirección x (\`n\` o \`@n\`) |
| \`JMP i\` | PC = i |
| \`JZ i\` / \`JN i\` | salta si Z = 1 / si N = 1 |
| \`OUT\` | imprime ACC en su propia línea |
| \`HALT\` | se detiene |

Costos y banderas como en la teoría. Al llegar a HALT imprime:

\`\`\`
Instrucciones: e
Ciclos: c
CPI: x.xx
ACC=a Z=z N=n
\`\`\`

Si se ejecutan 1000 instrucciones sin llegar a HALT, detente e imprime sólo \`LIMITE\` (después de lo que ya hayan impreso los OUT).

**Entrada**
\`\`\`
3 10 0 0 0 0 0 0 0 0 0 0 0 0 0 0
9
LOAD 0
SUB 1
JN 5
OUT
HALT
LOAD 1
SUB 0
OUT
HALT
\`\`\`

**Salida**
\`\`\`
7
Instrucciones: 7
Ciclos: 11
CPI: 1.57
ACC=7 Z=0 N=0
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
using namespace std;

int datos[16];
long long ciclos = 0;

// Devuelve la dirección efectiva de "n" o "@n" (cobra la lectura del puntero).
int direccion(const string& arg) {
  // TODO
  return 0;
}

// Devuelve el valor de "#n", "n" o "@n" (cobra los accesos).
int leer(const string& arg) {
  // TODO
  return 0;
}

int main() {
  for (int i = 0; i < 16; i++) {
    cin >> datos[i];
  }
  int n;
  cin >> n;
  vector<string> op(n), arg(n, "");
  for (int i = 0; i < n; i++) {
    cin >> op[i];
    if (op[i] != "OUT" && op[i] != "HALT") {
      cin >> arg[i];
    }
  }
  int acc = 0, z = 0, neg = 0, pc = 0, ejecutadas = 0;
  bool detenido = false;
  // TODO: ciclo de instrucción con límite de 1000

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
using namespace std;

int datos[16];
long long ciclos = 0;

int direccion(const string& arg) {
  if (arg[0] == '@') {
    ciclos += 1;
    return datos[stoi(arg.substr(1))];
  }
  return stoi(arg);
}

int leer(const string& arg) {
  if (arg[0] == '#') {
    return stoi(arg.substr(1));
  }
  int d = direccion(arg);
  ciclos += 1;
  return datos[d];
}

int main() {
  for (int i = 0; i < 16; i++) {
    cin >> datos[i];
  }
  int n;
  cin >> n;
  vector<string> op(n), arg(n, "");
  for (int i = 0; i < n; i++) {
    cin >> op[i];
    if (op[i] != "OUT" && op[i] != "HALT") {
      cin >> arg[i];
    }
  }
  int acc = 0, z = 0, neg = 0, pc = 0, ejecutadas = 0;
  bool detenido = false;
  while (ejecutadas < 1000) {
    string o = op[pc];
    string a = arg[pc];
    pc++;
    ejecutadas++;
    ciclos++;
    if (o == "LOAD") {
      acc = leer(a);
    } else if (o == "ADD") {
      acc += leer(a);
    } else if (o == "SUB") {
      acc -= leer(a);
    } else if (o == "STORE") {
      int d = direccion(a);
      ciclos += 1;
      datos[d] = acc;
    } else if (o == "JMP") {
      pc = stoi(a);
    } else if (o == "JZ") {
      if (z == 1) {
        pc = stoi(a);
      }
    } else if (o == "JN") {
      if (neg == 1) {
        pc = stoi(a);
      }
    } else if (o == "OUT") {
      cout << acc << endl;
    } else if (o == "HALT") {
      detenido = true;
      break;
    }
    if (o == "LOAD" || o == "ADD" || o == "SUB") {
      z = (acc == 0) ? 1 : 0;
      neg = (acc < 0) ? 1 : 0;
    }
  }
  if (!detenido) {
    cout << "LIMITE" << endl;
    return 0;
  }
  cout << "Instrucciones: " << ejecutadas << endl;
  cout << "Ciclos: " << ciclos << endl;
  cout << "CPI: " << fixed << setprecision(2) << (double)ciclos / ejecutadas << endl;
  cout << "ACC=" << acc << " Z=" << z << " N=" << neg << endl;
  return 0;
}`,
        hints: [
          "¿Qué tienen en común LOAD 5 y STORE 5 respecto a la dirección que usan?",
          "Separa `direccion()` (resuelve `n` o `@n`) de `leer()` (además lee el dato); STORE sólo usa `direccion()` y cobra la escritura.",
          "Actualiza Z y N sólo después de LOAD, ADD y SUB; los saltos sólo consultan las banderas.",
        ],
        difficulty: "hard",
        xpReward: 35,
        testCases: [
          {
            stdin: "3 10 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n9\nLOAD 0\nSUB 1\nJN 5\nOUT\nHALT\nLOAD 1\nSUB 0\nOUT\nHALT\n",
            expectedStdout: "7\nInstrucciones: 7\nCiclos: 11\nCPI: 1.57\nACC=7 Z=0 N=0\n",
            visible: true,
            description: "Diferencia absoluta (salta)",
          },
          {
            stdin: "10 3 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n9\nLOAD 0\nSUB 1\nJN 5\nOUT\nHALT\nLOAD 1\nSUB 0\nOUT\nHALT\n",
            expectedStdout: "7\nInstrucciones: 5\nCiclos: 7\nCPI: 1.40\nACC=7 Z=0 N=0\n",
            visible: false,
            description: "Diferencia absoluta (no salta)",
          },
          {
            stdin: "4 4 0 0 0 0 0 0 0 0 0 0 0 0 0 0\n9\nLOAD 0\nSUB 1\nJN 5\nOUT\nHALT\nLOAD 1\nSUB 0\nOUT\nHALT\n",
            expectedStdout: "0\nInstrucciones: 5\nCiclos: 7\nCPI: 1.40\nACC=0 Z=1 N=0\n",
            visible: false,
            description: "Bandera Z",
          },
          {
            stdin: "2 0 3 0 0 0 0 0 0 0 0 0 0 0 0 0\n7\nLOAD @0\nOUT\nSUB #1\nSTORE @0\nJZ 6\nJMP 0\nHALT\n",
            expectedStdout: "3\n2\n1\nInstrucciones: 18\nCiclos: 30\nCPI: 1.67\nACC=0 Z=1 N=0\n",
            visible: false,
            description: "Cuenta regresiva con modo indirecto",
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
