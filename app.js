
/* =========================================================
   EUDDE CAMPUS VIRTUAL
   15 MATERIAS - 75 MODULOS
   ACTIVIDADES, EXAMENES Y DIPLOMAS
========================================================= */

/* =========================
   1. LAS 15 MATERIAS
========================= */

const materias = [
{
 nombre:"Programación y Desarrollo de Software",icono:"💻",
 imagen:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
 modulos:[
 ["Introducción a la programación","Algoritmos y lógica","Lenguajes de programación","Variables y tipos de datos","Operadores y expresiones"],
 ["Estructuras secuenciales","Condicionales","Estructuras repetitivas","Bucles y ciclos","Resolución de problemas"],
 ["Funciones y procedimientos","Parámetros y argumentos","Arreglos y listas","Cadenas de texto","Organización del código"],
 ["Programación orientada a objetos","Clases y objetos","Atributos y métodos","Herencia y encapsulamiento","Manejo de errores"],
 ["Desarrollo de proyectos","Diseño de algoritmos","Pruebas de software","Documentación","Proyecto integrador"]
 ]
},
{
 nombre:"Diseño y Desarrollo Web",icono:"🌐",
 imagen:"https://images.unsplash.com/photo-1547658719-da2b51169166",
 modulos:[
 ["Introducción al desarrollo web","Estructura de Internet","Funcionamiento de una página web","Navegadores y servidores","Herramientas de desarrollo"],
 ["Fundamentos de HTML","Etiquetas y atributos","Títulos, párrafos e imágenes","Enlaces y listas","Formularios HTML"],
 ["Fundamentos de CSS","Selectores y propiedades","Colores y tipografías","Modelo de caja","Diseño adaptable"],
 ["Introducción a JavaScript","Variables y constantes","Funciones","Eventos","Interactividad web"],
 ["Creación de sitios web","Estructura de un proyecto","Diseño de interfaces","Pruebas y correcciones","Publicación de páginas"]
 ]
},
{
 nombre:"Bases de Datos",icono:"🗄️",
 imagen:"https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
 modulos:[
 ["Introducción a las bases de datos","Importancia de la información","Tipos de bases de datos","Sistemas gestores","Organización de datos"],
 ["Modelo entidad-relación","Entidades y atributos","Relaciones","Claves primarias","Claves foráneas"],
 ["Introducción a SQL","Creación de tablas","Tipos de datos","Inserción de registros","Consultas SELECT"],
 ["Administración de bases de datos","Actualización de registros","Eliminación de datos","Filtros y ordenamiento","Relaciones entre tablas"],
 ["Seguridad y mantenimiento","Copias de seguridad","Usuarios y permisos","Integridad de datos","Proyecto de base de datos"]
 ]
},
{
 nombre:"Sistemas Operativos",icono:"⚙️",
 imagen:"https://images.unsplash.com/photo-1518770660439-4636190af475",
 modulos:[
 ["Introducción a los sistemas operativos","Funciones principales","Tipos de sistemas operativos","Interfaz de usuario","Componentes básicos"],
 ["Administración de archivos","Carpetas y directorios","Extensiones de archivos","Permisos","Organización de información"],
 ["Gestión de procesos","Procesos y tareas","Memoria RAM","Administración del procesador","Multitarea"],
 ["Instalación y configuración","Requisitos del sistema","Instalación de software","Controladores","Actualizaciones"],
 ["Mantenimiento del sistema","Herramientas de diagnóstico","Optimización","Protección del sistema","Solución de problemas"]
 ]
},
{
 nombre:"Redes y Conectividad",icono:"📡",
 imagen:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
 modulos:[
 ["Fundamentos de redes","Concepto de red","Tipos de redes","Topologías","Componentes de red"],
 ["Modelos de comunicación","Modelo OSI","Modelo TCP/IP","Protocolos","Direcciones IP"],
 ["Dispositivos de red","Router","Switch","Punto de acceso","Medios de transmisión"],
 ["Configuración de redes","Configuración IP","Máscara de red","Puerta de enlace","Conectividad"],
 ["Administración de redes","Diagnóstico","Monitoreo","Seguridad básica","Mantenimiento"]
 ]
},
{
 nombre:"Soporte Técnico y Mantenimiento",icono:"🛠️",
 imagen:"https://images.unsplash.com/photo-1581092918056-0c4c3acd3789",
 modulos:[
 ["Fundamentos del soporte técnico","Funciones del técnico","Tipos de soporte","Atención al usuario","Diagnóstico inicial"],
 ["Componentes del computador","Placa madre","Procesador","Memoria RAM","Almacenamiento"],
 ["Mantenimiento preventivo","Importancia del mantenimiento","Limpieza segura","Revisión del sistema","Buenas prácticas"],
 ["Mantenimiento correctivo","Identificación de fallas","Problemas de software","Problemas de hardware","Registro de incidencias"],
 ["Atención y solución de problemas","Comunicación con usuarios","Diagnóstico sistemático","Documentación","Proyecto práctico"]
 ]
},
{
 nombre:"Aplicaciones Ofimáticas",icono:"📊",
 imagen:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
 modulos:[
 ["Introducción a la ofimática","Herramientas ofimáticas","Productividad digital","Tipos de documentos","Organización de archivos"],
 ["Procesadores de texto","Formato de documentos","Párrafos y estilos","Tablas e imágenes","Documentos profesionales"],
 ["Hojas de cálculo","Filas y columnas","Fórmulas básicas","Funciones","Gráficos"],
 ["Presentaciones digitales","Diseño de diapositivas","Elementos visuales","Transiciones","Exposición efectiva"],
 ["Trabajo colaborativo","Documentos compartidos","Almacenamiento en nube","Organización de proyectos","Proyecto ofimático"]
 ]
},
{
 nombre:"Seguridad Informática",icono:"🔐",
 imagen:"https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
 modulos:[
 ["Fundamentos de seguridad informática","Importancia de la seguridad","Confidencialidad","Integridad","Disponibilidad"],
 ["Amenazas digitales","Malware","Virus informáticos","Phishing","Ingeniería social"],
 ["Protección de información","Contraseñas seguras","Autenticación","Copias de seguridad","Privacidad"],
 ["Seguridad en redes","Redes inalámbricas","Conexiones seguras","Actualizaciones","Protección de dispositivos"],
 ["Cultura de ciberseguridad","Uso responsable de Internet","Protección de datos","Prevención de riesgos","Buenas prácticas"]
 ]
},
{
 nombre:"Inteligencia Artificial Aplicada",icono:"🤖",
 imagen:"https://images.unsplash.com/photo-1677442136019-21780ecad995",
 modulos:[
 ["Introducción a la inteligencia artificial","Concepto de IA","Historia de la IA","Aplicaciones","Tipos de inteligencia artificial"],
 ["Aprendizaje automático","Concepto de aprendizaje automático","Datos de entrenamiento","Modelos","Ejemplos cotidianos"],
 ["Herramientas de inteligencia artificial","Asistentes inteligentes","Generación de contenido","Reconocimiento de imágenes","Automatización"],
 ["IA y sociedad","Beneficios","Limitaciones","Privacidad","Uso responsable"],
 ["Proyectos con inteligencia artificial","Identificación de problemas","Diseño de soluciones","Evaluación de resultados","Proyecto integrador"]
 ]
},
{
 nombre:"Ética, Legislación y Ciudadanía Digital",icono:"⚖️",
 imagen:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85",
 modulos:[
 ["Ciudadanía digital","Concepto de ciudadanía digital","Derechos digitales","Responsabilidades","Participación en Internet"],
 ["Ética tecnológica","Principios éticos","Respeto digital","Identidad digital","Comportamiento responsable"],
 ["Legislación digital","Derechos de autor","Propiedad intelectual","Protección de datos","Normas digitales"],
 ["Convivencia en Internet","Comunicación respetuosa","Ciberacoso y prevención","Huella digital","Privacidad"],
 ["Responsabilidad tecnológica","Uso consciente de tecnología","Seguridad personal","Impacto social","Proyecto ciudadano"]
 ]
},
{
 nombre:"Matemáticas",icono:"📐",
 imagen:"https://images.unsplash.com/photo-1635070041078-e363dbe005cb",
 modulos:[
 ["Fundamentos algebraicos","Expresiones algebraicas","Términos semejantes","Operaciones algebraicas","Productos notables"],
 ["Ecuaciones y sistemas","Ecuaciones lineales","Ecuaciones cuadráticas","Sistemas de ecuaciones","Problemas aplicados"],
 ["Funciones","Concepto de función","Dominio y recorrido","Función lineal","Función cuadrática"],
 ["Geometría y trigonometría","Ángulos","Triángulos","Teorema de Pitágoras","Razones trigonométricas"],
 ["Estadística y probabilidad","Recolección de datos","Tablas de frecuencia","Media, mediana y moda","Probabilidad"]
 ]
},
{
 nombre:"Física",icono:"⚛️",
 imagen:"https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa",
 modulos:[
 ["Fundamentos de física","Qué estudia la física","Magnitudes físicas","Sistema internacional","Conversión de unidades"],
 ["Movimiento rectilíneo","Posición y desplazamiento","Velocidad","Aceleración","MRU y MRUV"],
 ["Movimiento circular","Concepto de movimiento circular","Velocidad angular","Aceleración centrípeta","MCU y MCUV"],
 ["Leyes de Newton","Primera ley","Segunda ley","Tercera ley","Aplicaciones de las fuerzas"],
 ["Energía y trabajo","Concepto de trabajo","Energía cinética","Energía potencial","Conservación de la energía"]
 ]
},
{
 nombre:"Lengua y Literatura",icono:"📚",
 imagen:"https://images.unsplash.com/photo-1507842217343-583bb7270b66",
 modulos:[
 ["Comunicación y lenguaje","Elementos de comunicación","Funciones del lenguaje","Tipos de comunicación","Contexto comunicativo"],
 ["Comprensión lectora","Ideas principales","Ideas secundarias","Inferencias","Análisis de textos"],
 ["Gramática y ortografía","Categorías gramaticales","Oración y estructura","Signos de puntuación","Reglas ortográficas"],
 ["Literatura","Géneros literarios","Movimientos literarios","Autores y obras","Análisis literario"],
 ["Producción escrita","Párrafo","Ensayo argumentativo","Coherencia y cohesión","Revisión de textos"]
 ]
},
{
 nombre:"Inglés",icono:"🇬🇧",
 imagen:"https://images.unsplash.com/photo-1543109740-4bdb38fda756",
 modulos:[
 ["Basic English","Alphabet and pronunciation","Greetings","Personal information","Numbers and dates"],
 ["Grammar foundations","Verb to be","Present simple","Pronouns","Articles"],
 ["Everyday communication","Daily routines","Family and friends","Places and directions","Questions and answers"],
 ["Past and future","Past simple","Regular and irregular verbs","Future with going to","Future with will"],
 ["Practical English","Reading comprehension","Writing paragraphs","Listening practice","Speaking activities"]
 ]
},
{
 nombre:"Emprendimiento y Gestión",icono:"📈",
 imagen:"https://images.unsplash.com/photo-1460925895917-afdab827c52f",
 modulos:[
 ["Fundamentos del emprendimiento","Concepto de emprendimiento","Características del emprendedor","Identificación de oportunidades","Creatividad"],
 ["Ideas de negocio","Necesidades del mercado","Propuesta de valor","Clientes","Competencia"],
 ["Planificación empresarial","Objetivos","Misión y visión","Plan de negocio","Organización"],
 ["Gestión financiera","Ingresos y gastos","Costos","Presupuestos","Punto de equilibrio"],
 ["Proyecto emprendedor","Diseño de productos","Estrategias de promoción","Evaluación del proyecto","Presentación final"]
 ]
}
];

