let nombre = "Gabriel";
let notas = [8, 7, 9, 6, 5];
let suma = 0;
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}
let promedio = suma / notas.length;
console.log(`Nombre: ${nombre}`);
console.log(`Promedio: ${promedio.toFixed(1)}`);
if (promedio >= 7) {
    console.log("Resultado: Muy bueno");
} else if (promedio >= 6) {
    console.log("Resultado: Aprobado");
} else {
    console.log("Resultado: Desaprobado");
}