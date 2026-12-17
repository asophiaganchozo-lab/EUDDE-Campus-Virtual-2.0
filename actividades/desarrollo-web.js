
/* =====================================================
   EUDDE CAMPUS VIRTUAL
   MATERIA: DISEÑO Y DESARROLLO WEB
   5 MÓDULOS - 10 ACTIVIDADES POR MÓDULO
===================================================== */

const actividadesDesarrolloWeb = {
  materia: "Diseño y Desarrollo Web",

  modulos: [

    {
      titulo: "Introducción al desarrollo web",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué es el desarrollo web?",
          opciones: ["Crear y mantener sitios web", "Reparar impresoras", "Instalar videojuegos", "Editar únicamente fotografías"],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué programa permite visualizar páginas web?",
          opciones: ["Calculadora", "Navegador web", "Bloc de notas", "Paint"],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Los sitios web pueden contener textos, imágenes y videos.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Internet y un navegador web son exactamente lo mismo.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "Un programa utilizado para visitar páginas web se llama __________.",
          respuesta: "navegador"
        },
        {
          tipo: "completar",
          pregunta: "Una página web puede consultarse mediante una dirección llamada __________.",
          respuesta: "url"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona los conceptos.",
          pares: [
            { concepto: "Navegador", definicion: "Permite visualizar páginas web" },
            { concepto: "Servidor", definicion: "Almacena y entrega recursos web" },
            { concepto: "Sitio web", definicion: "Conjunto de páginas relacionadas" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada herramienta con su función.",
          pares: [
            { concepto: "Google Chrome", definicion: "Navegador web" },
            { concepto: "HTML", definicion: "Estructura del contenido web" },
            { concepto: "Internet", definicion: "Red mundial de dispositivos conectados" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso para visitar una página web.",
          elementos: [
            "Abrir el navegador",
            "Escribir la dirección web",
            "Presionar Enter",
            "Conectarse al servidor",
            "Visualizar la página"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena las etapas básicas para crear un sitio web.",
          elementos: [
            "Planificar el sitio",
            "Organizar el contenido",
            "Crear la estructura",
            "Diseñar la apariencia",
            "Probar el sitio"
          ]
        }
      ]
    },

    {
      titulo: "Fundamentos de HTML",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué significa HTML?",
          opciones: [
            "HyperText Markup Language",
            "High Technology Machine Language",
            "Home Tool Management Language",
            "Hyper Transfer Machine Link"
          ],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué etiqueta se utiliza para crear un título principal?",
          opciones: ["<p>", "<h1>", "<img>", "<br>"],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "HTML permite organizar el contenido de una página web.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La etiqueta <p> se utiliza para insertar imágenes.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "La etiqueta utilizada para crear un párrafo es __________.",
          respuesta: "<p>"
        },
        {
          tipo: "completar",
          pregunta: "La etiqueta utilizada para insertar una imagen es __________.",
          respuesta: "<img>"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona las etiquetas HTML con su función.",
          pares: [
            { concepto: "<h1>", definicion: "Título principal" },
            { concepto: "<p>", definicion: "Párrafo" },
            { concepto: "<a>", definicion: "Enlace" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada etiqueta con su uso.",
          pares: [
            { concepto: "<ul>", definicion: "Lista desordenada" },
            { concepto: "<li>", definicion: "Elemento de una lista" },
            { concepto: "<img>", definicion: "Imagen" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena la estructura básica de un documento HTML.",
          elementos: [
            "<!DOCTYPE html>",
            "<html>",
            "<head>",
            "<body>",
            "</html>"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para agregar una imagen.",
          elementos: [
            "Abrir el documento HTML",
            "Ubicar el lugar de la imagen",
            "Escribir la etiqueta img",
            "Agregar el atributo src",
            "Guardar los cambios"
          ]
        }
      ]
    },

    {
      titulo: "Fundamentos de CSS",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Para qué sirve CSS?",
          opciones: ["Diseñar la apariencia de una página web", "Almacenar bases de datos", "Crear sistemas operativos", "Reparar computadoras"],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué propiedad cambia el color del texto?",
          opciones: ["margin", "color", "padding", "width"],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "CSS permite modificar colores y tamaños de los elementos.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "CSS reemplaza completamente la función de HTML.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "CSS significa Cascading Style __________.",
          respuesta: "Sheets"
        },
        {
          tipo: "completar",
          pregunta: "La propiedad __________ permite modificar el color de fondo.",
          respuesta: "background-color"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona las propiedades CSS.",
          pares: [
            { concepto: "color", definicion: "Color del texto" },
            { concepto: "font-size", definicion: "Tamaño de letra" },
            { concepto: "background-color", definicion: "Color de fondo" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto.",
          pares: [
            { concepto: "Selector", definicion: "Identifica el elemento que se modifica" },
            { concepto: "Propiedad", definicion: "Característica que se desea cambiar" },
            { concepto: "Valor", definicion: "Configuración de una propiedad" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena la creación de una regla CSS.",
          elementos: [
            "Elegir un selector",
            "Abrir las llaves",
            "Escribir una propiedad",
            "Asignar un valor",
            "Cerrar las llaves"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso para diseñar una página.",
          elementos: [
            "Crear el archivo CSS",
            "Seleccionar los elementos",
            "Aplicar colores y tamaños",
            "Organizar los espacios",
            "Revisar el diseño"
          ]
        }
      ]
    },

    {
      titulo: "Introducción a JavaScript",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Para qué se utiliza JavaScript en una página web?",
          opciones: ["Agregar interactividad", "Limpiar la pantalla", "Cambiar el hardware", "Fabricar el teclado"],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué palabra permite declarar una variable en JavaScript?",
          opciones: ["style", "let", "html", "image"],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "JavaScript puede responder a eventos del usuario.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "JavaScript y CSS cumplen exactamente la misma función.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "La palabra __________ permite declarar una variable que puede cambiar.",
          respuesta: "let"
        },
        {
          tipo: "completar",
          pregunta: "Una función en JavaScript se declara utilizando la palabra __________.",
          respuesta: "function"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona los elementos de JavaScript.",
          pares: [
            { concepto: "let", definicion: "Declara una variable" },
            { concepto: "function", definicion: "Define una función" },
            { concepto: "alert()", definicion: "Muestra un mensaje" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada concepto.",
          pares: [
            { concepto: "Evento", definicion: "Acción que ocurre en la página" },
            { concepto: "Variable", definicion: "Almacena un valor" },
            { concepto: "Función", definicion: "Conjunto de instrucciones reutilizables" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena los pasos para mostrar un mensaje.",
          elementos: [
            "Abrir el archivo JavaScript",
            "Escribir alert",
            "Agregar el mensaje",
            "Cerrar los paréntesis",
            "Ejecutar el código"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena el proceso de agregar interactividad.",
          elementos: [
            "Identificar el elemento HTML",
            "Preparar el código JavaScript",
            "Definir el evento",
            "Escribir la acción",
            "Probar la interacción"
          ]
        }
      ]
    },

    {
      titulo: "Creación de sitios web",
      actividades: [
        {
          tipo: "seleccion",
          pregunta: "¿Qué se debe hacer antes de crear un sitio web?",
          opciones: ["Planificar su contenido y estructura", "Eliminar todos los archivos", "Publicarlo sin revisarlo", "Ignorar a los usuarios"],
          correcta: 0
        },
        {
          tipo: "seleccion",
          pregunta: "¿Qué significa diseño responsive?",
          opciones: ["Un sitio que solo funciona en computadoras", "Un diseño que se adapta a diferentes pantallas", "Una página sin imágenes", "Un archivo de texto"],
          correcta: 1
        },
        {
          tipo: "verdadero_falso",
          pregunta: "Un sitio web debe probarse antes de publicarse.",
          correcta: true
        },
        {
          tipo: "verdadero_falso",
          pregunta: "La organización del contenido no influye en la experiencia del usuario.",
          correcta: false
        },
        {
          tipo: "completar",
          pregunta: "El diseño que se adapta a diferentes dispositivos se llama __________.",
          respuesta: "responsive"
        },
        {
          tipo: "completar",
          pregunta: "Antes de publicar una página es importante realizar __________ para encontrar errores.",
          respuesta: "pruebas"
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona las etapas de un proyecto web.",
          pares: [
            { concepto: "Planificación", definicion: "Definir objetivos y necesidades" },
            { concepto: "Diseño", definicion: "Organizar la apariencia visual" },
            { concepto: "Pruebas", definicion: "Comprobar el funcionamiento" }
          ]
        },
        {
          tipo: "relacionar",
          pregunta: "Relaciona cada elemento.",
          pares: [
            { concepto: "HTML", definicion: "Estructura" },
            { concepto: "CSS", definicion: "Presentación visual" },
            { concepto: "JavaScript", definicion: "Interactividad" }
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena las etapas para publicar un sitio web.",
          elementos: [
            "Crear el sitio",
            "Revisar su contenido",
            "Probar los enlaces",
            "Publicar los archivos",
            "Comprobar el sitio publicado"
          ]
        },
        {
          tipo: "ordenar",
          pregunta: "Ordena la creación de una página web básica.",
          elementos: [
            "Planificar el contenido",
            "Crear la estructura HTML",
            "Diseñar con CSS",
            "Agregar interactividad",
            "Probar en distintos dispositivos"
          ]
        }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesDesarrolloWeb = actividadesDesarrolloWeb;
}
