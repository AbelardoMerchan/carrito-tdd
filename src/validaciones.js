// funciones chiquitas para no repetir codigo
const esNumeroFinito = (valor) => typeof valor === 'number' && Number.isFinite(valor);
const esTextoNoVacio = (valor) => typeof valor === 'string' && valor.trim() !== '';

export function validarDescuento(porcentaje) {
  if (!esNumeroFinito(porcentaje) || porcentaje < 0 || porcentaje > 100) {
    throw new RangeError('El descuento debe estar entre 0 y 100');
  }
}

// cantidad: entero mayor a 0
export function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new RangeError('La cantidad debe ser un entero positivo');
  }
}

// precio 0 si se acepta (gratis), negativo no
export function validarPrecio(precio) {
  if (!esNumeroFinito(precio) || precio < 0) {
    throw new RangeError('El precio debe ser un número mayor o igual a 0');
  }
}

// revisa que el producto venga completo y con datos validos
export function validarProducto(producto) {
  if (!producto || !esTextoNoVacio(producto.id)) {
    throw new TypeError('El id del producto es obligatorio');
  }
  if (!esTextoNoVacio(producto.nombre)) {
    throw new TypeError('El nombre del producto es obligatorio');
  }
  validarPrecio(producto.precio);
  validarCantidad(producto.cantidad);
}
