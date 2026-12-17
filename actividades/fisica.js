
const actividadesFisica = {
  materia: "Física",

  modulos: [
    {
      nombre: "Fundamentos de la física",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué estudia la física?", opciones: ["La materia, la energía y sus interacciones", "Solamente los seres vivos", "La literatura", "Los idiomas"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La física permite comprender fenómenos que ocurren en la naturaleza.", correcta: true },
        { tipo: "completar", pregunta: "La física estudia la materia y la ________.", respuesta: "energía" },
        { tipo: "seleccion", pregunta: "¿Cuál es una magnitud física?", opciones: ["Masa", "Belleza", "Amabilidad", "Tristeza"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada magnitud con su unidad.", pares: [{ concepto: "Longitud", definicion: "Metro (m)" }, { concepto: "Masa", definicion: "Kilogramo (kg)" }, { concepto: "Tiempo", definicion: "Segundo (s)" }] },
        { tipo: "verdadero_falso", pregunta: "El Sistema Internacional de Unidades permite utilizar medidas estandarizadas.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Con qué instrumento se mide la temperatura?", opciones: ["Termómetro", "Regla", "Balanza", "Cronómetro"], correcta: 0 },
        { tipo: "completar", pregunta: "La unidad de fuerza en el Sistema Internacional es el ________.", respuesta: "newton" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para realizar una medición.", elementos: ["Identificar la magnitud que se desea medir", "Seleccionar el instrumento adecuado", "Realizar la medición", "Registrar el resultado con su unidad"] },
        { tipo: "seleccion", pregunta: "¿Cuál de las siguientes opciones representa una unidad de tiempo?", opciones: ["Segundo", "Metro", "Kilogramo", "Newton"], correcta: 0 }
      ]
    },

    {
      nombre: "Movimiento rectilíneo uniforme (MRU)",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué caracteriza al movimiento rectilíneo uniforme?", opciones: ["Velocidad constante y trayectoria recta", "Velocidad que siempre aumenta", "Trayectoria circular", "Ausencia de movimiento"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "En el MRU, el móvil recorre distancias iguales en tiempos iguales.", correcta: true },
        { tipo: "completar", pregunta: "La fórmula de la velocidad en MRU es v = d / ________.", respuesta: "t" },
        { tipo: "seleccion", pregunta: "Un vehículo recorre 100 metros en 20 segundos. ¿Cuál es su velocidad?", opciones: ["5 m/s", "10 m/s", "20 m/s", "2 m/s"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada elemento del MRU.", pares: [{ concepto: "Distancia", definicion: "Longitud recorrida por un móvil" }, { concepto: "Tiempo", definicion: "Duración del movimiento" }, { concepto: "Velocidad", definicion: "Distancia recorrida por unidad de tiempo" }] },
        { tipo: "verdadero_falso", pregunta: "En el MRU, la aceleración es cero.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué distancia recorre un objeto a 4 m/s durante 5 segundos?", opciones: ["20 m", "9 m", "10 m", "25 m"], correcta: 0 },
        { tipo: "completar", pregunta: "La distancia se calcula multiplicando velocidad por ________.", respuesta: "tiempo" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para calcular la velocidad.", elementos: ["Identificar la distancia recorrida", "Identificar el tiempo utilizado", "Dividir la distancia para el tiempo", "Escribir el resultado en m/s"] },
        { tipo: "seleccion", pregunta: "¿Qué tipo de trayectoria tiene un movimiento rectilíneo?", opciones: ["En línea recta", "Circular", "Elíptica", "En espiral"], correcta: 0 }
      ]
    },

    {
      nombre: "Movimiento rectilíneo uniformemente variado (MRUV)",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué caracteriza al MRUV?", opciones: ["Aceleración constante", "Velocidad siempre constante", "Ausencia de aceleración", "Trayectoria obligatoriamente circular"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "En el MRUV, la velocidad cambia uniformemente con el tiempo.", correcta: true },
        { tipo: "completar", pregunta: "La aceleración se calcula como el cambio de velocidad dividido para el ________.", respuesta: "tiempo" },
        { tipo: "seleccion", pregunta: "¿Cuál es la unidad de aceleración en el Sistema Internacional?", opciones: ["m/s²", "m/s", "kg", "N"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto.", pares: [{ concepto: "Velocidad inicial", definicion: "Velocidad al comenzar el movimiento" }, { concepto: "Aceleración", definicion: "Cambio de velocidad por unidad de tiempo" }, { concepto: "Velocidad final", definicion: "Velocidad al terminar el intervalo" }] },
        { tipo: "verdadero_falso", pregunta: "Un objeto puede tener aceleración constante y velocidad variable.", correcta: true },
        { tipo: "seleccion", pregunta: "Un objeto parte del reposo y acelera a 2 m/s² durante 3 segundos. ¿Cuál es su velocidad final?", opciones: ["6 m/s", "3 m/s", "2 m/s", "9 m/s"], correcta: 0 },
        { tipo: "completar", pregunta: "La fórmula de velocidad final es vf = vi + a × ________.", respuesta: "t" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para calcular la velocidad final en MRUV.", elementos: ["Identificar la velocidad inicial", "Identificar la aceleración y el tiempo", "Reemplazar los valores en vf = vi + at", "Realizar la operación"] },
        { tipo: "seleccion", pregunta: "Si un móvil disminuye su velocidad, ¿cómo se conoce este cambio?", opciones: ["Desaceleración", "Reposo absoluto", "Rotación", "Equilibrio térmico"], correcta: 0 }
      ]
    },

    {
      nombre: "Movimiento circular y leyes de Newton",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué tipo de trayectoria tiene el movimiento circular?", opciones: ["Circular", "Recta", "Cuadrada", "Triangular"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "Un objeto que gira alrededor de un punto realiza un movimiento circular.", correcta: true },
        { tipo: "completar", pregunta: "El tiempo que tarda un objeto en completar una vuelta se llama ________.", respuesta: "período" },
        { tipo: "seleccion", pregunta: "¿Qué establece la primera ley de Newton?", opciones: ["Un cuerpo mantiene su estado si la fuerza neta es cero", "La fuerza siempre aumenta la masa", "Todos los cuerpos caen a la misma velocidad en cualquier situación", "La energía desaparece"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada ley de Newton.", pares: [{ concepto: "Primera ley", definicion: "Ley de la inercia" }, { concepto: "Segunda ley", definicion: "Fuerza igual a masa por aceleración" }, { concepto: "Tercera ley", definicion: "A toda acción corresponde una reacción igual y opuesta" }] },
        { tipo: "verdadero_falso", pregunta: "La segunda ley de Newton se expresa mediante F = m × a.", correcta: true },
        { tipo: "seleccion", pregunta: "¿Qué fuerza necesita una masa de 2 kg para producir una aceleración de 3 m/s²?", opciones: ["6 N", "5 N", "3 N", "9 N"], correcta: 0 },
        { tipo: "completar", pregunta: "La inercia es la tendencia de un cuerpo a mantener su estado de ________.", respuesta: "movimiento" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para calcular una fuerza con la segunda ley de Newton.", elementos: ["Identificar la masa", "Identificar la aceleración", "Multiplicar masa por aceleración", "Expresar el resultado en newtons"] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de la tercera ley de Newton?", opciones: ["Al caminar, el pie empuja el suelo y el suelo ejerce una fuerza sobre el pie", "Un objeto permanece quieto sin fuerzas netas", "Un libro tiene masa", "Una lámpara emite luz"], correcta: 0 }
      ]
    },

    {
      nombre: "Trabajo, energía y potencia",
      actividades: [
        { tipo: "seleccion", pregunta: "¿Qué es el trabajo mecánico?", opciones: ["Transferencia de energía mediante una fuerza que produce desplazamiento", "El tiempo que tarda un reloj", "La cantidad de materia de un objeto", "La temperatura de un cuerpo"], correcta: 0 },
        { tipo: "verdadero_falso", pregunta: "La energía es la capacidad de producir cambios o realizar trabajo.", correcta: true },
        { tipo: "completar", pregunta: "La energía asociada al movimiento se llama energía ________.", respuesta: "cinética" },
        { tipo: "seleccion", pregunta: "¿Cuál es la unidad de trabajo y energía en el Sistema Internacional?", opciones: ["Joule", "Metro", "Segundo", "Kilogramo"], correcta: 0 },
        { tipo: "relacionar", pregunta: "Relaciona cada concepto con su significado.", pares: [{ concepto: "Energía cinética", definicion: "Energía relacionada con el movimiento" }, { concepto: "Energía potencial", definicion: "Energía asociada con la posición o configuración" }, { concepto: "Potencia", definicion: "Rapidez con la que se realiza un trabajo" }] },
        { tipo: "verdadero_falso", pregunta: "La potencia se puede calcular dividiendo el trabajo para el tiempo.", correcta: true },
        { tipo: "seleccion", pregunta: "Si se realizan 100 J de trabajo en 5 segundos, ¿cuál es la potencia?", opciones: ["20 W", "50 W", "100 W", "500 W"], correcta: 0 },
        { tipo: "completar", pregunta: "La fórmula de potencia es P = trabajo / ________.", respuesta: "tiempo" },
        { tipo: "ordenar", pregunta: "Ordena los pasos para calcular la potencia.", elementos: ["Identificar el trabajo realizado", "Identificar el tiempo utilizado", "Dividir el trabajo para el tiempo", "Expresar el resultado en watts"] },
        { tipo: "seleccion", pregunta: "¿Cuál es un ejemplo de energía potencial gravitatoria?", opciones: ["Un libro colocado en una repisa elevada", "Una pelota rodando", "Un automóvil en movimiento", "Un ventilador girando"], correcta: 0 }
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.actividadesFisica = actividadesFisica;
}
