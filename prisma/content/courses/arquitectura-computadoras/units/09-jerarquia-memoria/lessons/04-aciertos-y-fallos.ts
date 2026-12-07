import { defineLesson } from "../../../../../authoring";

export const leccion04 = defineLesson({
  slug: "aciertos-y-fallos",
  title: "Aciertos y fallos sobre una secuencia",
  description:
    "Simula una caché de mapeo directo acceso por acceso y calcula su tasa de aciertos.",
  estimatedMinutes: 18,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# ¿Está o no está?

Cada línea de la caché guarda un **bit de validez** y una **etiqueta**. Para cada acceso:

1. Calcula índice y etiqueta de la dirección.
2. Si la línea es válida y su etiqueta coincide → **acierto** (hit).
3. Si no → **fallo** (miss): se trae el bloque de RAM, la línea queda válida con la nueva etiqueta (el bloque anterior se expulsa).

Tipos de fallo: **obligatorio** (primera vez que se usa el bloque), **de conflicto** (dos bloques pelean por la misma línea aunque haya otras libres) y **de capacidad** (no caben todos los datos).

**Tasa de aciertos** = aciertos / accesos.`,
    },
    {
      type: "code_example",
      code: `#include <iostream>
using namespace std;

int main() {
  const int B = 4, L = 4;
  bool valido[L] = {false, false, false, false};
  int etiqueta[L] = {0, 0, 0, 0};
  int secuencia[6] = {0, 4, 0, 16, 0, 4};
  int aciertos = 0;
  for (int k = 0; k < 6; k++) {
    int bloque = secuencia[k] / B;
    int indice = bloque % L;
    int e = bloque / L;
    if (valido[indice] && etiqueta[indice] == e) {
      aciertos++;
      cout << secuencia[k] << " ACIERTO" << endl;
    } else {
      valido[indice] = true;
      etiqueta[indice] = e;
      cout << secuencia[k] << " FALLO" << endl;
    }
  }
  cout << "Aciertos: " << aciertos << " de 6" << endl;
  return 0;
}`,
      explanation:
        "Las direcciones 0 y 16 caen en la línea 0 con etiquetas distintas (0 y 1): cada una expulsa a la otra. Las líneas 2 y 3 siguen vacías y no ayudan.",
      runnable: true,
      expectedOutput: `0 FALLO
4 FALLO
0 ACIERTO
16 FALLO
0 FALLO
4 ACIERTO
Aciertos: 2 de 6`,
    },
    {
      type: "quiz",
      question: "En el ejemplo, el quinto acceso (dirección 0) falla aunque ya se había usado. ¿Qué tipo de fallo es?",
      options: ["Obligatorio", "De conflicto", "De capacidad", "No es un fallo"],
      correctIndex: 1,
      feedbackPerOption: [
        "Obligatorio es sólo el PRIMER acceso a un bloque.",
        "",
        "La caché tiene líneas libres: no es falta de espacio.",
        "La etiqueta guardada era 1 y se buscaba 0: sí falla.",
      ],
      explanation: "El bloque 0 fue expulsado por el bloque 4 (dirección 16), que usa la misma línea.",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el manejo de un fallo: la línea queda marcada como válida (primer hueco) y guarda la etiqueta de la dirección actual (variable del segundo hueco).",
      template: `if (valido[indice] && etiqueta[indice] == e) {
  aciertos++;
} else {
  valido[indice] = {{0}};
  etiqueta[indice] = {{1}};
}`,
      blanks: [
        { answer: "true", hint: "Ya tiene datos." },
        { answer: "e", hint: "La etiqueta calculada." },
      ],
      explanation: "En mapeo directo no hay que elegir víctima: la línea está determinada por el índice.",
    },
    {
      type: "matching",
      prompt: "Relaciona cada evento con su descripción.",
      pairs: [
        { left: "Fallo obligatorio", right: "Primer acceso a un bloque" },
        { left: "Fallo de conflicto", right: "Dos bloques pelean por la misma línea" },
        { left: "Fallo de capacidad", right: "Los datos activos no caben en la caché" },
        { left: "Acierto", right: "Línea válida con la etiqueta correcta" },
      ],
      explanation: "Las cachés asociativas por conjuntos reducen los fallos de conflicto.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Simulador de caché

Lee \`B\` (bytes por bloque), \`L\` (líneas, máximo 1024), \`n\` y luego \`n\` direcciones. La caché empieza vacía (todas las líneas inválidas). Imprime \`ACIERTO\` o \`FALLO\` por cada acceso y al final:

\`\`\`
Aciertos: h
Fallos: f
Tasa: xx.xx%
\`\`\`

(Tasa = 100 · aciertos / n, con 2 decimales.)

**Entrada**
\`\`\`
4 4 6
0 4 0 16 0 4
\`\`\`

**Salida**
\`\`\`
FALLO
FALLO
ACIERTO
FALLO
FALLO
ACIERTO
Aciertos: 2
Fallos: 4
Tasa: 33.33%
\`\`\``,
        starterCode: `#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
  long long b;
  int l, n;
  cin >> b >> l >> n;
  vector<bool> valido(l, false);
  vector<long long> etiqueta(l, 0);
  int aciertos = 0;
  for (int k = 0; k < n; k++) {
    long long d;
    cin >> d;
    // TODO: índice, etiqueta, acierto o fallo
  }
  // TODO: resumen
  return 0;
}`,
        solutionCode: `#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
  long long b;
  int l, n;
  cin >> b >> l >> n;
  vector<bool> valido(l, false);
  vector<long long> etiqueta(l, 0);
  int aciertos = 0;
  for (int k = 0; k < n; k++) {
    long long d;
    cin >> d;
    long long bloque = d / b;
    int indice = bloque % l;
    long long e = bloque / l;
    if (valido[indice] && etiqueta[indice] == e) {
      aciertos++;
      cout << "ACIERTO" << endl;
    } else {
      valido[indice] = true;
      etiqueta[indice] = e;
      cout << "FALLO" << endl;
    }
  }
  int fallos = n - aciertos;
  double tasa = 100.0 * aciertos / n;
  cout << "Aciertos: " << aciertos << endl;
  cout << "Fallos: " << fallos << endl;
  cout << "Tasa: " << fixed << setprecision(2) << tasa << "%" << endl;
  return 0;
}`,
        hints: [
          "¿Qué dos datos guarda cada línea para decidir si es acierto?",
          "Acierto si `valido[indice]` y `etiqueta[indice] == e`; si no, actualiza ambos.",
          "Multiplica por `100.0` antes de dividir para obtener un `double`.",
        ],
        difficulty: "medium",
        xpReward: 30,
        testCases: [
          {
            stdin: "4 4 6\n0 4 0 16 0 4\n",
            expectedStdout: "FALLO\nFALLO\nACIERTO\nFALLO\nFALLO\nACIERTO\nAciertos: 2\nFallos: 4\nTasa: 33.33%\n",
            visible: true,
            description: "Conflicto en la línea 0",
          },
          {
            stdin: "16 2 6\n0 4 8 12 16 0\n",
            expectedStdout: "FALLO\nACIERTO\nACIERTO\nACIERTO\nFALLO\nACIERTO\nAciertos: 4\nFallos: 2\nTasa: 66.67%\n",
            visible: false,
            description: "Localidad espacial",
          },
          {
            stdin: "4 1 3\n0 64 0\n",
            expectedStdout: "FALLO\nFALLO\nFALLO\nAciertos: 0\nFallos: 3\nTasa: 0.00%\n",
            visible: false,
            description: "Una sola línea",
          },
          {
            stdin: "8 8 4\n100 100 100 100\n",
            expectedStdout: "FALLO\nACIERTO\nACIERTO\nACIERTO\nAciertos: 3\nFallos: 1\nTasa: 75.00%\n",
            visible: false,
            description: "Localidad temporal",
          },
        ],
      },
    },
  ],
});
