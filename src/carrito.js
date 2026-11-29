export class Carrito {
  #productos = []; // aqui guardo los productos

  agregarProducto(producto) {
    const existente = this.#productos.find((p) => p.id === producto.id);
    // si ya estaba, solo le sumo la cantidad
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.push({ ...producto });
    }
  }

  obtenerProductos() {
    return this.#productos.map((p) => ({ ...p }));
  }
}
