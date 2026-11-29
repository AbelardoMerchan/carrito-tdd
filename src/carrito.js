import { redondear } from './dinero.js';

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

  aplicarDescuento(porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
      throw new RangeError('El descuento debe estar entre 0 y 100');
    }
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
