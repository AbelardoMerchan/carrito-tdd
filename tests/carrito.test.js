import { describe, it, expect } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('RF-01 agregar productos', () => {
  it('CP-04: un carrito nuevo está vacío', () => {
    expect(new Carrito().obtenerProductos()).toEqual([]);
  });

  it('CP-01: agrega un producto con id, nombre, precio y cantidad', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
    expect(carrito.obtenerProductos()).toEqual([
      { id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 },
    ]);
  });

  it('CP-02: mantiene productos distintos como líneas separadas', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 1 });
    carrito.agregarProducto({ id: 'P2', nombre: 'Mouse', precio: 10, cantidad: 1 });
    expect(carrito.obtenerProductos()).toHaveLength(2);
  });

  it('CP-03: suma la cantidad si se agrega el mismo id', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 3 });
    const productos = carrito.obtenerProductos();
    expect(productos).toHaveLength(1);
    expect(productos[0].cantidad).toBe(5);
  });
});
