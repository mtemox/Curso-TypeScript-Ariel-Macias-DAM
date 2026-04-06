// Unión: Un valor puede ser uno de varios tipos

let idPersona: number | string;

idPersona = "2001";
idPersona = 2002;

// console.log(idPersona.toUpperCase()) NO SE PUEDE

// Se debe hacer una reducción de tipo o Narrowing

function imprimircodigo(id: number | string)
{
    if(typeof id == "string")
    {
        console.log(id.toUpperCase());
    }
        console.log(id);
}

imprimircodigo(idPersona);


// Otra forma de declarar
type IDPERSONA = number | string;

let idPersona2: IDPERSONA;

// Intersecciones: Permite combinar propiedades de varios tipos en uno solo

type Producto = {
  id: number;
  nombre: string;
  precio: number;
}

type ConDescuento = {
  descuento: number;
}

// Un tipo que tiene como unión otros tipos
type ProductoConDescuento = Producto & ConDescuento;

// Un objeto con el tipo con intersección
const libroEnOferta: ProductoConDescuento = {
  id: 101,
  nombre: "El Gran Libro de TypeScript",
  precio: 25.00,
  descuento: 0.15 // 15% de descuento
};
