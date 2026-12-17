
/* =====================================================
   EUDDE CAMPUS VIRTUAL
   MATERIA: APLICACIONES OFIMÁTICAS
   5 MÓDULOS - 50 PREGUNTAS
===================================================== */

const actividadesAplicacionesOfimaticas = {
 materia: "Aplicaciones Ofimáticas",

 modulos: [

 // MÓDULO 1: INTRODUCCIÓN A LA OFIMÁTICA

 {
  nombre: "Introducción a la ofimática",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Qué son las aplicaciones ofimáticas?",
    opciones:["Programas que facilitan tareas de oficina y estudio","Dispositivos para conectarse a Internet","Componentes físicos del computador","Sistemas para reparar impresoras"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Las herramientas ofimáticas permiten crear, editar y organizar documentos.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"Las aplicaciones utilizadas para realizar tareas de oficina se conocen como herramientas ________.",
    respuesta:"ofimáticas"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada aplicación con su función.",
    pares:[
     {concepto:"Word",definicion:"Crear y editar documentos de texto"},
     {concepto:"Excel",definicion:"Organizar datos y realizar cálculos"},
     {concepto:"PowerPoint",definicion:"Crear presentaciones con diapositivas"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es una ventaja de utilizar herramientas ofimáticas?",
    opciones:["Mejorar la organización y productividad","Eliminar la necesidad de guardar documentos","Impedir el trabajo colaborativo","Evitar la creación de archivos"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Las aplicaciones ofimáticas pueden utilizarse en instituciones educativas y empresas.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"Los documentos digitales pueden almacenarse en dispositivos o servicios de almacenamiento en la ________.",
    respuesta:"nube"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál de estas actividades corresponde a la ofimática?",
    opciones:["Elaborar un informe escolar","Cambiar una pieza del procesador","Fabricar un cable de red","Reparar físicamente una pantalla"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena los pasos generales para elaborar un documento digital.",
    elementos:[
     "Abrir el procesador de texto",
     "Crear un documento nuevo",
     "Escribir y organizar la información",
     "Revisar el formato y el contenido",
     "Guardar el documento"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Las herramientas ofimáticas pueden ayudar a ahorrar tiempo en tareas escolares y laborales.",
    correcta:true
   }
  ]
 },

 // MÓDULO 2: PROCESADORES DE TEXTO

 {
  nombre: "Procesadores de texto",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es la función principal de un procesador de texto?",
    opciones:["Crear y editar documentos escritos","Realizar mantenimiento físico","Conectar redes inalámbricas","Administrar componentes electrónicos"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Un procesador de texto permite cambiar el tamaño y tipo de letra.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La herramienta que permite modificar la apariencia de las letras se llama formato de ________.",
    respuesta:"fuente"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada elemento con su función.",
    pares:[
     {concepto:"Negrita",definicion:"Resalta el texto con un trazo más grueso"},
     {concepto:"Cursiva",definicion:"Inclina los caracteres del texto"},
     {concepto:"Subrayado",definicion:"Coloca una línea debajo del texto"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué herramienta permite organizar información en filas y columnas dentro de un documento?",
    opciones:["Tabla","Corrector ortográfico","Zoom","Portapapeles"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La alineación justificada distribuye el texto entre los márgenes izquierdo y derecho.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La función que permite revisar errores de escritura se llama corrector ________.",
    respuesta:"ortográfico"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué elemento se utiliza para mostrar información visual dentro de un documento?",
    opciones:["Imagen","Contraseña","Dirección IP","Procesador"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena los pasos para guardar un documento por primera vez.",
    elementos:[
     "Abrir el menú Archivo",
     "Seleccionar Guardar como",
     "Elegir la ubicación",
     "Escribir el nombre del archivo",
     "Confirmar el guardado"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Los encabezados y pies de página pueden mostrar información como títulos y números de página.",
    correcta:true
   }
  ]
 },

 // MÓDULO 3: HOJAS DE CÁLCULO

 {
  nombre: "Hojas de cálculo",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Para qué se utiliza principalmente una hoja de cálculo?",
    opciones:["Organizar datos y realizar cálculos","Editar videos","Diseñar circuitos físicos","Crear sistemas operativos"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Las hojas de cálculo están organizadas en filas y columnas.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La intersección entre una fila y una columna se llama ________.",
    respuesta:"celda"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada elemento con su característica.",
    pares:[
     {concepto:"Fila",definicion:"Conjunto horizontal de celdas"},
     {concepto:"Columna",definicion:"Conjunto vertical de celdas"},
     {concepto:"Celda",definicion:"Espacio donde se introduce un dato"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué símbolo se utiliza normalmente para comenzar una fórmula en Excel?",
    opciones:["=","#","@","&"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La función SUMA permite agregar varios valores numéricos.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La función PROMEDIO permite calcular la media ________ de un conjunto de valores.",
    respuesta:"aritmética"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál de estas opciones es una referencia de celda?",
    opciones:["A1","ABC","SUMA","DOCUMENTO"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena los pasos para crear un gráfico en una hoja de cálculo.",
    elementos:[
     "Ingresar los datos en las celdas",
     "Seleccionar los datos",
     "Abrir la opción Insertar",
     "Elegir el tipo de gráfico",
     "Revisar la presentación del gráfico"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Las hojas de cálculo permiten utilizar gráficos para representar información.",
    correcta:true
   }
  ]
 },

 // MÓDULO 4: PRESENTACIONES DIGITALES

 {
  nombre: "Presentaciones digitales",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es el propósito de una presentación digital?",
    opciones:["Comunicar información mediante diapositivas","Reparar componentes electrónicos","Administrar redes","Almacenar exclusivamente contraseñas"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Una presentación puede incluir texto, imágenes, gráficos y videos.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"Cada página individual de una presentación se denomina ________.",
    respuesta:"diapositiva"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada elemento con su función.",
    pares:[
     {concepto:"Transición",definicion:"Efecto al pasar de una diapositiva a otra"},
     {concepto:"Animación",definicion:"Efecto aplicado a un elemento de la diapositiva"},
     {concepto:"Plantilla",definicion:"Diseño predeterminado para una presentación"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué característica debe tener una buena diapositiva?",
    opciones:["Información clara y organizada","Muchísimo texto sin espacios","Colores difíciles de leer","Imágenes que no se relacionan con el tema"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Las imágenes pueden ayudar a explicar visualmente el contenido de una presentación.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"El conjunto de colores, fuentes y elementos visuales de una presentación forma parte de su ________.",
    respuesta:"diseño"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué herramienta permite mostrar una presentación a pantalla completa?",
    opciones:["Presentación con diapositivas","Corrector ortográfico","Administrador de archivos","Calculadora"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena las etapas para preparar una exposición digital.",
    elementos:[
     "Definir el tema y objetivo",
     "Investigar y organizar la información",
     "Diseñar las diapositivas",
     "Revisar el contenido y la presentación",
     "Practicar la exposición"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Utilizar demasiados efectos puede distraer al público de la información principal.",
    correcta:true
   }
  ]
 },

 // MÓDULO 5: TRABAJO COLABORATIVO

 {
  nombre: "Trabajo colaborativo",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Qué significa trabajar colaborativamente en línea?",
    opciones:["Varias personas trabajan juntas mediante herramientas digitales","Una persona impide que otros participen","Compartir contraseñas personales","Eliminar los documentos del grupo"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Los documentos compartidos permiten que varias personas colaboren en un mismo archivo.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"Los servicios que permiten almacenar y acceder a archivos mediante Internet utilizan la ________.",
    respuesta:"nube"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada herramienta con su utilidad.",
    pares:[
     {concepto:"Documentos compartidos",definicion:"Permiten editar archivos entre varias personas"},
     {concepto:"Almacenamiento en nube",definicion:"Guarda archivos en servicios accesibles por Internet"},
     {concepto:"Videoconferencia",definicion:"Permite realizar reuniones mediante video"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué beneficio ofrece el almacenamiento en la nube?",
    opciones:["Acceder a archivos desde diferentes dispositivos","Eliminar la necesidad de proteger archivos","Impedir el intercambio de información","Desactivar Internet"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Es importante configurar correctamente los permisos al compartir un documento.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La acción de permitir que otra persona consulte o edite un archivo se conoce como ________.",
    respuesta:"compartir"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es una buena práctica al trabajar en un documento grupal?",
    opciones:["Organizar las tareas y respetar los aportes de cada integrante","Modificar el trabajo de otros sin avisar","Compartir información privada públicamente","Eliminar los cambios de los compañeros"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena las etapas para realizar un trabajo colaborativo digital.",
    elementos:[
     "Definir el objetivo del trabajo",
     "Distribuir las responsabilidades",
     "Crear y compartir el documento",
     "Desarrollar las actividades en equipo",
     "Revisar y entregar el resultado"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La organización y la comunicación ayudan a mejorar los resultados del trabajo colaborativo.",
    correcta:true
   }
  ]
 }

 ]
};

if (typeof window !== "undefined") {
 window.actividadesAplicacionesOfimaticas = actividadesAplicacionesOfimaticas;
}
