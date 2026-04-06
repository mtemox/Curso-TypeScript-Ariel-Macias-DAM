// Imagina que tenemos la respuesta de un API
// que me devuelve el código de la numérico (status)
// y el mensaje de la respuesta (message)
// la tupla sería [status,message]
// los tipos de datos de la tupla serían: [number,string]

let respuesta: [number,string];
respuesta = [200, "Existoso"];

console.log(`Status = ${respuesta[0]}`);
console.log(`Message = ${respuesta[1]}`);

// [id:number, pass:string, estado:boolean]
let usuario: [number, string, true];
usuario = [123, "miClave", true];

console.log(`id = ${usuario[0]}`);
console.log(`pass = ${usuario[1]}`);
console.log(`state = ${usuario[2]}`);