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