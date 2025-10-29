const prompt = require("prompt-sync")();
let edad=prompt("Ingresa tu edad: ");
if (edad >= 18) {
    console.log("Puedes entrar.");
} else {
    console.log("No puedes entrar.");
}