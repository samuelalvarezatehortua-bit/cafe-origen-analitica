const { ventas } = require("./datos");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
} = require("./analitica");

const entradas = {
  "Arreglo completo": ventas,
  "Un solo elemento": [ventas[0]],
  "Arreglo vacío": [],
};

for (const nombre in entradas) {
  const datos = entradas[nombre];
  console.log(`\n=== ${nombre} (${datos.length} registros) ===`);
  console.log("Total vendido:      ", totalVendido(datos));
  console.log("Unidades vendidas:  ", unidadesVendidas(datos));
  console.log("Venta mayor:        ", ventaMayor(datos));
  console.log("Ticket promedio:    ", ticketPromedio(datos));
  console.log("Medellín:           ", ventasPorCiudad(datos, "Medellín"));
}