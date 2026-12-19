const { ventas } = require("./datos");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  valorVenta,
  totalPorCiudad,
  rankingProductosPorUnidades,
  topProductosPorValor,
  ventasDelDia,
} = require("./analitica");

const ANCHO = 52;

function pesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

function titulo(texto) {
  console.log("\n" + "=".repeat(ANCHO));
  console.log(texto.toUpperCase());
  console.log("=".repeat(ANCHO));
}

function linea(etiqueta, valor) {
  console.log(`  ${etiqueta.padEnd(ANCHO - 18)}${String(valor).padStart(14)}`);
}

console.log("CAFÉ ORIGEN – REPORTE DE VENTAS (v0.1)");

titulo("1. Resumen general");
const mayor = ventaMayor(ventas);
linea("Total vendido", pesos(totalVendido(ventas)));
linea("Unidades vendidas", unidadesVendidas(ventas).toLocaleString("es-CO"));
linea("Ventas registradas", ventas.length);
linea("Ticket promedio (ventas válidas)", pesos(ticketPromedio(ventas)));
if (mayor !== null) {
  linea(`Venta mayor (id ${mayor.id}, ${mayor.ciudad.trim()})`, pesos(valorVenta(mayor)));
  console.log(`    Producto: ${mayor.producto}`);
}

titulo("2. Ventas por ciudad");
const ciudades = Object.entries(totalPorCiudad(ventas)).sort((a, b) => b[1] - a[1]);
for (const [ciudad, total] of ciudades) {
  linea(ciudad, pesos(total));
}

titulo("3. Unidades por producto");
for (const { producto, unidades } of rankingProductosPorUnidades(ventas)) {
  linea(producto, `${unidades} u.`);
}

titulo("4. Top 3 productos por valor generado");
topProductosPorValor(ventas, 3).forEach(({ producto, valor }, i) => {
  linea(`${i + 1}. ${producto}`, pesos(valor));
});
-
titulo("Resumen por día");
function mostrarDia(fecha) {
  const r = ventasDelDia(ventas, fecha);
  console.log(`\n  Día ${r.fecha}`);
  if (r.registros === 0) {
    console.log("    Sin ventas registradas este día (todos los valores en cero).");
    return;
  }
  linea("  Registros", r.registros);
  linea("  Ventas válidas", r.ventasValidas);
  linea("  Unidades", r.unidades);
  linea("  Total vendido", pesos(r.total));
  linea("  Ticket promedio", pesos(r.ticketPromedio));
}
mostrarDia("2026-09-03");
mostrarDia("2026-09-07");
console.log("");