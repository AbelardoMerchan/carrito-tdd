// el descuento tiene que estar entre 0 y 100 (y ser numero de verdad, ojo con NaN)
export function validarDescuento(porcentaje) {
  if (typeof porcentaje !== 'number' || !Number.isFinite(porcentaje) || porcentaje < 0 || porcentaje > 100) {
    throw new RangeError('El descuento debe estar entre 0 y 100');
  }
}

// cantidad: entero mayor a 0
export function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new RangeError('La cantidad debe ser un entero positivo');
  }
}

// revisa que el producto venga completo y con datos validos
export function validarProducto(producto) {
  if (!producto || typeof producto.id !== 'string' || producto.id.trim() === '') {
    throw new TypeError('El id del producto es obligatorio');
  }
  if (typeof producto.nombre !== 'string' || producto.nombre.trim() === '') {
    throw new TypeError('El nombre del producto es obligatorio');
  }
  if (typeof producto.precio !== 'number' || !Number.isFinite(producto.precio) || producto.precio < 0) {
    throw new RangeError('El precio debe ser un número mayor o igual a 0');
  }
  if (!Number.isInteger(producto.cantidad) || producto.cantidad <= 0) {
    throw new RangeError('La cantidad debe ser un entero positivo');
  }
}