/* =========================
   2. ESTADO DEL SISTEMA
========================= */

const EUDDE = {
 materiaActual:null,
 moduloActual:null,
 respuestas:[],
 pregunta:0,
 correctas:0,
 preguntas:[],
 tipoEvaluacion:"actividad"
};

const CLAVE_PROGRESO = "eudde_progreso_";
const CLAVE_ESTUDIANTE = "eudde_nombre_estudiante";

/* =========================
   3. CONTENIDOS ESPECIALES
========================= */

const contenidoEspecial = {
 "Introducción a la programación":{
 explicacion:`La programación es el proceso mediante el cual una persona crea instrucciones que una computadora puede interpretar y ejecutar. Estas instrucciones permiten resolver problemas, realizar cálculos, organizar información y desarrollar aplicaciones.

Programar no consiste únicamente en escribir códigos. Antes de comenzar, es necesario comprender el problema que se desea resolver, identificar los datos que se necesitan y organizar los pasos que permitirán obtener un resultado.

La programación está presente en muchas actividades cotidianas. Las aplicaciones de los teléfonos, las páginas web, los videojuegos, los sistemas bancarios y los programas educativos funcionan gracias a instrucciones desarrolladas por programadores.

Para aprender programación es importante desarrollar el pensamiento lógico. Esto significa analizar situaciones, dividir problemas grandes en partes pequeñas y buscar soluciones ordenadas.

Un programa está formado por instrucciones que se ejecutan siguiendo determinadas reglas. El lenguaje utilizado permite comunicar esas instrucciones a la computadora.`,
 ejemplo:`Ejemplo: un programa que calcula el promedio de tres calificaciones debe recibir las tres notas, sumarlas y dividir el resultado para tres.

Si las notas son 8, 9 y 10:

Promedio = (8 + 9 + 10) / 3

Promedio = 9`,
 resumen:`La programación permite crear soluciones mediante instrucciones. Para programar se necesita comprender el problema, organizar los pasos y utilizar un lenguaje que la computadora pueda interpretar.`
 },
 "Fundamentos de HTML":{
 explicacion:`HTML significa HyperText Markup Language, es decir, lenguaje de marcado de hipertexto. Se utiliza para organizar el contenido de las páginas web.

HTML permite indicar cuáles elementos son títulos, párrafos, imágenes, enlaces, listas y formularios. No es un lenguaje de programación, sino un lenguaje de marcado que define la estructura del documento.

Los elementos HTML se escriben mediante etiquetas. Generalmente una etiqueta tiene una apertura y un cierre. Por ejemplo, el elemento p se utiliza para escribir párrafos.

Una página web básica contiene una estructura principal formada por html, head y body. En head se coloca información del documento, mientras que body contiene los elementos que aparecen en pantalla.

También existen atributos que proporcionan información adicional a las etiquetas. Por ejemplo, src indica la ubicación de una imagen y href establece el destino de un enlace.`,
 ejemplo:`Ejemplo de un documento HTML:

<!DOCTYPE html>
<html>
<head>
  <title>Mi primera página</title>
</head>
<body>
  <h1>Bienvenidos</h1>
  <p>Esta es mi página web.</p>
</body>
</html>`,
 resumen:`HTML organiza el contenido de las páginas web mediante etiquetas y atributos. Es la base estructural de un sitio web y trabaja junto con CSS y JavaScript.`
 },
 "Fundamentos de CSS":{
 explicacion:`CSS significa Cascading Style Sheets y se utiliza para definir la apariencia visual de una página web. Mientras HTML organiza el contenido, CSS permite establecer colores, tamaños, espacios, bordes, fondos y distribución de los elementos.

Una hoja de estilos puede modificar la presentación de muchos elementos al mismo tiempo. Esto facilita mantener un diseño uniforme en todo un sitio web.

CSS utiliza reglas formadas por selectores y declaraciones. El selector indica qué elemento se desea modificar y las declaraciones establecen las propiedades y valores.

Entre sus propiedades más utilizadas están color, background-color, font-size, margin, padding, border y display.

El diseño adaptable o responsive permite que una página se visualice correctamente en diferentes tamaños de pantalla.`,
 ejemplo:`Ejemplo:

h1 {
  color: purple;
  font-size: 30px;
  text-align: center;
}

Esta regla cambia el color del título, establece su tamaño y lo coloca en el centro.`,
 resumen:`CSS permite diseñar la apariencia de los sitios web. Sus reglas controlan colores, tamaños, espacios y distribución, además de facilitar diseños adaptables.`
 },
 "Introducción a SQL":{
 explicacion:`SQL significa Structured Query Language y es un lenguaje utilizado para trabajar con bases de datos relacionales. Permite crear estructuras, registrar información, consultar datos y realizar modificaciones.

Las bases de datos almacenan información organizada en tablas. Cada tabla contiene columnas que representan características y filas que representan registros.

SQL permite solicitar información específica mediante consultas. SELECT se utiliza para consultar registros, INSERT para agregar información, UPDATE para modificarla y DELETE para eliminarla.

Las consultas pueden incluir condiciones para obtener solamente los registros que cumplen determinados criterios.`,
 ejemplo:`Ejemplo:

SELECT nombre, edad
FROM estudiantes
WHERE edad >= 15;

Esta consulta muestra los nombres y edades de estudiantes que tienen 15 años o más.`,
 resumen:`SQL permite administrar y consultar bases de datos relacionales. Sus instrucciones facilitan insertar, modificar, eliminar y recuperar información.`
 },
 "Leyes de Newton":{
 explicacion:`Las leyes de Newton explican cómo se relacionan las fuerzas con el movimiento de los cuerpos. Son principios fundamentales de la mecánica clásica y permiten comprender situaciones como caminar, empujar un objeto o el movimiento de un vehículo.

La primera ley, conocida como ley de inercia, establece que un cuerpo mantiene su estado de reposo o movimiento rectilíneo uniforme cuando la fuerza neta que actúa sobre él es cero.

La segunda ley relaciona la fuerza neta, la masa y la aceleración. Se representa mediante F = m × a.

La tercera ley establece que cuando un cuerpo ejerce una fuerza sobre otro, el segundo ejerce una fuerza de igual magnitud y dirección opuesta sobre el primero.`,
 ejemplo:`Ejemplo de la segunda ley:

Un objeto tiene una masa de 4 kg y recibe una fuerza neta de 20 N.

F = m × a

20 = 4 × a

a = 20 / 4

a = 5 m/s²`,
 resumen:`Las tres leyes de Newton explican la inercia, la relación entre fuerza y aceleración y la interacción entre dos cuerpos mediante fuerzas de acción y reacción.`
 },
 "Funciones":{
 explicacion:`En matemáticas, una función es una relación que asigna a cada elemento de un conjunto de entrada exactamente un elemento de salida.

Una función puede representarse mediante una expresión algebraica, una tabla de valores, una gráfica o un diagrama. Generalmente se utiliza la letra f para identificarla.

El dominio está formado por los valores que puede tomar la variable independiente. El recorrido contiene los valores que se obtienen como resultado.

Las funciones permiten representar relaciones entre cantidades. Por ejemplo, pueden describir el costo de una compra según el número de productos o la distancia recorrida según el tiempo.`,
 ejemplo:`Si una función está definida por:

f(x) = 2x + 3

Cuando x = 2:

f(2) = 2(2) + 3

f(2) = 7`,
 resumen:`Una función relaciona valores de entrada con valores de salida. Puede estudiarse mediante expresiones, tablas y gráficas.`
 }
};

