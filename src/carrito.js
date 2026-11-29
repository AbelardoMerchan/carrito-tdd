import { redondear } from './dinero.js';
import { validarCantidad, validarDescuento, validarProducto } from './validaciones.js';

export class Carrito {
  #productos = new Map(); // guardo cada producto con su id para buscarlo rapido
  #descuento = 0; // va de 0 a 100

  agregarProducto(producto) {
    validarProducto(producto);
    const existente = this.#productos.get(producto.id);
    // si ya estaba, solo le sumo la cantidad
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.set(producto.id, { ...producto });
    }
  }

  actualizarCantidad(id, cantidad) {
    validarCantidad(cantidad);
    this.#buscar(id).cantidad = cantidad;
  }

  eliminarProducto(id) {
    this.#buscar(id); // solo para que falle si el id no existe
    this.#productos.delete(id);
  }

  aplicarDescuento(porcentaje) {
    validarDescuento(porcentaje);
    this.#descuento = porcentaje;
  }

  obtenerProductos() {
    return [...this.#productos.values()].map((p) => ({ ...p }));
  }

  subtotal(id) {
    return this.#subtotalLinea(this.#buscar(id));
  }

  total() {
    let bruto = 0; // primero sumo todo sin descuento
    for (const producto of this.#productos.values()) {
      bruto += this.#subtotalLinea(producto);
    }
    // y despues le quito el descuento
    return redondear(bruto * (1 - this.#descuento / 100));
  }

  #buscar(id) {
    const producto = this.#productos.get(id);
    // si el id no existe tiro error
    if (!producto) throw new Error('Producto no encontrado: ' + id);
    return producto;
  }

  #subtotalLinea(producto) {
    return redondear(producto.precio * producto.cantidad);
  }
}
