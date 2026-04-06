/* Se tiene un objeto persona que tiene las propiedades
- ID, que es numérico, no es modificable
- Nombre es string
- email es string y es opcional
- esAdmin es boolean
*/

type Persona = {
    readonly id: number,
    nombre: string,
    email?: string,
    esAdmin: boolean
}

const persona1: Persona = {
    id: 1,
    nombre: "Ariel",
    email: "ariel.macias@test.com",
    esAdmin: false
}

const persona2: Persona = {
    id: 2,
    nombre: "Pedro",
    // email: "pedro.herrera@test.com",
    esAdmin: false,
}

persona1.nombre = "Arielito";
// persona1.id = 3;

console.table(persona1);
console.table(persona2);