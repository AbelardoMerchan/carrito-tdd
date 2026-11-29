import { redondear } from './dinero.js';
import { validarDescuento } from './validaciones.js';

export class Carrito {
  #productos = new Map(); // guardo cada producto con su id para buscarlo rapido
  #descuento = 0; // va de 0 a 100

  agregarProducto(producto) {
    const existente = this.#productos.get(producto.id);
    // si ya estaba, solo le sumo la cantidad
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.set(producto.id, { ...producto });
    }
  }

  actualizarCantidad(id, cantidad) {
    const producto = this.#productos.get(id);
    if (!producto) throw new Error('Producto no encontrado: ' + id);
    producto.cantidad = cantidad;
  }

  eliminarProducto(id) {
    if (!this.#productos.has(id)) throw new Error('Producto no encontrado: ' + id);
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
    return this.#subtotalLinea(this.#productos.get(id));
  }

  total() {
    let bruto = 0; // primero sumo todo sin descuento
    for (const producto of this.#productos.values()) {
      bruto += this.#subtotalLinea(producto);
    }
    // y despues le quito el descuento
    return redondear(bruto * (1 - this.#descuento / 100));
  }

  #subtotalLinea(producto) {
    return redondear(producto.precio * producto.cantidad);
  }
}
