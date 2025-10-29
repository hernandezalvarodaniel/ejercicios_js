const prompt = require("prompt-sync")();
let numero=prompt("Escribe un número para contar: ");
let contador=1;
while (contador<=numero){
    console.log(contador);
    contador++;
}