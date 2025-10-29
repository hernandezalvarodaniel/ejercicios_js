const prompt = require("prompt-sync")();
let añoNacimiento = prompt("Escribe tu año de nacimiento: ");
let añoActual = 2025;
let edadCalculada = añoActual - añoNacimiento;
console.log("Tu edad es:",edadCalculada);
