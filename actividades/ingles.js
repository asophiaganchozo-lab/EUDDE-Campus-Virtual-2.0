
const actividadesIngles = {
  materia: "Inglés",

  modulos: [
    {
      nombre: "Basic English and introductions",
      actividades: [
        { tipo: "seleccion", pregunta: "What does 'Hello' mean?", opciones: ["Hola", "Adiós", "Gracias", "Por favor"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "The expression 'Good morning' is used in the morning.", correcta: true },
        { tipo: "completar", pregunta: "My name ______ Sophia.", respuesta: "is" },
        { tipo: "seleccion", pregunta: "How do you say 'Gracias' in English?", opciones: ["Thank you", "Goodbye", "Please", "Sorry"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Match the expressions with their meanings.", pares: [{ concepto: "Good morning", definicion: "Buenos días" }, { concepto: "Good night", definicion: "Buenas noches" }, { concepto: "Thank you", definicion: "Gracias" }] },
        { tipo: "verdadero_falso", pregunta: "'Goodbye' is used to say hello.", correcta: false },
        { tipo: "seleccion", pregunta: "Which expression is used to introduce yourself?", opciones: ["My name is Ana", "See you later", "Good night", "Thank you"], correcta: 0 },
        { tipo: "completar", pregunta: "How ______ you? (¿Cómo estás?)", respuesta: "are" },
        { tipo: "ordenar", pregunta: "Put the words in the correct order.", elementos: ["Hello", "my name", "is", "Daniel"] },
        { tipo: "seleccion", pregunta: "What is the correct answer to 'How are you?'", opciones: ["I am fine, thank you", "My name is", "Good night", "See you"], correcta: 0 }
      ]
    },

    {
      nombre: "Present Simple",
      actividades: [
        { tipo: "seleccion", pregunta: "Which sentence is in Present Simple?", opciones: ["She plays soccer", "She played soccer", "She is playing soccer", "She will play soccer"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "We use Present Simple to talk about routines and habits.", correcta: true },
        { tipo: "completar", pregunta: "He ________ (play) football every day.", respuesta: "plays" },
        { tipo: "seleccion", pregunta: "Choose the correct sentence.", opciones: ["She goes to school", "She go to school", "She going to school", "She gone to school"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Match the subjects with the correct verb form.", pares: [{ concepto: "I", definicion: "Play" }, { concepto: "He", definicion: "Plays" }, { concepto: "They", definicion: "Play" }] },
        { tipo: "verdadero_falso", pregunta: "In Present Simple, verbs usually add -s or -es with he, she and it.", correcta: true },
        { tipo: "seleccion", pregunta: "What is the negative form of 'I like coffee'?", opciones: ["I do not like coffee", "I does not like coffee", "I not likes coffee", "I no like coffee"], correcta: 0 },
        { tipo: "completar", pregunta: "She ________ (study) English every afternoon.", respuesta: "studies" },
        { tipo: "ordenar", pregunta: "Put the words in the correct order.", elementos: ["My brother", "plays", "basketball", "every weekend"] },
        { tipo: "seleccion", pregunta: "Choose the correct question.", opciones: ["Do you like music?", "Does you like music?", "You do like music?", "Do like you music?"], correcta: 0 }
      ]
    },

    {
      nombre: "Past Simple",
      actividades: [
        { tipo: "seleccion", pregunta: "What is the Past Simple of 'play'?", opciones: ["Played", "Playing", "Plays", "Playes"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Past Simple is used to talk about completed actions in the past.", correcta: true },
        { tipo: "completar", pregunta: "Yesterday, I ________ (visit) my grandmother.", respuesta: "visited" },
        { tipo: "seleccion", pregunta: "Choose the correct Past Simple form of 'go'.", opciones: ["Went", "Goed", "Going", "Goes"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Match the verbs with their Past Simple forms.", pares: [{ concepto: "Go", definicion: "Went" }, { concepto: "Eat", definicion: "Ate" }, { concepto: "See", definicion: "Saw" }] },
        { tipo: "verdadero_falso", pregunta: "The sentence 'I watched a movie yesterday' is in Past Simple.", correcta: true },
        { tipo: "seleccion", pregunta: "Choose the correct negative sentence.", opciones: ["I did not play", "I did not played", "I does not play", "I not played"], correcta: 0 },
        { tipo: "completar", pregunta: "She ________ (go) to the park yesterday.", respuesta: "went" },
        { tipo: "ordenar", pregunta: "Put the words in the correct order.", elementos: ["Yesterday", "I", "watched", "a movie"] },
        { tipo: "seleccion", pregunta: "Which word indicates past time?", opciones: ["Yesterday", "Tomorrow", "Every day", "Usually"], correcta: 0 }
      ]
    },

    {
      nombre: "Future and modal verbs",
      actividades: [
        { tipo: "seleccion", pregunta: "Which word is commonly used to express the future?", opciones: ["Will", "Was", "Did", "Does"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "The modal verb 'can' expresses ability or possibility.", correcta: true },
        { tipo: "completar", pregunta: "I ________ help you tomorrow.", respuesta: "will" },
        { tipo: "seleccion", pregunta: "Choose the correct sentence.", opciones: ["She can swim", "She cans swim", "She can swims", "She swimming can"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Match the modal verbs with their meanings.", pares: [{ concepto: "Can", definicion: "Poder o saber hacer algo" }, { concepto: "Should", definicion: "Debería" }, { concepto: "Must", definicion: "Deber u obligación" }] },
        { tipo: "verdadero_falso", pregunta: "The sentence 'I will study tomorrow' expresses a future action.", correcta: true },
        { tipo: "seleccion", pregunta: "What is the negative form of 'can'?", opciones: ["Cannot", "Do not can", "Does not can", "Not can"], correcta: 0 },
        { tipo: "completar", pregunta: "You ________ respect your teachers.", respuesta: "should" },
        { tipo: "ordenar", pregunta: "Put the words in the correct order.", elementos: ["I", "will", "travel", "tomorrow"] },
        { tipo: "seleccion", pregunta: "Which sentence expresses an obligation?", opciones: ["You must wear a uniform", "I can dance", "She will travel", "They like music"], correcta: 0 }
      ]
    },

    {
      nombre: "Vocabulary and reading comprehension",
      actividades: [
        { tipo: "seleccion", pregunta: "What does 'school' mean?", opciones: ["Escuela", "Hospital", "Casa", "Parque"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "'Beautiful' means 'hermoso' or 'hermosa'.", correcta: true },
        { tipo: "completar", pregunta: "The opposite of 'big' is ________.", respuesta: "small" },
        { tipo: "seleccion", pregunta: "Which word is related to technology?", opciones: ["Computer", "Apple", "Chair", "Window"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Match the words with their meanings.", pares: [{ concepto: "Book", definicion: "Libro" }, { concepto: "Water", definicion: "Agua" }, { concepto: "Friend", definicion: "Amigo o amiga" }] },
        { tipo: "verdadero_falso", pregunta: "'Teacher' means estudiante.", correcta: false },
        { tipo: "seleccion", pregunta: "Read: 'Maria likes reading books.' What does Maria like?", opciones: ["Reading books", "Playing football", "Cooking", "Swimming"], correcta: 0 },
        { tipo: "completar", pregunta: "The plural of 'child' is ________.", respuesta: "children" },
        { tipo: "ordenar", pregunta: "Put the words in the correct order.", elementos: ["English", "is", "an", "important language"] },
        { tipo: "seleccion", pregunta: "What does 'Thank you very much' mean?", opciones: ["Muchas gracias", "Buenos días", "Hasta mañana", "Buenas noches"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesIngles = actividadesIngles;
}
