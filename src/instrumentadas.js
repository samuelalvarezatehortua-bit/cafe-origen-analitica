const { valorVenta, normalizarCiudad } = require("./analitica");

function totalVendidoContado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++; 
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorContada(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    contador.operaciones++;
    if (mayor === null) {
      mayor = venta; 
    } else {
      contador.operaciones++; 
      if (valorVenta(venta) > valorVenta(mayor)) {
        mayor = venta;
      }
    }
  }
  return mayor;
}

function totalPorCiudadContada(ventas, contador) {
  const grupos = {};
  for (const venta of ventas) {
    contador.operaciones++; // visita
    const ciudad = normalizarCiudad(venta.ciudad);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
  }
  return grupos;
}

function primeraVentaContada(ventas, contador) {
  contador.operaciones++;
  return ventas.length > 0 ? ventas[0] : null;
}

function clientesDistintosCuadratico(ventas, contador) {
  const vistos = [];
  for (const venta of ventas) {
    contador.operaciones++;
    let repetido = false;
    for (const cliente of vistos) {
      contador.operaciones++;
      if (cliente === venta.cliente) {
        repetido = true;
        break;
      }
    }
    if (!repetido) {
      vistos.push(venta.cliente);
    }
  }
  return vistos.length;
}

module.exports = {
  totalVendidoContado,
  ventaMayorContada,
  totalPorCiudadContada,
  primeraVentaContada,
  clientesDistintosCuadratico,
};