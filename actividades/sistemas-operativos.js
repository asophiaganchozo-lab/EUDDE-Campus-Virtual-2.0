
const actividadesSistemasOperativos = {
  materia: "Sistemas Operativos",

  modulos: [
    {
      nombre: "Módulo 1: Introducción a los sistemas operativos",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es un sistema operativo?",
          opciones: [
            "El software que administra los recursos de una computadora",
            "Un dispositivo para imprimir",
            "Un cable de conexión",
            "Un programa para dibujar"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El sistema operativo permite la comunicación entre el usuario y la computadora.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "El sistema operativo administra los recursos del ________.",
          respuesta: "computador"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál de estos es un sistema operativo?",
          opciones: [
            "Windows",
            "Google Chrome",
            "Microsoft Word",
            "Adobe Photoshop"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto con su función.",
          pares: [
            { concepto: "Sistema operativo", definicion: "Administra los recursos del equipo" },
            { concepto: "Usuario", definicion: "Persona que utiliza el computador" },
            { concepto: "Hardware", definicion: "Componentes físicos del equipo" },
            { concepto: "Software", definicion: "Programas y aplicaciones" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Una computadora puede utilizar un sistema operativo para ejecutar programas.",
          correcta: true
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es una función principal del sistema operativo?",
          opciones: [
            "Administrar archivos y programas",
            "Fabricar componentes electrónicos",
            "Limpiar físicamente el monitor",
            "Aumentar el tamaño del teclado"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "Windows, Linux y macOS son ejemplos de sistemas ________.",
          respuesta: "operativos"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso básico de inicio de una computadora.",
          elementos: [
            "Encender el equipo",
            "Iniciar el sistema operativo",
            "Cargar los servicios necesarios",
            "Mostrar el entorno de trabajo"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El sistema operativo solamente sirve para cambiar el fondo de pantalla.",
          correcta: false
        }
      ]
    },

    {
      nombre: "Módulo 2: Tipos de sistemas operativos",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es un sistema operativo de código abierto?",
          opciones: [
            "Linux",
            "Microsoft Word",
            "PowerPoint",
            "Google Chrome"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Android es un sistema operativo utilizado principalmente en dispositivos móviles.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "Windows es un sistema operativo desarrollado por ________.",
          respuesta: "Microsoft"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué sistema operativo utilizan las computadoras Mac?",
          opciones: [
            "macOS",
            "Android",
            "Windows Phone",
            "MS-DOS"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada sistema operativo con su característica.",
          pares: [
            { concepto: "Windows", definicion: "Sistema operativo de Microsoft" },
            { concepto: "Linux", definicion: "Sistema de código abierto" },
            { concepto: "macOS", definicion: "Sistema de las computadoras Mac" },
            { concepto: "Android", definicion: "Sistema operativo móvil de Google" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Todos los sistemas operativos funcionan exclusivamente en computadoras de escritorio.",
          correcta: false
        },
        {
          tipo: "seleccion",
          pregunta: "¿Cuál es un ejemplo de sistema operativo móvil?",
          opciones: [
            "Android",
            "Windows 11",
            "Ubuntu Desktop",
            "macOS"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "Linux se caracteriza por ser un sistema de código ________.",
          respuesta: "abierto"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para identificar el sistema operativo de un equipo.",
          elementos: [
            "Encender el dispositivo",
            "Abrir la configuración",
            "Buscar la sección de información del sistema",
            "Identificar el nombre y la versión"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Existen sistemas operativos diseñados para servidores y dispositivos móviles.",
          correcta: true
        }
      ]
    },

    {
      nombre: "Módulo 3: Administración de archivos y carpetas",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es un archivo?",
          opciones: [
            "Un conjunto de información guardada con un nombre",
            "Una pieza física del computador",
            "Un tipo de monitor",
            "Un cable de red"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Las carpetas permiten organizar archivos en una computadora.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "Las carpetas sirven para organizar los ________.",
          respuesta: "archivos"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué extensión suele identificar un documento PDF?",
          opciones: [
            ".pdf",
            ".mp3",
            ".jpg",
            ".exe"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada elemento con su descripción.",
          pares: [
            { concepto: "Archivo", definicion: "Contiene información guardada" },
            { concepto: "Carpeta", definicion: "Agrupa archivos y otras carpetas" },
            { concepto: "Extensión", definicion: "Indica el formato de un archivo" },
            { concepto: "Papelera", definicion: "Almacena temporalmente elementos eliminados" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Cambiar el nombre de un archivo significa necesariamente eliminar su contenido.",
          correcta: false
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué acción permite crear una copia de un archivo?",
          opciones: [
            "Copiar y pegar",
            "Apagar el equipo",
            "Cerrar la sesión",
            "Cambiar el brillo"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "La extensión .jpg se utiliza normalmente para archivos de ________.",
          respuesta: "imagen"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para crear una carpeta.",
          elementos: [
            "Abrir el explorador de archivos",
            "Seleccionar la ubicación",
            "Elegir la opción nueva carpeta",
            "Escribir el nombre y confirmar"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Organizar los archivos facilita encontrar la información.",
          correcta: true
        }
      ]
    },

    {
      nombre: "Módulo 4: Procesos y administración de memoria",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es un proceso en un sistema operativo?",
          opciones: [
            "Un programa que se encuentra en ejecución",
            "Un archivo de imagen",
            "Un dispositivo externo",
            "Una carpeta vacía"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "El sistema operativo administra los procesos que se ejecutan en el equipo.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "La memoria RAM almacena temporalmente datos y ________ en uso.",
          respuesta: "programas"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué ocurre con la información almacenada en la memoria RAM cuando se apaga el equipo?",
          opciones: [
            "Se pierde al dejar de recibir energía",
            "Se guarda permanentemente",
            "Se convierte en un archivo PDF",
            "Se envía automáticamente a internet"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto con su función.",
          pares: [
            { concepto: "Proceso", definicion: "Programa en ejecución" },
            { concepto: "Memoria RAM", definicion: "Almacenamiento temporal" },
            { concepto: "CPU", definicion: "Ejecuta instrucciones y procesa datos" },
            { concepto: "Planificador", definicion: "Organiza la ejecución de procesos" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La memoria RAM conserva todos sus datos permanentemente aunque se apague el computador.",
          correcta: false
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué componente ejecuta las instrucciones de los programas?",
          opciones: [
            "CPU",
            "Monitor",
            "Teclado",
            "Impresora"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "El sistema operativo distribuye el uso de la memoria entre los ________.",
          respuesta: "procesos"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso general de ejecución de un programa.",
          elementos: [
            "El usuario inicia un programa",
            "El sistema operativo carga el programa",
            "La CPU ejecuta sus instrucciones",
            "El programa muestra sus resultados"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La administración de memoria ayuda a que varios programas puedan funcionar.",
          correcta: true
        }
      ]
    },

    {
      nombre: "Módulo 5: Instalación y actualización de sistemas operativos",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué significa instalar un sistema operativo?",
          opciones: [
            "Preparar el equipo para utilizar ese sistema",
            "Cambiar el teclado",
            "Limpiar la pantalla",
            "Crear una cuenta de correo"
          ],
          correcta: 0
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Las actualizaciones pueden corregir errores y mejorar la seguridad.",
          correcta: true
        },
        {
          tipo: "completar",
          pregunta: "Antes de realizar una instalación importante es recomendable hacer una ________ de seguridad.",
          respuesta: "copia"
        },
        {
          tipo: "seleccion",
          pregunta: "¿Por qué es importante mantener actualizado el sistema operativo?",
          opciones: [
            "Para mejorar la seguridad y corregir problemas",
            "Para eliminar todos los documentos",
            "Para reducir el tamaño del monitor",
            "Para desactivar el teclado"
          ],
          correcta: 0
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto con su significado.",
          pares: [
            { concepto: "Instalación", definicion: "Proceso de preparar el sistema para utilizarlo" },
            { concepto: "Actualización", definicion: "Incorporación de mejoras y correcciones" },
            { concepto: "Respaldo", definicion: "Copia de seguridad de la información" },
            { concepto: "Compatibilidad", definicion: "Capacidad de funcionar con el hardware y software" }
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Es recomendable descargar actualizaciones desde fuentes oficiales.",
          correcta: true
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué se debe comprobar antes de instalar un sistema operativo?",
          opciones: [
            "Los requisitos del equipo y la compatibilidad",
            "El color de la mesa",
            "La marca del escritorio",
            "El tamaño del mousepad"
          ],
          correcta: 0
        },
        {
          tipo: "completar",
          pregunta: "Una copia de seguridad ayuda a proteger los ________ importantes.",
          respuesta: "datos"
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena las etapas generales de una actualización del sistema.",
          elementos: [
            "Comprobar que existe una actualización disponible",
            "Revisar los requisitos y realizar un respaldo",
            "Iniciar la actualización desde la herramienta oficial",
            "Reiniciar si es necesario y comprobar el funcionamiento"
          ]
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Se deben ignorar siempre las actualizaciones de seguridad.",
          correcta: false
        }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesSistemasOperativos = actividadesSistemasOperativos;
}
