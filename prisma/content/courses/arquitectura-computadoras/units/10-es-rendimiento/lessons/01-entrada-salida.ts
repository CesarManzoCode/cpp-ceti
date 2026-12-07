import { defineLesson } from "../../../../../authoring";

export const leccion01 = defineLesson({
  slug: "entrada-salida",
  title: "E/S programada, interrupciones y DMA",
  description:
    "Compara las tres formas en que la CPU se comunica con un dispositivo y calcula cuántos ciclos cuesta cada una.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Quién espera a quién?

- **E/S programada (polling):** la CPU pregunta una y otra vez "¿ya estás listo?". Simple, pero desperdicia ciclos.
- **Interrupciones:** el dispositivo avisa cuando está listo; la CPU deja lo que hacía, ejecuta la **rutina de servicio** (buscada en el **vector de interrupciones**) y regresa. Cada interrupción tiene un costo fijo.
- **DMA (acceso directo a memoria):** un controlador copia un bloque completo entre el dispositivo y la RAM usando el bus; la CPU sólo lo configura y recibe UNA interrupción al final de cada bloque.

El teclado usa interrupciones; un disco o una tarjeta de red, DMA.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  int listoCada = 5;   // el dispositivo tiene un byte listo cada 5 ciclos
  int bytes = 3;
  int consultas = 0, inutiles = 0;
  for (int ciclo = 1; bytes > 0; ciclo++) {
    consultas++;
    if (ciclo % listoCada == 0) {
      bytes--;
    } else {
      inutiles++;
    }
  }
  cout << "Consultas: " << consultas << endl;
  cout << "Consultas inútiles: " << inutiles << endl;
  return 0;
}`,
      explanation:
        "Con polling, 12 de cada 15 consultas no sirven para nada: son ciclos en los que la CPU pudo hacer trabajo útil.",
      runnable: true,
      expectedOutput: `Consultas: 15
Consultas inútiles: 12`,
    },
    {
      type: "quiz",
      question: "¿Qué técnica permite copiar un bloque del disco a la RAM sin que la CPU mueva cada byte?",
      options: ["E/S programada", "Interrupciones por byte", "DMA", "Polling con espera activa"],
      correctIndex: 2,
      feedbackPerOption: [
        "Con E/S programada la CPU mueve cada byte.",
        "La CPU seguiría atendiendo una interrupción por byte.",
        "",
        "Polling es E/S programada.",
      ],
      explanation: "El controlador DMA hace la copia y avisa con una sola interrupción al terminar.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la simulación de polling: el primer hueco es el operador que compara el residuo con 0; el segundo, la variable que cuenta consultas desperdiciadas.",
      template: `if (ciclo % listoCada {{0}} 0) {
  bytes--;
} else {
  {{1}}++;
}`,
      blanks: [
        { answer: "==", hint: "¿Ya es múltiplo?" },
        { answer: "inutiles", hint: "Consultas sin dato listo." },
      ],
      explanation: "Cada consulta sin dato es un ciclo perdido para la CPU.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada concepto con su descripción.",
      pairs: [
        { left: "E/S programada", right: "La CPU pregunta una y otra vez" },
        { left: "Interrupción", right: "El dispositivo avisa a la CPU" },
        { left: "DMA", right: "Un controlador copia bloques directo a memoria" },
        { left: "Vector de interrupciones", right: "Tabla con la dirección de cada rutina de servicio" },
      ],
      explanation: "Las tres técnicas conviven en una misma computadora, cada una donde conviene.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## ¿Qué técnica conviene?

Lee cinco enteros: \`N\` bytes a transferir, \`Cp\` ciclos por byte con E/S programada, \`Ci\` ciclos por cada interrupción, \`Cd\` ciclos para configurar el DMA y \`K\` bytes por bloque de DMA.

- Programada: N · Cp
- Interrupciones (una por byte): N · Ci
- DMA: Cd + ⌈N / K⌉ · Ci

Imprime los tres costos y la técnica más barata; en empate gana la que aparece primero (Programada, Interrupciones, DMA).

**Entrada**
\`\`\`
1000 50 20 500 100
\`\`\`

**Salida**
\`\`\`
Programada: 50000
Interrupciones: 20000
DMA: 700
Mejor: DMA
\`\`\``,
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  long long n, cp, ci, cd, k;
  cin >> n >> cp >> ci >> cd >> k;
  // TODO: tres costos y el menor

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
  long long n, cp, ci, cd, k;
  cin >> n >> cp >> ci >> cd >> k;
  long long programada = n * cp;
  long long interrupciones = n * ci;
  long long bloques = (n + k - 1) / k;
  long long dma = cd + bloques * ci;
  string mejor = "Programada";
  long long menor = programada;
  if (interrupciones < menor) {
    menor = interrupciones;
    mejor = "Interrupciones";
  }
  if (dma < menor) {
    menor = dma;
    mejor = "DMA";
  }
  cout << "Programada: " << programada << endl;
  cout << "Interrupciones: " << interrupciones << endl;
  cout << "DMA: " << dma << endl;
  cout << "Mejor: " << mejor << endl;
  return 0;
}`,
        hints: [
          "¿Cómo calculas ⌈N / K⌉ con división entera?",
          "`(n + k - 1) / k` redondea hacia arriba.",
          "Para respetar los empates, compara con `<` (no `<=`) en el orden dado.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "1000 50 20 500 100\n", expectedStdout: "Programada: 50000\nInterrupciones: 20000\nDMA: 700\nMejor: DMA\n", visible: true, description: "Transferencia grande" },
          { stdin: "4 10 20 500 4\n", expectedStdout: "Programada: 40\nInterrupciones: 80\nDMA: 520\nMejor: Programada\n", visible: false, description: "Transferencia mínima" },
          { stdin: "10 30 20 300 1\n", expectedStdout: "Programada: 300\nInterrupciones: 200\nDMA: 500\nMejor: Interrupciones\n", visible: false, description: "Bloques de un byte" },
          { stdin: "7 10 10 50 3\n", expectedStdout: "Programada: 70\nInterrupciones: 70\nDMA: 80\nMejor: Programada\n", visible: false, description: "Empate" },
        ],
      },
    },
  ],
});
