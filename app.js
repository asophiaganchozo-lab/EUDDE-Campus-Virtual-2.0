
/* =====================================================
   EUDDE CAMPUS VIRTUAL
   Página principal con 15 materias
   Actividades: 10 preguntas
   Examen final: 10 preguntas
   Calificación sobre 10
===================================================== */

const EUDDE = {
  notaMaxima: 10,
  preguntasActividad: 10,
  preguntasExamen: 10,
  materia: "",
  temaActual: "",
  evaluacionActual: [],
  respuestas: [],
  tipoEvaluacion: "",
  temaEvaluacion: "",
  historial: JSON.parse(localStorage.getItem("eudde_historial") || "[]")
};

/* =====================================================
   LAS 15 MATERIAS
===================================================== */

const materias = [
  {
    nombre: "Programación y Desarrollo de Software",
    imagen: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Lógica y algoritmos",
      "Variables y tipos de datos",
      "Condicionales y bucles",
      "Programación en Python",
      "Programación orientada a objetos"
    ]
  },
  {
    nombre: "Diseño y Desarrollo Web",
    imagen: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Introducción al desarrollo web",
      "HTML y estructura de páginas",
      "CSS y diseño visual",
      "JavaScript básico",
      "Diseño web responsive"
    ]
  },
  {
    nombre: "Bases de Datos",
    imagen: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Introducción a las bases de datos",
      "Modelo entidad-relación",
      "Tablas y relaciones",
      "Lenguaje SQL",
      "Consultas y organización de datos"
    ]
  },
  {
    nombre: "Sistemas Operativos",
    imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Introducción a los sistemas operativos",
      "Windows y Linux",
      "Gestión de archivos y carpetas",
      "Usuarios y permisos",
      "Administración del sistema"
    ]
  },
  {
    nombre: "Redes y Conectividad",
    imagen: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Introducción a las redes",
      "Redes LAN, WAN y WiFi",
      "Direcciones IP y DNS",
      "Modelo OSI y TCP/IP",
      "Conectividad de redes"
    ]
  },
  {
    nombre: "Soporte Técnico y Mantenimiento",
    imagen: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Partes de la computadora",
      "Mantenimiento preventivo",
      "Mantenimiento correctivo",
      "Instalación de programas y drivers",
      "Diagnóstico y solución de fallas"
    ]
  },
  {
    nombre: "Aplicaciones Ofimáticas",
    imagen: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Introducción a las aplicaciones ofimáticas",
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Herramientas digitales y documentos"
    ]
  },
  {
    nombre: "Seguridad Informática",
    imagen: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Fundamentos de seguridad informática",
      "Virus, malware y phishing",
      "Contraseñas seguras y autenticación",
      "Copias de seguridad",
      "Protección de información"
    ]
  },
  {
    nombre: "Inteligencia Artificial Aplicada",
    imagen: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Introducción a la inteligencia artificial",
      "Tipos de inteligencia artificial",
      "Herramientas de inteligencia artificial",
      "Aplicaciones de la inteligencia artificial",
      "Uso responsable y ético de la IA"
    ]
  },
  {
    nombre: "Ética, Legislación y Ciudadanía Digital",
    imagen: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Ética en el entorno digital",
      "Derechos y responsabilidades digitales",
      "Privacidad y protección de datos",
      "Legislación tecnológica",
      "Ciudadanía y convivencia digital"
    ]
  },
  {
    nombre: "Matemáticas",
    imagen: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Funciones",
      "Función afín",
      "Ecuaciones y sistemas",
      "Vectores en el plano",
      "Estadística y probabilidad"
    ]
  },
  {
    nombre: "Física",
    imagen: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Magnitudes y unidades físicas",
      "Movimiento rectilíneo uniforme",
      "Movimiento rectilíneo uniformemente variado",
      "Movimiento circular",
      "Leyes de Newton"
    ]
  },
  {
    nombre: "Lengua y Literatura",
    imagen: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Comprensión lectora",
      "Géneros literarios",
      "Movimientos literarios",
      "Ensayo argumentativo",
      "Comunicación y expresión escrita"
    ]
  },
  {
    nombre: "Inglés",
    imagen: "https://images.unsplash.com/photo-1543109740-4bdb38fda756?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Basic vocabulary",
      "Present Simple",
      "Past Simple",
      "Present Perfect",
      "Reading and conversation"
    ]
  },
  {
    nombre: "Emprendimiento y Gestión",
    imagen: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=700&q=85",
    temas: [
      "Qué es emprender",
      "Características del emprendedor",
      "Ideas y oportunidades de negocio",
      "Modelo de negocio",
      "Planificación y gestión"
    ]
  }
];