function obtenerContenido(tema){
 if(contenidoEspecial[tema])return contenidoEspecial[tema];

 return {
 explicacion:`El tema ${tema} forma parte de los conocimientos fundamentales de esta asignatura. Para comprenderlo es importante conocer sus conceptos principales, identificar sus características y reconocer cómo se aplica en diferentes situaciones.

Primero es necesario comprender el significado del tema. Después se deben estudiar sus características, identificar sus componentes y observar ejemplos que permitan reconocer su funcionamiento.

Este aprendizaje no debe limitarse a memorizar conceptos. También es importante relacionar la información con situaciones cotidianas, actividades escolares y problemas que puedan resolverse utilizando lo aprendido.

El conocimiento de ${tema} permite ampliar la comprensión de la asignatura y desarrollar habilidades para analizar información, interpretar situaciones y proponer soluciones.

Durante esta clase se recomienda leer cada apartado con atención, identificar las palabras importantes y elaborar apuntes con las ideas principales.`,
 ejemplo:`Ejemplo práctico: piensa en una situación cotidiana relacionada con ${tema}. Identifica qué elementos intervienen, qué información necesitas y cómo podrías utilizar los conocimientos de esta clase para comprender o resolver la situación.

Después, explica con tus propias palabras qué aprendiste y escribe un ejemplo diferente.`,
 resumen:`En este módulo se estudia ${tema}, sus conceptos principales, características y aplicaciones. Es importante comprender sus fundamentos y relacionarlos con ejemplos prácticos.`
 };
}

