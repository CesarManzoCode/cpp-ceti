import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "cpi-y-amdahl",
  title: "CPI, tiempo de CPU y ley de Amdahl",
  description:
    "Mide el rendimiento con la ecuación del tiempo de CPU y descubre cuánto puede acelerar de verdad una mejora parcial.",
  estimatedMinutes: 16,
  xpReward: 45,
  steps: [
    {
      type: "theory",
      markdown: `# La ecuación del rendimiento

> Tiempo de CPU = instrucciones × CPI ÷ frecuencia

- **CPI** (ciclos por instrucción): promedio ponderado según la mezcla de instrucciones.
- **Frecuencia**: ciclos por segundo (2 GHz = 2 × 10⁹).

Más GHz no basta: si el CPI sube, el programa puede tardar más.

## Ley de Amdahl

Si una fracción \`f\` del tiempo se acelera \`k\` veces:

> Aceleración = 1 ÷ ((1 − f) + f ÷ k)

La parte que NO mejoras pone el límite: aunque k sea infinito, la aceleración máxima es 1 ÷ (1 − f).`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  // mezcla: 50 % CPI 1, 30 % CPI 2, 20 % CPI 3
  double cpi = (50 * 1 + 30 * 2 + 20 * 3) / 100.0;
  double instrucciones = 1e9;
  double frecuencia = 2e9;   // 2 GHz
  double tiempo = instrucciones * cpi / frecuencia;
  cout << fixed << setprecision(2);
  cout << "CPI promedio: " << cpi << endl;
  cout << "Tiempo: " << tiempo << " s" << endl;
  return 0;
}`,
      explanation:
        "El CPI promedio pondera cada tipo de instrucción por su frecuencia: (50 + 60 + 60) / 100 = 1.70.",
      runnable: true,
      expectedOutput: `CPI promedio: 1.70
Tiempo: 0.85 s`,
    },
    {
      type: "quiz",
      question: "La mitad del tiempo de un programa es cálculo que se puede acelerar sin límite. ¿Cuál es la aceleración máxima?",
      options: ["2 veces", "Infinita", "50 veces", "1.5 veces"],
      correctIndex: 0,
      feedbackPerOption: [
        "",
        "La otra mitad sigue tardando lo mismo.",
        "El 50 es un porcentaje, no un factor.",
        "Ese sería el caso con k = 3, no con k infinito.",
      ],
      explanation: "1 ÷ (1 − 0.5) = 2: la mitad que no mejora pone el techo.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa la ley de Amdahl: el primer hueco es el operador entre la parte sin mejorar y la mejorada; el segundo, el operador que aplica la mejora `k`.",
      template: `double aceleracion = 1.0 / ((1 - f) {{0}} f {{1}} k);`,
      blanks: [
        { answer: "+", hint: "El tiempo nuevo es la suma de ambas partes." },
        { answer: "/", hint: "La parte mejorada tarda k veces menos." },
      ],
      explanation: "`f` va como fracción (0.8), no como porcentaje (80).",
    },
    {
      type: "matching",
      prompt: "Relaciona cada término con su significado.",
      pairs: [
        { left: "CPI", right: "Ciclos promedio por instrucción" },
        { left: "Frecuencia", right: "Ciclos de reloj por segundo" },
        { left: "Aceleración", right: "Tiempo antes ÷ tiempo después" },
        { left: "Ley de Amdahl", right: "La parte sin mejorar limita la ganancia" },
      ],
      explanation: "Para comparar procesadores usa el tiempo, no una sola métrica aislada.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Calculadora de Amdahl

Lee \`p\` (porcentaje del tiempo que se mejora, de 0 a 100) y \`k\` (factor de mejora, ≥ 1). Imprime la aceleración con 2 decimales y la aceleración máxima (k infinito). Si \`p\` es 100, la máxima es \`infinita\`.

**Entrada**
\`\`\`
80 4
\`\`\`

**Salida**
\`\`\`
Aceleración: 2.50
Máxima: 5.00
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int p, k;
  cin >> p >> k;
  double f = p / 100.0;
  // TODO: aceleración con k y aceleración máxima

  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int p, k;
  cin >> p >> k;
  double f = p / 100.0;
  double aceleracion = 1.0 / ((1 - f) + f / k);
  cout << fixed << setprecision(2);
  cout << "Aceleración: " << aceleracion << endl;
  if (p == 100) {
    cout << "Máxima: infinita" << endl;
  } else {
    cout << "Máxima: " << 1.0 / (1 - f) << endl;
  }
  return 0;
}`,
        hints: [
          "¿Qué fracción del tiempo queda igual después de la mejora?",
          "Aceleración = 1 / ((1 − f) + f / k), con f = p / 100.0.",
          "Revisa `p == 100` con el entero, antes de dividir entre 1 − f.",
        ],
        difficulty: "medium",
        xpReward: 25,
        testCases: [
          { stdin: "80 4\n", expectedStdout: "Aceleración: 2.50\nMáxima: 5.00\n", visible: true, description: "Ejemplo" },
          { stdin: "50 2\n", expectedStdout: "Aceleración: 1.33\nMáxima: 2.00\n", visible: false, description: "Mitad y mitad" },
          { stdin: "0 10\n", expectedStdout: "Aceleración: 1.00\nMáxima: 1.00\n", visible: false, description: "Nada mejora" },
          { stdin: "100 8\n", expectedStdout: "Aceleración: 8.00\nMáxima: infinita\n", visible: false, description: "Todo mejora" },
          { stdin: "90 10\n", expectedStdout: "Aceleración: 5.26\nMáxima: 10.00\n", visible: false, description: "Casi todo" },
        ],
      },
    },
  ],
});
