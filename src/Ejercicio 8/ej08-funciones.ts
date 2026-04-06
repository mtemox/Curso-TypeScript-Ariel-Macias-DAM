// Funciones

function sumar(a:number, b:number): number {
    return a + b;
}

let resultadoSuma: number = sumar(5, 3);
console.log(resultadoSuma); // Salida 8

// Si se intenta pasar un tipo de dato incorrecto TypeScript nos alertará
// sumar("hola", 3); Error de TypeScript

// Función que no retorna un valor /

function saludar(nombre: string): void {
  console.log(`Hola, ${nombre}`);
}

saludar("Ariel");

// Funciones con variables opcionales

function saludarConApellido(nombre: string, apellido?: string): string {
    if (apellido) {
        return `Hola, ${nombre} ${apellido}`;
    } else {
        return `Hola, ${nombre}`;
    }
}

console.log(saludarConApellido("Ariel")); // Solo una variable
console.log(saludarConApellido("Ariel", "Macias"));

// Funciones con valores por defecto

// función con valores por defecto
function saludarConCiudad(nombre: string, ciudad: string = "Desconocida"): string {
    return `Hola, ${nombre} vives en ${ciudad}`;
}

console.log(saludarConCiudad("Ariel"));
console.log(saludarConCiudad("Ariel", "Quito"));