/* =========================
   4. VIDEOS
========================= */

function videoUrl(tema){
 return "https://www.youtube.com/results?search_query="+
 encodeURIComponent(tema+" explicación educativa");
}

/* =========================
   5. PROGRESO DEL ESTUDIANTE
========================= */

function obtenerProgreso(indice){
 try{
  return JSON.parse(localStorage.getItem(CLAVE_PROGRESO+indice))||{
   modulos:[],
   examenAprobado:false,
   notaExamen:null,
   nombre:""
  };
 }catch(error){
  return {modulos:[],examenAprobado:false,notaExamen:null,nombre:""};
 }
}

function guardarProgreso(indice,progreso){
 localStorage.setItem(CLAVE_PROGRESO+indice,JSON.stringify(progreso));
}

function moduloAprobado(indiceMateria,indiceModulo){
 const progreso=obtenerProgreso(indiceMateria);
 return progreso.modulos.includes(indiceModulo);
}

function todosLosModulosAprobados(indiceMateria){
 const progreso=obtenerProgreso(indiceMateria);
 return materias[indiceMateria].modulos.every((_,i)=>
  progreso.modulos.includes(i)
 );
}

/* =========================
   6. PREPARAR CATÁLOGO
========================= */

function prepararCatalogo(){
 let contenedor=document.getElementById("eudde-app");

 if(!contenedor){
  const seccion=document.querySelector(".courses");
  if(seccion){
   seccion.innerHTML='<div id="eudde-app"></div>';
   contenedor=document.getElementById("eudde-app");
  }
 }

 if(!contenedor){
  contenedor=document.createElement("section");
  contenedor.id="eudde-app";
  document.querySelector("main")?.appendChild(contenedor);
 }

 return contenedor;
}

/* =========================
   7. ESTILOS
========================= */

function estilos(){
 if(document.getElementById("eudde-estilos"))return;

 const style=document.createElement("style");
 style.id="eudde-estilos";

 style.textContent=`
 #eudde-app{padding:30px 5%;font-family:Arial,sans-serif;color:#26334b}
 .eudde-titulo{text-align:center;color:#6428b5;margin-bottom:10px}
 .eudde-subtitulo{text-align:center;color:#777;margin-bottom:25px}
 .eudde-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:22px}
 .eudde-card{background:white;border-radius:17px;overflow:hidden;box-shadow:0 5px 20px #0001;border:1px solid #eee;transition:.2s}
 .eudde-card:hover{transform:translateY(-4px)}
 .eudde-card img{width:100%;height:155px;object-fit:cover}
 .eudde-card-info{padding:17px}
 .eudde-card h3{color:#6428b5;min-height:48px}
 .eudde-btn{background:#6428b5;color:white;border:0;border-radius:9px;padding:12px 18px;cursor:pointer;margin-top:10px;font-weight:bold}
 .eudde-btn:hover{background:#482087}
 .eudde-volver{background:#eee3ff;color:#6428b5}
 .eudde-modulo{background:white;padding:19px;margin:13px 0;border-radius:12px;border:1px solid #e5d8fa}
 .eudde-leccion{background:white;padding:25px;border-radius:15px;line-height:1.8;box-shadow:0 3px 15px #0001;margin:18px 0}
 .eudde-leccion h2,.eudde-leccion h3{color:#6428b5}
 .eudde-video{display:block;background:#eee3ff;padding:15px;border-radius:10px;color:#6428b5;margin:15px 0;text-decoration:none;font-weight:bold}
 .eudde-opcion{display:block;background:#f5f0fc;padding:12px;border-radius:8px;margin:9px 0;cursor:pointer}
 .eudde-opcion:hover{background:#eee3ff}
 .eudde-opcion input{margin-right:9px}
 .eudde-texto{white-space:pre-line}
 .eudde-progreso{height:8px;background:#eee3ff;border-radius:10px;margin:15px 0;overflow:hidden}
 .eudde-progreso div{height:100%;background:#6428b5;border-radius:10px}
 .eudde-campo{width:100%;padding:13px;border:1px solid #ddd;border-radius:9px;margin-top:10px;box-sizing:border-box}
 .eudde-estado{font-weight:bold;color:#6428b5}
 @media(max-width:600px){#eudde-app{padding:18px 12px}.eudde-leccion{padding:16px}}
 `;

 document.head.appendChild(style);
}

/* =========================
   8. MOSTRAR LAS 15 MATERIAS
========================= */

function mostrarInicio(){
 const app=prepararCatalogo();

 app.innerHTML=`
 <h1 class="eudde-titulo">Nuestras 15 materias</h1>
 <p class="eudde-subtitulo">Aprende, practica y desarrolla nuevos conocimientos.</p>

 <div class="eudde-grid">
 ${materias.map((m,i)=>`
 <article class="eudde-card">
  <img src="${m.imagen}" alt="${m.nombre}" loading="lazy">
  <div class="eudde-card-info">
   <h3>${m.icono} ${m.nombre}</h3>
   <p>5 módulos de aprendizaje.</p>
   <button class="eudde-btn" onclick="mostrarModulos(${i})">
    Entrar a la materia
   </button>
  </div>
 </article>
 `).join("")}
 </div>
 `;
}

/* =========================
   9. MOSTRAR LOS MÓDULOS
========================= */

function mostrarModulos(indice){
 EUDDE.materiaActual=indice;
 const materia=materias[indice];
 const app=prepararCatalogo();
 const progreso=obtenerProgreso(indice);

 app.innerHTML=`
 <button class="eudde-btn eudde-volver" onclick="mostrarInicio()">
  ← Volver a materias
 </button>

 <h1 class="eudde-titulo">${materia.icono} ${materia.nombre}</h1>
 <p class="eudde-subtitulo">Selecciona el módulo que deseas estudiar.</p>

 <div class="eudde-modulo">
  <p class="eudde-estado">
   Módulos aprobados: ${progreso.modulos.length} de 5
  </p>
  <div class="eudde-progreso">
   <div style="width:${progreso.modulos.length*20}%"></div>
  </div>
 </div>

 ${materia.modulos.map((modulo,i)=>`
 <div class="eudde-modulo">
  <h3>Módulo ${i+1}: ${modulo[0]}</h3>
  <p>Esta clase contiene cinco temas de aprendizaje.</p>
  <p class="eudde-estado">
   ${progreso.modulos.includes(i)?"✓ Actividad aprobada":"Pendiente de aprobación"}
  </p>
  <button class="eudde-btn" onclick="abrirModulo(${i})">
   Ver temas
  </button>
 </div>
 `).join("")}

 <div class="eudde-modulo">
  <h3>Examen final de la materia</h3>
  <p>Evalúa los conocimientos aprendidos en los cinco módulos.</p>
  <p class="eudde-estado">
   ${progreso.examenAprobado?"✓ Examen aprobado":"Pendiente de aprobación"}
  </p>
  <button class="eudde-btn" onclick="iniciarExamen()">
   Realizar examen de 20 preguntas
  </button>
 </div>

 ${progreso.examenAprobado&&todosLosModulosAprobados(indice)?`
 <div class="eudde-modulo">
  <h3>¡Materia completada!</h3>
  <p>Ya puedes generar tu diploma de esta materia.</p>
  <button class="eudde-btn" onclick="mostrarFormularioDiploma()">
   Generar mi diploma
  </button>
 </div>`:""}
 `;
}

