
const actividadesEticaCiudadania = {
  materia: "Ética, Legislación y Ciudadanía Digital",

  modulos: [
    {
      nombre: "Fundamentos de ética digital",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la ética digital?", opciones: ["Principios que orientan el comportamiento responsable en entornos digitales", "Una aplicación para editar imágenes", "Un dispositivo de almacenamiento", "Un tipo de conexión"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La ética digital promueve el respeto y la responsabilidad en internet.", correcta: true },
        { tipo: "completar", pregunta: "La ética digital fomenta el respeto y la ________ al utilizar la tecnología.", respuesta: "responsabilidad" },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de comportamiento ético en internet?", opciones: ["Respetar las opiniones de otras personas", "Compartir información privada sin permiso", "Insultar a otros usuarios", "Difundir rumores"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada valor con su significado.", pares: [{ concepto: "Respeto", definicion: "Tratar a los demás de manera considerada" }, { concepto: "Honestidad", definicion: "Compartir información verdadera y reconocer las fuentes" }, { concepto: "Responsabilidad", definicion: "Asumir las consecuencias de nuestras acciones" }] },
        { tipo: "verdadero_falso", pregunta: "El comportamiento de una persona en internet no tiene consecuencias en la vida real.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer antes de publicar una fotografía de otra persona?", opciones: ["Pedir su autorización", "Publicarla sin consultar", "Etiquetar a desconocidos", "Compartirla en todas las redes"], correcta: 0 },
        { tipo: "completar", pregunta: "El respeto también debe mantenerse en los espacios ________.", respuesta: "digitales" },
        { tipo: "ordenar", pregunta: "Ordena las acciones para realizar una publicación responsable.", elementos: ["Pensar en el contenido que se desea publicar", "Revisar que no afecte a otras personas", "Verificar la información", "Publicar de manera respetuosa"] },
        { tipo: "seleccion", pregunta: "¿Qué busca la ética digital?", opciones: ["Promover un uso justo y responsable de la tecnología", "Eliminar la comunicación digital", "Evitar el aprendizaje tecnológico", "Compartir todos los datos personales"], correcta: 0 }
      ]
    },

    {
      nombre: "Derechos y deberes digitales",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es un derecho digital?", opciones: ["Una garantía relacionada con el uso de tecnologías y entornos digitales", "Una contraseña de internet", "Un programa informático", "Una pieza del computador"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Los usuarios tienen derecho a que se respete su privacidad digital.", correcta: true },
        { tipo: "completar", pregunta: "La libertad de expresión debe ejercerse con respeto y ________.", respuesta: "responsabilidad" },
        { tipo: "seleccion", pregunta: "¿Cuál es un deber de los ciudadanos digitales?", opciones: ["Respetar los derechos de los demás", "Difundir información falsa", "Compartir contraseñas ajenas", "Publicar datos privados"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada derecho o deber con su descripción.", pares: [{ concepto: "Privacidad", definicion: "Protección de la información personal" }, { concepto: "Libertad de expresión", definicion: "Posibilidad de expresar ideas respetando los derechos ajenos" }, { concepto: "Responsabilidad digital", definicion: "Actuar correctamente al utilizar la tecnología" }] },
        { tipo: "verdadero_falso", pregunta: "La libertad de expresión permite vulnerar los derechos de otras personas.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer si alguien publica tus datos personales sin permiso?", opciones: ["Solicitar ayuda y reportar la publicación", "Compartir más datos", "Ignorar siempre la situación", "Difundir la información de otras personas"], correcta: 0 },
        { tipo: "completar", pregunta: "Los ciudadanos digitales deben respetar los derechos y cumplir sus ________.", respuesta: "deberes" },
        { tipo: "ordenar", pregunta: "Ordena cómo actuar ante una publicación que vulnera tus derechos.", elementos: ["Identificar la publicación", "Guardar información necesaria como evidencia", "Reportar el contenido en la plataforma", "Solicitar ayuda a una persona de confianza"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una responsabilidad al utilizar redes sociales?", opciones: ["Respetar la privacidad y las opiniones de otros", "Publicar información privada", "Crear rumores", "Suplantar identidades"], correcta: 0 }
      ]
    },

    {
      nombre: "Legislación y normas digitales",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la legislación digital?", opciones: ["Conjunto de normas que regulan actividades relacionadas con tecnologías", "Una red social", "Un programa de diseño", "Un dispositivo electrónico"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Las actividades realizadas en internet pueden estar sujetas a leyes.", correcta: true },
        { tipo: "completar", pregunta: "Las normas digitales ayudan a proteger los derechos de los ________.", respuesta: "usuarios" },
        { tipo: "seleccion", pregunta: "¿Qué es el derecho de autor?", opciones: ["Protección legal de las creaciones de sus autores", "Permiso para copiar cualquier contenido", "Una contraseña", "Un tipo de archivo"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su significado.", pares: [{ concepto: "Derecho de autor", definicion: "Protege las obras originales de sus creadores" }, { concepto: "Protección de datos", definicion: "Regula el tratamiento de información personal" }, { concepto: "Normas digitales", definicion: "Reglas para orientar las actividades tecnológicas" }] },
        { tipo: "verdadero_falso", pregunta: "Es correcto copiar un trabajo completo de internet y presentarlo como propio.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer al utilizar información de una página web?", opciones: ["Reconocer la fuente y respetar sus condiciones de uso", "Eliminar el nombre del autor", "Afirmar que tú la creaste", "Compartirla sin revisar"], correcta: 0 },
        { tipo: "completar", pregunta: "El uso de obras ajenas debe respetar los derechos de ________.", respuesta: "autor" },
        { tipo: "ordenar", pregunta: "Ordena el uso correcto de una fuente digital.", elementos: ["Buscar información confiable", "Identificar al autor o la fuente", "Revisar las condiciones de utilización", "Citar la información utilizada"] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de una conducta digital incorrecta?", opciones: ["Suplantar la identidad de otra persona", "Citar una fuente", "Respetar la privacidad", "Solicitar autorización"], correcta: 0 }
      ]
    },

    {
      nombre: "Identidad, privacidad y huella digital",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la identidad digital?", opciones: ["La información que representa a una persona en internet", "El número de serie de una computadora", "Una aplicación de música", "Una conexión inalámbrica"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Las publicaciones que realizamos pueden formar parte de nuestra huella digital.", correcta: true },
        { tipo: "completar", pregunta: "La huella ________ es el rastro que dejamos al utilizar internet.", respuesta: "digital" },
        { tipo: "seleccion", pregunta: "¿Qué información conviene mantener privada?", opciones: ["Contraseñas y datos personales", "Noticias públicas", "Información educativa general", "El nombre de una asignatura"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su descripción.", pares: [{ concepto: "Identidad digital", definicion: "Representación de una persona en internet" }, { concepto: "Huella digital", definicion: "Rastro de las actividades realizadas en línea" }, { concepto: "Privacidad", definicion: "Control sobre la información personal" }] },
        { tipo: "verdadero_falso", pregunta: "Una publicación puede seguir circulando aunque la persona la elimine de su perfil.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cómo puedes proteger tu privacidad en redes sociales?", opciones: ["Revisando la configuración de privacidad", "Aceptando todas las solicitudes", "Publicando tus contraseñas", "Compartiendo tu ubicación constantemente"], correcta: 0 },
        { tipo: "completar", pregunta: "Antes de compartir datos personales, debemos revisar quién tendrá ________ a ellos.", respuesta: "acceso" },
        { tipo: "ordenar", pregunta: "Ordena las acciones para cuidar tu identidad digital.", elementos: ["Revisar qué información compartes", "Configurar la privacidad de tus cuentas", "Evitar publicar datos sensibles", "Comprobar periódicamente tu actividad digital"] },
        { tipo: "seleccion", pregunta: "¿Qué puede afectar negativamente una huella digital?", opciones: ["Publicar contenido ofensivo o información privada", "Compartir contenido educativo", "Respetar a otros usuarios", "Utilizar contraseñas seguras"], correcta: 0 }
      ]
    },

    {
      nombre: "Ciudadanía y convivencia digital",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es la ciudadanía digital?", opciones: ["Participación responsable y segura en los espacios digitales", "Uso exclusivo de videojuegos", "Reparación de dispositivos", "Creación de contraseñas solamente"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La ciudadanía digital incluye el respeto, la participación y la seguridad.", correcta: true },
        { tipo: "completar", pregunta: "La convivencia digital requiere respeto y buena ________.", respuesta: "comunicación" },
        { tipo: "seleccion", pregunta: "¿Qué es el ciberacoso?", opciones: ["Acoso realizado mediante medios digitales", "Una actualización de software", "Una herramienta educativa", "Un tipo de conexión"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su descripción.", pares: [{ concepto: "Ciudadanía digital", definicion: "Participación responsable en entornos digitales" }, { concepto: "Ciberacoso", definicion: "Hostigamiento mediante tecnologías digitales" }, { concepto: "Netiqueta", definicion: "Normas de comportamiento respetuoso en internet" }] },
        { tipo: "verdadero_falso", pregunta: "Si observamos una situación de ciberacoso, es importante buscar ayuda y reportarla.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer si eres testigo de una situación de ciberacoso?", opciones: ["Apoyar a la persona afectada y reportar la situación", "Compartir las burlas", "Participar en los ataques", "Difundir imágenes privadas"], correcta: 0 },
        { tipo: "completar", pregunta: "La ________ es un conjunto de normas para comunicarse respetuosamente en internet.", respuesta: "netiqueta" },
        { tipo: "ordenar", pregunta: "Ordena las acciones para mantener una buena convivencia digital.", elementos: ["Comunicarse con respeto", "Escuchar diferentes opiniones", "Evitar compartir contenido ofensivo", "Reportar situaciones que afecten a otros"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una característica de un buen ciudadano digital?", opciones: ["Actúa con respeto, criterio y responsabilidad", "Difunde rumores", "Publica datos privados de otros", "Ignora las normas de convivencia"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesEticaCiudadania = actividadesEticaCiudadania;
}
