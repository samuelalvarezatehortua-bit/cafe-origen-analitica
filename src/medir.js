const { generarVentas } = require("./generador");
const {
  totalVendidoContado,
  ventaMayorContada,
  totalPorCiudadContada,
  primeraVentaContada,
  clientesDistintosCuadratico,
} = require("./instrumentadas");

const funciones = {
  totalVendido: totalVendidoContado,
  ventaMayor: ventaMayorContada,
  totalPorCiudad: totalPorCiudadContada,
  primeraVenta: primeraVentaContada,
};

function contarOperaciones(funcion, ventas) {
  const contador = { operaciones: 0 };
  funcion(ventas, contador);
  return contador.operaciones;
}

function generadorEsValido(ventas, n) {
  return (
    ventas.length === n &&
    ventas.every(
      (v) =>
        Number.isInteger(v.cantidad) && v.cantidad >= 1 && v.cantidad <= 5 &&
        v.precio > 0 && typeof v.cliente === "string" && typeof v.ciudad === "string"
    )
  );
}

function medir(tamanos, funciones) {
  const tabla = [];
  const factores = [];
  let anterior = null;
  for (const n of tamanos) {
    const ventas = generarVentas(n);
    if (!generadorEsValido(ventas, n)) {
      console.log(`¡generarVentas(${n}) no produjo datos válidos!`);
    }
    const fila = { n };
    for (const nombre in funciones) {
      fila[nombre] = contarOperaciones(funciones[nombre], ventas);
    }
    tabla.push(fila);
    if (anterior !== null) {
      const factor = { n };
      for (const nombre in funciones) {
        factor[nombre] = (fila[nombre] / anterior[nombre]).toFixed(2) + "x";
      }
      factores.push(factor);
    }
    anterior = fila;
  }
  console.log("Operaciones por función:");
  console.table(tabla);
  console.log("Cuánto creció cada una respecto al tamaño anterior:");
  console.table(factores);
}

medir([100, 1000, 10000, 100000], funciones);

console.log("\nOpcional: función cuadrática");
medir([100, 1000, 10000], { clientesDistintos: clientesDistintosCuadratico });