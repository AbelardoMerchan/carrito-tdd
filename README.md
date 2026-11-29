# Carrito de compras con TDD

Proyecto de la Unidad 3 de Verificación y Validación de Software. Es un carrito de compras en JavaScript hecho con TDD: primero escribí la prueba (RED), luego el código mínimo (GREEN) y al final mejoré el código sin cambiar lo que hace (REFACTOR). Las pruebas usan Vitest.

## Requisitos que cumple

- RF-01: agregar productos con id, nombre, precio y cantidad positiva
- RF-02: calcular subtotal y total
- RF-03: descuento de 0 a 100 % sin totales negativos
- RF-04: actualizar cantidades y eliminar productos
- RF-05: rechazar precios negativos, cantidades inválidas y descuentos fuera de rango con errores claros

## Cómo correrlo

Necesitas Node.js 22.12 o más nuevo y Git.

```bash
git clone <URL-DEL-REPOSITORIO>
cd carrito-tdd
npm ci
npm test
npm run coverage
```

- `npm test` corre todas las pruebas
- `npm run test:watch` las vuelve a correr cada vez que guardo un archivo
- `npm run coverage` corre las pruebas y muestra la cobertura (falla si baja de 90 %)

El reporte en HTML queda en `coverage/index.html`.

## Carpetas

```text
src/carrito.js          clase Carrito
src/validaciones.js     validaciones y mensajes de error
src/dinero.js           redondeo a centavos
tests/carrito.test.js   pruebas
docs/plan-de-pruebas.md casos de prueba
.github/workflows/      integración continua
```

## Ejemplo

```js
import { Carrito } from './src/carrito.js';

const carrito = new Carrito();
carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
carrito.agregarProducto({ id: 'P2', nombre: 'Mouse', precio: 10, cantidad: 3 });

carrito.total();            // 80
carrito.aplicarDescuento(10);
carrito.total();            // 72
```

## Errores

- Precio negativo o que no es número: `El precio debe ser un número mayor o igual a 0`
- Cantidad que no es entero mayor a 0: `La cantidad debe ser un entero positivo`
- Descuento fuera de 0 a 100: `El descuento debe estar entre 0 y 100`
- Id vacío: `El id del producto es obligatorio`
- Nombre vacío: `El nombre del producto es obligatorio`
- Id que no existe: `Producto no encontrado: <id>`

## Historial

Los commits siguen el ciclo TDD (RED, GREEN, REFACTOR). Se ven con:

```bash
git log --oneline --reverse
```

## CI

El workflow `.github/workflows/ci.yml` corre en cada push y pull request: instala con `npm ci`, ejecuta `npm test` y `npm run coverage` en Node 22 y 24.

No subí `node_modules` ni datos secretos (están en `.gitignore`).
