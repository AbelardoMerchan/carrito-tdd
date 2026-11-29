# Plan de pruebas (Fase A)

Casos normales, de borde e invalidos de cada requisito. Primero las pruebas y despues el codigo.

| ID | Req. | Tipo | Caso | Resultado esperado |
|----|------|------|------|--------------------|
| CP-01 | RF-01 | Normal | Agregar un producto válido | Queda en el carrito con id, nombre, precio y cantidad |
| CP-02 | RF-01 | Normal | Agregar dos productos distintos | El carrito tiene 2 líneas |
| CP-03 | RF-01 | Borde | Agregar el mismo id dos veces | Una sola línea con las cantidades sumadas |
| CP-04 | RF-01 | Borde | Carrito recién creado | Lista de productos vacía |
| CP-05 | RF-02 | Normal | Subtotal de 25 x 2 | 50 |
| CP-06 | RF-02 | Normal | Total de 25 x 2 y 10 x 3 | 80 |
| CP-07 | RF-02 | Borde | Total de carrito vacío | 0 |
| CP-08 | RF-02 | Borde | Decimales: 0.1 + 0.2 | 0.3 (sin ruido de punto flotante) |
| CP-09 | RF-03 | Normal | Descuento 10 % sobre total 80 | 72 |
| CP-10 | RF-03 | Normal | Descuento decimal 12.5 % sobre 80 | 70 |
| CP-11 | RF-03 | Borde | Descuento 0 % | Total sin cambio (80) |
| CP-12 | RF-03 | Borde | Descuento 100 % | Total 0, nunca negativo |
| CP-13 | RF-03 | Inválido | Descuento -1 | Error "El descuento debe estar entre 0 y 100" |
| CP-14 | RF-03 | Inválido | Descuento 101 | Mismo error; el total no cambia |
| CP-15 | RF-03 | Inválido | Descuento NaN, "10", null o Infinity | Mismo error |
| CP-16 | RF-04 | Normal | Actualizar cantidad de P1 a 5 | La cantidad de P1 es 5 |
| CP-17 | RF-04 | Normal | Actualizar cantidad | El total se recalcula |
| CP-18 | RF-04 | Normal | Eliminar un producto | Ya no está en el carrito; el total se recalcula |
| CP-19 | RF-04 | Borde | Eliminar el único producto | Carrito vacío y total 0 |
| CP-20 | RF-04 | Inválido | Actualizar/eliminar un id inexistente | Error "Producto no encontrado: <id>" |
| CP-21 | RF-04 | Inválido | Actualizar a cantidad 0, -5 o 2.5 | Error "La cantidad debe ser un entero positivo" |
| CP-22 | RF-05 | Inválido | Precio negativo (-1, -0.01) | Error "El precio debe ser un número mayor o igual a 0" |
| CP-23 | RF-05 | Inválido | Precio no numérico ("25", NaN) | Mismo error de precio |
| CP-24 | RF-05 | Borde | Precio 0 (producto gratuito) | Se acepta |
| CP-25 | RF-05 | Inválido | Cantidad 0, -3 o 1.5 al agregar | Error "La cantidad debe ser un entero positivo" |
| CP-26 | RF-05 | Inválido | Cantidad como texto ("2") | Mismo error de cantidad |
| CP-27 | RF-05 | Inválido | Id vacío, ausente o producto nulo | Error "El id del producto es obligatorio" |
| CP-28 | RF-05 | Inválido | Nombre vacío | Error "El nombre del producto es obligatorio" |
| CP-29 | RF-05 | Inválido | Un producto rechazado | No queda en el carrito (integridad) |

## Decisiones que tome al escribir las pruebas

- Si se agrega un id que ya existe, **se suma la cantidad** (no se duplica la línea ni se reemplaza).
- "Cantidad positiva" significa **entero mayor o igual a 1** (no se aceptan 0, negativos ni decimales).
- Precio 0 es válido (producto gratuito); solo se rechazan precios **negativos** o no numéricos.
- El descuento es un porcentaje que se aplica al **total** del carrito.
- Los importes se redondean a **centavos** para evitar errores de punto flotante.
