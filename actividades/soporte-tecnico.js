
/* =====================================================
   EUDDE CAMPUS VIRTUAL
   MATERIA: SOPORTE TÉCNICO Y MANTENIMIENTO
   5 MÓDULOS - 50 PREGUNTAS
===================================================== */

const actividadesSoporteTecnico = {
 materia: "Soporte Técnico y Mantenimiento",

 modulos: [

 {
  nombre: "Fundamentos del soporte técnico",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es el objetivo principal del soporte técnico?",
    opciones:["Ayudar a resolver problemas tecnológicos","Crear videojuegos","Diseñar edificios","Fabricar muebles"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"El soporte técnico ayuda a mantener los equipos informáticos funcionando correctamente.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La persona encargada de ayudar a solucionar problemas tecnológicos se conoce como técnico de ________.",
    respuesta:"soporte"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es un ejemplo de soporte técnico?",
    opciones:["Solucionar un problema de conexión a Internet","Preparar una receta","Pintar una pared","Organizar una excursión"],
    correcta:0
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada concepto con su significado.",
    pares:[
     {concepto:"Soporte preventivo",definicion:"Acciones para evitar problemas futuros"},
     {concepto:"Soporte correctivo",definicion:"Acciones para solucionar una falla existente"},
     {concepto:"Usuario",definicion:"Persona que utiliza un equipo o servicio"}
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La comunicación respetuosa con el usuario es importante durante la atención técnica.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"Antes de solucionar una falla, el técnico debe realizar un ________ para conocer el problema.",
    respuesta:"diagnóstico"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué debe hacer un técnico cuando recibe un reporte de falla?",
    opciones:["Escuchar al usuario e identificar el problema","Ignorar el reporte","Eliminar los archivos del usuario","Cambiar todas las piezas sin revisar"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena las etapas generales de atención de un problema técnico.",
    elementos:[
     "Recibir el reporte del usuario",
     "Identificar los síntomas del problema",
     "Realizar un diagnóstico",
     "Aplicar una solución",
     "Comprobar el funcionamiento"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Registrar las incidencias permite llevar un historial de los problemas atendidos.",
    correcta:true
   }
  ]
 },

 {
  nombre: "Componentes del computador",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Qué componente se considera el cerebro del computador?",
    opciones:["Procesador","Monitor","Teclado","Parlantes"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La memoria RAM almacena temporalmente los datos que utiliza el computador.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La placa principal donde se conectan los componentes se llama placa ________.",
    respuesta:"madre"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada componente con su función.",
    pares:[
     {concepto:"Procesador",definicion:"Ejecuta instrucciones y procesa datos"},
     {concepto:"Memoria RAM",definicion:"Almacena temporalmente datos en uso"},
     {concepto:"Disco SSD",definicion:"Almacena información de forma permanente"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál de estos componentes permite visualizar imágenes?",
    opciones:["Monitor","Procesador","Fuente de poder","Memoria RAM"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La fuente de alimentación proporciona energía eléctrica a los componentes del computador.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"El componente que permite introducir texto mediante teclas es el ________.",
    respuesta:"teclado"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es un dispositivo de almacenamiento?",
    opciones:["Disco duro","Ratón","Monitor","Micrófono"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena las acciones generales para identificar un componente de un computador apagado y desconectado.",
    elementos:[
     "Apagar y desconectar el equipo",
     "Consultar la documentación del equipo",
     "Identificar visualmente el componente",
     "Comparar sus características",
     "Registrar la información encontrada"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La placa madre permite la comunicación entre diferentes componentes del computador.",
    correcta:true
   }
  ]
 },

 {
  nombre: "Mantenimiento preventivo",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Qué busca el mantenimiento preventivo?",
    opciones:["Reducir la posibilidad de fallas","Eliminar el sistema operativo","Dañar los componentes","Borrar todos los documentos"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"El mantenimiento preventivo se realiza antes de que aparezcan algunas fallas.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La revisión periódica de un equipo ayuda a prevenir posibles ________.",
    respuesta:"fallas"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada acción con su finalidad.",
    pares:[
     {concepto:"Revisión física",definicion:"Identificar daños o problemas visibles"},
     {concepto:"Actualización",definicion:"Mantener el software al día"},
     {concepto:"Limpieza",definicion:"Retirar polvo y suciedad de forma segura"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué se debe hacer antes de realizar una limpieza física del computador?",
    opciones:["Apagarlo y desconectarlo de la corriente","Abrir programas","Descargar archivos","Aumentar el brillo"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La acumulación de polvo puede afectar la ventilación y temperatura del equipo.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"El mantenimiento que busca evitar problemas antes de que ocurran se llama mantenimiento ________.",
    respuesta:"preventivo"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Cuál es una buena práctica de mantenimiento?",
    opciones:["Mantener actualizado el sistema","Ignorar las alertas de seguridad","Bloquear las salidas de ventilación","Desconectar el equipo mientras trabaja"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena las etapas generales de un mantenimiento preventivo.",
    elementos:[
     "Planificar la revisión del equipo",
     "Apagar y desconectar el computador",
     "Realizar la inspección y limpieza segura",
     "Revisar el estado del software",
     "Registrar las tareas realizadas"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"El mantenimiento preventivo puede ayudar a prolongar la vida útil de los equipos.",
    correcta:true
   }
  ]
 },

 {
  nombre: "Mantenimiento correctivo",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Qué es el mantenimiento correctivo?",
    opciones:["El proceso de solucionar una falla que ya existe","Una actividad para decorar el computador","Un método para crear documentos","Una forma de cambiar el fondo de pantalla"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"El mantenimiento correctivo se aplica cuando un equipo presenta un problema.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"El mantenimiento que corrige una falla existente se denomina mantenimiento ________.",
    respuesta:"correctivo"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona el problema con su posible categoría.",
    pares:[
     {concepto:"Sistema que no inicia",definicion:"Problema de software o arranque"},
     {concepto:"Teclado que no responde",definicion:"Problema de hardware o conexión"},
     {concepto:"Programa que se cierra",definicion:"Problema de software"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué debe realizarse antes de reemplazar un componente?",
    opciones:["Diagnosticar y confirmar la falla","Comprar cualquier pieza","Eliminar todos los programas","Cambiar la configuración sin revisar"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Una falla de software siempre significa que existe un daño físico en el computador.",
    correcta:false
   },
   {
    tipo:"completar",
    pregunta:"El proceso de encontrar la causa de un problema se llama ________.",
    respuesta:"diagnóstico"
   },
   {
    tipo:"seleccion",
    pregunta:"Si una aplicación presenta errores, ¿qué conviene hacer primero?",
    opciones:["Revisar el error y comprobar sus posibles causas","Cambiar el monitor","Reemplazar la memoria RAM sin revisar","Desconectar todos los dispositivos permanentemente"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena un proceso general de mantenimiento correctivo.",
    elementos:[
     "Recibir el reporte de la falla",
     "Examinar los síntomas",
     "Identificar la causa",
     "Aplicar la corrección adecuada",
     "Comprobar que el equipo funcione"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Después de corregir una falla, es importante comprobar que el equipo funcione correctamente.",
    correcta:true
   }
  ]
 },

 {
  nombre: "Atención y solución de problemas",
  actividades: [
   {
    tipo:"seleccion",
    pregunta:"¿Qué característica es importante al atender a un usuario?",
    opciones:["Escuchar con atención y explicar claramente","Interrumpir constantemente","Ignorar sus preguntas","Utilizar palabras confusas"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"Documentar una solución puede ayudar a resolver problemas similares en el futuro.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"El documento donde se registra un problema técnico puede llamarse reporte de ________.",
    respuesta:"incidencia"
   },
   {
    tipo:"relacionar",
    pregunta:"Relaciona cada concepto con su utilidad.",
    pares:[
     {concepto:"Reporte técnico",definicion:"Registra la información de una incidencia"},
     {concepto:"Usuario",definicion:"Persona que solicita ayuda técnica"},
     {concepto:"Solución",definicion:"Acción aplicada para resolver el problema"}
    ]
   },
   {
    tipo:"seleccion",
    pregunta:"¿Por qué es importante explicar la solución al usuario?",
    opciones:["Para que comprenda el problema y las acciones realizadas","Para evitar que conozca el resultado","Para confundirlo","Para ocultar información"],
    correcta:0
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La atención técnica debe ser respetuosa y organizada.",
    correcta:true
   },
   {
    tipo:"completar",
    pregunta:"La información que permite conocer qué ocurrió, cuándo y cómo se solucionó debe quedar ________.",
    respuesta:"registrada"
   },
   {
    tipo:"seleccion",
    pregunta:"¿Qué se debe hacer si un problema supera los conocimientos del técnico?",
    opciones:["Solicitar apoyo o escalar el caso","Inventar una solución","Ignorar al usuario","Borrar el reporte"],
    correcta:0
   },
   {
    tipo:"ordenar",
    pregunta:"Ordena las etapas de atención de una incidencia técnica.",
    elementos:[
     "Escuchar la solicitud del usuario",
     "Registrar los detalles del problema",
     "Analizar y diagnosticar la falla",
     "Aplicar o solicitar la solución",
     "Informar al usuario y cerrar el caso"
    ]
   },
   {
    tipo:"verdadero_falso",
    pregunta:"La documentación técnica permite conservar información útil sobre las soluciones aplicadas.",
    correcta:true
   }
  ]
 }

 ]
};

if (typeof window !== "undefined") {
 window.actividadesSoporteTecnico = actividadesSoporteTecnico;
}
