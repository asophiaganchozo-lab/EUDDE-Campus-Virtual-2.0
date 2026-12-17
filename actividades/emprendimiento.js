
const actividadesEmprendimiento = {
  materia: "Emprendimiento y Gestión",

  modulos: [
    {
      nombre: "Fundamentos del emprendimiento",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es emprender?", opciones: ["Crear o desarrollar una idea para convertirla en un proyecto", "Copiar un negocio sin cambios", "Evitar cualquier planificación"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Un emprendedor identifica necesidades y busca soluciones.", correcta: true },
        { tipo: "completar", pregunta: "La persona que inicia un proyecto o negocio se llama ________.", respuesta: "emprendedor" },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su significado.", pares: [{ concepto: "Emprendedor", definicion: "Persona que impulsa una idea o proyecto" }, { concepto: "Innovación", definicion: "Introducción de mejoras o ideas nuevas" }, { concepto: "Emprendimiento", definicion: "Proceso de desarrollar una iniciativa" }] },
        { tipo: "ordenar", pregunta: "Ordena las etapas iniciales de un emprendimiento.", elementos: ["Identificar una necesidad", "Proponer una idea", "Planificar el proyecto", "Poner en marcha la iniciativa"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una característica de un emprendedor?", opciones: ["Responsabilidad", "Desorganización", "Falta de iniciativa"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La creatividad ayuda a encontrar nuevas soluciones.", correcta: true },
        { tipo: "completar", pregunta: "La capacidad de crear ideas diferentes se conoce como ________.", respuesta: "creatividad" },
        { tipo: "relacionar", pregunta: "Relaciona las habilidades.", pares: [{ concepto: "Liderazgo", definicion: "Guiar y motivar a un equipo" }, { concepto: "Organización", definicion: "Distribuir tareas y recursos" }, { concepto: "Comunicación", definicion: "Compartir información claramente" }] },
        { tipo: "verdadero_falso", pregunta: "Un emprendimiento siempre necesita planificación.", correcta: true }
      ]
    },

    {
      nombre: "Ideas y oportunidades de negocio",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es una idea de negocio?", opciones: ["Una propuesta para ofrecer un producto o servicio", "Una lista de gastos personales", "Una actividad sin objetivo"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Observar las necesidades de las personas puede ayudar a encontrar oportunidades.", correcta: true },
        { tipo: "completar", pregunta: "El grupo de personas al que se dirige un producto se llama mercado ________.", respuesta: "objetivo" },
        { tipo: "relacionar", pregunta: "Relaciona los conceptos.", pares: [{ concepto: "Producto", definicion: "Bien que se ofrece a los clientes" }, { concepto: "Servicio", definicion: "Actividad que satisface una necesidad" }, { concepto: "Cliente", definicion: "Persona que adquiere un producto o servicio" }] },
        { tipo: "ordenar", pregunta: "Ordena el proceso para reconocer una oportunidad.", elementos: ["Observar una necesidad", "Investigar posibles soluciones", "Evaluar la idea", "Seleccionar una propuesta"] },
        { tipo: "seleccion", pregunta: "¿Qué permite conocer una investigación de mercado?", opciones: ["Las necesidades y preferencias de los clientes", "La contraseña de los usuarios", "El color de todos los edificios"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Una buena idea debe responder a una necesidad o problema.", correcta: true },
        { tipo: "completar", pregunta: "La persona que compra un producto es el ________.", respuesta: "cliente" },
        { tipo: "relacionar", pregunta: "Relaciona cada herramienta.", pares: [{ concepto: "Encuesta", definicion: "Recoge opiniones mediante preguntas" }, { concepto: "Observación", definicion: "Permite identificar comportamientos y necesidades" }, { concepto: "Entrevista", definicion: "Obtiene información mediante una conversación" }] },
        { tipo: "verdadero_falso", pregunta: "Todas las ideas de negocio deben evaluarse antes de desarrollarse.", correcta: true }
      ]
    },

    {
      nombre: "Plan de negocio",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es un plan de negocio?", opciones: ["Documento que organiza los objetivos y actividades de un emprendimiento", "Una publicidad sin información", "Una lista de nombres"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "El plan de negocio ayuda a organizar los recursos y las actividades.", correcta: true },
        { tipo: "completar", pregunta: "El documento que organiza cómo funcionará un emprendimiento se llama plan de ________.", respuesta: "negocio" },
        { tipo: "relacionar", pregunta: "Relaciona las partes del plan.", pares: [{ concepto: "Objetivos", definicion: "Resultados que se desean alcanzar" }, { concepto: "Presupuesto", definicion: "Estimación de ingresos y gastos" }, { concepto: "Marketing", definicion: "Acciones para dar a conocer la oferta" }] },
        { tipo: "ordenar", pregunta: "Ordena los pasos básicos para elaborar un plan.", elementos: ["Definir la idea", "Establecer objetivos", "Analizar el mercado", "Organizar recursos y actividades"] },
        { tipo: "seleccion", pregunta: "¿Para qué sirven los objetivos?", opciones: ["Para orientar las acciones del proyecto", "Para evitar responsabilidades", "Para eliminar la planificación"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Un plan de negocio puede modificarse cuando cambian las condiciones.", correcta: true },
        { tipo: "completar", pregunta: "Los recursos que se necesitan para realizar una actividad deben ser ________.", respuesta: "organizados" },
        { tipo: "relacionar", pregunta: "Relaciona cada elemento.", pares: [{ concepto: "Misión", definicion: "Razón de ser del emprendimiento" }, { concepto: "Visión", definicion: "Lo que se espera alcanzar en el futuro" }, { concepto: "Estrategia", definicion: "Acciones para cumplir los objetivos" }] },
        { tipo: "verdadero_falso", pregunta: "La planificación permite anticipar necesidades y dificultades.", correcta: true }
      ]
    },

    {
      nombre: "Costos, ingresos y presupuesto",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es un costo?", opciones: ["Valor de los recursos utilizados para producir u ofrecer algo", "Dinero que se recibe como regalo", "Cantidad de clientes"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Los ingresos representan el dinero que recibe un emprendimiento.", correcta: true },
        { tipo: "completar", pregunta: "El dinero que se obtiene por las ventas se conoce como ________.", respuesta: "ingresos" },
        { tipo: "relacionar", pregunta: "Relaciona los conceptos financieros.", pares: [{ concepto: "Costo fijo", definicion: "Se mantiene estable durante un período" }, { concepto: "Costo variable", definicion: "Cambia según la producción o actividad" }, { concepto: "Presupuesto", definicion: "Plan de ingresos y gastos" }] },
        { tipo: "ordenar", pregunta: "Ordena la elaboración de un presupuesto sencillo.", elementos: ["Identificar los ingresos", "Anotar los gastos", "Calcular la diferencia", "Revisar el presupuesto"] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de costo fijo?", opciones: ["Alquiler mensual del local", "Material adicional por cada producto", "Empaque de cada unidad"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Un presupuesto ayuda a controlar el dinero disponible.", correcta: true },
        { tipo: "completar", pregunta: "Cuando los ingresos superan los gastos, existe una ________.", respuesta: "ganancia" },
        { tipo: "relacionar", pregunta: "Relaciona las operaciones.", pares: [{ concepto: "Ingresos", definicion: "Dinero recibido" }, { concepto: "Gastos", definicion: "Dinero utilizado" }, { concepto: "Ganancia", definicion: "Diferencia positiva entre ingresos y gastos" }] },
        { tipo: "verdadero_falso", pregunta: "Registrar los gastos permite conocer mejor la situación económica del negocio.", correcta: true }
      ]
    },

    {
      nombre: "Marketing y gestión empresarial",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es el marketing?", opciones: ["Conjunto de actividades para conocer clientes y dar a conocer productos", "Un método para eliminar clientes", "Una forma de evitar la comunicación"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La publicidad permite informar sobre productos y servicios.", correcta: true },
        { tipo: "completar", pregunta: "La imagen y el nombre que identifican a un negocio forman parte de su ________.", respuesta: "marca" },
        { tipo: "relacionar", pregunta: "Relaciona los conceptos.", pares: [{ concepto: "Publicidad", definicion: "Comunicación para promocionar una oferta" }, { concepto: "Marca", definicion: "Identidad que distingue un negocio" }, { concepto: "Cliente", definicion: "Persona a quien se dirige la oferta" }] },
        { tipo: "ordenar", pregunta: "Ordena una actividad básica de promoción.", elementos: ["Identificar el público objetivo", "Definir el mensaje", "Elegir el medio de comunicación", "Publicar y evaluar resultados"] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de marketing digital?", opciones: ["Publicar información de un producto en redes sociales", "Guardar documentos sin compartirlos", "Apagar todos los equipos"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La atención al cliente influye en la imagen de una empresa.", correcta: true },
        { tipo: "completar", pregunta: "La organización y dirección de las actividades de una empresa se conoce como ________ empresarial.", respuesta: "gestion" },
        { tipo: "relacionar", pregunta: "Relaciona las áreas.", pares: [{ concepto: "Ventas", definicion: "Proceso de ofrecer y comercializar productos" }, { concepto: "Administración", definicion: "Organización de recursos y actividades" }, { concepto: "Atención al cliente", definicion: "Ayuda y orientación a los compradores" }] },
        { tipo: "verdadero_falso", pregunta: "Evaluar los resultados de una campaña ayuda a mejorar futuras promociones.", correcta: true }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesEmprendimiento = actividadesEmprendimiento;
}
