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

describe('RF-02 subtotal y total', () => {
  it('CP-07: el total de un carrito vacío es 0', () => {
    expect(new Carrito().total()).toBe(0);
  });

  it('CP-05: calcula el subtotal de un producto (precio x cantidad)', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
    expect(carrito.subtotal('P1')).toBe(50);
  });

  it('CP-06: el total suma los subtotales de todos los productos', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
    carrito.agregarProducto({ id: 'P2', nombre: 'Mouse', precio: 10, cantidad: 3 });
    expect(carrito.total()).toBe(80);
  });

  it('CP-08: evita errores de punto flotante con decimales (0.1 + 0.2)', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'A', nombre: 'Clip', precio: 0.1, cantidad: 1 });
    carrito.agregarProducto({ id: 'B', nombre: 'Goma', precio: 0.2, cantidad: 1 });
    // sin redondeo esto da 0.30000000000000004
    expect(carrito.total()).toBe(0.3);
  });
});
