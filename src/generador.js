const PRODUCTOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 },
];
const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira", "Bucaramanga"];

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
  return lista[enteroAleatorio(0, lista.length - 1)];
}

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("n debe ser un entero mayor o igual a 0");
  }
  const ventas = [];
  const maxClientes = Math.max(1, Math.floor(n / 3)); 
  for (let i = 1; i <= n; i++) {
    const { producto, precio } = elegir(PRODUCTOS);
    ventas.push({
      id: i,
      fecha: `2026-09-${String(enteroAleatorio(1, 30)).padStart(2, "0")}`,
      cliente: `C${String(enteroAleatorio(1, maxClientes)).padStart(2, "0")}`,
      producto,
      ciudad: elegir(CIUDADES),
      cantidad: enteroAleatorio(1, 5), 
      precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };