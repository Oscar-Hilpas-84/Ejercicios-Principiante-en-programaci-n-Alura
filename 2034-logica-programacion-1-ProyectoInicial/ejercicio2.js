// Pregunta al usuario qué día de la semana es. Si la respuesta es "Sábado" o "Domingo", 
// muestra "¡Buen fin de semana!". De lo contrario, muestra "¡Buena semana!".
let diaSemana = prompt("¿En que día de la semana te encuentras?");
if (diaSemana == "Sábado" || diaSemana == "Domingo"){
    alert("¡Buen fin de semana!");
}   else {
    alert("¡Qué tengas una buena semana!")
}
//Verifica si un número ingresado por el usuario es positivo o negativo. Muestra una alerta informativa.
let numeroUsuario = prompt("Dame un número de -10 a 10 por favor:");
if (numeroUsuario > 0) {
    alert("Su número es positivo")
}   else if (numeroUsuario < 0 ) {
    alert("Su número es negativo")
}   else {
    alert("Su número es cero")
}
//Crea un sistema de puntuación para un juego. Si la puntuación es mayor o igual a 100, muestra "¡Felicidades, has ganado!".
//  En caso contrario, muestra "Intentalo nuevamente para ganar.".
let inputNumber = prompt("Please, give me a number to win a super prize");
if (inputNumber >= 100) {
    alert("You've winned!");
}   else {
    alert("U did'nt win this time");
}
//Crea un mensaje que informe al usuario sobre el saldo de su cuenta, utilizando un template string 
// para incluir el valor del saldo.
let bankFounds = 500;
alert(`Su saldo es de ${bankFounds}`);
//Pide al usuario que ingrese su nombre mediante un prompt. Luego, muestra una alerta de bienvenida usando ese nombre.
let userName = prompt("Whats ur name");
alert(`Hello ${userName}`);