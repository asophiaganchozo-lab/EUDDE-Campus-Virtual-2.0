
/* =====================================================
   EUDDE CAMPUS VIRTUAL
   MATERIA: PROGRAMACIÓN Y DESARROLLO DE SOFTWARE
   5 MÓDULOS - 10 ACTIVIDADES POR MÓDULO
   TIPOS: SELECCIÓN, V/F, COMPLETAR, RELACIONAR, ORDENAR
===================================================== */

const actividadesProgramacion = {
  materia: "Programación y Desarrollo de Software",

  modulos: [

    // ==========================================
    // MÓDULO 1: INTRODUCCIÓN A LA PROGRAMACIÓN
    // ==========================================
    {
      titulo: "Introducción a la programación",
      actividades: [

        {
          tipo: "seleccion",
          pregunta: "¿Qué es la programación?",
          opciones: [
            "Crear instrucciones para una computadora",
            "Reparar aparatos electrónicos",
            "Diseñar solamente imágenes",
            "Navegar por Internet"
          ],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué es un algoritmo?",
          opciones: [
            "Un dispositivo electrónico",
            "Una secuencia ordenada de pasos",
            "Un sistema operativo",
            "Una aplicación de música"
          ],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La programación permite crear aplicaciones y resolver problemas.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Un algoritmo debe tener pasos desordenados para funcionar.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "La programación utiliza __________ para indicar a la computadora qué hacer.",
          respuesta: "instrucciones"
        },
        {
          tipo: "completar",
          pregunta: "Una secuencia ordenada de pasos para resolver un problema se llama __________.",
          respuesta: "algoritmo"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto con su definición.",
          pares: [
            { concepto: "Programa", definicion: "Conjunto de instrucciones" },
            { concepto: "Algoritmo", definicion: "Pasos ordenados" },
            { concepto: "Programador", definicion: "Persona que desarrolla programas" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada elemento.",
          pares: [
            { concepto: "Computadora", definicion: "Ejecuta instrucciones" },
            { concepto: "Problema", definicion: "Situación que necesita solución" },
            { concepto: "Solución", definicion: "Resultado que resuelve el problema" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para resolver un problema mediante programación.",
          elementos: [
            "Identificar el problema",
            "Analizar la situación",
            "Diseñar el algoritmo",
            "Escribir el programa",
            "Probar el resultado"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso básico de creación de un programa.",
          elementos: [
            "Comprender qué se necesita",
            "Planificar los pasos",
            "Escribir las instrucciones",
            "Ejecutar el programa",
            "Revisar los resultados"
          ]
        }

      ]
    },

    // ==========================================
    // MÓDULO 2: ALGORITMOS Y LÓGICA
    // ==========================================
    {
      titulo: "Algoritmos y lógica",
      actividades: [

        {
          tipo: "seleccion",
          pregunta: "¿Cuál es una característica de un algoritmo?",
          opciones: [
            "Tiene pasos claros y ordenados",
            "No tiene un objetivo",
            "Sus pasos siempre son aleatorios",
            "No necesita terminar"
          ],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué se debe hacer antes de diseñar un algoritmo?",
          opciones: [
            "Ignorar el problema",
            "Comprender el problema",
            "Borrar los datos",
            "Cerrar el programa"
          ],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La lógica permite organizar ideas y encontrar soluciones.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Un algoritmo no necesita tener un objetivo.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "Los pasos de un algoritmo deben seguir un orden __________.",
          respuesta: "logico"
        },
        {
          tipo: "completar",
          pregunta: "El __________ permite representar gráficamente un algoritmo.",
          respuesta: "diagrama de flujo"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona los conceptos.",
          pares: [
            { concepto: "Inicio", definicion: "Comienzo del algoritmo" },
            { concepto: "Proceso", definicion: "Acción que se realiza" },
            { concepto: "Fin", definicion: "Terminación del algoritmo" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada símbolo de un diagrama de flujo.",
          pares: [
            { concepto: "Óvalo", definicion: "Inicio o fin" },
            { concepto: "Rectángulo", definicion: "Proceso" },
            { concepto: "Rombo", definicion: "Decisión" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para preparar un algoritmo de suma.",
          elementos: [
            "Iniciar",
            "Ingresar el primer número",
            "Ingresar el segundo número",
            "Sumar los números",
            "Mostrar el resultado"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena las etapas de solución de un problema.",
          elementos: [
            "Identificar el problema",
            "Analizar los datos",
            "Proponer una solución",
            "Representar los pasos",
            "Comprobar el resultado"
          ]
        }

      ]
    },

    // ==========================================
    // MÓDULO 3: LENGUAJES DE PROGRAMACIÓN
    // ==========================================
    {
      titulo: "Lenguajes de programación",
      actividades: [

        {
          tipo: "seleccion",
          pregunta: "¿Para qué sirven los lenguajes de programación?",
          opciones: [
            "Para comunicarnos con una computadora mediante instrucciones",
            "Para limpiar el teclado",
            "Para fabricar pantallas",
            "Para reemplazar Internet"
          ],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál de los siguientes es un lenguaje de programación?",
          opciones: [
            "Google Chrome",
            "Python",
            "Windows",
            "Microsoft Word"
          ],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Python es un lenguaje de programación.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Todos los lenguajes de programación tienen exactamente las mismas reglas.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "Python, Java y JavaScript son ejemplos de __________ de programación.",
          respuesta: "lenguajes"
        },
        {
          tipo: "completar",
          pregunta: "El __________ es un lenguaje conocido por su sintaxis sencilla.",
          respuesta: "python"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada lenguaje con una aplicación común.",
          pares: [
            { concepto: "Python", definicion: "Automatización y análisis de datos" },
            { concepto: "JavaScript", definicion: "Interactividad en páginas web" },
            { concepto: "Java", definicion: "Desarrollo de aplicaciones" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona los conceptos.",
          pares: [
            { concepto: "Sintaxis", definicion: "Reglas para escribir instrucciones" },
            { concepto: "Código", definicion: "Instrucciones escritas" },
            { concepto: "Compilador", definicion: "Traduce código a otro formato ejecutable" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso de creación de un programa.",
          elementos: [
            "Elegir el lenguaje",
            "Escribir el código",
            "Revisar la sintaxis",
            "Ejecutar el programa",
            "Comprobar el resultado"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena las etapas para aprender un lenguaje.",
          elementos: [
            "Conocer sus fundamentos",
            "Estudiar su sintaxis",
            "Practicar instrucciones",
            "Resolver ejercicios",
            "Crear un proyecto"
          ]
        }

      ]
    },

    // ==========================================
    // MÓDULO 4: VARIABLES Y TIPOS DE DATOS
    // ==========================================
    {
      titulo: "Variables y tipos de datos",
      actividades: [

        {
          tipo: "seleccion",
          pregunta: "¿Qué es una variable?",
          opciones: [
            "Un espacio para almacenar información",
            "Un tipo de computadora",
            "Una página web",
            "Un dispositivo de salida"
          ],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es un ejemplo de dato numérico?",
          opciones: [
            "Hola",
            "25",
            "Verdadero",
            "Casa"
          ],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Una variable puede almacenar un valor.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El dato booleano representa valores de verdadero o falso.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "Una variable permite almacenar __________.",
          respuesta: "datos"
        },
        {
          tipo: "completar",
          pregunta: "El tipo de dato que almacena palabras y textos se llama __________.",
          respuesta: "cadena"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada tipo de dato.",
          pares: [
            { concepto: "Entero", definicion: "Números sin decimales" },
            { concepto: "Decimal", definicion: "Números con parte decimal" },
            { concepto: "Booleano", definicion: "Verdadero o falso" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona los ejemplos.",
          pares: [
            { concepto: "15", definicion: "Número entero" },
            { concepto: "3.5", definicion: "Número decimal" },
            { concepto: "Hola", definicion: "Texto" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para utilizar una variable.",
          elementos: [
            "Elegir un nombre",
            "Declarar la variable",
            "Asignar un valor",
            "Utilizar la variable",
            "Mostrar el resultado"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso para registrar la edad de una persona.",
          elementos: [
            "Crear una variable llamada edad",
            "Solicitar la edad",
            "Guardar el valor",
            "Consultar el valor almacenado",
            "Mostrar la edad"
          ]
        }

      ]
    },

    // ==========================================
    // MÓDULO 5: OPERADORES Y EXPRESIONES
    // ==========================================
    {
      titulo: "Operadores y expresiones",
      actividades: [

        {
          tipo: "seleccion",
          pregunta: "¿Qué símbolo se utiliza para sumar?",
          opciones: ["-", "+", "*", "/"],
          correcta: 1
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es el resultado de 10 * 2?",
          opciones: ["12", "20", "8", "5"],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El operador / representa una división.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El operador de comparación permite comparar valores.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "El operador utilizado para restar es el signo __________.",
          respuesta: "-"
        },
        {
          tipo: "completar",
          pregunta: "El operador utilizado para multiplicar puede representarse con el símbolo __________.",
          respuesta: "*"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada operador con su operación.",
          pares: [
            { concepto: "+", definicion: "Suma" },
            { concepto: "-", definicion: "Resta" },
            { concepto: "*", definicion: "Multiplicación" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada expresión con su resultado.",
          pares: [
            { concepto: "5 + 3", definicion: "8" },
            { concepto: "10 - 4", definicion: "6" },
            { concepto: "3 * 4", definicion: "12" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para calcular una suma.",
          elementos: [
            "Solicitar el primer número",
            "Solicitar el segundo número",
            "Aplicar el operador de suma",
            "Guardar el resultado",
            "Mostrar la suma"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el procedimiento para calcular el promedio de tres notas.",
          elementos: [
            "Ingresar la primera nota",
            "Ingresar la segunda nota",
            "Ingresar la tercera nota",
            "Sumar las tres notas",
            "Dividir la suma para tres"
          ]
        }

      ]
    }
  ]
};

// Permite consultar las actividades desde otros archivos.
if (typeof window !== "undefined") {
  window.actividadesProgramacion = actividadesProgramacion;
}
