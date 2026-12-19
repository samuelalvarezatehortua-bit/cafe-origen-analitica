const { ventas } = require("./datos");
const { totalPorCiudad, ventasDelDia } = require("./analitica");

function totalPorCiudadPreliminar(ventas) {
  const grupos = {};
  for (const venta of ventas) {
    grupos[venta.ciudad] = (grupos[venta.ciudad] || 0) + venta.cantidad * venta.precio;
  }
  return grupos;
}

function ticketPromedioPreliminar(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += venta.cantidad * venta.precio;
  }
  return total / ventas.length;
}

const conEspacio = [
  ...ventas,
  { id: 13, fecha: "2026-09-06", cliente: "C09", producto: "Origen Nariño 250 g", ciudad: "Bogotá ", cantidad: 1, precio: 26000 },
];
console.log("Error 1 – claves de la versión preliminar:");
console.log(JSON.stringify(Object.keys(totalPorCiudadPreliminar(conEspacio))));
console.log("Error 1 – claves de mi versión:");
console.log(JSON.stringify(Object.keys(totalPorCiudad(conEspacio))));

const sinVentas = ventas.filter((venta) => venta.fecha === "2026-09-07");
console.log("\nError 2 – largo del arreglo filtrado:", sinVentas.length);
console.log("Error 2 – ticket preliminar:", ticketPromedioPreliminar(sinVentas));
console.log("Error 2 – ticket de mi versión:", ventasDelDia(ventas, "2026-09-07").ticketPromedio);