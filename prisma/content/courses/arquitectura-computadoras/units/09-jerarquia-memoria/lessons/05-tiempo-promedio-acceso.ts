import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "tiempo-promedio-acceso",
  title: "Tasa de fallos y tiempo promedio de acceso",
  description:
    "Calcula el tiempo promedio de acceso a memoria (AMAT) con uno y dos niveles de caché.",
  estimatedMinutes: 14,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# Un número para comparar cachés

**AMAT** (tiempo promedio de acceso a memoria):

> AMAT = tiempo de acierto + tasa de fallos × penalización por fallo

Con acierto de 1 ns, 5 % de fallos y penalización de 100 ns: 1 + 0.05 × 100 = **6 ns**.

Con dos niveles, la penalización de L1 es el AMAT de L2:

> AMAT = t₁ + m₁ × (t₂ + m₂ × t_RAM)

Reducir la tasa de fallos unos cuantos puntos suele importar más que hacer la caché un poco más rápida.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  double tAcierto = 1.0, penalizacion = 100.0;
  int tasas[3] = {2, 5, 10};
  cout << fixed << setprecision(2);
  for (int i = 0; i < 3; i++) {
    double amat = tAcierto + (tasas[i] / 100.0) * penalizacion;
    cout << "Fallos " << tasas[i] << "%: " << amat << " ns" << endl;
  }
  return 0;
}`,
      explanation:
        "Pasar de 2 % a 10 % de fallos casi cuadruplica el tiempo promedio, aunque la caché sea igual de rápida.",
      runnable: true,
      expectedOutput: `Fallos 2%: 3.00 ns
Fallos 5%: 6.00 ns
Fallos 10%: 11.00 ns`,
    },
    {
      type: "quiz",
      question: "Tiempo de acierto 2 ciclos, penalización por fallo 50 ciclos y tasa de fallos de 10 %. ¿Cuál es el AMAT?",
      options: ["5 ciclos", "7 ciclos", "52 ciclos", "20 ciclos"],
      correctIndex: 1,
      feedbackPerOption: [
        "Te faltó sumar el tiempo de acierto.",
        "",
        "Ese sería el costo si TODOS los accesos fallaran.",
        "Revisa: 10 % de 50 es 5.",
      ],
      explanation: "2 + 0.10 × 50 = 2 + 5 = 7 ciclos.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la fórmula del AMAT: el primer hueco es el operador entre el tiempo de acierto y el término de fallos; el segundo, la variable con la penalización.",
      template: `double amat = tAcierto {{0}} tasaFallos * {{1}};`,
      blanks: [
        { answer: "+", hint: "Siempre pagas el acierto y a veces el fallo." },
        { answer: "penalizacion", hint: "Lo que cuesta ir al siguiente nivel." },
      ],
      explanation: "`tasaFallos` va como fracción (0.05), no como porcentaje (5).",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## AMAT con dos niveles

Lee cinco enteros: tiempo de acierto de L1, tasa de fallos de L1 (en %), tiempo de acierto de L2, tasa de fallos de L2 (en %) y tiempo de acceso a RAM. Imprime el AMAT con 2 decimales:

AMAT = t₁ + (m₁/100) × (t₂ + (m₂/100) × t_RAM)

**Entrada**
\`\`\`
1 10 10 20 100
\`\`\`

**Salida**
\`\`\`
AMAT: 4.00
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int t1, m1, t2, m2, tRam;
  cin >> t1 >> m1 >> t2 >> m2 >> tRam;
  // TODO: calcula la penalización de L1 y luego el AMAT

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int t1, m1, t2, m2, tRam;
  cin >> t1 >> m1 >> t2 >> m2 >> tRam;
  double penalizacionL1 = t2 + (m2 / 100.0) * tRam;
  double amat = t1 + (m1 / 100.0) * penalizacionL1;
  cout << "AMAT: " << fixed << setprecision(2) << amat << endl;
  return 0;
}`,
        hints: [
          "¿Cuál es la penalización de un fallo en L1?",
          "Es el AMAT de L2: t₂ + (m₂/100) · t_RAM.",
          "Divide entre `100.0` (no 100) para no truncar.",
        ],
        difficulty: "easy",
        xpReward: 25,
        testCases: [
          { stdin: "1 10 10 20 100\n", expectedStdout: "AMAT: 4.00\n", visible: true, description: "Ejemplo" },
          { stdin: "2 5 12 50 200\n", expectedStdout: "AMAT: 7.60\n", visible: false, description: "Con decimales" },
          { stdin: "1 0 10 100 100\n", expectedStdout: "AMAT: 1.00\n", visible: false, description: "L1 perfecta" },
          { stdin: "4 100 10 100 100\n", expectedStdout: "AMAT: 114.00\n", visible: false, description: "Todo falla" },
          { stdin: "3 25 8 40 150\n", expectedStdout: "AMAT: 20.00\n", visible: false, description: "Mezcla" },
        ],
      },
    },
  ],
});
