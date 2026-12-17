
const actividadesInteligenciaArtificial = {
  materia: "Inteligencia Artificial Aplicada",

  modulos: [
    {
      nombre: "Introducción a la inteligencia artificial",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la inteligencia artificial?", opciones: ["Tecnología que permite a las máquinas realizar tareas que requieren capacidades inteligentes", "Un dispositivo para imprimir", "Un sistema de almacenamiento físico", "Un lenguaje exclusivo de internet"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La inteligencia artificial puede analizar datos y reconocer patrones.", correcta: true },
        { tipo: "completar", pregunta: "La inteligencia artificial también se conoce como ________.", respuesta: "IA" },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de inteligencia artificial?", opciones: ["Un asistente virtual que responde preguntas", "Una silla de madera", "Un cuaderno", "Un cable de corriente"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su descripción.", pares: [{ concepto: "Inteligencia artificial", definicion: "Tecnología que realiza tareas asociadas con la inteligencia humana" }, { concepto: "Algoritmo", definicion: "Conjunto de instrucciones para resolver un problema" }, { concepto: "Automatización", definicion: "Realización de tareas con poca intervención humana" }] },
        { tipo: "verdadero_falso", pregunta: "La inteligencia artificial se utiliza únicamente en los videojuegos.", correcta: false },
        { tipo: "seleccion", pregunta: "¿En qué área puede utilizarse la inteligencia artificial?", opciones: ["Educación", "Medicina", "Transporte", "Todas las anteriores"], correcta: 3 },
        { tipo: "completar", pregunta: "Los sistemas de IA pueden ayudar a resolver diferentes tipos de ________.", respuesta: "problemas" },
        { tipo: "ordenar", pregunta: "Ordena un proceso básico de uso de una herramienta de IA.", elementos: ["Identificar la tarea que se necesita realizar", "Elegir una herramienta adecuada", "Ingresar una instrucción clara", "Revisar el resultado obtenido"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una característica de la IA?", opciones: ["Puede procesar grandes cantidades de datos", "Siempre tiene emociones humanas", "Nunca comete errores", "No necesita información"], correcta: 0 }
      ]
    },

    {
      nombre: "Aprendizaje automático",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es el aprendizaje automático?", opciones: ["Una rama de la IA que aprende patrones a partir de datos", "Un método para reparar teclados", "Un programa para dibujar", "Una forma de apagar computadoras"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "El aprendizaje automático utiliza datos para identificar patrones.", correcta: true },
        { tipo: "completar", pregunta: "El aprendizaje automático también se conoce como machine ________.", respuesta: "learning" },
        { tipo: "seleccion", pregunta: "¿Qué necesita un sistema de aprendizaje automático para entrenarse?", opciones: ["Datos", "Únicamente una pantalla", "Un parlante", "Una impresora"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto.", pares: [{ concepto: "Datos", definicion: "Información utilizada por un sistema" }, { concepto: "Entrenamiento", definicion: "Proceso de aprendizaje a partir de ejemplos" }, { concepto: "Predicción", definicion: "Resultado estimado por un modelo" }] },
        { tipo: "verdadero_falso", pregunta: "Un modelo de aprendizaje automático puede presentar errores en sus predicciones.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de aprendizaje automático?", opciones: ["Una aplicación que recomienda películas según tus gustos", "Una lámpara sin conexión", "Un lápiz", "Una hoja de papel"], correcta: 0 },
        { tipo: "completar", pregunta: "Los modelos identifican ________ en los datos para generar resultados.", respuesta: "patrones" },
        { tipo: "ordenar", pregunta: "Ordena las etapas generales del aprendizaje automático.", elementos: ["Reunir datos", "Preparar y organizar la información", "Entrenar el modelo", "Evaluar sus resultados"] },
        { tipo: "seleccion", pregunta: "¿Por qué es importante utilizar datos de calidad?", opciones: ["Porque ayudan a obtener resultados más confiables", "Porque eliminan la necesidad de revisar resultados", "Porque hacen innecesario el entrenamiento", "Porque impiden que el modelo aprenda"], correcta: 0 }
      ]
    },

    {
      nombre: "Aplicaciones de la inteligencia artificial",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Cómo puede ayudar la IA en la educación?", opciones: ["Ofreciendo ejercicios y explicaciones adaptadas", "Eliminando la necesidad de aprender", "Reemplazando todos los libros", "Evitando que los estudiantes estudien"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La IA puede utilizarse para reconocer imágenes.", correcta: true },
        { tipo: "completar", pregunta: "Los asistentes ________ pueden responder preguntas mediante lenguaje natural.", respuesta: "virtuales" },
        { tipo: "seleccion", pregunta: "¿Qué aplicación de IA se utiliza en los mapas digitales?", opciones: ["Calcular rutas y estimar tiempos de viaje", "Cambiar el color del teléfono", "Imprimir documentos", "Aumentar el tamaño del teclado"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona el área con una aplicación de IA.", pares: [{ concepto: "Medicina", definicion: "Apoyo en el análisis de imágenes médicas" }, { concepto: "Educación", definicion: "Herramientas de aprendizaje personalizado" }, { concepto: "Transporte", definicion: "Análisis de rutas y tráfico" }] },
        { tipo: "verdadero_falso", pregunta: "La inteligencia artificial puede apoyar la traducción entre idiomas.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué hacen los sistemas de recomendación?", opciones: ["Sugieren contenidos según preferencias y comportamientos", "Apagan automáticamente todos los equipos", "Eliminan las conexiones de internet", "Reparan físicamente los dispositivos"], correcta: 0 },
        { tipo: "completar", pregunta: "La IA también se utiliza para traducir diferentes ________.", respuesta: "idiomas" },
        { tipo: "ordenar", pregunta: "Ordena el uso responsable de una aplicación de IA.", elementos: ["Identificar qué necesidad se desea resolver", "Seleccionar una aplicación apropiada", "Utilizarla de manera responsable", "Comprobar la información que proporciona"] },
        { tipo: "seleccion", pregunta: "¿Qué debemos hacer al utilizar IA para una tarea escolar?", opciones: ["Revisar la información y elaborar nuestro propio trabajo", "Copiar todo sin comprenderlo", "Evitar verificar los datos", "Entregar respuestas sin leerlas"], correcta: 0 }
      ]
    },

    {
      nombre: "Ética y responsabilidad en la inteligencia artificial",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué significa utilizar la IA de manera ética?", opciones: ["Usarla con responsabilidad y respetando los derechos de las personas", "Utilizarla para engañar", "Compartir datos privados sin permiso", "Difundir información falsa"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Es importante revisar si una respuesta generada por IA contiene errores.", correcta: true },
        { tipo: "completar", pregunta: "La IA debe utilizarse con responsabilidad y ________.", respuesta: "ética" },
        { tipo: "seleccion", pregunta: "¿Qué es un sesgo en la inteligencia artificial?", opciones: ["Una tendencia que puede producir resultados injustos", "Una actualización del sistema", "Un tipo de teclado", "Una conexión inalámbrica"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada principio con su significado.", pares: [{ concepto: "Privacidad", definicion: "Protección de los datos personales" }, { concepto: "Transparencia", definicion: "Explicar cómo se utiliza un sistema" }, { concepto: "Responsabilidad", definicion: "Asumir las consecuencias del uso de la tecnología" }] },
        { tipo: "verdadero_falso", pregunta: "Toda respuesta generada por inteligencia artificial es necesariamente verdadera.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué debes evitar al utilizar herramientas de IA?", opciones: ["Ingresar información personal o confidencial sin autorización", "Revisar los resultados", "Escribir instrucciones claras", "Comparar información"], correcta: 0 },
        { tipo: "completar", pregunta: "La protección de los datos personales es parte de la ________ digital.", respuesta: "privacidad" },
        { tipo: "ordenar", pregunta: "Ordena una revisión responsable de una respuesta generada por IA.", elementos: ["Leer la respuesta", "Identificar afirmaciones importantes", "Comparar con fuentes confiables", "Corregir los errores encontrados"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una decisión ética al usar IA en un trabajo?", opciones: ["Reconocer su uso cuando corresponda y verificar el contenido", "Presentar información falsa", "Copiar datos privados", "Atribuirse resultados ajenos"], correcta: 0 }
      ]
    },

    {
      nombre: "Herramientas y futuro de la inteligencia artificial",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es una herramienta de IA generativa?", opciones: ["Una aplicación que puede crear contenido a partir de instrucciones", "Un dispositivo para cargar baterías", "Un cable de red", "Una carpeta física"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Las herramientas generativas pueden producir texto, imágenes y otros contenidos.", correcta: true },
        { tipo: "completar", pregunta: "Una instrucción escrita para una herramienta de IA se conoce como ________.", respuesta: "prompt" },
        { tipo: "seleccion", pregunta: "¿Qué es un prompt?", opciones: ["Una instrucción o solicitud que se da a una IA", "Un tipo de monitor", "Una pieza del computador", "Un archivo de audio"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada herramienta o concepto con su función.", pares: [{ concepto: "IA generativa", definicion: "Puede crear contenido nuevo" }, { concepto: "Prompt", definicion: "Instrucción que recibe el sistema" }, { concepto: "Asistente virtual", definicion: "Programa que interactúa con el usuario" }] },
        { tipo: "verdadero_falso", pregunta: "Las herramientas de IA no necesitan supervisión humana.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué ayuda a obtener mejores respuestas de una IA?", opciones: ["Escribir instrucciones claras y específicas", "Escribir solicitudes confusas", "No explicar lo que necesitamos", "Compartir contraseñas"], correcta: 0 },
        { tipo: "completar", pregunta: "El futuro de la IA también dependerá de su desarrollo ________.", respuesta: "responsable" },
        { tipo: "ordenar", pregunta: "Ordena el proceso para crear una solicitud clara.", elementos: ["Definir el objetivo", "Agregar el contexto necesario", "Escribir una instrucción específica", "Revisar y mejorar el resultado"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una habilidad importante para el futuro de la IA?", opciones: ["Pensamiento crítico y capacidad de verificar información", "Aceptar cualquier resultado sin revisarlo", "Evitar aprender nuevas tecnologías", "Compartir información privada"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesInteligenciaArtificial = actividadesInteligenciaArtificial;
}
