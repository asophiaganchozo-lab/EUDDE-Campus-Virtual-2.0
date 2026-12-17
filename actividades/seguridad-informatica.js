
const actividadesSeguridadInformatica = {
  materia: "Seguridad Informática",

  modulos: [
    {
      nombre: "Fundamentos de seguridad informática",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Cuál es el objetivo principal de la seguridad informática?", opciones: ["Proteger la información y los sistemas", "Eliminar todos los archivos", "Aumentar el brillo", "Cambiar el diseño"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La seguridad informática ayuda a proteger la información contra accesos no autorizados.", correcta: true },
        { tipo: "completar", pregunta: "La seguridad informática busca proteger los datos y los ________.", respuesta: "sistemas" },
        { tipo: "seleccion", pregunta: "¿Qué significa confidencialidad?", opciones: ["Que la información solo sea accesible para personas autorizadas", "Que todos puedan modificar los datos", "Que los archivos se eliminen", "Que no existan contraseñas"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su significado.", pares: [{ concepto: "Confidencialidad", definicion: "Acceso limitado a personas autorizadas" }, { concepto: "Integridad", definicion: "Información correcta y sin modificaciones indebidas" }, { concepto: "Disponibilidad", definicion: "Información accesible cuando se necesita" }] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de información personal?", opciones: ["Número de identificación", "Color de una pared", "Nombre de una montaña", "Temperatura del ambiente"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Cualquier persona debería tener acceso a todos nuestros archivos personales.", correcta: false },
        { tipo: "completar", pregunta: "La protección de los datos también requiere responsabilidad y ________.", respuesta: "prevención" },
        { tipo: "ordenar", pregunta: "Ordena las acciones básicas para proteger una cuenta.", elementos: ["Crear una contraseña segura", "Activar la verificación en dos pasos", "Revisar la actividad de la cuenta", "Cerrar sesión en dispositivos compartidos"] },
        { tipo: "seleccion", pregunta: "¿Quiénes deben participar en la seguridad informática?", opciones: ["Todos los usuarios", "Solamente los técnicos", "Únicamente los profesores", "Nadie"], correcta: 0 }
      ]
    },

    {
      nombre: "Amenazas digitales",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es una amenaza digital?", opciones: ["Un riesgo que puede afectar dispositivos o información", "Una actualización del sistema", "Un programa de dibujo", "Una herramienta de escritura"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "El phishing intenta engañar a las personas para obtener información privada.", correcta: true },
        { tipo: "completar", pregunta: "El ________ es un engaño digital que busca obtener datos personales.", respuesta: "phishing" },
        { tipo: "seleccion", pregunta: "¿Qué es un virus informático?", opciones: ["Un programa dañino que puede afectar archivos o sistemas", "Un dispositivo de almacenamiento", "Un navegador web", "Una aplicación de notas"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada amenaza con su descripción.", pares: [{ concepto: "Phishing", definicion: "Engaño para obtener información privada" }, { concepto: "Ransomware", definicion: "Programa malicioso que bloquea información y exige un pago" }, { concepto: "Spyware", definicion: "Programa que recopila información sin autorización" }] },
        { tipo: "verdadero_falso", pregunta: "Todos los mensajes que llegan por correo electrónico son seguros.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer si recibes un enlace sospechoso?", opciones: ["No abrirlo y verificar quién lo envió", "Abrirlo inmediatamente", "Compartirlo con todos", "Ingresar tus contraseñas"], correcta: 0 },
        { tipo: "completar", pregunta: "Los programas maliciosos también se conocen como ________.", respuesta: "malware" },
        { tipo: "ordenar", pregunta: "Ordena cómo actuar ante un mensaje sospechoso.", elementos: ["Identificar el mensaje sospechoso", "No abrir enlaces ni archivos", "Comprobar el remitente por un medio confiable", "Reportar o eliminar el mensaje"] },
        { tipo: "seleccion", pregunta: "¿Cuál puede ser una señal de phishing?", opciones: ["Un mensaje que exige datos personales con urgencia", "Una notificación esperada de una aplicación oficial", "Un documento creado por ti", "Una página guardada en favoritos"], correcta: 0 }
      ]
    },

    {
      nombre: "Protección de información",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué característica tiene una contraseña segura?", opciones: ["Combina diferentes tipos de caracteres y es difícil de adivinar", "Utiliza solamente 123456", "Contiene únicamente tu nombre", "Es igual para todas las cuentas"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Es recomendable utilizar la misma contraseña en todas las cuentas.", correcta: false },
        { tipo: "completar", pregunta: "Una copia de ________ permite recuperar archivos importantes.", respuesta: "seguridad" },
        { tipo: "seleccion", pregunta: "¿Para qué sirve la verificación en dos pasos?", opciones: ["Añade una segunda comprobación de identidad", "Elimina las cuentas", "Desactiva internet", "Aumenta la memoria del equipo"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada medida con su utilidad.", pares: [{ concepto: "Copia de seguridad", definicion: "Permite recuperar información" }, { concepto: "Contraseña segura", definicion: "Dificulta el acceso no autorizado" }, { concepto: "Cifrado", definicion: "Protege la información mediante una transformación de datos" }] },
        { tipo: "verdadero_falso", pregunta: "Compartir contraseñas personales con otras personas puede poner en riesgo una cuenta.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Dónde es recomendable guardar una copia de seguridad?", opciones: ["En un medio seguro y separado del dispositivo principal", "En cualquier enlace desconocido", "En una página sospechosa", "En un mensaje público"], correcta: 0 },
        { tipo: "completar", pregunta: "La información privada debe compartirse solamente con personas ________.", respuesta: "autorizadas" },
        { tipo: "ordenar", pregunta: "Ordena las acciones para crear una contraseña segura.", elementos: ["Elegir una contraseña larga", "Combinar distintos caracteres", "Evitar datos personales fáciles de adivinar", "Guardar la contraseña de forma segura"] },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer antes de compartir información personal?", opciones: ["Verificar que el sitio sea confiable y que sea necesario compartirla", "Publicarla en cualquier página", "Enviar todos tus datos", "Compartirla con desconocidos"], correcta: 0 }
      ]
    },

    {
      nombre: "Seguridad en redes",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es una red informática?", opciones: ["Un conjunto de dispositivos conectados para compartir información", "Un programa para editar fotografías", "Un documento de texto", "Una impresora independiente"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Las redes Wi-Fi públicas pueden presentar riesgos de seguridad.", correcta: true },
        { tipo: "completar", pregunta: "La conexión inalámbrica se conoce como ________.", respuesta: "wifi" },
        { tipo: "seleccion", pregunta: "¿Qué dispositivo permite conectar diferentes equipos en una red?", opciones: ["Router", "Teclado", "Monitor", "Micrófono"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona los elementos de red.", pares: [{ concepto: "Router", definicion: "Dirige el tráfico entre redes" }, { concepto: "Firewall", definicion: "Controla el tráfico de red según reglas de seguridad" }, { concepto: "Wi-Fi", definicion: "Tecnología de conexión inalámbrica" }] },
        { tipo: "verdadero_falso", pregunta: "Es recomendable conectarse a cualquier red Wi-Fi desconocida sin verificarla.", correcta: false },
        { tipo: "seleccion", pregunta: "¿Qué ayuda a proteger una red inalámbrica?", opciones: ["Usar una contraseña segura", "Dejarla sin contraseña", "Compartir la clave públicamente", "Desactivar todas las actualizaciones"], correcta: 0 },
        { tipo: "completar", pregunta: "Un ________ ayuda a controlar las conexiones de red.", respuesta: "firewall" },
        { tipo: "ordenar", pregunta: "Ordena las medidas para conectarte de manera más segura.", elementos: ["Identificar la red correcta", "Verificar que sea una red confiable", "Evitar ingresar información sensible en redes públicas", "Desconectarse cuando ya no se necesite"] },
        { tipo: "seleccion", pregunta: "¿Qué debes evitar al utilizar una red pública?", opciones: ["Ingresar información sensible en conexiones no confiables", "Consultar información pública", "Leer noticias", "Revisar el clima"], correcta: 0 }
      ]
    },

    {
      nombre: "Cultura de ciberseguridad",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué significa tener una cultura de ciberseguridad?", opciones: ["Practicar hábitos responsables para proteger la información", "Usar internet sin precauciones", "Compartir todas las contraseñas", "Ignorar las actualizaciones"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La educación digital ayuda a prevenir riesgos en internet.", correcta: true },
        { tipo: "completar", pregunta: "La ________ digital consiste en actuar responsablemente en internet.", respuesta: "seguridad" },
        { tipo: "seleccion", pregunta: "¿Qué debes hacer si detectas una actividad sospechosa en una cuenta escolar?", opciones: ["Informar al responsable o docente", "Ignorarla", "Compartirla públicamente", "Eliminar todas las cuentas"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada hábito con su beneficio.", pares: [{ concepto: "Actualizar programas", definicion: "Corregir errores y mejorar la protección" }, { concepto: "Respetar la privacidad", definicion: "Proteger los datos personales" }, { concepto: "Reportar incidentes", definicion: "Permitir que se atiendan los problemas" }] },
        { tipo: "verdadero_falso", pregunta: "Los usuarios tienen responsabilidad en la protección de sus dispositivos.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Cuál es un comportamiento responsable en internet?", opciones: ["Verificar la información antes de compartirla", "Difundir datos privados de otras personas", "Abrir archivos desconocidos", "Usar contraseñas fáciles"], correcta: 0 },
        { tipo: "completar", pregunta: "El respeto a la ________ de otras personas es importante en internet.", respuesta: "privacidad" },
        { tipo: "ordenar", pregunta: "Ordena cómo responder ante un posible incidente digital.", elementos: ["Reconocer la situación sospechosa", "Evitar realizar acciones que aumenten el riesgo", "Informar a una persona responsable", "Seguir las recomendaciones de seguridad"] },
        { tipo: "seleccion", pregunta: "¿Cuál es una buena práctica para mantener la seguridad digital?", opciones: ["Actualizar los dispositivos y aprender sobre nuevos riesgos", "Ignorar las alertas de seguridad", "Compartir códigos de verificación", "Descargar archivos de cualquier sitio"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesSeguridadInformatica = actividadesSeguridadInformatica;
}
