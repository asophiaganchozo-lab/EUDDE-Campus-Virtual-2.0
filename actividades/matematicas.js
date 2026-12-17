
const actividadesMatematicas = {
  materia: "Matemáticas",

  modulos: [
    {
      nombre: "Fundamentos de álgebra",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es una expresión algebraica?", opciones: ["Una combinación de números, letras y operaciones", "Una figura geométrica", "Una lista de palabras", "Un instrumento de medición"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "En álgebra, las letras pueden representar valores desconocidos.", correcta: true },
        { tipo: "completar", pregunta: "En la expresión 5x, el número 5 es el ________.", respuesta: "coeficiente" },
        { tipo: "seleccion", pregunta: "¿Cuál es el valor de 3x + 2 si x = 4?", opciones: ["14", "10", "12", "18"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada término con su significado.", pares: [{ concepto: "Variable", definicion: "Letra que representa un valor" }, { concepto: "Coeficiente", definicion: "Número que multiplica a una variable" }, { concepto: "Constante", definicion: "Valor que no cambia" }] },
        { tipo: "verdadero_falso", pregunta: "Los términos 3x y 5x son términos semejantes.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál es el resultado de 4x + 3x?", opciones: ["7x", "12x", "7", "x"], correcta: 0 },
        { tipo: "completar", pregunta: "El resultado de 8a - 3a es ________.", respuesta: "5a" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para resolver 2x + 4 = 12.", elementos: ["Restar 4 a ambos lados", "Obtener 2x = 8", "Dividir ambos lados para 2", "Obtener x = 4"] },
        { tipo: "seleccion", pregunta: "¿Cuál es el valor de x en x + 7 = 15?", opciones: ["8", "7", "22", "15"], correcta: 0 }
      ]
    },

    {
      nombre: "Ecuaciones de segundo grado",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Cuál es la forma general de una ecuación de segundo grado?", opciones: ["ax² + bx + c = 0", "ax + b = 0", "x + y = 0", "a + b + c = 0"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Una ecuación de segundo grado tiene como mayor exponente el número 2.", correcta: true },
        { tipo: "completar", pregunta: "En la ecuación x² + 5x + 6 = 0, el coeficiente b es ________.", respuesta: "5" },
        { tipo: "seleccion", pregunta: "¿Cuáles son las soluciones de x² - 5x + 6 = 0?", opciones: ["2 y 3", "1 y 6", "5 y 6", "-2 y -3"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada elemento de la ecuación general.", pares: [{ concepto: "a", definicion: "Coeficiente del término cuadrático" }, { concepto: "b", definicion: "Coeficiente del término lineal" }, { concepto: "c", definicion: "Término independiente" }] },
        { tipo: "verdadero_falso", pregunta: "La ecuación x² - 9 = 0 tiene soluciones 3 y -3.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué operación se utiliza para calcular el discriminante?", opciones: ["b² - 4ac", "a + b + c", "2a + b", "a² + c²"], correcta: 0 },
        { tipo: "completar", pregunta: "Si el discriminante es positivo, la ecuación tiene dos soluciones reales ________.", respuesta: "distintas" },
        { tipo: "ordenar", pregunta: "Ordena los pasos generales para resolver una ecuación de segundo grado.", elementos: ["Identificar los coeficientes a, b y c", "Calcular el discriminante", "Aplicar la fórmula general", "Simplificar y obtener las soluciones"] },
        { tipo: "seleccion", pregunta: "¿Cuáles son las soluciones de x² - 4 = 0?", opciones: ["2 y -2", "4 y -4", "0 y 4", "2 y 4"], correcta: 0 }
      ]
    },

    {
      nombre: "Funciones y representación gráfica",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es una función matemática?", opciones: ["Una relación que asigna a cada entrada una única salida", "Una operación sin reglas", "Una figura geométrica", "Una lista de números sin relación"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Una función puede representarse mediante una tabla, una fórmula o una gráfica.", correcta: true },
        { tipo: "completar", pregunta: "En una función, el valor de entrada normalmente se representa con la letra ________.", respuesta: "x" },
        { tipo: "seleccion", pregunta: "Si f(x) = 2x + 1, ¿cuánto vale f(3)?", opciones: ["7", "5", "6", "8"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto.", pares: [{ concepto: "Dominio", definicion: "Conjunto de valores de entrada" }, { concepto: "Rango", definicion: "Conjunto de valores de salida" }, { concepto: "Gráfica", definicion: "Representación visual de una función" }] },
        { tipo: "verdadero_falso", pregunta: "En una función, una misma entrada puede tener dos salidas diferentes.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Cuál es la función lineal entre las siguientes opciones?", opciones: ["f(x) = 3x + 2", "f(x) = x²", "f(x) = 1/x", "f(x) = √x"], correcta: 0 },
        { tipo: "completar", pregunta: "La representación gráfica de una función se realiza en el plano ________.", respuesta: "cartesiano" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para evaluar f(x) = 3x + 2 cuando x = 4.", elementos: ["Identificar la función", "Reemplazar x por 4", "Calcular 3 × 4 + 2", "Obtener el resultado 14"] },
        { tipo: "seleccion", pregunta: "¿Qué representa el eje horizontal del plano cartesiano?", opciones: ["El eje X", "El eje Y", "El origen", "La diagonal"], correcta: 0 }
      ]
    },

    {
      nombre: "Geometría y teorema de Pitágoras",
      actividades: [
        { tipo: "seleccion", pregunta: "¿En qué tipo de triángulo se aplica el teorema de Pitágoras?", opciones: ["Triángulo rectángulo", "Triángulo equilátero", "Triángulo obtusángulo", "Cualquier cuadrilátero"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La hipotenusa es el lado más largo de un triángulo rectángulo.", correcta: true },
        { tipo: "completar", pregunta: "La fórmula del teorema de Pitágoras es a² + b² = ________.", respuesta: "c²" },
        { tipo: "seleccion", pregunta: "Si los catetos miden 3 y 4, ¿cuánto mide la hipotenusa?", opciones: ["5", "6", "7", "4"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada elemento geométrico.", pares: [{ concepto: "Catetos", definicion: "Lados que forman el ángulo recto" }, { concepto: "Hipotenusa", definicion: "Lado opuesto al ángulo recto" }, { concepto: "Ángulo recto", definicion: "Ángulo que mide 90 grados" }] },
        { tipo: "verdadero_falso", pregunta: "Un cuadrado tiene cuatro lados iguales.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál es el área de un rectángulo de 6 cm de largo y 3 cm de ancho?", opciones: ["18 cm²", "9 cm²", "12 cm²", "20 cm²"], correcta: 0 },
        { tipo: "completar", pregunta: "El perímetro de un cuadrado se obtiene multiplicando su lado por ________.", respuesta: "4" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para calcular la hipotenusa con catetos 6 y 8.", elementos: ["Escribir la fórmula a² + b² = c²", "Reemplazar por 6² + 8² = c²", "Calcular 36 + 64 = c²", "Obtener c = 10"] },
        { tipo: "seleccion", pregunta: "¿Cuánto mide la suma de los ángulos interiores de un triángulo?", opciones: ["180°", "90°", "270°", "360°"], correcta: 0 }
      ]
    },

    {
      nombre: "Estadística y probabilidad",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué estudia la estadística?", opciones: ["La recolección, organización y análisis de datos", "Solamente las figuras geométricas", "La composición de los materiales", "El funcionamiento de los motores"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La media aritmética se obtiene sumando los datos y dividiendo para la cantidad de valores.", correcta: true },
        { tipo: "completar", pregunta: "El valor que aparece con mayor frecuencia se llama ________.", respuesta: "moda" },
        { tipo: "seleccion", pregunta: "¿Cuál es la media de 4, 6 y 8?", opciones: ["6", "4", "8", "18"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada medida estadística.", pares: [{ concepto: "Media", definicion: "Promedio de los datos" }, { concepto: "Mediana", definicion: "Valor central de los datos ordenados" }, { concepto: "Moda", definicion: "Dato que más se repite" }] },
        { tipo: "verdadero_falso", pregunta: "La mediana se calcula ordenando los datos y encontrando el valor central.", correcta: true },
        { tipo: "seleccion", pregunta: "Si lanzas una moneda, ¿cuántos resultados posibles existen?", opciones: ["2", "1", "3", "4"], correcta: 0 },
        { tipo: "completar", pregunta: "La probabilidad de un evento se expresa como un valor entre 0 y ________.", respuesta: "1" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para calcular la media.", elementos: ["Identificar todos los datos", "Sumar los valores", "Contar la cantidad de datos", "Dividir la suma para la cantidad"] },
        { tipo: "seleccion", pregunta: "¿Cuál es la moda de los datos 2, 3, 3, 4, 5?", opciones: ["3", "2", "4", "5"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesMatematicas = actividadesMatematicas;
}
