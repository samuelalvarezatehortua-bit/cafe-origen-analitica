# Bitácora – Café Origen Analítica

## MiniReto 1: Exploración de datos

### Diccionario de datos
| Propiedad | Tipo | Significado |
|-----------|------|-------------|
| id        | number | Identificador único de la venta (1 a 12). |
| fecha     | string | Fecha de la venta en formato AAAA-MM-DD. Es texto, no un objeto Date. |
| cliente   | string | Código del cliente (C01…C08). Un cliente puede tener varias ventas. |
| producto  | string | Nombre del producto vendido (café en presentaciones de 250 g y 500 g, o accesorios). |
| ciudad    | string | Ciudad asociada a la venta. |
| cantidad  | number | Unidades vendidas en esa venta. |
| precio    | number | Precio por unidad en pesos colombianos (COP). El total de la venta es cantidad × precio. |

### Casos borde detectados
1. **Ciudad con distinta escritura** (id 5: "medellín" en minúscula). Un agrupamiento por ciudad
   la contaría como una ciudad distinta de "Medellín". *Decisión:* normalizar al agrupar,
   o sea quitar espacios y poner la primera letra en mayúscula, sin modificar `datos.js`.
2. **Cantidad = 0** (id 8, cliente C06). Una venta sin unidades no genera ingreso y podría
   inflar el conteo de ventas. *Decisión:* excluirla de los ingresos y del conteo de ventas
   válidas, pero conservarla en los datos y documentarla.
3. **Clientes repetidos** (C01 aparece 3 veces, C02 y C03 aparecen 2). Contar registros no es
   lo mismo que contar clientes. *Decisión:* para "clientes distintos" usar una estructura
   que elimine duplicados, y para "ventas" contar registros.
4. **Mezcla de cafés y accesorios** (Prensa francesa, Molino manual). Tienen precios muy
   altos y distorsionan promedios si se comparan con el café. *Decisión:* al analizar
   "producto más vendido" definir si se mide por unidades o por ingresos, y registrar la
   elección.
5. **Posición vs. id.** `ventas[4]` es la venta con `id: 5`. *Decisión:* usar siempre el
   `id` para identificar registros y no el índice.

# Café Origen – Motor de analítica v0.1

Motor de analítica de ventas para Café Origen, tostadora de café de especialidad de Medellín.
Convierte el historial de ventas (hoy en hojas de cálculo) en respuestas de negocio.

## Cómo ejecutarlo
Requiere Node.js (versión LTS). No hay dependencias que instalar.

    node src/reporte.js      # reporte completo por consola
    node src/verificar.js    # compara las versiones con ciclos y con métodos de arreglo
    node src/explorar.js     # exploración de los datos
    node src/depuracion.js   # reproduce los errores reportados y su corrección

## Qué preguntas responde
- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuál fue la venta más grande?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?
- ¿Qué ciudad compra más?
- ¿Cuál es el producto más vendido por unidades?
- ¿Cuáles son los tres productos que más dinero generan?
- ¿Cómo le fue a la tienda un día específico?

## Estructura
- `src/datos.js`: historial de ventas.
- `src/analitica.js`: funciones de análisis.
- `src/reporte.js`: reporte por consola.
- `bitacora.md`: diccionario de datos, casos borde, pseudocódigo, trazas y depuración.