/* =========================
   10. ABRIR LAS CLASES
========================= */

function abrirModulo(indice){
 EUDDE.moduloActual=indice;

 const materia=materias[EUDDE.materiaActual];
 const temas=materia.modulos[indice];
 const app=prepararCatalogo();

 app.innerHTML=`
 <button class="eudde-btn eudde-volver"
  onclick="mostrarModulos(${EUDDE.materiaActual})">
  ← Volver a módulos
 </button>

 <h1 class="eudde-titulo">Módulo ${indice+1}</h1>
 <h2>${materia.nombre}</h2>

 ${temas.map((tema,i)=>{
  const contenido=obtenerContenido(tema);

  return `
  <article class="eudde-leccion">
   <h2>${i+1}. ${tema}</h2>

   <h3>Objetivo de aprendizaje</h3>
   <p>Comprender ${tema.toLowerCase()} y reconocer su importancia y aplicación dentro de ${materia.nombre}.</p>

   <h3>Desarrollo de la clase</h3>
   <p class="eudde-texto">${contenido.explicacion}</p>

   <h3>Ejemplo práctico</h3>
   <p class="eudde-texto">${contenido.ejemplo}</p>

   <h3>Video educativo</h3>
   <a class="eudde-video" href="${videoUrl(tema)}" target="_blank" rel="noopener">
    ▶ Buscar video educativo: ${tema}
   </a>

   <h3>Resumen</h3>
   <p>${contenido.resumen}</p>
  </article>
  `;
 }).join("")}

 <p class="eudde-estado">
  ${moduloAprobado(EUDDE.materiaActual,indice)?"✓ Ya aprobaste la actividad de este módulo.":"Debes aprobar la actividad para completar este módulo."}
 </p>

 <button class="eudde-btn" onclick="iniciarActividad()">
  Realizar actividad de 10 preguntas
 </button>
 `;

}

/* =========================================================
   11. ARCHIVOS DE ACTIVIDADES POR MATERIA
========================================================= */

const archivosActividades={
 0:{archivo:"actividades/programacion.js",variable:"actividadesProgramacion"},
 1:{archivo:"actividades/desarrollo-web.js",variable:"actividadesDesarrolloWeb"},
 2:{archivo:"actividades/bases-datos.js",variable:"actividadesBasesDatos"},
 3:{archivo:"actividades/sistemas-operativos.js",variable:"actividadesSistemasOperativos"},
 4:{archivo:"actividades/redes-conectividad.js",variable:"actividadesRedesConectividad"},
 5:{archivo:"actividades/soporte-tecnico.js",variable:"actividadesSoporteTecnico"},
 6:{archivo:"actividades/aplicaciones-ofimaticas.js",variable:"actividadesAplicacionesOfimaticas"},
 7:{archivo:"actividades/seguridad-informatica.js",variable:"actividadesSeguridadInformatica"},
 8:{archivo:"actividades/inteligencia-artificial.js",variable:"actividadesInteligenciaArtificial"},
 9:{archivo:"actividades/etica-ciudadania.js",variable:"actividadesEticaCiudadania"},
 10:{archivo:"actividades/matematicas.js",variable:"actividadesMatematicas"},
 11:{archivo:"actividades/fisica.js",variable:"actividadesFisica"},
 12:{archivo:"actividades/lengua-literatura.js",variable:"actividadesLenguaLiteratura"},
 13:{archivo:"actividades/ingles.js",variable:"actividadesIngles"},
 14:{archivo:"actividades/emprendimiento.js",variable:"actividadesEmprendimiento"}
};

const scriptsCargados={};

function mezclarArray(array){
 const copia=[...array];

 for(let i=copia.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [copia[i],copia[j]]=[copia[j],copia[i]];
 }

 return copia;
}

/* =========================
   12. CARGAR ARCHIVOS
========================= */

function cargarArchivoActividades(indice){
 return new Promise((resolve,reject)=>{
  const configuracion=archivosActividades[indice];

  if(!configuracion){
   reject(new Error("No existe la configuración de esta materia."));
   return;
  }

  if(window[configuracion.variable]){
   resolve(window[configuracion.variable]);
   return;
  }

  if(scriptsCargados[indice]){
   scriptsCargados[indice].then(resolve).catch(reject);
   return;
  }

  scriptsCargados[indice]=new Promise((res,rej)=>{
   const script=document.createElement("script");
   script.src=configuracion.archivo;

   script.onload=()=>{
    const datos=window[configuracion.variable];

    if(!datos){
     rej(new Error("El archivo no contiene el objeto de actividades esperado."));
     return;
    }

    res(datos);
   };

   script.onerror=()=>{
    delete scriptsCargados[indice];
    rej(new Error("No se encuentra el archivo de actividades de esta materia."));
   };

   document.body.appendChild(script);
  });

  scriptsCargados[indice].then(resolve).catch(reject);
 });
}

async function obtenerPreguntasMateria(indiceMateria,indiceModulo){
 const datos=await cargarArchivoActividades(indiceMateria);

 if(!datos.modulos||!datos.modulos[indiceModulo]){
  throw new Error("Todavía no hay actividades para este módulo.");
 }

 const preguntas=datos.modulos[indiceModulo].actividades;

 if(!preguntas||preguntas.length===0){
  throw new Error("Este módulo todavía no tiene preguntas.");
 }

 return preguntas;
}

/* =========================
   13. PREPARAR PREGUNTAS
========================= */

function prepararPregunta(pregunta){
 const copia=JSON.parse(JSON.stringify(pregunta));

 if(copia.tipo==="seleccion"){
  const mezcladas=mezclarArray(
   copia.opciones.map((texto,indice)=>({
    texto,
    correcta:indice===copia.correcta
   }))
  );

  copia.opciones=mezcladas.map(o=>o.texto);
  copia.correcta=mezcladas.findIndex(o=>o.correcta);
 }

 if(copia.tipo==="ordenar"){
  copia.elementosMezclados=mezclarArray(copia.elementos);
 }

 if(copia.tipo==="relacionar"){
  copia.definicionesMezcladas=mezclarArray(
   copia.pares.map(p=>p.definicion)
  );
 }

 return copia;
}

