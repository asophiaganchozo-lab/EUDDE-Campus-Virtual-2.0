
/* =====================================================
   EUDDE CAMPUS VIRTUAL
   MATERIA: REDES Y CONECTIVIDAD
   5 MÓDULOS - 50 PREGUNTAS
   10 ACTIVIDADES POR MÓDULO
===================================================== */

const actividadesRedesConectividad = {
 materia: "Redes y Conectividad",

 modulos: [

 // ==========================================
 // MÓDULO 1: FUNDAMENTOS DE REDES
 // ==========================================

 {
  nombre: "Fundamentos de redes",
  actividades: [

  {
   tipo: "seleccion",
   pregunta: "¿Qué es una red informática?",
   opciones: [
    "Un conjunto de dispositivos conectados para compartir información",
    "Un programa para editar imágenes",
    "Un dispositivo de almacenamiento",
    "Un sistema operativo"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Una red informática permite compartir archivos y recursos entre dispositivos.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "Una red informática conecta varios dispositivos para intercambiar ________.",
   respuesta: "información"
  },
  {
   tipo: "seleccion",
   pregunta: "¿Cuál es una ventaja de utilizar redes informáticas?",
   opciones: [
    "Compartir recursos y facilitar la comunicación",
    "Eliminar todos los archivos",
    "Evitar el uso de computadoras",
    "Desactivar Internet"
   ],
   correcta: 0
  },
  {
   tipo: "relacionar",
   pregunta: "Relaciona cada tipo de red con su característica.",
   pares: [
    { concepto: "LAN", definicion: "Red de área local" },
    { concepto: "MAN", definicion: "Red de área metropolitana" },
    { concepto: "WAN", definicion: "Red de área amplia" }
   ]
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Una red LAN suele utilizarse en espacios pequeños como una casa o una institución.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "La red que conecta dispositivos dentro de un área geográfica amplia se llama ________.",
   respuesta: "WAN"
  },
  {
   tipo: "seleccion",
   pregunta: "¿Cuál de los siguientes es un ejemplo de red LAN?",
   opciones: [
    "La red de computadoras de un laboratorio escolar",
    "La conexión entre continentes",
    "Una red mundial de satélites",
    "Un sistema de televisión"
   ],
   correcta: 0
  },
  {
   tipo: "ordenar",
   pregunta: "Ordena los pasos generales para compartir un archivo mediante una red.",
   elementos: [
    "Conectar los dispositivos a la red",
    "Seleccionar el archivo que se compartirá",
    "Configurar los permisos de acceso",
    "Permitir que el otro dispositivo acceda al archivo"
   ]
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Las redes informáticas pueden conectar computadoras, impresoras y teléfonos.",
   correcta: true
  }

  ]
 },

 // ==========================================
 // MÓDULO 2: MODELOS DE COMUNICACIÓN
 // ==========================================

 {
  nombre: "Modelos de comunicación",
  actividades: [

  {
   tipo: "seleccion",
   pregunta: "¿Qué representa el modelo OSI?",
   opciones: [
    "Un modelo de referencia para comprender la comunicación en redes",
    "Un programa para crear documentos",
    "Un tipo de memoria",
    "Un lenguaje de programación"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "El modelo OSI está organizado en siete capas.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "El modelo OSI tiene ________ capas.",
   respuesta: "siete"
  },
  {
   tipo: "relacionar",
   pregunta: "Relaciona cada concepto con su función.",
   pares: [
    { concepto: "Dirección IP", definicion: "Identifica una interfaz dentro de una red IP" },
    { concepto: "Protocolo", definicion: "Reglas para intercambiar información" },
    { concepto: "TCP", definicion: "Protocolo que proporciona transporte confiable" }
   ]
  },
  {
   tipo: "seleccion",
   pregunta: "¿Qué significa la sigla IP?",
   opciones: [
    "Internet Protocol",
    "Internal Program",
    "Information Process",
    "Internet Personal"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "TCP e IP son conceptos relacionados con la comunicación en redes.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "El modelo de comunicación utilizado ampliamente en Internet es TCP/________.",
   respuesta: "IP"
  },
  {
   tipo: "seleccion",
   pregunta: "¿Cuál es una función de los protocolos de red?",
   opciones: [
    "Establecer reglas para la comunicación",
    "Aumentar el tamaño de la pantalla",
    "Crear documentos de texto",
    "Reemplazar el procesador"
   ],
   correcta: 0
  },
  {
   tipo: "ordenar",
   pregunta: "Ordena las capas del modelo OSI desde la capa física hasta la de aplicación.",
   elementos: [
    "Física",
    "Enlace de datos",
    "Red",
    "Transporte",
    "Sesión",
    "Presentación",
    "Aplicación"
   ]
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Los protocolos permiten que diferentes dispositivos puedan comunicarse siguiendo reglas comunes.",
   correcta: true
  }

  ]
 },

 // ==========================================
 // MÓDULO 3: DISPOSITIVOS DE RED
 // ==========================================

 {
  nombre: "Dispositivos de red",
  actividades: [

  {
   tipo: "seleccion",
   pregunta: "¿Cuál es la función principal de un router?",
   opciones: [
    "Conectar redes diferentes y dirigir paquetes de datos",
    "Imprimir documentos",
    "Reproducir música",
    "Guardar fotografías"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Un switch permite conectar varios dispositivos dentro de una red local.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "El dispositivo que permite conectar varios equipos dentro de una red local se llama ________.",
   respuesta: "switch"
  },
  {
   tipo: "relacionar",
   pregunta: "Relaciona cada dispositivo con su función.",
   pares: [
    { concepto: "Router", definicion: "Dirige datos entre redes" },
    { concepto: "Switch", definicion: "Conecta dispositivos dentro de una LAN" },
    { concepto: "Punto de acceso", definicion: "Permite conectar dispositivos mediante Wi-Fi" }
   ]
  },
  {
   tipo: "seleccion",
   pregunta: "¿Qué dispositivo permite conectar equipos a una red inalámbrica?",
   opciones: [
    "Punto de acceso",
    "Teclado",
    "Monitor",
    "Escáner"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Los cables Ethernet son un medio de transmisión utilizado en redes.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "La tecnología inalámbrica utilizada para conectar dispositivos a una red se conoce como ________.",
   respuesta: "Wi-Fi"
  },
  {
   tipo: "seleccion",
   pregunta: "¿Cuál es un ejemplo de medio de transmisión guiado?",
   opciones: [
    "Cable de fibra óptica",
    "Ondas de radio",
    "Señal inalámbrica",
    "Bluetooth"
   ],
   correcta: 0
  },
  {
   tipo: "ordenar",
   pregunta: "Ordena los pasos generales para conectar un equipo a una red Wi-Fi.",
   elementos: [
    "Activar la conexión Wi-Fi",
    "Buscar las redes disponibles",
    "Seleccionar la red correspondiente",
    "Ingresar la contraseña si es necesaria",
    "Comprobar la conexión"
   ]
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Un router doméstico puede permitir que varios dispositivos compartan una conexión a Internet.",
   correcta: true
  }

  ]
 },

 // ==========================================
 // MÓDULO 4: CONFIGURACIÓN DE REDES
 // ==========================================

 {
  nombre: "Configuración de redes",
  actividades: [

  {
   tipo: "seleccion",
   pregunta: "¿Qué es una dirección IP?",
   opciones: [
    "Un identificador asignado a una interfaz de red",
    "El nombre de un programa",
    "Una contraseña de correo",
    "Un tipo de archivo"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "La máscara de subred permite identificar qué parte de una dirección IP corresponde a la red y cuál al dispositivo.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "La dirección que identifica un dispositivo en una red IP se llama dirección ________.",
   respuesta: "IP"
  },
  {
   tipo: "relacionar",
   pregunta: "Relaciona cada concepto con su significado.",
   pares: [
    { concepto: "Dirección IP", definicion: "Identificador de una interfaz de red" },
    { concepto: "Máscara de subred", definicion: "Distingue la parte de red y la de host" },
    { concepto: "Puerta de enlace", definicion: "Permite comunicarse con otras redes" }
   ]
  },
  {
   tipo: "seleccion",
   pregunta: "¿Cuál es una función de la puerta de enlace predeterminada?",
   opciones: [
    "Facilitar la comunicación con redes externas",
    "Cambiar el idioma del computador",
    "Aumentar la memoria RAM",
    "Eliminar programas"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Dos dispositivos necesitan una configuración de red compatible para comunicarse correctamente dentro de una misma red IP.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "La herramienta que permite comprobar la conectividad mediante mensajes de solicitud y respuesta es ________.",
   respuesta: "ping"
  },
  {
   tipo: "seleccion",
   pregunta: "¿Qué herramienta permite consultar información de configuración IP en Windows?",
   opciones: [
    "ipconfig",
    "paint",
    "notepad",
    "calc"
   ],
   correcta: 0
  },
  {
   tipo: "ordenar",
   pregunta: "Ordena los pasos para comprobar la conexión de un equipo.",
   elementos: [
    "Verificar que el equipo esté conectado a la red",
    "Consultar la configuración IP",
    "Comprobar la puerta de enlace",
    "Realizar una prueba de conectividad",
    "Analizar el resultado obtenido"
   ]
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Una configuración IP incorrecta puede impedir la comunicación de un dispositivo con la red.",
   correcta: true
  }

  ]
 },

 // ==========================================
 // MÓDULO 5: ADMINISTRACIÓN DE REDES
 // ==========================================

 {
  nombre: "Administración de redes",
  actividades: [

  {
   tipo: "seleccion",
   pregunta: "¿Cuál es el objetivo principal de administrar una red?",
   opciones: [
    "Mantener su funcionamiento, rendimiento y disponibilidad",
    "Eliminar todos los dispositivos",
    "Evitar la comunicación",
    "Desactivar los servicios de red"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "El monitoreo de redes ayuda a identificar problemas de funcionamiento.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "La observación continua del funcionamiento de una red se conoce como ________.",
   respuesta: "monitoreo"
  },
  {
   tipo: "relacionar",
   pregunta: "Relaciona cada actividad con su finalidad.",
   pares: [
    { concepto: "Monitoreo", definicion: "Observar el estado y rendimiento de la red" },
    { concepto: "Diagnóstico", definicion: "Identificar las causas de un problema" },
    { concepto: "Mantenimiento", definicion: "Conservar el funcionamiento adecuado" }
   ]
  },
  {
   tipo: "seleccion",
   pregunta: "¿Qué se debe hacer cuando una computadora pierde conexión con la red?",
   opciones: [
    "Revisar la conexión y diagnosticar el problema",
    "Eliminar todos sus documentos",
    "Desinstalar cualquier programa",
    "Apagar permanentemente el equipo"
   ],
   correcta: 0
  },
  {
   tipo: "verdadero_falso",
   pregunta: "Mantener los equipos y programas actualizados contribuye a mejorar la seguridad de una red.",
   correcta: true
  },
  {
   tipo: "completar",
   pregunta: "Las medidas que protegen una red frente a accesos no autorizados forman parte de la ________ de red.",
   respuesta: "seguridad"
  },
  {
   tipo: "seleccion",
   pregunta: "¿Por qué es importante documentar los problemas de una red?",
   opciones: [
    "Para registrar fallas, soluciones y cambios realizados",
    "Para ocupar espacio innecesario",
    "Para impedir futuras revisiones",
    "Para borrar los registros del sistema"
   ],
   correcta: 0
  },
  {
   tipo: "ordenar",
   pregunta: "Ordena un proceso general de diagnóstico de una falla de red.",
   elementos: [
    "Identificar el problema reportado",
    "Revisar las conexiones y el estado de los equipos",
    "Realizar pruebas de conectividad",
    "Determinar la posible causa",
    "Aplicar una solución y verificar el resultado"
   ]
  },
  {
   tipo: "verdadero_falso",
   pregunta: "La documentación facilita el mantenimiento y la administración de una red informática.",
   correcta: true
  }

  ]
 }

 ]
};

if (typeof window !== "undefined") {
 window.actividadesRedesConectividad = actividadesRedesConectividad;
}
