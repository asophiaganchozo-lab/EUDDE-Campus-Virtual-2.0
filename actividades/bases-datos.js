
const actividadesBasesDatos = {
  materia: "Bases de Datos",

  modulos: [
    {
      nombre: "Módulo 1: Introducción a las bases de datos",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es una base de datos?",
          opciones: [
            "Un conjunto organizado de información",
            "Un programa para dibujar",
            "Un dispositivo de almacenamiento",
            "Un sistema operativo"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Una base de datos permite almacenar y consultar información.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "Una base de datos organiza grandes cantidades de ________.",
          respuesta: "información"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es un ejemplo de uso de una base de datos?",
          opciones: [
            "Guardar los datos de los estudiantes de un colegio",
            "Cambiar el fondo de pantalla",
            "Encender una computadora",
            "Dibujar una figura"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto con su definición.",
          pares: [
            { concepto: "Base de datos", definicion: "Información organizada" },
            { concepto: "Registro", definicion: "Conjunto de datos de un elemento" },
            { concepto: "Campo", definicion: "Característica de un registro" },
            { concepto: "Consulta", definicion: "Solicitud para obtener información" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Las bases de datos solamente se utilizan en los colegios.",
          correcta: false
        },
        {
          tipo: "seleccion",
          pregunta: "¿En cuál de estos lugares se pueden utilizar bases de datos?",
          opciones: [
            "Hospitales, bancos y colegios",
            "Solamente en videojuegos",
            "Únicamente en calculadoras",
            "Solo en televisores"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "Los datos deben estar organizados para facilitar su ________.",
          respuesta: "consulta"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso básico para consultar información.",
          elementos: [
            "Abrir el sistema de base de datos",
            "Seleccionar la información que se necesita",
            "Realizar la consulta",
            "Observar los resultados"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Una base de datos puede ayudar a reducir la repetición innecesaria de información.",
          correcta: true
        }
      ]
    },

    {
      nombre: "Módulo 2: Tablas, campos y registros",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es una tabla en una base de datos?",
          opciones: [
            "Una estructura que organiza datos en filas y columnas",
            "Una imagen decorativa",
            "Un programa para navegar por internet",
            "Un tipo de cable"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Las columnas de una tabla representan campos.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "Las filas de una tabla contienen los ________.",
          respuesta: "registros"
        },
        {
          tipo: "seleccion",
          pregunta: "En una tabla de estudiantes, ¿cuál podría ser un campo?",
          opciones: [
            "Nombre",
            "Teclado",
            "Monitor",
            "Impresora"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona los elementos de una tabla.",
          pares: [
            { concepto: "Tabla", definicion: "Organiza la información" },
            { concepto: "Campo", definicion: "Representa una característica" },
            { concepto: "Registro", definicion: "Contiene los datos de una fila" },
            { concepto: "Columna", definicion: "Agrupa datos del mismo tipo" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Un registro puede contener el nombre, apellido y edad de una persona.",
          correcta: true
        },
        {
          tipo: "seleccion",
          pregunta: "Si una tabla guarda información de libros, ¿qué campo sería adecuado?",
          opciones: [
            "Título del libro",
            "Color del escritorio",
            "Marca del teclado",
            "Tamaño del monitor"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "Una tabla está formada por filas y ________.",
          respuesta: "columnas"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para organizar una tabla de estudiantes.",
          elementos: [
            "Crear una tabla",
            "Definir los campos",
            "Ingresar los registros",
            "Revisar la información guardada"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Todos los registros de una tabla deben representar necesariamente a la misma persona.",
          correcta: false
        }
      ]
    },

    {
      nombre: "Módulo 3: Claves primarias y relaciones",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Para qué sirve una clave primaria?",
          opciones: [
            "Para identificar de manera única cada registro",
            "Para cambiar el color de una tabla",
            "Para borrar todos los datos",
            "Para apagar el servidor"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Una clave primaria debe permitir identificar un registro sin confundirlo con otro.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "La clave ________ identifica de forma única cada registro.",
          respuesta: "primaria"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál podría ser una clave primaria en una tabla de estudiantes?",
          opciones: [
            "Código del estudiante",
            "Color favorito",
            "Ciudad preferida",
            "Nombre de una materia"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada tipo de clave con su función.",
          pares: [
            { concepto: "Clave primaria", definicion: "Identifica un registro de forma única" },
            { concepto: "Clave foránea", definicion: "Conecta una tabla con otra" },
            { concepto: "Relación", definicion: "Vincula información entre tablas" },
            { concepto: "Identificador", definicion: "Permite distinguir un elemento" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Una clave foránea puede relacionar registros de diferentes tablas.",
          correcta: true
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué permite una relación entre tablas?",
          opciones: [
            "Conectar información relacionada",
            "Eliminar la necesidad de guardar datos",
            "Cambiar el sistema operativo",
            "Crear imágenes automáticamente"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "La clave foránea permite establecer una ________ entre tablas.",
          respuesta: "relación"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para relacionar dos tablas.",
          elementos: [
            "Crear las tablas necesarias",
            "Definir la clave primaria",
            "Agregar la clave foránea correspondiente",
            "Establecer la relación entre las tablas"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La clave primaria puede ayudar a evitar que dos registros tengan el mismo identificador.",
          correcta: true
        }
      ]
    },

    {
      nombre: "Módulo 4: Sistemas gestores de bases de datos",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué significa SGBD?",
          opciones: [
            "Sistema Gestor de Bases de Datos",
            "Sistema General de Bibliotecas Digitales",
            "Servicio Global de Datos",
            "Sistema Gráfico de Diseño Básico"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Un SGBD permite crear, administrar y consultar bases de datos.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "MySQL es un sistema gestor de bases de ________.",
          respuesta: "datos"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál de estos programas es un gestor de bases de datos?",
          opciones: [
            "MySQL",
            "Paint",
            "Bloc de notas",
            "Calculadora"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada herramienta con su característica.",
          pares: [
            { concepto: "MySQL", definicion: "Sistema gestor de bases de datos" },
            { concepto: "PostgreSQL", definicion: "Gestor de bases de datos relacional" },
            { concepto: "SQLite", definicion: "Base de datos ligera y sencilla de integrar" },
            { concepto: "SGBD", definicion: "Software para administrar bases de datos" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Un SGBD puede ayudar a controlar el acceso a la información.",
          correcta: true
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es una función de un gestor de bases de datos?",
          opciones: [
            "Administrar y consultar información",
            "Fabricar componentes físicos",
            "Reparar automáticamente una pantalla",
            "Aumentar el tamaño del monitor"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "Un SGBD facilita la administración de la ________ almacenada.",
          respuesta: "información"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para trabajar con un gestor de bases de datos.",
          elementos: [
            "Abrir el gestor de bases de datos",
            "Crear o seleccionar una base de datos",
            "Crear las tablas necesarias",
            "Ingresar y consultar información"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Todos los gestores de bases de datos tienen exactamente las mismas características.",
          correcta: false
        }
      ]
    },

    {
      nombre: "Módulo 5: Introducción al lenguaje SQL",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es SQL?",
          opciones: [
            "Un lenguaje utilizado para trabajar con bases de datos",
            "Un sistema operativo",
            "Un programa de edición de imágenes",
            "Un lenguaje exclusivo para diseñar páginas web"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "SQL permite consultar y modificar información en bases de datos.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "El comando SELECT se utiliza para ________ información.",
          respuesta: "consultar"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué comando SQL permite agregar nuevos registros?",
          opciones: [
            "INSERT",
            "SELECT",
            "UPDATE",
            "DROP"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada comando SQL con su función.",
          pares: [
            { concepto: "SELECT", definicion: "Consultar datos" },
            { concepto: "INSERT", definicion: "Agregar registros" },
            { concepto: "UPDATE", definicion: "Modificar datos" },
            { concepto: "DELETE", definicion: "Eliminar registros" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El comando UPDATE permite modificar información existente.",
          correcta: true
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué comando se utiliza para eliminar registros?",
          opciones: [
            "DELETE",
            "SELECT",
            "INSERT",
            "CREATE"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "El comando INSERT permite ________ nuevos registros.",
          respuesta: "agregar"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos básicos para realizar una consulta SQL.",
          elementos: [
            "Abrir el gestor de bases de datos",
            "Seleccionar la base de datos",
            "Escribir la consulta SQL",
            "Ejecutar y revisar los resultados"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El comando SELECT se utiliza para consultar información.",
          correcta: true
        }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesBasesDatos = actividadesBasesDatos;
}
