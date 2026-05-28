let notas = [2, 9, 5, 6, 7];
let suma = 0;
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}
let promedio = suma / notas.length;
console.log("El promedio es: " + promedio);
console.log(promedio >= 6 ? "Aprobado" : "Desaprobado");