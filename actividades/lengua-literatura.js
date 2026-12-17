
const actividadesLenguaLiteratura = {
  materia: "Lengua y Literatura",

  modulos: [
    {
      nombre: "Comunicación y lenguaje",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la comunicación?", opciones: ["Proceso mediante el cual se intercambian mensajes e información", "Una operación matemática", "Una figura geométrica", "Un programa informático"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La comunicación puede ser verbal y no verbal.", correcta: true },
        { tipo: "completar", pregunta: "La persona que envía un mensaje se llama ________.", respuesta: "emisor" },
        { tipo: "seleccion", pregunta: "¿Quién recibe e interpreta el mensaje?", opciones: ["Receptor", "Emisor", "Canal", "Código"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona los elementos de la comunicación.", pares: [{ concepto: "Emisor", definicion: "Persona que envía el mensaje" }, { concepto: "Receptor", definicion: "Persona que recibe el mensaje" }, { concepto: "Canal", definicion: "Medio por el que se transmite el mensaje" }] },
        { tipo: "verdadero_falso", pregunta: "Los gestos y las expresiones faciales forman parte de la comunicación no verbal.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de comunicación escrita?", opciones: ["Una carta", "Un saludo con la mano", "Una sonrisa", "Un aplauso"], correcta: 0 },
        { tipo: "completar", pregunta: "El sistema de signos utilizado para transmitir un mensaje se llama ________.", respuesta: "código" },
        { tipo: "ordenar", pregunta: "Ordena los elementos de un proceso básico de comunicación.", elementos: ["El emisor tiene una idea", "El emisor elabora el mensaje", "El mensaje se transmite por un canal", "El receptor recibe e interpreta el mensaje"] },
        { tipo: "seleccion", pregunta: "¿Cuál es la principal función del lenguaje en la comunicación?", opciones: ["Expresar y transmitir ideas", "Realizar cálculos", "Medir distancias", "Almacenar archivos"], correcta: 0 }
      ]
    },

    {
      nombre: "Tipos de textos y comprensión lectora",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué caracteriza a un texto narrativo?", opciones: ["Cuenta acontecimientos reales o imaginarios", "Presenta únicamente instrucciones", "Expone solamente fórmulas", "Incluye exclusivamente números"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Un texto descriptivo presenta características de personas, lugares u objetos.", correcta: true },
        { tipo: "completar", pregunta: "El texto ________ presenta información y explica un tema.", respuesta: "expositivo" },
        { tipo: "seleccion", pregunta: "¿Qué tipo de texto busca defender una opinión mediante argumentos?", opciones: ["Argumentativo", "Narrativo", "Descriptivo", "Instructivo"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada tipo de texto.", pares: [{ concepto: "Narrativo", definicion: "Relata acontecimientos" }, { concepto: "Descriptivo", definicion: "Explica características" }, { concepto: "Instructivo", definicion: "Indica pasos para realizar una actividad" }] },
        { tipo: "verdadero_falso", pregunta: "La idea principal expresa el contenido más importante de un texto.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer para comprender mejor una lectura?", opciones: ["Identificar las ideas principales y secundarias", "Leer sin prestar atención", "Ignorar el título", "Evitar buscar el significado de palabras desconocidas"], correcta: 0 },
        { tipo: "completar", pregunta: "La comprensión ________ permite interpretar y analizar lo que se lee.", respuesta: "lectora" },
        { tipo: "ordenar", pregunta: "Ordena las etapas de una lectura comprensiva.", elementos: ["Observar el título y el tema", "Leer atentamente el contenido", "Identificar las ideas principales", "Elaborar una conclusión"] },
        { tipo: "seleccion", pregunta: "¿Qué es un resumen?", opciones: ["Una exposición breve de las ideas principales", "Una copia completa del texto", "Una lista de palabras sin relación", "Una opinión sin fundamento"], correcta: 0 }
      ]
    },

    {
      nombre: "Literatura y movimientos literarios",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la literatura?", opciones: ["Una expresión artística mediante el lenguaje", "Una ciencia que estudia los números", "Una técnica de programación", "Un instrumento musical"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La literatura puede expresar sentimientos, ideas y experiencias humanas.", correcta: true },
        { tipo: "completar", pregunta: "El género ________ presenta acontecimientos mediante un narrador.", respuesta: "narrativo" },
        { tipo: "seleccion", pregunta: "¿Qué caracteriza al género lírico?", opciones: ["Expresa sentimientos y emociones", "Presenta instrucciones técnicas", "Explica experimentos", "Describe operaciones matemáticas"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada género literario.", pares: [{ concepto: "Narrativo", definicion: "Relata historias y acontecimientos" }, { concepto: "Lírico", definicion: "Expresa emociones y sentimientos" }, { concepto: "Dramático", definicion: "Está destinado principalmente a la representación teatral" }] },
        { tipo: "verdadero_falso", pregunta: "El Neoclasicismo valoraba la razón, el orden y la claridad.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué movimiento artístico destacó la razón y las reglas clásicas?", opciones: ["Neoclasicismo", "Romanticismo", "Surrealismo", "Modernismo"], correcta: 0 },
        { tipo: "completar", pregunta: "El ________ es la persona o voz que cuenta los acontecimientos de una narración.", respuesta: "narrador" },
        { tipo: "ordenar", pregunta: "Ordena las partes generales de una narración.", elementos: ["Inicio o planteamiento", "Desarrollo o nudo", "Clímax o momento de mayor tensión", "Desenlace"] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de género dramático?", opciones: ["Una obra de teatro", "Una tabla estadística", "Un manual de instrucciones", "Una noticia científica"], correcta: 0 }
      ]
    },

    {
      nombre: "Gramática y ortografía",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es un sustantivo?", opciones: ["Palabra que nombra personas, animales, lugares o cosas", "Palabra que expresa una acción", "Signo de puntuación", "Conector textual"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Los verbos expresan acciones, estados o procesos.", correcta: true },
        { tipo: "completar", pregunta: "El ________ es la palabra que expresa una acción o estado.", respuesta: "verbo" },
        { tipo: "seleccion", pregunta: "¿Cuál de estas palabras es un adjetivo?", opciones: ["Hermoso", "Correr", "Mesa", "Ayer"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada categoría gramatical.", pares: [{ concepto: "Sustantivo", definicion: "Nombra seres, objetos o lugares" }, { concepto: "Adjetivo", definicion: "Expresa características del sustantivo" }, { concepto: "Verbo", definicion: "Expresa acciones, estados o procesos" }] },
        { tipo: "verdadero_falso", pregunta: "Las palabras agudas llevan tilde cuando terminan en vocal, n o s.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál palabra está escrita correctamente?", opciones: ["Árbol", "Arvol", "Arból", "Harbol"], correcta: 0 },
        { tipo: "completar", pregunta: "Los signos de interrogación se utilizan para formular ________.", respuesta: "preguntas" },
        { tipo: "ordenar", pregunta: "Ordena las palabras para formar una oración.", elementos: ["Los estudiantes", "aprenden", "nuevos conocimientos", "en el aula"] },
        { tipo: "seleccion", pregunta: "¿Qué signo se utiliza normalmente para separar elementos de una enumeración?", opciones: ["Coma", "Punto final", "Signo de interrogación", "Guion largo"], correcta: 0 }
      ]
    },

    {
      nombre: "Producción de textos y argumentación",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es un ensayo argumentativo?", opciones: ["Un texto que presenta una postura y la defiende con argumentos", "Una lista de palabras", "Una historia sin organización", "Un texto formado solo por imágenes"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Una opinión puede fortalecerse mediante argumentos y ejemplos.", correcta: true },
        { tipo: "completar", pregunta: "La idea que se defiende en un texto argumentativo se llama ________.", respuesta: "tesis" },
        { tipo: "seleccion", pregunta: "¿Qué función cumple la conclusión?", opciones: ["Cerrar el texto y presentar una reflexión final", "Introducir un tema sin desarrollarlo", "Cambiar el tema", "Repetir palabras sin sentido"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona las partes de un ensayo.", pares: [{ concepto: "Introducción", definicion: "Presenta el tema y la postura" }, { concepto: "Desarrollo", definicion: "Expone argumentos y ejemplos" }, { concepto: "Conclusión", definicion: "Resume las ideas y cierra el texto" }] },
        { tipo: "verdadero_falso", pregunta: "Los argumentos deben relacionarse con la tesis que se defiende.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál es una característica de un buen texto?", opciones: ["Claridad, coherencia y buena organización", "Ideas desordenadas", "Ausencia de puntuación", "Repetición constante de palabras"], correcta: 0 },
        { tipo: "completar", pregunta: "La ________ permite conectar las ideas de manera lógica dentro de un texto.", respuesta: "coherencia" },
        { tipo: "ordenar", pregunta: "Ordena el proceso para elaborar un ensayo.", elementos: ["Elegir y delimitar el tema", "Definir una postura o tesis", "Investigar y organizar argumentos", "Redactar y revisar el texto"] },
        { tipo: "seleccion", pregunta: "¿Qué se debe hacer antes de entregar un texto escrito?", opciones: ["Revisar ortografía, puntuación y organización", "Eliminar todos los signos", "Ignorar los errores", "Cambiar el tema sin revisar"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesLenguaLiteratura = actividadesLenguaLiteratura;
}
