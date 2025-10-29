let nombre="Alvaro Hernandez";
let edad=22;
let esEstudiante=true;

let sinValor;
let valorNulo=null;

console.log(sinValor);
console.log(valorNulo);

const prompt = require("prompt-sync")();
let añoNacimiento = prompt("Escribe tu año de nacimiento: ");
let añoActual = 2025;
let edadCalculada = añoActual - añoNacimiento;
console.log("Tu edad es:",edadCalculada);

//
// Pedir dos números al usuario
let num1 = prompt("Ingresa el primer número:");
let num2 = prompt("Ingresa el segundo número:");

// Convertir los datos a tipo numérico
num1 = Number(num1);
num2 = Number(num2);

// Calcular la suma
let suma = num1 + num2;

// Mostrar el resultado en la consola
console.log("La suma es: " + suma);

//if
let edad prompt("Ingresa tu edad: ");
if (edad >= 18) {
    console.log("Puedes entrar.");
} else {
    console.log("No puedes entrar.");
}

//
let numero = prompt("Escribe un número: ");
if (numero>0){
    console.log("El número es positivo");
} else if (numero<0){
    console.log("El número es negativo");
}else{
    console.log("El número es cero");
}

//while
let numero=prompt("Escribe un número para contar: ");
let contador=1;
while (contador<=numero){
    console.log(contador);
    contador++;
}

//clave
const prompt = require("prompt-sync")();
let claveSecreta=1234
let intento=prompt("Escribe la clave secreta: ");
while (intento!=claveSecreta){
    console.log("Clave incorrecta, intenta de nuevo.");
    intento=prompt("Escribe la clave secreta: ");
}

//for

for(let i=1;i<=10;i++){
    console.log(i);
}

//

let num=prompt("Escribe un número para calcular su tabla de multiplicar: ");
for (let i=1;i<=10;i++){
    let resultado=num*i;
    console.log(num + " x " + i + " = " + resultado);
}