/* =========================
   14. INICIAR ACTIVIDADES
========================= */

function iniciarActividad(){
 EUDDE.tipoEvaluacion="actividad";
 comenzarEvaluacion();
}

function iniciarExamen(){
 EUDDE.tipoEvaluacion="examen";
 comenzarEvaluacion();
}

async function comenzarEvaluacion(){
 const app=prepararCatalogo();

 app.innerHTML=`
 <div class="eudde-leccion" style="text-align:center">
  <h2 class="eudde-titulo">Preparando evaluación</h2>
  <p>Cargando las actividades de la materia...</p>
 </div>`;

 try{
  let preguntasSeleccionadas;

  if(EUDDE.tipoEvaluacion==="examen"){
   const datos=await cargarArchivoActividades(EUDDE.materiaActual);
   const todas=datos.modulos.flatMap(m=>m.actividades);

   if(todas.length<20){
    throw new Error("Se necesitan al menos 20 preguntas para este examen.");
   }

   preguntasSeleccionadas=mezclarArray(todas).slice(0,20);

  }else{
   const preguntasModulo=await obtenerPreguntasMateria(
    EUDDE.materiaActual,
    EUDDE.moduloActual
   );

   if(preguntasModulo.length<10){
    throw new Error("Este módulo necesita al menos 10 preguntas.");
   }

   preguntasSeleccionadas=mezclarArray(preguntasModulo).slice(0,10);
  }

  EUDDE.preguntas=preguntasSeleccionadas.map(prepararPregunta);
  EUDDE.respuestas=[];
  EUDDE.pregunta=0;
  EUDDE.correctas=0;

  mostrarPregunta();

 }catch(error){
  app.innerHTML=`
  <div class="eudde-leccion">
   <h2 class="eudde-titulo">Actividades no disponibles</h2>
   <p>${error.message}</p>
   <button class="eudde-btn" onclick="mostrarModulos(${EUDDE.materiaActual})">
    Volver a los módulos
   </button>
  </div>`;
 }
}

/* =========================
   15. NOMBRES DE ACTIVIDADES
========================= */

function nombreTipoActividad(tipo){
 const nombres={
  seleccion:"Selección múltiple",
  verdadero_falso:"Verdadero o falso",
  completar:"Completar palabras u oraciones",
  relacionar:"Relacionar conceptos",
  ordenar:"Ordenar pasos"
 };

 return nombres[tipo]||"Actividad";
}

/* =========================
   16. MOSTRAR PREGUNTAS
========================= */

function mostrarPregunta(){
 const pregunta=EUDDE.preguntas[EUDDE.pregunta];
 const app=prepararCatalogo();

 let contenido="";

 if(pregunta.tipo==="seleccion"){
  contenido=pregunta.opciones.map((op,i)=>`
   <label class="eudde-opcion">
    <input type="radio" name="respuesta" value="${i}">
    ${op}
   </label>`).join("");
 }

 else if(pregunta.tipo==="verdadero_falso"){
  contenido=`
   <label class="eudde-opcion">
    <input type="radio" name="respuesta" value="true"> Verdadero
   </label>
   <label class="eudde-opcion">
    <input type="radio" name="respuesta" value="false"> Falso
   </label>`;
 }

 else if(pregunta.tipo==="completar"){
  contenido=`
   <p>Escribe la palabra o respuesta que falta:</p>
   <input type="text" id="respuestaCompletar" class="eudde-campo" placeholder="Escribe tu respuesta" autocomplete="off">`;
 }

 else if(pregunta.tipo==="relacionar"){
  contenido=`
   <p>Selecciona la definición que corresponde a cada concepto.</p>
   ${pregunta.pares.map((par,i)=>`
    <div style="margin:15px 0;padding:12px;background:#f5f0fc;border-radius:9px">
     <strong>${par.concepto}</strong>
     <select name="relacion-${i}" class="eudde-campo">
      <option value="">Selecciona una definición</option>
      ${pregunta.definicionesMezcladas.map(def=>`
       <option value="${def}">${def}</option>`).join("")}
     </select>
    </div>`).join("")}`;
 }

 else if(pregunta.tipo==="ordenar"){
  contenido=`
   <p>Coloca cada paso en el orden correcto. Escribe su posición.</p>
   ${pregunta.elementosMezclados.map((elemento,i)=>`
    <div style="display:flex;align-items:center;gap:12px;margin:12px 0;background:#f5f0fc;padding:12px;border-radius:9px">
     <input type="number" name="orden-${i}" min="1" max="${pregunta.elementos.length}" placeholder="N.º" style="width:65px;padding:10px;border:1px solid #ddd;border-radius:7px">
     <span>${elemento}</span>
    </div>`).join("")}`;
 }

 app.innerHTML=`
  <button class="eudde-btn eudde-volver" onclick="mostrarModulos(${EUDDE.materiaActual})">
   ← Salir de la evaluación
  </button>

  <div class="eudde-leccion">
   <h2 class="eudde-titulo">
    ${EUDDE.tipoEvaluacion==="actividad"?"Actividad":"Examen"}
   </h2>

   <p>Pregunta ${EUDDE.pregunta+1} de ${EUDDE.preguntas.length}</p>

   <div class="eudde-progreso">
    <div style="width:${((EUDDE.pregunta+1)/EUDDE.preguntas.length)*100}%"></div>
   </div>

   <span style="color:#6428b5;font-weight:bold">
    Tipo: ${nombreTipoActividad(pregunta.tipo)}
   </span>

   <h3>${pregunta.pregunta}</h3>
   ${contenido}

   <button class="eudde-btn" onclick="siguientePregunta()">
    ${EUDDE.pregunta===EUDDE.preguntas.length-1?"Finalizar evaluación":"Continuar"}
   </button>
  </div>`;
}

/* =========================
   17. COMPROBAR RESPUESTAS
========================= */

function normalizarRespuesta(valor){
 return String(valor).trim().toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"")
  .replace(/\s+/g," ");
}