/* =====================================================
   PREGUNTAS DE ACTIVIDADES Y EXÁMENES
===================================================== */

function crearPreguntas(tema, cantidad = 10) {
  const preguntas = [
    {
      pregunta: `¿Qué se debe identificar primero al estudiar ${tema}?`,
      opciones: [
        "Su concepto principal",
        "Su color",
        "Su tamaño físico",
        "Su fecha de compra"
      ],
      correcta: 0,
      explicacion: "Para comprender un tema primero se identifica su concepto principal."
    },
    {
      pregunta: `¿Cuál es el propósito de aprender sobre ${tema}?`,
      opciones: [
        "Comprender y aplicar sus conocimientos",
        "Evitar estudiar",
        "Memorizar sin entender",
        "No utilizarlo nunca"
      ],
      correcta: 0,
      explicacion: "El aprendizaje permite comprender y aplicar lo estudiado."
    },
    {
      pregunta: `¿Qué ayuda a comprender mejor ${tema}?`,
      opciones: [
        "Ejemplos y ejercicios",
        "Ignorar las explicaciones",
        "No practicar",
        "Cambiar el tema"
      ],
      correcta: 0,
      explicacion: "Los ejemplos y ejercicios ayudan a comprender los conceptos."
    },
    {
      pregunta: `¿Qué es importante al resolver una actividad de ${tema}?`,
      opciones: [
        "Leer y analizar la pregunta",
        "Responder al azar",
        "No revisar",
        "Ignorar los datos"
      ],
      correcta: 0,
      explicacion: "Leer y analizar permite elegir una respuesta adecuada."
    },
    {
      pregunta: `¿Qué demuestra que se ha comprendido ${tema}?`,
      opciones: [
        "Explicar el tema con palabras propias",
        "Copiar sin entender",
        "Evitar preguntas",
        "No realizar ejercicios"
      ],
      correcta: 0,
      explicacion: "Explicar con palabras propias demuestra comprensión."
    },
    {
      pregunta: `¿Qué recurso puede ayudar a estudiar ${tema}?`,
      opciones: [
        "Una explicación acompañada de ejemplos",
        "Una página sin información",
        "Un archivo vacío",
        "Una respuesta sin relación"
      ],
      correcta: 0,
      explicacion: "Las explicaciones y los ejemplos apoyan el aprendizaje."
    },
    {
      pregunta: `¿Qué se recomienda hacer después de estudiar ${tema}?`,
      opciones: [
        "Practicar y repasar",
        "Olvidar el contenido",
        "No revisar",
        "Dejar las actividades"
      ],
      correcta: 0,
      explicacion: "Practicar y repasar ayuda a reforzar lo aprendido."
    },
    {
      pregunta: `¿Cuál es una buena forma de resolver dudas sobre ${tema}?`,
      opciones: [
        "Consultar la explicación y los ejemplos",
        "Ignorar las dudas",
        "Responder sin leer",
        "Abandonar el tema"
      ],
      correcta: 0,
      explicacion: "Revisar la explicación permite aclarar las dudas."
    },
    {
      pregunta: `¿Qué actitud favorece el aprendizaje de ${tema}?`,
      opciones: [
        "Participar y practicar",
        "No prestar atención",
        "Evitar aprender",
        "No realizar tareas"
      ],
      correcta: 0,
      explicacion: "La participación y la práctica ayudan al aprendizaje."
    },
    {
      pregunta: `¿Para qué sirve evaluar los conocimientos de ${tema}?`,
      opciones: [
        "Identificar lo aprendido y lo que falta reforzar",
        "Eliminar las clases",
        "Evitar estudiar",
        "Cambiar la materia"
      ],
      correcta: 0,
      explicacion: "La evaluación permite reconocer los avances y reforzar dificultades."
    }
  ];

  return preguntas.slice(0, cantidad).map((p, i) => ({
    ...p,
    id: i + 1
  }));
}

/* =====================================================
   ESTILOS MORADOS Y LAVANDA
===================================================== */

