// any puede aceptar cualquier valor en una variable
// unknow es más seguro que any, no se puede acceder ni modificar sin saber con los tipos de datos que se esté trabajando

// Any
let apellido1:any;
apellido1 = "Macias";
// apellido1 = 10;
console.log(`Apellido 1 = ${apellido1.toUpperCase()}`);
console.log(`Longitud del apellido 1 = ${apellido1.length}`);

// Unknow
let apellido2:unknown;
apellido2 = "Guala";
// apellido1 = 10;
if (typeof apellido2 === "string") {
    console.log(`Apellido 2 = ${apellido2.toUpperCase()}`);
    console.log(`Longitud del apellido 2 = ${apellido1.length}`);
}