/*
¿Qué son los Tipos Literales?
En TypeScript, un tipo literal es un tipo que solo acepta un valor específico. 
En otras palabras, no se limita a tipos genéricos como string o number, 
sino a valores exactos. Son muy útiles para definir un conjunto fijo y 
limitado de valores, lo que mejora la seguridad y la legibilidad del código. 
Imagina que en lugar de decir "esto es una cadena de texto," dices 
"esto es exactamente la cadena de texto 'rojo'."
*/

let talla: string;

type TallaCamisa = 'small' | 'medium' | 'large';

let miTalla1: TallaCamisa = 'small';
// let miTalla1: TallaCamisa = 'extralarge';

type Calificacion = 1 | 2 | 3 | 4 | 5;

let miCalificaion: Calificacion;
miCalificaion = 1;