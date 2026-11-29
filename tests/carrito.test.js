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

describe('RF-03 descuento', () => {
  const crearCarrito = () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
    carrito.agregarProducto({ id: 'P2', nombre: 'Mouse', precio: 10, cantidad: 3 });
    return carrito; // este carrito siempre suma 80 (25*2 + 10*3)
  };

  it('sin descuento el total no cambia', () => {
    expect(crearCarrito().total()).toBe(80);
  });

  it('CP-09: aplica un descuento del 10 % sobre el total', () => {
    const carrito = crearCarrito();
    carrito.aplicarDescuento(10);
    expect(carrito.total()).toBe(72);
  });

  it('CP-10: acepta descuentos decimales (12.5 %)', () => {
    const carrito = crearCarrito();
    carrito.aplicarDescuento(12.5);
    expect(carrito.total()).toBe(70);
  });

  it('CP-11: descuento 0 deja el total igual', () => {
    const carrito = crearCarrito();
    carrito.aplicarDescuento(0);
    expect(carrito.total()).toBe(80);
  });

  it('CP-12: descuento 100 deja el total en 0 y nunca es negativo', () => {
    const carrito = crearCarrito();
    carrito.aplicarDescuento(100);
    expect(carrito.total()).toBe(0);
    expect(carrito.total()).toBeGreaterThanOrEqual(0);
  });

  it('CP-13: rechaza un descuento negativo', () => {
    expect(() => crearCarrito().aplicarDescuento(-1)).toThrow('El descuento debe estar entre 0 y 100');
  });

  it('CP-14: rechaza un descuento mayor a 100 y no altera el total', () => {
    const carrito = crearCarrito();
    expect(() => carrito.aplicarDescuento(101)).toThrow('El descuento debe estar entre 0 y 100');
    expect(carrito.total()).toBe(80); // sigue igual
  });
});

describe('RF-04 actualizar y eliminar', () => {
  const crearCarrito = () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 2 });
    carrito.agregarProducto({ id: 'P2', nombre: 'Mouse', precio: 10, cantidad: 3 });
    return carrito;
  };

  it('CP-16: actualiza la cantidad de un producto existente', () => {
    const carrito = crearCarrito();
    carrito.actualizarCantidad('P1', 5);
    expect(carrito.obtenerProductos()[0].cantidad).toBe(5);
  });

  it('CP-17: actualizar la cantidad recalcula el total', () => {
    const carrito = crearCarrito();
    carrito.actualizarCantidad('P1', 5);
    expect(carrito.total()).toBe(155);
  });

  it('CP-18: elimina un producto y recalcula el total', () => {
    const carrito = crearCarrito();
    carrito.eliminarProducto('P1');
    expect(carrito.obtenerProductos().map((p) => p.id)).toEqual(['P2']);
    expect(carrito.total()).toBe(30);
  });

  it('CP-19: eliminar el único producto deja el carrito vacío con total 0', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 1 });
    carrito.eliminarProducto('P1');
    expect(carrito.obtenerProductos()).toEqual([]);
    expect(carrito.total()).toBe(0);
  });

  it('CP-20: rechaza actualizar un producto inexistente', () => {
    expect(() => crearCarrito().actualizarCantidad('X', 3)).toThrow('Producto no encontrado: X');
  });

  it('CP-20: rechaza eliminar un producto inexistente', () => {
    expect(() => crearCarrito().eliminarProducto('X')).toThrow('Producto no encontrado: X');
  });
});

describe('RF-05 validaciones al agregar productos', () => {
  // producto bueno que voy modificando en cada prueba
  const base = { id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 1 };

  it.each([-1, -0.01])('CP-22: rechaza precio negativo (%s)', (precio) => {
    expect(() => new Carrito().agregarProducto({ ...base, precio })).toThrow(
      'El precio debe ser un número mayor o igual a 0',
    );
  });

  it.each(['25', NaN])('CP-23: rechaza precio no numérico (%s)', (precio) => {
    expect(() => new Carrito().agregarProducto({ ...base, precio })).toThrow(
      'El precio debe ser un número mayor o igual a 0',
    );
  });

  it('CP-24: acepta precio 0 (producto gratuito)', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ ...base, precio: 0 });
    expect(carrito.total()).toBe(0);
  });

  it.each([0, -3, 1.5])('CP-25: rechaza cantidad inválida (%s)', (cantidad) => {
    expect(() => new Carrito().agregarProducto({ ...base, cantidad })).toThrow(
      'La cantidad debe ser un entero positivo',
    );
  });

  it('CP-26: rechaza cantidad como texto', () => {
    expect(() => new Carrito().agregarProducto({ ...base, cantidad: '2' })).toThrow(
      'La cantidad debe ser un entero positivo',
    );
  });

  it('CP-29: un producto rechazado no queda en el carrito', () => {
    const carrito = new Carrito();
    expect(() => carrito.agregarProducto({ ...base, precio: -5 })).toThrow();
    expect(carrito.obtenerProductos()).toEqual([]);
  });
});

// pruebas que agregue despues de ver la cobertura
describe('RF-05 ampliación de casos negativos (Fase C)', () => {
  // producto bueno que voy modificando en cada prueba
  const base = { id: 'P1', nombre: 'Teclado', precio: 25, cantidad: 1 };

  it.each([['vacío', ''], ['solo espacios', '   '], ['ausente', undefined]])(
    'CP-27: rechaza id %s',
    (_caso, id) => {
      expect(() => new Carrito().agregarProducto({ ...base, id })).toThrow(
        'El id del producto es obligatorio',
      );
    },
  );

  it('CP-27: rechaza un producto nulo', () => {
    expect(() => new Carrito().agregarProducto(null)).toThrow('El id del producto es obligatorio');
  });

  it.each([['vacío', ''], ['ausente', undefined]])('CP-28: rechaza nombre %s', (_caso, nombre) => {
    expect(() => new Carrito().agregarProducto({ ...base, nombre })).toThrow(
      'El nombre del producto es obligatorio',
    );
  });

  it.each([0, -5, 2.5])('CP-21: rechaza actualizar a una cantidad inválida (%s)', (cantidad) => {
    const carrito = new Carrito();
    carrito.agregarProducto(base);
    expect(() => carrito.actualizarCantidad('P1', cantidad)).toThrow(
      'La cantidad debe ser un entero positivo',
    );
    expect(carrito.obtenerProductos()[0].cantidad).toBe(1);
  });

  it.each([NaN, '10', null, Infinity])('CP-15: rechaza un descuento no numérico (%s)', (valor) => {
    const carrito = new Carrito();
    carrito.agregarProducto(base);
    expect(() => carrito.aplicarDescuento(valor)).toThrow('El descuento debe estar entre 0 y 100');
    expect(carrito.total()).toBe(25);
  });
});
