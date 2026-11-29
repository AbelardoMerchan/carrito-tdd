// el descuento tiene que estar entre 0 y 100
export function validarDescuento(porcentaje) {
  if (porcentaje < 0 || porcentaje > 100) {
    throw new RangeError('El descuento debe estar entre 0 y 100');
  }
}
