// Arrays

let frutas: string[] = ["Manzana", "Pera", "Naranja"];

console.log(frutas[0]); // Salida para un elemento del array
console.log(frutas[1]); // Salida para un elemento del array
console.log(frutas[2]); // Salida para un elemento del array

let calificaciones: number[] = [10, 8, 9, 7];

calificaciones.forEach(calificacion => {
    console.log(calificacion)
});

console.log(calificaciones[0]); // Salida para un elemento del array
console.log(calificaciones[1]); // Salida para un elemento del array
console.log(calificaciones[2]); // Salida para un elemento del array
console.log(calificaciones[4]); // Salida para un elemento del array

// Otra forma de declarar

let calificaciones2: Array<number> = [10, 8, 9, 7];
