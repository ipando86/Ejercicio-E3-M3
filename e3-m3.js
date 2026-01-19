

//Definicion de la funcion
function calcularPropina(monto, porcentaje) {

  //calculo de la propina
    const propina = monto * (porcentaje / 100);

    return propina;
};

//Captura de datos
const cuenta = parseInt(prompt("Ingrese el monto total de la cuenta."));
const porcentajeUsuario = parseInt(prompt("¿Qué porcentaje de propina desea agregar? (Porcentaje sugerido: 15)"));

//Invocacion y almacenamiento
//Guardamos lo que la funcion nos devuelve
const montoPropina = calcularPropina(cuenta, porcentajeUsuario);


//Calculos Finales y Salida por consola
const totalAPagar = cuenta + montoPropina

console.log("--- Resumen de la Cuenta ---");
console.log(`Monto de la cuenta: $${cuenta}`);
console.log(`Propina: (${porcentajeUsuario}%) $${montoPropina}`);
console.log(`Total a pagar: $${totalAPagar}`);
