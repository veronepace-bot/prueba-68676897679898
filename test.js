// JavaScript se encarga de calcular el resultado y cambiar lo que se muestra en pantalla.
// Los puntos siempre siguen el orden de las seis barritas.
// const crea un dato que no vamos a sustituir. Los corchetes contienen una lista de nombres. Las posiciones empiezan en 0, por eso la primera barrita ocupa la posición 0.
const nombres = ["Chocolate y cacahuete", "Fresa y yogur", "Plátano y canela", "Frutos rojos y almendras", "Coco y chocolate negro", "Manzana y nueces"];
// Lista de descripciones. Cada descripción ocupa la misma posición que su nombre.
const descripciones = [
    // Descripción de la primera barrita.
    "Una combinación de chocolate y cacahuete para quienes disfrutan de sabores intensos y buscan una opción orientada a la energía.",
    // Descripción de la segunda barrita.
    "Una combinación afrutada y suave, pensada para quienes prefieren una propuesta orientada a las proteínas.",
    // Descripción de la tercera barrita.
    "Una combinación dulce de plátano y canela, con un perfil pensado en la fibra.",
    // Descripción de la cuarta barrita.
    "Una combinación de frutos rojos y almendras, pensada como una propuesta equilibrada.",
    // Descripción de la quinta barrita.
    "Una combinación de coco y chocolate negro para quienes disfrutan de sabores intensos.",
    // Descripción de la sexta barrita.
    "Una combinación de manzana y nueces, con sabores naturales y un perfil pensado en la fibra."
// Fin de la lista de descripciones.
];
// Busca el formulario por su id test y lo guarda con el nombre formulario para poder utilizarlo después.
const formulario = document.getElementById("test");
// Busca y guarda la zona donde se mostrará el resultado.
const resultado = document.getElementById("resultado");
// Escucha el envío del formulario. function contiene las instrucciones que se ejecutarán al pulsar el botón de resultado.
formulario.addEventListener("submit", function(evento) {
    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();
    // let crea una variable, es decir, un dato que puede cambiar. Empezamos con seis ceros, uno por cada barrita.
    let puntos = [0, 0, 0, 0, 0, 0];
    // Busca únicamente las opciones que el usuario ha marcado.
    let respuestas = formulario.querySelectorAll("input:checked");
    // Este bucle repite las instrucciones de dentro una vez por cada respuesta marcada.
    for (let respuesta of respuestas) {
        // Separa el texto de puntos por las comas. Por ejemplo, 3,0,0,0,2,0 se convierte en seis valores separados.
        let valores = respuesta.value.split(",");
        // Este segundo bucle recorre las seis posiciones. i empieza en cero, aumenta de uno en uno y termina antes de llegar a seis.
        for (let i = 0; i < 6; i++) {
            // Number convierte el texto en un número. += suma los puntos de esta respuesta a los que ya tenía esa barrita.
            puntos[i] += Number(valores[i]);
        // Termina el bucle que suma los seis valores.
        }
    // Termina el bucle que recorre todas las respuestas.
    }
    // Si hay empate, se intenta dar prioridad a la barrita elegida en la pregunta 10.
    // En caso de empate, priorizamos la elección de la pregunta 10.
    // Busca la respuesta marcada de la pregunta 10 y localiza la posición del 4, que identifica la barrita preferida.
    let preferida = formulario.querySelector('input[name="p10"]:checked').value.split(",").indexOf("4");
    // Empezamos suponiendo que gana la barrita preferida.
    let ganadora = preferida;
    // Recorremos las seis barritas para comparar sus puntuaciones.
    for (let i = 0; i < 6; i++) {
        // if significa si: si esta barrita tiene más puntos que la ganadora provisional, entramos en este bloque.
        if (puntos[i] > puntos[ganadora]) {
            // Guardamos su posición como nueva ganadora. Si empatan, no se cambia la ganadora provisional.
            ganadora = i;
        // Termina la condición.
        }
    // Termina la comparación de las seis barritas. Si la preferida no está entre las empatadas, se conserva la primera de las que tienen la máxima puntuación.
    }
    // Busca el título del resultado y escribe el nombre de la barrita ganadora.
    document.getElementById("nombre").textContent = nombres[ganadora];
    // Busca el párrafo del resultado y escribe su descripción.
    document.getElementById("descripcion").textContent = descripciones[ganadora];
    // Oculta el formulario de preguntas. true significa verdadero.
    formulario.hidden = true;
    // Muestra el resultado quitando su estado oculto. false significa falso.
    resultado.hidden = false;
    // Coloca el foco en el resultado para facilitar la navegación con teclado y lectores de pantalla.
    resultado.focus();
    // Desplaza la página hasta arriba.
    window.scrollTo(0, 0);
// Termina las instrucciones del botón de resultado.
});
// Escucha el clic en el botón Repetir el test.
document.getElementById("repetir").addEventListener("click", function() {
    // Borra las respuestas marcadas para empezar de nuevo.
    formulario.reset();
    // Oculta el resultado anterior.
    resultado.hidden = true;
    // Vuelve a mostrar las preguntas.
    formulario.hidden = false;
    // Desplaza la página hasta arriba.
    window.scrollTo(0, 0);
// Termina las instrucciones del botón de repetir.
});
