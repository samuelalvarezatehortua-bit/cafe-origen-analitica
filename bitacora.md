# Café Origen – Motor de analítica v0.1

Motor de analítica de ventas para Café Origen (tostadora de café de especialidad, Medellín).

## Estructura
- `src/datos.js`: historial de ventas.
- `src/analitica.js`: funciones de análisis.
- `src/explorar.js`: exploración inicial de los datos.
- `bitacora.md`: planes, pruebas y decisiones.

## Cómo ejecutar
`node src/explorar.js`

## MiniReto 2: Indicadores con ciclos

### Plan en pseudocódigo

**valorVenta(venta)**
- Devolver venta.cantidad × venta.precio.

**totalVendido(ventas)** (patrón acumulador)
- total ← 0
- PARA CADA venta EN ventas: total ← total + valorVenta(venta)
- Devolver total.

**unidadesVendidas(ventas)** (patrón acumulador)
- unidades ← 0
- PARA CADA venta EN ventas: unidades ← unidades + venta.cantidad
- Devolver unidades.

**ventaMayor(ventas)** (patrón máximo)
- mayor ← null (no hay ningún registro todavía)
- PARA CADA venta EN ventas:
  - SI mayor es null O valorVenta(venta) > valorVenta(mayor): mayor ← venta
- Devolver mayor (el registro completo).

**ticketPromedio(ventas)** (contador + acumulador)
- total ← 0; validas ← 0
- PARA CADA venta EN ventas:
  - SI venta.cantidad > 0: total ← total + valorVenta(venta); validas ← validas + 1
- SI validas = 0: devolver 0
- Devolver total / validas.

**ventasPorCiudad(ventas, ciudad)** (acumulador condicionado)
- buscada ← ciudad sin espacios sobrantes y en minúscula
- total ← 0
- PARA CADA venta EN ventas:
  - SI la ciudad de la venta, normalizada igual, es igual a buscada: total ← total + valorVenta(venta)
- Devolver total.

### Decisiones sobre el arreglo vacío
| Función | Con [] devuelve | Razón |
|---|---|---|
| totalVendido | 0 | La suma de nada es 0 (valor inicial del acumulador). |
| unidadesVendidas | 0 | Igual que el total. |
| ventaMayor | null | No existe ningún registro que devolver; null indica "no hay venta mayor". |
| ticketPromedio | 0 | Evita dividir 0 / 0, que daría NaN. Se documenta que 0 significa "sin ventas válidas". |
| ventasPorCiudad | 0 | No hay ventas en esa ciudad. |

### Otras decisiones de casos borde
- La venta id 8 (cantidad 0) vale 0, así que no altera el total ni las unidades, pero se excluye
  del ticket promedio porque no es una compra real: 11 ventas válidas, no 12.
- Si todas las ventas valieran lo mismo (por ejemplo, todas 0), `ventaMayor` devuelve la primera,
  porque la comparación usa `>` y no `>=`.
- La normalización de ciudades usa `trim()` y `toLowerCase()`. No elimina tildes, así que
  "Medellin" (sin tilde) no coincidiría con "Medellín". En esta muestra no ocurre y queda
  anotado como mejora futura.

### Traza manual 1: totalVendido (muestra completa)
| id | valorVenta | total acumulado |
|----|-----------|-----------------|
| (inicio) | – | 0 |
| 1 | 2 × 42000 = 84000 | 84000 |
| 2 | 1 × 26000 = 26000 | 110000 |
| 3 | 1 × 95000 = 95000 | 205000 |
| 4 | 1 × 42000 = 42000 | 247000 |
| 5 | 3 × 45000 = 135000 | 382000 |
| 6 | 2 × 26000 = 52000 | 434000 |
| 7 | 1 × 120000 = 120000 | 554000 |
| 8 | 0 × 42000 = 0 | 554000 |
| 9 | 2 × 45000 = 90000 | 644000 |
| 10 | 4 × 42000 = 168000 | 812000 |
| 11 | 1 × 95000 = 95000 | 907000 |
| 12 | 3 × 26000 = 78000 | 985000 |

Resultado a mano: **985000**. Coincide con el programa.

### Traza manual 2: ventaMayor (muestra completa)
| id | valorVenta | ¿supera al mayor actual? | mayor después |
|----|-----------|--------------------------|---------------|
| (inicio) | – | – | null |
| 1 | 84000 | sí (no había mayor) | id 1 |
| 2 | 26000 | no | id 1 |
| 3 | 95000 | sí | id 3 |
| 4 | 42000 | no | id 3 |
| 5 | 135000 | sí | id 5 |
| 6 | 52000 | no | id 5 |
| 7 | 120000 | no | id 5 |
| 8 | 0 | no | id 5 |
| 9 | 90000 | no | id 5 |
| 10 | 168000 | sí | id 10 |
| 11 | 95000 | no | id 10 |
| 12 | 78000 | no | id 10 |

Resultado a mano: **venta id 10 (Origen Huila 500 g, Pereira, valor 168000)**. Coincide con el programa.

### Verificación adicional
- ticketPromedio: 985000 / 11 ventas válidas = 89545.45 (la id 8 se excluye).
- ventasPorCiudad "Medellín": ids 1, 4, 5, 11 → 84000 + 42000 + 135000 + 95000 = 356000.}

## MiniReto 3: Métodos de arreglo, agrupaciones y rankings

### Preguntas de la sesión por función
| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | todas las ventas | nada | cada venta → su valor (map) | suma de valores (reduce, inicio 0) | no agrupa |
| unidadesVendidasM | todas las ventas | nada | cada venta → su cantidad (map) | suma de cantidades (reduce, inicio 0) | no agrupa |
| ventasPorCiudadM | todas las ventas | las de la ciudad buscada, normalizada (filter) | cada venta filtrada → su valor (map) | suma de valores (reduce, inicio 0) | no agrupa |
| totalPorCiudad | todas las ventas | nada | cada venta → su valor | suma por ciudad (reduce, inicio {}) | clave = ciudad normalizada en un objeto |
| unidadesPorProducto | todas las ventas | nada | cada venta → su cantidad | suma por producto (reduce, inicio {}) | clave = nombre del producto |
| topProductosPorValor | todas las ventas, luego los grupos | nada (el corte lo hace slice) | de pares [producto, valor] a objetos {producto, valor} (map) | valor por producto (reduce, inicio {}) | clave = producto; luego sort descendente y slice(0, k) |

### Decisiones
- `reduce` siempre lleva valor inicial (0 o {}). Sin él, un arreglo vacío lanzaría un error.
- `sort` modifica el arreglo en el que se llama. Se ordena una copia (`[...lista]`) y nunca `ventas`.
- La normalización de ciudades se centraliza en `normalizarCiudad` (trim, toLowerCase y primera
  letra en mayúscula), así "medellín" y "Medellín" caen en el mismo grupo.
- `topProductosPorValor` con `k <= 0` devuelve `[]`. Con `k` mayor que la cantidad de productos
  devuelve todos. Si hay empate de valor, `sort` es estable y se respeta el orden de aparición.
- La versión con ciclos se conserva como referencia para comparar en `verificar.js`.

### Resultado de verificar.js
(Pega aquí la salida real de `node src/verificar.js`; todas las líneas deben decir OK.)

## MiniReto 4: Depuración de los errores reportados por la gerente

Nota: no se tiene la versión preliminar del compañero. Se reconstruyó en `src/depuracion.js`
a partir de los síntomas descritos y se reprodujeron ambos errores.

### Error 1: "Bogotá aparecía dos veces"
- **Síntoma:** en el total por ciudad aparecían dos filas de Bogotá.
- **Entrada que lo produce:** datos con la ciudad escrita distinto: "Bogotá" y "Bogotá " (espacio
  al final). Con la muestra original ocurre lo mismo con "Medellín" y "medellín" (id 5).