function comprobarRespuesta(pregunta){

 if(pregunta.tipo==="seleccion"){
  const seleccion=document.querySelector('input[name="respuesta"]:checked');
  if(!seleccion)return null;
  return Number(seleccion.value)===pregunta.correcta;
 }

 if(pregunta.tipo==="verdadero_falso"){
  const seleccion=document.querySelector('input[name="respuesta"]:checked');
  if(!seleccion)return null;
  return (seleccion.value==="true")===pregunta.correcta;
 }

 if(pregunta.tipo==="completar"){
  const campo=document.getElementById("respuestaCompletar");
  if(!campo||!campo.value.trim())return null;
  return normalizarRespuesta(campo.value)===normalizarRespuesta(pregunta.respuesta);
 }

 if(pregunta.tipo==="relacionar"){
  let correctas=0;

  for(let i=0;i<pregunta.pares.length;i++){
   const campo=document.querySelector(`[name="relacion-${i}"]`);
   if(!campo||!campo.value)return null;
   if(campo.value===pregunta.pares[i].definicion)correctas++;
  }

  return correctas===pregunta.pares.length;
 }

 if(pregunta.tipo==="ordenar"){
  const posiciones=[];

  for(let i=0;i<pregunta.elementosMezclados.length;i++){
   const campo=document.querySelector(`[name="orden-${i}"]`);
   if(!campo||!campo.value)return null;

   const posicion=Number(campo.value);

   if(!Number.isInteger(posicion)||posicion<1||posicion>pregunta.elementos.length){
    return false;
   }

   posiciones.push(posicion);
  }

  if(new Set(posiciones).size!==posiciones.length)return false;

  return pregunta.elementosMezclados.every((elemento,i)=>{
   return elemento===pregunta.elementos[posiciones[i]-1];
  });
 }

 return false;
}

/* =========================
   18. SIGUIENTE PREGUNTA
========================= */

function siguientePregunta(){
 const pregunta=EUDDE.preguntas[EUDDE.pregunta];
 const resultado=comprobarRespuesta(pregunta);

 if(resultado===null){
  alert("Completa tu respuesta antes de continuar.");
  return;
 }

 if(resultado===true)EUDDE.correctas++;

 EUDDE.respuestas.push(resultado);
 EUDDE.pregunta++;

 if(EUDDE.pregunta<EUDDE.preguntas.length){
  mostrarPregunta();
 }else{
  mostrarResultado();
 }
}

/* =========================
   19. RESULTADO Y GUARDADO
========================= */

function mostrarResultado(){
 const total=EUDDE.preguntas.length;
 const nota=(EUDDE.correctas/total)*10;
 const notaFinal=Number(nota.toFixed(2));
 const app=prepararCatalogo();
 const aprobado=notaFinal>=7;
 const materia=materias[EUDDE.materiaActual];

 if(aprobado){
  const progreso=obtenerProgreso(EUDDE.materiaActual);

  if(EUDDE.tipoEvaluacion==="actividad"){
   if(!progreso.modulos.includes(EUDDE.moduloActual)){
    progreso.modulos.push(EUDDE.moduloActual);
   }
  }else{
   progreso.examenAprobado=true;
   progreso.notaExamen=notaFinal;
  }

  guardarProgreso(EUDDE.materiaActual,progreso);
 }

 const puedeDiploma=
  todosLosModulosAprobados(EUDDE.materiaActual)&&
  obtenerProgreso(EUDDE.materiaActual).examenAprobado;

 app.innerHTML=`
  <div class="eudde-leccion" style="text-align:center">
   <h1 class="eudde-titulo">¡Evaluación terminada!</h1>

   <h2 style="font-size:42px;color:#6428b5">${notaFinal.toFixed(2)}/10</h2>

   <p>Respuestas correctas: ${EUDDE.correctas} de ${total}.</p>
   <p>Respuestas incorrectas: ${total-EUDDE.correctas}.</p>

   <h3 style="color:${aprobado?"#26834a":"#b54747"}">
    ${aprobado?"¡Evaluación aprobada!":"Evaluación no aprobada"}
   </h3>

   <p>
    ${aprobado
     ?"¡Buen trabajo! Tu resultado ha sido guardado."
     :"Necesitas obtener al menos 7/10. Puedes repasar la clase e intentarlo nuevamente."}
   </p>

   ${EUDDE.tipoEvaluacion==="actividad"&&!aprobado?`
    <p>Debes aprobar esta actividad para completar el módulo.</p>`:""}

   ${EUDDE.tipoEvaluacion==="examen"&&!aprobado?`
    <p>Debes aprobar el examen final para obtener el diploma.</p>`:""}

   ${puedeDiploma?`
    <div class="eudde-modulo">
     <h2 class="eudde-titulo">¡Felicitaciones!</h2>
     <p>Has aprobado los cinco módulos y el examen final de ${materia.nombre}.</p>
     <button class="eudde-btn" onclick="mostrarFormularioDiploma()">
      Obtener mi diploma
     </button>
    </div>`:""}

   <button class="eudde-btn" onclick="mostrarModulos(${EUDDE.materiaActual})">
    Volver a los módulos
   </button>

   <button class="eudde-btn eudde-volver" onclick="mostrarInicio()">
    Volver a materias
   </button>
  </div>`;
}

/* =========================
   20. FORMULARIO DEL DIPLOMA
========================= */

function mostrarFormularioDiploma(){
 const indice=EUDDE.materiaActual;
 const materia=materias[indice];
 const progreso=obtenerProgreso(indice);
 const app=prepararCatalogo();

 if(!todosLosModulosAprobados(indice)||!progreso.examenAprobado){
  alert("Primero debes aprobar los cinco módulos y el examen final.");
  mostrarModulos(indice);
  return;
 }

 app.innerHTML=`
 <div class="eudde-leccion" style="max-width:650px;margin:30px auto;text-align:center">
  <h1 class="eudde-titulo">¡Tu diploma está listo!</h1>
  <p>Has completado todos los módulos y aprobado el examen final de:</p>
  <h2 style="color:#6428b5">${materia.nombre}</h2>

  <label for="nombreDiploma"><strong>Escribe tu nombre completo:</strong></label>
  <input
   id="nombreDiploma"
   class="eudde-campo"
   type="text"
   maxlength="100"
   placeholder="Nombre y apellidos"
   autocomplete="name"
   value="${escaparHTML(progreso.nombre||localStorage.getItem(CLAVE_ESTUDIANTE)||"")}"
  >

  <p>Nota del examen final: <strong>${Number(progreso.notaExamen).toFixed(2)}/10</strong></p>

  <button class="eudde-btn" onclick="generarDiplomaEudde()">
   Generar mi diploma
  </button>

  <button class="eudde-btn eudde-volver" onclick="mostrarModulos(${indice})">
   Volver
  </button>
 </div>`;
}

/* =========================
   21. SEGURIDAD DEL TEXTO
========================= */

function escaparHTML(texto){
 return String(texto).replace(/[&<>"']/g,caracter=>({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#039;"
 })[caracter]);
}

/* =========================
   22. GENERAR DIPLOMA
========================= */

