const prompt = require("prompt-sync")();
let num=prompt("Escribe un número para calcular su tabla de multiplicar: ");
for (let i=1;i<=10;i++){
    let resultado=num*i;
    console.log(num + " x " + i + " = " + resultado);
}