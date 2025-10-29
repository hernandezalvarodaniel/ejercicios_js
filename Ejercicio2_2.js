const prompt = require("prompt-sync")();
let num1 = prompt("Ingresa el primer número:");
let num2 = prompt("Ingresa el segundo número:");

// Convertir los datos a tipo numérico
num1 = Number(num1);
num2 = Number(num2);

// Calcular la suma
let suma = num1 + num2;

// Mostrar el resultado en la consola
console.log("La suma es: " + suma);