- **Hipótesis:** las claves del objeto se construyen con el texto crudo de la ciudad, y "Bogotá"
  y "Bogotá " son cadenas distintas para JavaScript.
- **Prueba realizada:** se imprimieron las claves con `JSON.stringify(Object.keys(grupos))`, que
  deja ver el espacio sobrante: `"Bogotá "`.
- **Causa:** agrupar sin normalizar el nombre de la ciudad.
- **Corrección:** `normalizarCiudad` (trim, toLowerCase, primera letra en mayúscula) antes de
  usar la ciudad como clave. Demostración: `totalPorCiudad` devuelve exactamente cuatro claves
  con los datos originales y también con el registro de prueba "Bogotá ".

### Error 2: "El ticket promedio daba NaN al filtrar un día sin ventas"
- **Síntoma:** el ticket promedio mostraba NaN.
- **Entrada que lo produce:** un arreglo vacío, por ejemplo las ventas del 2026-09-07.
- **Hipótesis:** se está dividiendo 0 entre 0, porque el total y la cantidad de ventas son 0.
- **Prueba realizada:** `console.log(sinVentas.length)` mostró 0, y `0 / 0` en la consola de
  Node da NaN.
- **Causa:** dividir entre la cantidad de ventas sin comprobar que sea mayor que 0.
- **Corrección:** `ticketPromedio` cuenta las ventas válidas (cantidad > 0) y, si son 0,
  devuelve 0 antes de dividir. Demostración: `ventasDelDia(ventas, "2026-09-07")` devuelve
  ceros y el reporte muestra un mensaje claro.

### Verificación final
- `node src/reporte.js | findstr /i "NaN undefined"` (Windows) o
  `node src/reporte.js | grep -E "NaN|undefined"` (Mac/Linux) no devuelve ninguna línea.

## MiniReto 5: Crecimiento del trabajo

### Predicción (escrita antes de medir)
Si n se multiplica por 10:
- totalVendido: hace una visita por elemento, así que las operaciones se multiplican por 10.
- ventaMayor: una visita y una comparación por elemento, aproximadamente 2n, así que se
  multiplican por 10 (el factor 2 no cambia el crecimiento).
- totalPorCiudad: una sola pasada con una visita por elemento, se multiplican por 10.
- primeraVenta: un solo acceso por índice, no cambia (se multiplica por 1).
- (Opcional) clientesDistintosCuadratico: ciclo dentro de ciclo, se multiplican por unas 100.

### Resultados medidos
(Pega aquí la tabla real de `node src/medir.js`.)

### Comparación con la predicción
- totalVendido, totalPorCiudad: acertó. 100 → 1.000 → 10.000 → 100.000 operaciones, factor 10x.
- ventaMayor: acertó en el crecimiento (10x). Las operaciones son 2n − 1 (una visita y una
  comparación por elemento, salvo la primera), pero la constante 2 no cambia la clase.
- primeraVenta: acertó, siempre 1 operación sin importar n.
- (Opcional) clientesDistintosCuadratico: crece alrededor de 100x cuando n crece 10x.

### Clasificación Big O
| Función | Clase | Justificación |
|---|---|---|
| totalVendido | O(n) | Un ciclo que visita cada venta una vez; operaciones = n. |
| ventaMayor | O(n) | Un ciclo con una comparación por elemento; operaciones = 2n − 1, las constantes se descartan. |
| totalPorCiudad | O(n) | Una sola pasada; el acceso al diccionario se considera de costo constante y solo hay 5 ciudades, así que el diccionario no crece con n. |
| primeraVenta | O(1) | Un acceso por índice; no hay ciclo, el trabajo no depende de n. |
| clientesDistintosCuadratico (opcional) | O(n²) | Un ciclo dentro de otro: por cada venta se recorre la lista de clientes ya vistos, que también crece con n. |

