import { redondear } from './dinero.js';

export class Carrito {
  #productos = new Map(); // guardo cada producto con su id para buscarlo rapido

  agregarProducto(producto) {
    const existente = this.#productos.get(producto.id);
    // si ya estaba, solo le sumo la cantidad
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.set(producto.id, { ...producto });
    }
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
    return redondear(bruto);
  }

  #subtotalLinea(producto) {
    return redondear(producto.precio * producto.cantidad);
  }
}