function generarDiplomaEudde(){
 const indice=EUDDE.materiaActual;
 const materia=materias[indice];
 const progreso=obtenerProgreso(indice);
 const campo=document.getElementById("nombreDiploma");

 if(!campo||!campo.value.trim()){
  alert("Escribe tu nombre completo para generar el diploma.");
  return;
 }

 if(!todosLosModulosAprobados(indice)||!progreso.examenAprobado){
  alert("Todavía no has completado todos los requisitos.");
  return;
 }

 const nombre=campo.value.trim().replace(/\s+/g," ");
 const nota=Number(progreso.notaExamen).toFixed(2);
 const codigo="EUDDE-"+indice.toString().padStart(2,"0")+"-"+Math.random().toString(36).substring(2,8).toUpperCase();

 progreso.nombre=nombre;
 guardarProgreso(indice,progreso);
 localStorage.setItem(CLAVE_ESTUDIANTE,nombre);

 const diploma=window.open("","_blank");

 if(!diploma){
  alert("Tu navegador bloqueó la ventana del diploma. Permite las ventanas emergentes para este sitio e inténtalo nuevamente.");
  return;
 }

 diploma.document.open();
 diploma.document.write(`
 <!DOCTYPE html>
 <html lang="es">
 <head>
 <meta charset="UTF-8">
 <meta name="viewport" content="width=device-width, initial-scale=1.0">
 <title>Diploma EUDDE</title>

 <style>
 *{box-sizing:border-box}
 body{
  margin:0;
  padding:25px;
  background:#f2eef8;
  font-family:Georgia,'Times New Roman',serif;
  color:#33234d;
 }
 .hoja{
  width:100%;
  max-width:1100px;
  min-height:740px;
  margin:0 auto;
  padding:15px;
  background:#fff;
  border:7px double #b58a35;
  box-shadow:0 8px 35px #0002;
 }
 .interior{
  min-height:690px;
  border:2px solid #6b3ba5;
  padding:35px 55px;
  text-align:center;
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
 }
 .logo{
  width:76px;
  height:76px;
  border-radius:50%;
  background:#6428b5;
  color:white;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:36px;
  margin-bottom:12px;
  border:4px solid #d6b45e;
 }
 .institucion{
  font-family:Arial,sans-serif;
  font-size:17px;
  font-weight:bold;
  letter-spacing:5px;
  color:#6428b5;
 }
 .linea{
  width:65%;
  height:2px;
  background:#c5a04d;
  margin:17px auto;
 }
 h1{
  font-size:47px;
  color:#54258e;
  letter-spacing:4px;
  margin:12px 0;
 }
 .subtitulo{
  font-family:Arial,sans-serif;
  letter-spacing:3px;
  font-size:14px;
  color:#a47a2b;
  font-weight:bold;
 }
 .texto{
  font-size:19px;
  line-height:1.7;
  margin:12px 0;
 }
 .nombre{
  font-size:37px;
  color:#6428b5;
  font-weight:bold;
  border-bottom:2px solid #c5a04d;
  padding:5px 30px 12px;
  margin:10px 0;
 }
 .materia{
  max-width:850px;
  font-size:25px;
  color:#4d3371;
  font-weight:bold;
  margin:13px auto;
 }
 .nota{
  font-family:Arial,sans-serif;
  background:#f5f0fc;
  border:1px solid #d6b45e;
  border-radius:30px;
  padding:12px 28px;
  margin:14px;
  font-size:18px;
  color:#54258e;
  font-weight:bold;
 }
 .pie{
  display:flex;
  justify-content:space-around;
  align-items:flex-end;
  width:100%;
  margin-top:30px;
  gap:35px;
  font-family:Arial,sans-serif;
 }
 .firma{
  width:230px;
  border-top:1px solid #6b3ba5;
  padding-top:10px;
  font-size:13px;
 }
 .sello{
  width:90px;
  height:90px;
  border:3px double #b58a35;
  border-radius:50%;
  display:flex;
  align-items:center;
  justify-content:center;
  text-align:center;
  color:#9a742c;
  font-size:12px;
  font-weight:bold;
  transform:rotate(-10deg);
 }
 .codigo{
  position:absolute;
  bottom:12px;
  right:20px;
  font-family:Arial,sans-serif;
  font-size:10px;
  color:#777;
 }
 .acciones{
  text-align:center;
  margin:25px auto;
  font-family:Arial,sans-serif;
 }
 .acciones button{
  padding:13px 25px;
  border:0;
  border-radius:9px;
  background:#6428b5;
  color:white;
  font-weight:bold;
  cursor:pointer;
  font-size:15px;
 }
 @media(max-width:700px){
  body{padding:8px}
  .interior{padding:25px 15px}
  h1{font-size:30px}
  .nombre{font-size:25px}
  .materia{font-size:20px}
  .texto{font-size:16px}
  .pie{gap:10px}
 }
 @page{size:A4 landscape;margin:8mm}
 @media print{
  body{padding:0;background:white}
  .hoja{max-width:none;width:100%;min-height:0;box-shadow:none}
  .interior{min-height:175mm}
  .acciones{display:none}
 }
 </style>
 </head>

 <body>
  <div class="hoja">
   <div class="interior">

    <div class="logo">🎓</div>
    <div class="institucion">EUDDE</div>
    <div class="subtitulo">CAMPUS VIRTUAL</div>

    <div class="linea"></div>

    <div class="subtitulo">RECONOCIMIENTO ACADÉMICO</div>
    <h1>DIPLOMA</h1>

    <p class="texto">Se otorga el presente reconocimiento a:</p>

    <div class="nombre">${escaparHTML(nombre)}</div>

    <p class="texto">
     Por haber completado satisfactoriamente los cinco módulos
     de aprendizaje y aprobado la evaluación final de:
    </p>

    <div class="materia">${escaparHTML(materia.nombre)}</div>

    <div class="nota">CALIFICACIÓN FINAL: ${nota} / 10</div>

    <p class="texto">
     EUDDE Campus Virtual reconoce su dedicación,
     esfuerzo y compromiso con el aprendizaje.
    </p>

    <div class="pie">
     <div class="firma">
      Dirección Académica<br>
      EUDDE Campus Virtual
     </div>

     <div class="sello">
      EUDDE<br>
      APRENDIZAJE<br>
      Y EXCELENCIA
     </div>

     <div class="firma">
      Plataforma Educativa<br>
      EUDDE Campus Virtual
     </div>
    </div>

    <div class="codigo">Código: ${codigo}</div>

   </div>
  </div>

  <div class="acciones">
   <button onclick="window.print()">Imprimir / Guardar como PDF</button>
  </div>
 </body>
 </html>
 `);
 diploma.document.close();
}

/* =========================
   23. FUNCIONES GLOBALES
========================= */

window.mostrarInicio=mostrarInicio;
window.mostrarModulos=mostrarModulos;
window.abrirModulo=abrirModulo;
window.iniciarActividad=iniciarActividad;
window.iniciarExamen=iniciarExamen;
window.mostrarPregunta=mostrarPregunta;
window.siguientePregunta=siguientePregunta;
window.mostrarFormularioDiploma=mostrarFormularioDiploma;
window.generarDiplomaEudde=generarDiplomaEudde;

/* =========================
   24. INICIAR PLATAFORMA
========================= */

document.addEventListener("DOMContentLoaded",()=>{
 estilos();
 prepararCatalogo();
 mostrarInicio();
});
