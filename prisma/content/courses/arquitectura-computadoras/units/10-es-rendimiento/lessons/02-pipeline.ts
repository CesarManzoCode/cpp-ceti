import { defineLesson } from "../../../../../authoring";

export const leccion02 = defineLesson({
  slug: "pipeline",
  title: "Segmentación (pipeline)",
  description:
    "Dibuja cómo avanzan las instrucciones por las cinco etapas de un pipeline y calcula cuánto acelera.",
  estimatedMinutes: 15,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Una línea de ensamble para instrucciones

Un procesador segmentado divide cada instrucción en etapas; el clásico RISC usa cinco:

| Etapa | Qué hace |
| --- | --- |
| IF | Busca la instrucción en memoria |
| ID | La decodifica y lee registros |
| EX | Opera en la ALU |
| ME | Accede a memoria de datos |
| WB | Escribe el resultado en el registro |

Mientras una instrucción está en EX, la siguiente ya está en ID y otra en IF. Cada instrucción sigue tardando 5 ciclos (**latencia**), pero sale una por ciclo (**throughput**).

Con \`k\` etapas y \`n\` instrucciones, sin riesgos:

- Sin pipeline: k · n ciclos
- Con pipeline: k + n − 1 ciclos (k para llenar, luego una por ciclo)`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
  string etapas = "IF ID EX ME WB";
  int n = 3;
  for (int i = 0; i < n; i++) {
    cout << "I" << i + 1 << ": " << string(3 * i, ' ') << etapas << endl;
  }
  cout << "Ciclos: " << 5 + n - 1 << endl;
  return 0;
}`,
      explanation:
        "Cada instrucción empieza un ciclo después de la anterior (3 caracteres más a la derecha). La última termina en el ciclo 5 + 3 − 1 = 7.",
      runnable: true,
      expectedOutput: `I1: IF ID EX ME WB
I2:    IF ID EX ME WB
I3:       IF ID EX ME WB
Ciclos: 7`,
    },
    {
      type: "quiz",
      question: "Un pipeline de 5 etapas ejecuta 10 instrucciones sin riesgos. ¿Cuántos ciclos tarda?",
      options: ["50", "15", "14", "10"],
      correctIndex: 2,
      feedbackPerOption: [
        "Eso tardaría SIN pipeline.",
        "Casi: la primera instrucción ya cuenta como una de las 10.",
        "",
        "La primera instrucción necesita 5 ciclos para salir.",
      ],
      explanation: "k + n − 1 = 5 + 10 − 1 = 14 ciclos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa las fórmulas: el primer hueco es el operador que descuenta la instrucción que llena el pipeline; el segundo, el operador para el caso sin pipeline.",
      template: `int conPipeline = etapas + n {{0}} 1;
int sinPipeline = etapas {{1}} n;`,
      blanks: [
        { answer: "-", hint: "k + n ? 1" },
        { answer: "*", hint: "Cada instrucción paga todas las etapas." },
      ],
      explanation: "Con muchas instrucciones, la aceleración se acerca al número de etapas.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Aceleración del pipeline

Lee el número de etapas \`k\` y el de instrucciones \`n\` (ambos ≥ 1). Imprime los ciclos sin pipeline, con pipeline y la aceleración (sin / con) con 2 decimales.

**Entrada**
\`\`\`
5 10
\`\`\`

**Salida**
\`\`\`
Sin pipeline: 50
Con pipeline: 14
Aceleración: 3.57
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  long long k, n;
  cin >> k >> n;
  // TODO: ciclos sin y con pipeline, y la aceleración

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  long long k, n;
  cin >> k >> n;
  long long sinPipe = k * n;
  long long conPipe = k + n - 1;
  double aceleracion = (double)sinPipe / conPipe;
  cout << "Sin pipeline: " << sinPipe << endl;
  cout << "Con pipeline: " << conPipe << endl;
  cout << "Aceleración: " << fixed << setprecision(2) << aceleracion << endl;
  return 0;
}`,
        hints: [
          "¿Cuántos ciclos tarda la primera instrucción y cuántos agrega cada una de las demás?",
          "Con pipeline: k + n − 1. Sin pipeline: k · n.",
          "Convierte a `double` antes de dividir para no perder decimales.",
        ],
        difficulty: "easy",
        xpReward: 20,
        testCases: [
          { stdin: "5 10\n", expectedStdout: "Sin pipeline: 50\nCon pipeline: 14\nAceleración: 3.57\n", visible: true, description: "Ejemplo" },
          { stdin: "5 1\n", expectedStdout: "Sin pipeline: 5\nCon pipeline: 5\nAceleración: 1.00\n", visible: false, description: "Una instrucción" },
          { stdin: "4 100\n", expectedStdout: "Sin pipeline: 400\nCon pipeline: 103\nAceleración: 3.88\n", visible: false, description: "Cuatro etapas" },
          { stdin: "1 7\n", expectedStdout: "Sin pipeline: 7\nCon pipeline: 7\nAceleración: 1.00\n", visible: false, description: "Una sola etapa" },
          { stdin: "5 1000\n", expectedStdout: "Sin pipeline: 5000\nCon pipeline: 1004\nAceleración: 4.98\n", visible: false, description: "Se acerca a k" },
        ],
      },
    },
  ],
});
