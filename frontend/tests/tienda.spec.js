import { productos } from '../src/data/productos.js';
import { formatearPrecio, validarContacto } from '../src/utils/tienda.js';
import {
  agregarProducto, cambiarCantidad, contarProductos,
  calcularTotal, leerCarrito, guardarCarrito
} from '../src/utils/carrito.js';

describe('EcoPulse Tech — datos y lógica', () => {
  it('01. mantiene el catálogo y formatea los precios', () => {
    expect(productos.length).toBe(6);
    expect(productos.map(p => p.precio)).toEqual([19990, 39990, 59990, 39990, 49990, 11990]);
    expect(formatearPrecio(productos[0].precio)).toBe('19.990');
  });

  it('02. valida los campos del formulario y el dominio de correo', () => {
    const vacio = validarContacto({ nombre: '', email: '', motivo: '', mensaje: '' });
    expect(Object.keys(vacio).sort()).toEqual(['email', 'mensaje', 'motivo', 'nombre']);
    const datos = { nombre: 'Ana', email: 'ana@ejemplo.com', motivo: 'consulta', mensaje: 'Hola' };
    expect(validarContacto(datos).email).toContain('@duoc.cl');
    expect(validarContacto({ ...datos, email: 'ana@gmail.com' })).toEqual({});
  });

  it('03. agrega, modifica y cuenta productos y calcula el total', () => {
    const original = { 1: 1 };
    const agregado = agregarProducto(original, 1);
    expect(original).toEqual({ 1: 1 }); // El estado anterior no se muta.
    expect(agregado).toEqual({ 1: 2 });
    const carrito = cambiarCantidad(agregado, 2, 1);
    expect(contarProductos(carrito)).toBe(3);
    expect(calcularTotal(carrito, productos)).toBe(79970);
    expect(cambiarCantidad(carrito, 1, 0)).toEqual({ 2: 1 });
  });

  it('04. guarda y recupera el carrito mediante un mock de localStorage', () => {
    const storage = jasmine.createSpyObj('storage', ['getItem', 'setItem']);
    storage.getItem.and.returnValue('{"1":2}');
    expect(leerCarrito(storage)).toEqual({ 1: 2 });
    expect(storage.getItem).toHaveBeenCalledWith('ecopulseCarrito');
    expect(guardarCarrito(storage, { 1: 2 })).toBeTrue();
    expect(storage.setItem).toHaveBeenCalledOnceWith('ecopulseCarrito', '{"1":2}');
  });
});