function instalarEstilos() {
  if (document.getElementById("eudde-estilos")) return;

  const estilo = document.createElement("style");
  estilo.id = "eudde-estilos";

  estilo.textContent = `
    :root {
      --morado: #6428b5;
      --morado-oscuro: #4b168e;
      --lavanda: #f1e7ff;
      --lavanda-clara: #faf7ff;
      --rosa: #f9dceb;
      --texto: #26334b;
      --blanco: #ffffff;
    }

    #eudde-app {
      width: 100%;
      max-width: 1250px;
      margin: 20px auto;
      padding: 20px;
      color: var(--texto);
      font-family: Arial, sans-serif;
    }

    .eudde-titulo {
      color: var(--morado);
      font-size: 29px;
      margin-bottom: 8px;
    }

    .eudde-subtitulo {
      color: #746985;
      margin-bottom: 25px;
      line-height: 1.6;
    }

    .eudde-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
    }

    .eudde-materia-card {
      background: var(--blanco);
      border: 1px solid #e8def5;
      border-radius: 17px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(81, 38, 130, 0.09);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .eudde-materia-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 9px 22px rgba(81, 38, 130, 0.15);
    }

    .eudde-materia-imagen {
      width: 100%;
      height: 155px;
      object-fit: cover;
      display: block;
      background: var(--lavanda);
    }

    .eudde-materia-info {
      padding: 17px;
    }

    .eudde-materia-info h3 {
      color: var(--morado);
      font-size: 17px;
      line-height: 1.4;
      min-height: 48px;
      margin: 0 0 10px;
    }

    .eudde-materia-info p {
      color: #746985;
      font-size: 14px;
      margin-bottom: 15px;
    }

    .eudde-card {
      background: white;
      border: 1px solid #e8def5;
      border-radius: 16px;
      padding: 20px;
      box-shadow: 0 4px 14px rgba(81, 38, 130, 0.07);
    }

    .eudde-card h3 {
      color: var(--morado);
      margin-top: 0;
    }

    .eudde-btn {
      background: var(--morado);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 11px 17px;
      cursor: pointer;
      margin: 5px 4px 5px 0;
      font-weight: bold;
      transition: background 0.2s;
    }

    .eudde-btn:hover {
      background: var(--morado-oscuro);
    }

    .eudde-btn-sec {
      background: var(--lavanda);
      color: var(--morado);
      border: 1px solid #dfcdf7;
    }

    .eudde-btn-sec:hover {
      background: #e5d4fb;
    }

    .eudde-lista {
      display: grid;
      gap: 13px;
    }

    .eudde-item {
      padding: 17px;
      border-radius: 13px;
      background: var(--lavanda-clara);
      border: 1px solid #e8def5;
    }

    .eudde-opcion {
      display: block;
      padding: 12px;
      margin: 8px 0;
      background: #faf7ff;
      border: 1px solid #e5d9f3;
      border-radius: 9px;
      cursor: pointer;
    }

    .eudde-opcion:hover {
      background: var(--lavanda);
    }

    .eudde-opcion input {
      margin-right: 8px;
      accent-color: var(--morado);
    }

    .eudde-progreso {
      height: 9px;
      background: #e9e1f2;
      border-radius: 20px;
      overflow: hidden;
      margin: 12px 0;
    }

    .eudde-progreso div {
      height: 100%;
      background: var(--morado);
      transition: width 0.2s;
    }

    .eudde-correcta {
      color: #16834b;
      font-weight: bold;
    }

    .eudde-incorrecta {
      color: #c43e4b;
      font-weight: bold;
    }

    .eudde-nota {
      background: var(--lavanda);
      border-radius: 15px;
      padding: 20px;
      margin: 18px 0;
      text-align: center;
    }

    .eudde-nota h1 {
      font-size: 48px;
      color: var(--morado);
    }

    @media(max-width: 600px) {
      #eudde-app {
        padding: 12px;
      }

      .eudde-titulo {
        font-size: 23px;
      }

      .eudde-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .eudde-materia-imagen {
        height: 115px;
      }

      .eudde-materia-info {
        padding: 12px;
      }

      .eudde-materia-info h3 {
        font-size: 14px;
      }

      .eudde-materia-info p {
        font-size: 12px;
      }

      .eudde-materia-info .eudde-btn {
        width: 100%;
        padding: 9px 5px;
        font-size: 12px;
      }
    }
  `;

  document.head.appendChild(estilo);
}

/* =====================================================
   CONTENEDOR PRINCIPAL
===================================================== */

