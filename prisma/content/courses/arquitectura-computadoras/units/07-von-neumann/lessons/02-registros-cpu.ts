import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "registros-cpu",
  title: "Registros PC, IR, ACC, MAR y MDR",
  description:
    "Sigue el recorrido de una instrucción desde la memoria hasta el registro de instrucción.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Los registros de una CPU sencilla

| Registro | Guarda |
| --- | --- |
| **PC** (contador de programa) | la dirección de la SIGUIENTE instrucción |
| **IR** (registro de instrucción) | la instrucción que se está ejecutando |
| **ACC** (acumulador) | el operando y resultado de la ALU |
| **MAR** (registro de dirección de memoria) | la dirección que va al bus de direcciones |
| **MDR** (registro de datos de memoria) | el dato que viene o va por el bus de datos |

En esta unidad cada instrucción es un número de 3 cifras: **código × 100 + dirección**. \`305\` = código 3 (ADD), dirección 5. Códigos: 0 HALT, 1 LOAD, 2 STORE, 3 ADD, 4 SUB.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int memoria[8] = {105, 306, 207, 0, 0, 12, 30, 0};
  int pc = 0, mar, mdr, ir;

  mar = pc;
  cout << "MAR <- PC: MAR=" << mar << endl;
  mdr = memoria[mar];
  cout << "MDR <- M[MAR]: MDR=" << mdr << endl;
  ir = mdr;
  cout << "IR <- MDR: IR=" << ir << endl;
  pc = pc + 1;
  cout << "PC <- PC+1: PC=" << pc << endl;
  cout << "Opcode=" << ir / 100 << " Dirección=" << ir % 100 << endl;
  return 0;
}`,
      explanation:
        "Ésta es la fase de **búsqueda** (fetch) de una instrucción: el PC pasa al MAR, la memoria responde en el MDR y el dato se copia al IR. Luego el PC avanza para apuntar a la siguiente.",
      runnable: true,
      expectedOutput: `MAR <- PC: MAR=0
MDR <- M[MAR]: MDR=105
IR <- MDR: IR=105
PC <- PC+1: PC=1
Opcode=1 Dirección=5`,
    },
    {
      type: "quiz",
      question: "¿Qué registro guarda la dirección de la siguiente instrucción a ejecutar?",
      options: ["IR", "MAR", "PC", "ACC"],
      correctIndex: 2,
      feedbackPerOption: [
        "El IR guarda la instrucción actual, no una dirección.",
        "El MAR guarda la dirección que se está accediendo en este momento (puede ser de un dato).",
        "",
        "El ACC guarda datos para la ALU.",
      ],
      explanation: "El PC (program counter) avanza tras cada búsqueda o cambia con un salto.",
    },
    {
      type: "fill_blank",
      prompt:
        "Decodifica una instrucción de 3 cifras: el primer hueco es el operador que obtiene las centenas (código); el segundo, el que obtiene las dos últimas cifras (dirección).",
      template: `int opcode = ir {{0}} 100;
int direccion = ir {{1}} 100;`,
      blanks: [
        { answer: "/", hint: "División entera." },
        { answer: "%", hint: "Residuo." },
      ],
      explanation: "306 / 100 = 3 (ADD) y 306 % 100 = 6 (dirección).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada registro con su contenido.",
      pairs: [
        { left: "PC", right: "Dirección de la siguiente instrucción" },
        { left: "IR", right: "Instrucción en ejecución" },
        { left: "ACC", right: "Resultado de la última operación" },
        { left: "MAR", right: "Dirección enviada a memoria" },
        { left: "MDR", right: "Dato que llega o sale de memoria" },
      ],
      explanation: "MAR y MDR son la \"ventanilla\" entre la CPU y los buses.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Fase de búsqueda

Lee \`n\`, luego \`n\` enteros con el contenido de la memoria (direcciones 0 a n − 1) y el valor del PC. Simula UNA fase de búsqueda e imprime los registros con este formato:

**Entrada**
\`\`\`
8
105 306 207 0 0 12 30 0
1
\`\`\`

**Salida**
\`\`\`
MAR=1
MDR=306
IR=306
PC=2
Opcode=3 Dirección=6
\`\`\``,
        starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  int n;
  cin >> n;
  vector<int> memoria(n);
  for (int i = 0; i < n; i++) {
    cin >> memoria[i];
  }
  int pc;
  cin >> pc;
  // TODO: MAR <- PC, MDR <- M[MAR], IR <- MDR, PC <- PC + 1

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  int n;
  cin >> n;
  vector<int> memoria(n);
  for (int i = 0; i < n; i++) {
    cin >> memoria[i];
  }
  int pc;
  cin >> pc;
  int mar = pc;
  int mdr = memoria[mar];
  int ir = mdr;
  pc = pc + 1;
  cout << "MAR=" << mar << endl;
  cout << "MDR=" << mdr << endl;
  cout << "IR=" << ir << endl;
  cout << "PC=" << pc << endl;
  cout << "Opcode=" << ir / 100 << " Dirección=" << ir % 100 << endl;
  return 0;
}`,
        hints: [
          "¿En qué orden se mueven los datos entre los registros?",
          "MAR toma el PC; MDR toma lo que hay en memoria[MAR]; IR copia el MDR; el PC suma 1.",
          "El código es `ir / 100` y la dirección `ir % 100`.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          {
            stdin: "8\n105 306 207 0 0 12 30 0\n1\n",
            expectedStdout: "MAR=1\nMDR=306\nIR=306\nPC=2\nOpcode=3 Dirección=6\n",
            visible: true,
            description: "Ejemplo",
          },
          {
            stdin: "5\n0 0 0 0 512\n4\n",
            expectedStdout: "MAR=4\nMDR=512\nIR=512\nPC=5\nOpcode=5 Dirección=12\n",
            visible: false,
            description: "Última celda",
          },
          {
            stdin: "3\n199 7 0\n0\n",
            expectedStdout: "MAR=0\nMDR=199\nIR=199\nPC=1\nOpcode=1 Dirección=99\n",
            visible: false,
            description: "Dirección 99",
          },
          {
            stdin: "1\n0\n0\n",
            expectedStdout: "MAR=0\nMDR=0\nIR=0\nPC=1\nOpcode=0 Dirección=0\n",
            visible: false,
            description: "HALT",
          },
        ],
      },
    },
  ],
});
