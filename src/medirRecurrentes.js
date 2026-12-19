const { generarVentas } = require("./generador");
const { clientesRecurrentes, clientesRecurrentesRapido } = require("./analitica");

clientesRecurrentes(generarVentas(2000));

const tamanos = [1000, 2000, 4000, 8000, 16000];
const tabla = [];
let anterior = null;

for (const n of tamanos) {
  const ventas = generarVentas(n);

  console.time(`recurrentes n=${n}`);
  const inicio = performance.now();
  const resultado = clientesRecurrentes(ventas);
  const ms = performance.now() - inicio;
  console.timeEnd(`recurrentes n=${n}`);

  const rapido = clientesRecurrentesRapido(ventas);
  tabla.push({
    n,
    "tiempo (ms)": Number(ms.toFixed(2)),
    "factor vs anterior": anterior === null ? "-" : (ms / anterior).toFixed(2) + "x",
    recurrentes: resultado.length,
    "igual a la rápida": JSON.stringify(resultado) === JSON.stringify(rapido),
  });
  anterior = ms;
}
console.table(tabla);

const ms16000 = tabla[tabla.length - 1]["tiempo (ms)"];
for (const n of [100000, 1000000]) {
  const segundos = (ms16000 * (n / 16000) ** 2) / 1000;
  console.log(`Estimado para n=${n.toLocaleString("es-CO")}: ${segundos.toFixed(1)} s (${(segundos / 60).toFixed(1)} min)`);
}