function prepararCatalogo() {
  /*
    Reemplaza las antiguas tarjetas de cursos o niveles
    dentro de la sección de materias, si existe.
  */

  const seccion = document.querySelector(".courses");

  if (seccion && !document.getElementById("eudde-app")) {
    seccion.innerHTML = `
      <div id="eudde-app"></div>
    `;
  }

  let app = document.getElementById("eudde-app");

  if (!app) {
    app = document.createElement("section");
    app.id = "eudde-app";

    const principal =
      document.querySelector("main") ||
      document.querySelector(".container") ||
      document.body;

    principal.appendChild(app);
  }

  return app;
}

function obtenerContenedor() {
  return prepararCatalogo();
}

/* =====================================================
   PÁGINA PRINCIPAL: LAS 15 MATERIAS
===================================================== */

function mostrarInicio() {
  EUDDE.materia = "";
  EUDDE.temaActual = "";

  const app = obtenerContenedor();

  app.innerHTML = `
    <h1 class="eudde-titulo">Explora nuestras 15 materias</h1>

    <p class="eudde-subtitulo">
      Bienvenido a EUDDE Campus Virtual.
      Selecciona una materia y comienza tu aprendizaje.
    </p>

    <div class="eudde-grid">
      ${materias.map((materia, indice) => `
        <div class="eudde-materia-card">
          <img
            class="eudde-materia-imagen"
            src="${materia.imagen}"
            alt="${materia.nombre}"
            loading="lazy"
          >

          <div class="eudde-materia-info">
            <h3>${materia.nombre}</h3>
            <p>5 módulos de aprendizaje</p>

            <button
              class="eudde-btn"
              onclick="mostrarModulosPorIndice(${indice})"
            >
              Entrar a la materia
            </button>
          </div>
        </div>
      `).join("")}
    </div>

    <div class="eudde-card" style="margin-top:25px">
      <h3>Mi progreso</h3>
      <p>Consulta tus evaluaciones y calificaciones anteriores.</p>

      <button class="eudde-btn eudde-btn-sec"
        onclick="mostrarHistorial()">
        Ver historial
      </button>
    </div>
  `;
}

/* =====================================================
   ENTRAR A UNA MATERIA
===================================================== */

function mostrarModulosPorIndice(indice) {
  const materia = materias[indice];

  if (!materia) return;

  EUDDE.materia = materia.nombre;
  mostrarModulos(materia.nombre);
}

function buscarMateria(nombre) {
  return materias.find(m => m.nombre === nombre);
}

/* =====================================================
   MÓDULOS DE CADA MATERIA
===================================================== */

function mostrarModulos(materia) {
  const datos = buscarMateria(materia);

  if (!datos) {
    alert("No se encontró la materia.");
    mostrarInicio();
    return;
  }

  EUDDE.materia = materia;

  const app = obtenerContenedor();

  app.innerHTML = `
    <button class="eudde-btn eudde-btn-sec"
      onclick="mostrarInicio()">
      ← Volver a materias
    </button>

    <h2 class="eudde-titulo">${datos.nombre}</h2>

    <p class="eudde-subtitulo">
      Selecciona uno de los cinco módulos de aprendizaje.
    </p>

    <div class="eudde-lista">
      ${datos.temas.map((tema, i) => `
        <div class="eudde-item">
          <h3>Módulo ${i + 1}: ${tema}</h3>
          <p>Clase, ejemplos y actividad de aprendizaje.</p>

          <button class="eudde-btn"
            onclick="abrirModulo(${i})">
            Abrir módulo
          </button>
        </div>
      `).join("")}
    </div>

    <div class="eudde-card" style="margin-top:20px">
      <h3>Examen final de la materia</h3>
      <p>10 preguntas · Nota máxima: 10/10.</p>

      <button class="eudde-btn"
        onclick="iniciarExamen()">
        Realizar examen
      </button>
    </div>
  `;
}

/* =====================================================
   CONTENIDO DEL MÓDULO
===================================================== */

function abrirModulo(indice) {
  const datos = buscarMateria(EUDDE.materia);

  if (!datos || !datos.temas[indice]) return;

  EUDDE.temaActual = datos.temas[indice];

  const app = obtenerContenedor();

  app.innerHTML = `
    <button class="eudde-btn eudde-btn-sec"
      onclick="mostrarModulos('${EUDDE.materia}')">
      ← Volver a módulos
    </button>

    <h2 class="eudde-titulo">${EUDDE.temaActual}</h2>

    <div class="eudde-card">
      <h3>Clase explicativa</h3>

      <p>
        En este módulo aprenderás sobre ${EUDDE.temaActual}.
        Es importante reconocer sus conceptos principales,
        comprender sus características y relacionarlos con
        ejemplos de la vida diaria y de tu materia.
      </p>

      <h3>¿Qué debes aprender?</h3>

      <ul>
        <li>Reconocer el concepto del tema.</li>
        <li>Identificar sus características principales.</li>
        <li>Comprender su utilidad e importancia.</li>
        <li>Aplicar lo aprendido mediante ejercicios.</li>
      </ul>

      <h3>Actividad práctica</h3>

      <p>
        Repasa la explicación y realiza la evaluación de
        10 preguntas para comprobar tus conocimientos.
      </p>

      <button class="eudde-btn"
        onclick="iniciarActividad()">
        Iniciar actividad
      </button>
    </div>
  `;
}

/* =====================================================
   EVALUACIONES
===================================================== */

function iniciarActividad() {
  iniciarEvaluacion("Actividad", EUDDE.temaActual);
}

function iniciarExamen() {
  const datos = buscarMateria(EUDDE.materia);
  if (!datos) return;

  const preguntas = [];

  datos.temas.forEach(tema => {
    crearPreguntas(tema, 2).forEach(p => {
      preguntas.push({
        ...p,
        tema
      });
    });
  });

  iniciarEvaluacion(
    "Examen final",
    EUDDE.materia,
    preguntas.slice(0, EUDDE.preguntasExamen)
  );
}

function iniciarEvaluacion(tipo, tema, preguntasPersonalizadas) {
  EUDDE.evaluacionActual = preguntasPersonalizadas ||
    crearPreguntas(tema, EUDDE.preguntasActividad);

  EUDDE.respuestas = new Array(
    EUDDE.evaluacionActual.length
  ).fill(null);

  EUDDE.tipoEvaluacion = tipo;
  EUDDE.temaEvaluacion = tema;

  mostrarPregunta(0);
}

function mostrarPregunta(indice) {
  const app = obtenerContenedor();
  const preguntas = EUDDE.evaluacionActual;
  const p = preguntas[indice];

  if (!p) return;

  app.innerHTML = `
    <button class="eudde-btn eudde-btn-sec"
      onclick="volverAContenido()">
      ← Salir de evaluación
    </button>

    <h2 class="eudde-titulo">${EUDDE.tipoEvaluacion}</h2>

    <p class="eudde-subtitulo">
      Pregunta ${indice + 1} de ${preguntas.length}
    </p>

    <div class="eudde-progreso">
      <div style="width:${((indice + 1) / preguntas.length) * 100}%"></div>
    </div>

    <div class="eudde-card">
      <h3>${p.pregunta}</h3>

      ${p.opciones.map((opcion, i) => `
        <label class="eudde-opcion">
          <input
            type="radio"
            name="respuesta"
            value="${i}"
            ${EUDDE.respuestas[indice] === i ? "checked" : ""}
            onchange="guardarRespuesta(${indice},${i})"
          >
          ${opcion}
        </label>
      `).join("")}

      <div style="margin-top:20px">
        ${indice > 0 ? `
          <button class="eudde-btn eudde-btn-sec"
            onclick="mostrarPregunta(${indice - 1})">
            Anterior
          </button>
        ` : ""}

        ${indice < preguntas.length - 1 ? `
          <button class="eudde-btn"
            onclick="siguientePregunta(${indice})">
            Siguiente
          </button>
        ` : `
          <button class="eudde-btn"
            onclick="finalizarEvaluacion()">
            Finalizar evaluación
          </button>
        `}
      </div>
    </div>
  `;
}

function guardarRespuesta(indice, respuesta) {
  EUDDE.respuestas[indice] = respuesta;
}

function siguientePregunta(indice) {
  if (EUDDE.respuestas[indice] === null) {
    alert("Selecciona una respuesta antes de continuar.");
    return;
  }

  mostrarPregunta(indice + 1);
}

function finalizarEvaluacion() {
  if (EUDDE.respuestas.some(r => r === null)) {
    alert("Responde todas las preguntas antes de finalizar.");
    return;
  }

  let correctas = 0;

  EUDDE.evaluacionActual.forEach((p, i) => {
    if (EUDDE.respuestas[i] === p.correcta) {
      correctas++;
    }
  });

  const nota = (
    correctas / EUDDE.evaluacionActual.length
  ) * 10;

  const registro = {
    materia: EUDDE.materia,
    tema: EUDDE.temaEvaluacion,
    tipo: EUDDE.tipoEvaluacion,
    correctas,
    total: EUDDE.evaluacionActual.length,
    nota: Number(nota.toFixed(2)),
    fecha: new Date().toLocaleString()
  };

  EUDDE.historial.unshift(registro);

  localStorage.setItem(
    "eudde_historial",
    JSON.stringify(EUDDE.historial)
  );

  mostrarResultado(correctas, nota);
}

