const { ventas } = require("./datos");
const {
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventasPorCiudad,
  ventasPorCiudadM,
  totalPorCiudad,
  topProductosPorValor,
} = require("./analitica");

function comparar(nombre, resultadoCiclo, resultadoMetodo) {
  const estado = resultadoCiclo === resultadoMetodo ? "OK" : "DIFERENTE";
  console.log(`${estado.padEnd(10)} ${nombre} (ciclo: ${resultadoCiclo} | métodos: ${resultadoMetodo})`);
}

const idsAntes = ventas.map((v) => v.id).join(",");

const entradas = {
  completo: ventas,
  "un elemento": [ventas[0]],
  vacío: [],
};

for (const nombre in entradas) {
  const datos = entradas[nombre];
  console.log(`\n--- Entrada: ${nombre} ---`);
  comparar("totalVendido", totalVendido(datos), totalVendidoM(datos));
  comparar("unidadesVendidas", unidadesVendidas(datos), unidadesVendidasM(datos));
  for (const ciudad of ["Medellín", "Bogotá", "Cali", "Pereira"]) {
    comparar(`ventasPorCiudad(${ciudad})`, ventasPorCiudad(datos, ciudad), ventasPorCiudadM(datos, ciudad));
  }
}

console.log("\n--- Comprobaciones de las nuevas funciones ---");
const porCiudad = totalPorCiudad(ventas);
console.log("totalPorCiudad:", porCiudad);
comparar("cantidad de ciudades", Object.keys(porCiudad).length, 4);

const top = topProductosPorValor(ventas, 3);
console.log("topProductosPorValor(3):", top);
comparar("top devuelve 3 productos", top.length, 3);

comparar("ventas conserva su orden", ventas.map((v) => v.id).join(","), idsAntes);