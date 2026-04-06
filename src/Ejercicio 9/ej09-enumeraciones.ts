// Definición del Enum
// Un Enum (enumeración) es un conjunto de constantes nombradas.
// Por defecto, los valores numéricos comienzan desde 0 y se incrementan en 1.

// Estados
enum EstadoPedido{
    Inicial,
    EnProceso,
    Enviado,
    Recibido
};

let estado: EstadoPedido;

estado = EstadoPedido.Enviado;

console.log(`Estado de pedido = ${estado}`);

// Con letras

enum EstadoCompra{
    Inicial = "I",
    Facturado = "F",
    Devuelto = "D"
};

let estadoC: EstadoCompra;

estadoC = EstadoCompra.Devuelto;

console.log(`Estado de la compra = ${estadoC}`);

// Con números

enum CodigoError {
    Ok = 100,
    ErrorRed = 200,
    ErrorBDD = 300
}

let codigoE: CodigoError;

codigoE = CodigoError.ErrorRed;

console.log("Codigo Error =", codigoE);

