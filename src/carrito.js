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
    const producto = this.#productos.get(id);
    return producto.precio * producto.cantidad;
  }

  total() {
    let total = 0;
    for (const producto of this.#productos.values()) {
      total += producto.precio * producto.cantidad;
    }
    return total;
  }
}