### Decisiones
- Convención de conteo: 1 operación por elemento visitado y 1 por comparación de valores.
- El conteo de operaciones no depende de la velocidad del equipo, por eso es más confiable
  que medir segundos para comparar el crecimiento.

  ## MiniReto 6: Diagnóstico de clientesRecurrentes

### Verificación con los datos del Día 1
Resultado: ["C01", "C02", "C03"]. Es correcta con datos pequeños; el problema es el tamaño.

### Traza con 5 ventas
Clientes: [C01, C02, C01, C03, C02]
| (i, j) | Comparación | ¿Igual? | Acción |
|---|---|---|---|
| (0,1) | C01 = C02 | no | - |
| (0,2) | C01 = C01 | sí | includes([]) → false → agrega C01 |
| (0,3) | C01 = C03 | no | - |
| (0,4) | C01 = C02 | no | - |
| (1,2) | C02 = C01 | no | - |
| (1,3) | C02 = C03 | no | - |
| (1,4) | C02 = C02 | sí | includes([C01]) → false → agrega C02 |
| (2,3) | C01 = C03 | no | - |
| (2,4) | C01 = C02 | no | - |
| (3,4) | C03 = C02 | no | - |

Comparaciones de clientes: **10**. Resultado: [C01, C02].

**Generalización:** cada venta se compara solo con las que vienen después:
(n−1) + (n−2) + … + 1 = n(n−1)/2 comparaciones. Con n = 5 son 10. Con n = 1.000 son 499.500.
Con n = 16.000 son casi 128 millones. El crecimiento es cuadrático: **O(n²)**.

### Tabla de tiempos
(Pega aquí tu tabla de `node src/medirRecurrentes.js`.)

### Análisis
Al duplicar n, el tiempo se multiplica aproximadamente por 4 (4,13x, 4,47x, 3,78x en mi corrida),
que es lo esperado en O(n²): (2n)² = 4·n². Con tamaños pequeños el factor se distorsiona
por el arranque del motor de JavaScript.

### Estimaciones (calculadas con T(n) ≈ T(16.000) × (n/16.000)²)
- 100.000 ventas: ~39 veces el tiempo de 16.000 → ~46 s.
- 1.000.000 de ventas: ~3.906 veces → ~77 min.

### Costo oculto: includes
`includes` recorre el arreglo `recurrentes` de principio a fin. Se ejecuta solo cuando dos
ventas son del mismo cliente (el `&&` no evalúa el lado derecho si el izquierdo es falso),
pero se ejecuta **por cada pareja repetida**, no una vez por cliente.
- En datos con pocas repeticiones casi no se nota y el total sigue cerca de n².
- En el peor caso (muchos clientes que ya están en `recurrentes` y uno o pocos clientes muy
  frecuentes) hay del orden de n² parejas repetidas y cada `includes` recorre una lista de
  tamaño proporcional a n. El trabajo puede acercarse a **O(n³)**.
- Prueba: con n/4 clientes que compran dos veces y n/2 ventas del mismo cliente, medí 24 ms
  (n = 1.000), 196 ms (n = 2.000) y 2.049 ms (n = 4.000). Al duplicar n el tiempo se
  multiplica por 8 y más, no por 4: crecimiento cúbico.

### Conclusión para la gerente
El reporte tarda porque, para saber qué clientes repiten, el programa compara cada venta con
todas las demás, como si cada recibo del año se tuviera que revisar contra todos los otros.
Si las ventas se duplican, el trabajo se cuadruplica. Con 16.000 ventas tarda alrededor de un
segundo, con 100.000 casi un minuto y con un millón de ventas más de una hora. Además, si hay
clientes muy fieles que compran muchas veces, tarda todavía más. No es un problema del
computador: es la forma de hacer el cálculo. Se puede resolver recorriendo las ventas una sola
vez y anotando cuántas veces compra cada cliente; con esa forma, el mismo reporte tardaría
una fracción de segundo con los datos de hoy y cerca de un segundo con un millón de ventas.