/* =====================================================
   RESULTADOS
===================================================== */

function mostrarResultado(correctas, nota) {
  const app = obtenerContenedor();
  const preguntas = EUDDE.evaluacionActual;

  app.innerHTML = `
    <h2 class="eudde-titulo">Resultado de tu evaluación</h2>

    <div class="eudde-nota">
      <h1>${nota.toFixed(2)}/10</h1>

      <h3>
        ${nota >= 7
          ? "¡Buen trabajo!"
          : "Puedes seguir practicando."}
      </h3>

      <p>
        Respuestas correctas: ${correctas} de ${preguntas.length}.
      </p>
    </div>

    <h3>Revisión de respuestas</h3>

    <div class="eudde-lista">
      ${preguntas.map((p, i) => {
        const bien = EUDDE.respuestas[i] === p.correcta;

        return `
          <div class="eudde-item">
            <p><strong>${i + 1}. ${p.pregunta}</strong></p>

            <p class="${bien
              ? "eudde-correcta"
              : "eudde-incorrecta"}">
              ${bien ? "Correcta" : "Incorrecta"}
            </p>

            <p>
              Tu respuesta:
              ${p.opciones[EUDDE.respuestas[i]]}
            </p>

            <p>
              Respuesta correcta:
              ${p.opciones[p.correcta]}
            </p>

            <p>${p.explicacion}</p>
          </div>
        `;
      }).join("")}
    </div>

    <button class="eudde-btn"
      onclick="mostrarModulos('${EUDDE.materia}')">
      Volver a la materia
    </button>

    <button class="eudde-btn eudde-btn-sec"
      onclick="mostrarHistorial()">
      Ver historial
    </button>
  `;
}

function volverAContenido() {
  if (EUDDE.tipoEvaluacion === "Examen final") {
    mostrarModulos(EUDDE.materia);
  } else {
    const datos = buscarMateria(EUDDE.materia);
    const indice = datos.temas.indexOf(EUDDE.temaActual);

    abrirModulo(indice);
  }
}

/* =====================================================
   HISTORIAL
===================================================== */

function mostrarHistorial() {
  const app = obtenerContenedor();

  EUDDE.historial = JSON.parse(
    localStorage.getItem("eudde_historial") || "[]"
  );

  app.innerHTML = `
    <button class="eudde-btn eudde-btn-sec"
      onclick="mostrarInicio()">
      ← Inicio
    </button>

    <h2 class="eudde-titulo">
      Mi historial de evaluaciones
    </h2>

    ${EUDDE.historial.length === 0
      ? `<p>Aún no tienes evaluaciones realizadas.</p>`
      : `
        <div class="eudde-lista">
          ${EUDDE.historial.map(h => `
            <div class="eudde-item">
              <h3>${h.materia}</h3>

              <p>${h.tipo}: ${h.tema}</p>

              <p>
                Nota:
                <strong>${h.nota}/10</strong>
              </p>

              <p>
                Correctas: ${h.correctas}/${h.total}
              </p>

              <small>${h.fecha}</small>
            </div>
          `).join("")}
        </div>
      `
    }
  `;
}

/* =====================================================
   INICIO AUTOMÁTICO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  instalarEstilos();
  prepararCatalogo();
  mostrarInicio();
});

/* =====================================================
   FUNCIONES DISPONIBLES PARA LOS BOTONES
===================================================== */

window.mostrarInicio = mostrarInicio;
window.mostrarModulos = mostrarModulos;
window.mostrarModulosPorIndice = mostrarModulosPorIndice;
window.abrirModulo = abrirModulo;
window.iniciarActividad = iniciarActividad;
window.iniciarExamen = iniciarExamen;
window.mostrarHistorial = mostrarHistorial;
window.guardarRespuesta = guardarRespuesta;
window.siguientePregunta = siguientePregunta;
window.finalizarEvaluacion = finalizarEvaluacion;
window.mostrarPregunta = mostrarPregunta;
window.volverAContenido = volverAContenido;
