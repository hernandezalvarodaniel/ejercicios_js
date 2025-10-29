const prompt = require("prompt-sync")();
let claveSecreta=1234
let intento=prompt("Escribe la clave secreta: ");
while (intento!=claveSecreta){
    console.log("Clave incorrecta, intenta de nuevo.");
    intento=prompt("Escribe la clave secreta: ");
}
console.log("¡Clave correcta! Has accedido al sistema.");