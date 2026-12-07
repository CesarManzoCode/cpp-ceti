import { defineLesson } from "../../../../../authoring";

export const leccion05 = defineLesson({
  slug: "integrador-red-transporte",
  title: "Integrador: red de transporte",
  description:
    "Combina listas de adyacencia, un montículo propio y una pila propia en un planificador de rutas que responde varias consultas.",
  estimatedMinutes: 20,
  xpReward: 50,
  steps: [
    {
      type: "theory",
      markdown: `# Todas las piezas juntas

Para una red grande, buscar el más cercano con un ciclo (O(V²)) es lento. Con un **min-heap** de pares \`(distancia, vértice)\`:

1. Inserta \`(0, origen)\`.
2. Saca el par con menor distancia \`(d, u)\`. Si \`d > dist[u]\`, es un par **viejo** (ya se encontró algo mejor): descártalo.
3. Si no, relaja las aristas de \`u\`; cada mejora **inserta un par nuevo** en lugar de modificar el viejo.

A esto se le llama **eliminación perezosa**: es más fácil que buscar y actualizar un elemento dentro del heap. Costo: **O((V + E) log V)**.

La ruta se reconstruye con \`previo\`, que la entrega al revés: **apilar** desde el destino y **desapilar** la deja en orden. Cada estructura que implementaste en el curso tiene aquí un papel:

| Pieza | Estructura |
| --- | --- |
| Red | listas de adyacencia |
| Próxima estación a fijar | montículo mínimo |
| Ruta al derecho | pila |`,
    },
    {
      type: "code_example",
      code: `using System;

class MonticuloMin
{
    private int[] prioridades = new int[16];
    private int[] vertices = new int[16];
    private int cantidad = 0;

    public bool EstaVacio() { return cantidad == 0; }

    private void Intercambiar(int a, int b)
    {
        int t = prioridades[a]; prioridades[a] = prioridades[b]; prioridades[b] = t;
        t = vertices[a]; vertices[a] = vertices[b]; vertices[b] = t;
    }

    public void Insertar(int prioridad, int vertice)
    {
        int i = cantidad;
        cantidad++;
        prioridades[i] = prioridad;
        vertices[i] = vertice;
        while (i > 0 && prioridades[(i - 1) / 2] > prioridades[i])
        {
            Intercambiar(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    public int ExtraerMin(out int prioridad)
    {
        prioridad = prioridades[0];
        int vertice = vertices[0];
        cantidad--;
        Intercambiar(0, cantidad);
        int j = 0;
        while (true)
        {
            int menor = j;
            int izq = 2 * j + 1, der = 2 * j + 2;
            if (izq < cantidad && prioridades[izq] < prioridades[menor]) menor = izq;
            if (der < cantidad && prioridades[der] < prioridades[menor]) menor = der;
            if (menor == j) break;
            Intercambiar(j, menor);
            j = menor;
        }
        return vertice;
    }
}

class Program
{
    static void Main()
    {
        int v = 3;
        int[,] peso = new int[v, v];
        peso[0, 1] = 4; peso[1, 0] = 4;
        peso[0, 2] = 1; peso[2, 0] = 1;
        peso[2, 1] = 2; peso[1, 2] = 2;
        int[] dist = { 0, -1, -1 };

        MonticuloMin heap = new MonticuloMin();
        heap.Insertar(0, 0);
        while (!heap.EstaVacio())
        {
            int d;
            int u = heap.ExtraerMin(out d);
            if (d > dist[u])
            {
                Console.WriteLine("Descarto " + u + " con " + d);
                continue;
            }
            Console.WriteLine("Saco " + u + " con " + d);
            for (int w = 0; w < v; w++)
            {
                if (peso[u, w] > 0 && (dist[w] == -1 || d + peso[u, w] < dist[w]))
                {
                    dist[w] = d + peso[u, w];
                    heap.Insertar(dist[w], w);
                }
            }
        }
    }
}`,
      explanation:
        "Es el grafo de la lección de Dijkstra. El vértice 1 entra dos veces al heap: con 4 (desde 0) y con 3 (desde 2). Sale primero el 3; cuando aparece el par viejo con 4, ya no sirve y se descarta.",
      runnable: true,
      expectedOutput: `Saco 0 con 0
Saco 2 con 1
Saco 1 con 3
Descarto 1 con 4`,
    },
    {
      type: "quiz",
      question:
        "Una red tiene 100,000 estaciones y 300,000 tramos. ¿Qué versión de Dijkstra conviene?",
      options: [
        "La de O(V²), porque es más simple",
        "La del montículo, O((V + E) log V): unos cuantos millones de pasos contra 10,000 millones",
        "BFS, porque es O(V + E)",
        "Da igual: ambas tardan lo mismo",
      ],
      correctIndex: 1,
      feedbackPerOption: [
        "V² = 10,000 millones de pasos: demasiado.",
        "",
        "BFS ignora los pesos: no da el menor tiempo.",
        "En un grafo disperso la diferencia es enorme.",
      ],
      explanation:
        "Con E del orden de V, el heap reduce el trabajo de cuadrático a casi lineal (por log V).",
    },
    {
      type: "fill_blank",
      prompt:
        "Completa el ciclo de Dijkstra con montículo: el hueco 0 detecta un par viejo y el hueco 1 registra una mejora en el heap.",
      template: `int d;
int u = heap.ExtraerMin(out d);
if ({{0}}) continue;
foreach (Arista x in ady[u])
{
    int nueva = d + x.peso;
    if (dist[x.destino] == -1 || nueva < dist[x.destino])
    {
        dist[x.destino] = nueva;
        previo[x.destino] = u;
        {{1}};
    }
}`,
      blanks: [
        { answer: "d > dist[u]", pattern: "d\\s*>\\s*dist\\[u\\]|dist\\[u\\]\\s*<\\s*d" },
        { answer: "heap.Insertar(nueva, x.destino)" },
      ],
    },
    {
      type: "code_completion",
      prompt: "Ordena las líneas de `Ruta`, que usa la pila para dejar la ruta en orden de viaje.",
      lines: [
        "int actual = destino;",
        "while (actual != -1) { pila.Apilar(actual); actual = previo[actual]; }",
        "string ruta = nombres[pila.Desapilar()];",
        "while (!pila.EstaVacia()) ruta += \" -> \" + nombres[pila.Desapilar()];",
        "return ruta;",
      ],
      explanation:
        "El destino entra primero y el origen al final; al desapilar sale primero el origen.",
    },
    {
      type: "code_challenge",
      exercise: {
        prompt: `## Planificador de la red de transporte

Arma el planificador con **tus propias estructuras**:

- \`class Arista\` (ya está).
- \`class MonticuloMin\`: campos \`int[] prioridades\`, \`int[] vertices\`, \`int cantidad\`; constructor con capacidad; \`void Insertar(int prioridad, int vertice)\`, \`int ExtraerMin(out int prioridad)\` (regresa el vértice) y \`bool EstaVacio()\`.
- \`class Pila\`: campos \`int[] datos\`, \`int tope\`; constructor con capacidad; \`void Apilar(int)\`, \`int Desapilar()\` y \`bool EstaVacia()\`.
- \`class RedTransporte\`: campos \`string[] nombres\` y \`List<Arista>[] ady\`; \`int Indice(string)\`, \`void Conectar(string a, string b, int minutos)\` (ambos sentidos), \`int[] Dijkstra(int origen, int[] previo)\` **con tu montículo** y eliminación perezosa (-1 = no alcanzable; relaja con \`<\` estricto), y \`string Ruta(int[] previo, int destino)\` **con tu pila**.

Prohibido \`PriorityQueue\`, \`SortedSet\`, \`SortedDictionary\`, \`Stack<T>\`, \`Queue<T>\`, \`Dictionary\` y LINQ. \`List<Arista>\` sólo para las listas de adyacencia. El \`Main\` ya está hecho.

**Entrada:** línea 1 \`V\`; línea 2 los nombres; línea 3 \`E\`; luego \`E\` líneas \`A B minutos\`; luego \`Q\`; y \`Q\` líneas \`origen destino\`.

**Salida:** por cada consulta, \`Tiempo: <minutos>\` y \`Ruta: A -> ... -> B\` en dos líneas, o \`Sin ruta\` en una.`,
        starterCode: `using System;
using System.Collections.Generic;

class Arista
{
    public int destino;
    public int peso;

    public Arista(int destino, int peso)
    {
        this.destino = destino;
        this.peso = peso;
    }
}

class MonticuloMin
{
    private int[] prioridades;
    private int[] vertices;
    private int cantidad = 0;

    public MonticuloMin(int capacidad)
    {
        prioridades = new int[capacidad];
        vertices = new int[capacidad];
    }

    public bool EstaVacio()
    {
        return cantidad == 0;
    }

    public void Insertar(int prioridad, int vertice)
    {
        // TODO: agrega al final y sube
    }

    public int ExtraerMin(out int prioridad)
    {
        // TODO: saca la raíz y baja
        prioridad = 0;
        return 0;
    }
}

class Pila
{
    private int[] datos;
    private int tope = 0;

    public Pila(int capacidad)
    {
        datos = new int[capacidad];
    }

    public void Apilar(int x)
    {
        // TODO
    }

    public int Desapilar()
    {
        // TODO
        return 0;
    }

    public bool EstaVacia()
    {
        return tope == 0;
    }
}

class RedTransporte
{
    private string[] nombres;
    private List<Arista>[] ady;
    private int tramos = 0;

    public RedTransporte(string[] nombres)
    {
        this.nombres = nombres;
        ady = new List<Arista>[nombres.Length];
        for (int i = 0; i < nombres.Length; i++) ady[i] = new List<Arista>();
    }

    public int Indice(string nombre)
    {
        // TODO
        return -1;
    }

    public void Conectar(string a, string b, int minutos)
    {
        // TODO
        tramos++;
    }

    public int[] Dijkstra(int origen, int[] previo)
    {
        int[] dist = new int[nombres.Length];
        // TODO: usa new MonticuloMin(2 * tramos + 1)
        return dist;
    }

    public string Ruta(int[] previo, int destino)
    {
        // TODO: usa una Pila
        return "";
    }
}

class Program
{
    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        RedTransporte red = new RedTransporte(nombres);
        int e = int.Parse(Console.ReadLine());
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            red.Conectar(p[0], p[1], int.Parse(p[2]));
        }
        int q = int.Parse(Console.ReadLine());
        for (int i = 0; i < q; i++)
        {
            string[] c = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int origen = red.Indice(c[0]);
            int destino = red.Indice(c[1]);
            int[] previo = new int[v];
            int[] dist = red.Dijkstra(origen, previo);
            if (dist[destino] == -1)
            {
                Console.WriteLine("Sin ruta");
            }
            else
            {
                Console.WriteLine("Tiempo: " + dist[destino]);
                Console.WriteLine("Ruta: " + red.Ruta(previo, destino));
            }
        }
    }
}`,
        solutionCode: `using System;
using System.Collections.Generic;

class Arista
{
    public int destino;
    public int peso;

    public Arista(int destino, int peso)
    {
        this.destino = destino;
        this.peso = peso;
    }
}

class MonticuloMin
{
    private int[] prioridades;
    private int[] vertices;
    private int cantidad = 0;

    public MonticuloMin(int capacidad)
    {
        prioridades = new int[capacidad];
        vertices = new int[capacidad];
    }

    public bool EstaVacio()
    {
        return cantidad == 0;
    }

    private void Intercambiar(int a, int b)
    {
        int t = prioridades[a];
        prioridades[a] = prioridades[b];
        prioridades[b] = t;
        t = vertices[a];
        vertices[a] = vertices[b];
        vertices[b] = t;
    }

    public void Insertar(int prioridad, int vertice)
    {
        int i = cantidad;
        cantidad++;
        prioridades[i] = prioridad;
        vertices[i] = vertice;
        while (i > 0 && prioridades[(i - 1) / 2] > prioridades[i])
        {
            Intercambiar(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    public int ExtraerMin(out int prioridad)
    {
        prioridad = prioridades[0];
        int vertice = vertices[0];
        cantidad--;
        Intercambiar(0, cantidad);
        int j = 0;
        while (true)
        {
            int menor = j;
            int izq = 2 * j + 1;
            int der = 2 * j + 2;
            if (izq < cantidad && prioridades[izq] < prioridades[menor]) menor = izq;
            if (der < cantidad && prioridades[der] < prioridades[menor]) menor = der;
            if (menor == j) break;
            Intercambiar(j, menor);
            j = menor;
        }
        return vertice;
    }
}

class Pila
{
    private int[] datos;
    private int tope = 0;

    public Pila(int capacidad)
    {
        datos = new int[capacidad];
    }

    public void Apilar(int x)
    {
        datos[tope] = x;
        tope++;
    }

    public int Desapilar()
    {
        tope--;
        return datos[tope];
    }

    public bool EstaVacia()
    {
        return tope == 0;
    }
}

class RedTransporte
{
    private string[] nombres;
    private List<Arista>[] ady;
    private int tramos = 0;

    public RedTransporte(string[] nombres)
    {
        this.nombres = nombres;
        ady = new List<Arista>[nombres.Length];
        for (int i = 0; i < nombres.Length; i++) ady[i] = new List<Arista>();
    }

    public int Indice(string nombre)
    {
        for (int i = 0; i < nombres.Length; i++)
        {
            if (nombres[i] == nombre)
            {
                return i;
            }
        }
        return -1;
    }

    public void Conectar(string a, string b, int minutos)
    {
        int i = Indice(a);
        int j = Indice(b);
        ady[i].Add(new Arista(j, minutos));
        ady[j].Add(new Arista(i, minutos));
        tramos++;
    }

    public int[] Dijkstra(int origen, int[] previo)
    {
        int n = nombres.Length;
        int[] dist = new int[n];
        for (int i = 0; i < n; i++)
        {
            dist[i] = -1;
            previo[i] = -1;
        }
        dist[origen] = 0;

        MonticuloMin heap = new MonticuloMin(2 * tramos + 1);
        heap.Insertar(0, origen);
        while (!heap.EstaVacio())
        {
            int d;
            int u = heap.ExtraerMin(out d);
            if (d > dist[u]) continue;
            foreach (Arista x in ady[u])
            {
                int nueva = d + x.peso;
                if (dist[x.destino] == -1 || nueva < dist[x.destino])
                {
                    dist[x.destino] = nueva;
                    previo[x.destino] = u;
                    heap.Insertar(nueva, x.destino);
                }
            }
        }
        return dist;
    }

    public string Ruta(int[] previo, int destino)
    {
        Pila pila = new Pila(nombres.Length);
        int actual = destino;
        while (actual != -1)
        {
            pila.Apilar(actual);
            actual = previo[actual];
        }
        string ruta = nombres[pila.Desapilar()];
        while (!pila.EstaVacia())
        {
            ruta += " -> " + nombres[pila.Desapilar()];
        }
        return ruta;
    }
}

class Program
{
    static void Main()
    {
        int v = int.Parse(Console.ReadLine());
        string[] nombres = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
        RedTransporte red = new RedTransporte(nombres);
        int e = int.Parse(Console.ReadLine());
        for (int i = 0; i < e; i++)
        {
            string[] p = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            red.Conectar(p[0], p[1], int.Parse(p[2]));
        }
        int q = int.Parse(Console.ReadLine());
        for (int i = 0; i < q; i++)
        {
            string[] c = Console.ReadLine().Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
            int origen = red.Indice(c[0]);
            int destino = red.Indice(c[1]);
            int[] previo = new int[v];
            int[] dist = red.Dijkstra(origen, previo);
            if (dist[destino] == -1)
            {
                Console.WriteLine("Sin ruta");
            }
            else
            {
                Console.WriteLine("Tiempo: " + dist[destino]);
                Console.WriteLine("Ruta: " + red.Ruta(previo, destino));
            }
        }
    }
}`,
        hints: [
          "¿Qué haces con un par del heap cuya distancia ya es peor que la que tienes guardada?",
          "Cada mejora inserta un par nuevo; por eso el heap necesita capacidad para 2 · tramos + 1 pares (una inserción por mejora más la del origen).",
          "En `Ruta`, apila desde el destino siguiendo `previo` hasta -1; al desapilar salen en orden de viaje.",
          "Al intercambiar en el heap mueve juntos la prioridad y el vértice: son dos arreglos paralelos.",
        ],
        difficulty: "hard",
        xpReward: 35,
        structure: {
          classes: [
            {
              name: "MonticuloMin",
              fields: [
                { name: "prioridades", type: "int[]" },
                { name: "vertices", type: "int[]" },
                { name: "cantidad", type: "int" },
              ],
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Insertar", paramCount: 2 },
                { name: "ExtraerMin", returnType: "int", paramCount: 1 },
                { name: "EstaVacio", returnType: "bool", paramCount: 0 },
              ],
            },
            {
              name: "Pila",
              fields: [
                { name: "datos", type: "int[]" },
                { name: "tope", type: "int" },
              ],
              constructors: [{ paramCount: 1 }],
              methods: [
                { name: "Apilar", paramCount: 1 },
                { name: "Desapilar", returnType: "int", paramCount: 0 },
                { name: "EstaVacia", returnType: "bool", paramCount: 0 },
              ],
            },
            {
              name: "RedTransporte",
              fields: [
                { name: "nombres", type: "string[]" },
                { name: "ady", type: "List<Arista>[]" },
              ],
              methods: [
                { name: "Indice", returnType: "int", paramCount: 1 },
                { name: "Conectar", paramCount: 3 },
                { name: "Dijkstra", returnType: "int[]", paramCount: 2 },
                { name: "Ruta", returnType: "string", paramCount: 2 },
              ],
            },
          ],
        },
        testCases: [
          {
            visible: true,
            stdin:
              "5\nCentro Juarez Mezquitan Oblatos Tetlan\n6\nCentro Juarez 4\nCentro Mezquitan 2\nMezquitan Juarez 1\nJuarez Oblatos 5\nMezquitan Oblatos 8\nOblatos Tetlan 3\n2\nCentro Tetlan\nOblatos Mezquitan\n",
            expectedStdout:
              "Tiempo: 11\nRuta: Centro -> Mezquitan -> Juarez -> Oblatos -> Tetlan\nTiempo: 6\nRuta: Oblatos -> Juarez -> Mezquitan\n",
          },
          {
            visible: false,
            stdin:
              "4\nZapopan Minerva Chapultepec Expo\n4\nZapopan Minerva 6\nMinerva Chapultepec 2\nChapultepec Expo 2\nZapopan Expo 15\n2\nZapopan Expo\nMinerva Minerva\n",
            expectedStdout:
              "Tiempo: 10\nRuta: Zapopan -> Minerva -> Chapultepec -> Expo\nTiempo: 0\nRuta: Minerva\n",
            description: "Tramo directo más lento y origen igual al destino",
          },
          {
            visible: false,
            stdin: "4\nA B C D\n2\nA B 3\nC D 4\n2\nA D\nD C\n",
            expectedStdout: "Sin ruta\nTiempo: 4\nRuta: D -> C\n",
            description: "Red con dos partes desconectadas",
          },
        ],
      },
    },
  ],
});
