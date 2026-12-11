import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { abrirAplicacion, diferida, muestra, prepararApi, productosApi } from './aplicacion.jsx';
import { agregarProducto, calcularTotal, cambiarCantidad, contarProductos, guardarCarrito, leerCarrito } from '../src/utils/carrito.js';

beforeEach(prepararApi);

test('suma productos del catálogo actual y conserva el estado anterior al modificar cantidades', () => {
  const inicial = Object.freeze({ 31: 1 });
  const carrito = cambiarCantidad(agregarProducto(inicial, 31), 32, 1);

  expect(inicial).toEqual({ 31: 1 });
  expect(carrito).toEqual({ 31: 2, 32: 1 });
  expect(contarProductos(carrito)).toBe(3);
  expect(calcularTotal(carrito, muestra)).toBe(30500);
  expect(calcularTotal(carrito, [muestra[0]])).toBe(24000);
  expect(cambiarCantidad(carrito, 31, 0)).toEqual({ 32: 1 });
});

test('recupera el carrito persistido y tolera cantidades inválidas y JSON corrupto', () => {
  expect(guardarCarrito(localStorage, { 31: 2, 32: -1, 33: 1.5, otro: 4 })).toBe(true);
  expect(leerCarrito(localStorage)).toEqual({ 31: 2 });
  localStorage.setItem('ecopulseCarrito', '{incompleto');
  expect(leerCarrito(localStorage)).toEqual({});
});

test('agrega desde una tarjeta, actualiza la navegación y guarda la nueva cantidad', async () => {
  const { user, unmount } = abrirAplicacion('/productos');
  const titulo = await screen.findByRole('heading', { name: muestra[0].nombre });
  const producto = within(titulo.closest('article'));
  await user.click(producto.getByRole('button', { name: 'Añadir al carrito' }));
  expect(producto.getByRole('button', { name: 'Agregado' })).toBeEnabled();
  await user.click(screen.getByRole('link', { name: 'Carrito (1)' }));
  const cantidad = await screen.findByRole('spinbutton', { name: 'Cantidad de Termo de acero' });
  fireEvent.change(cantidad, { target: { value: '3' } });
  expect(await screen.findByRole('heading', { name: 'Total: $36.000' })).toBeVisible();
  expect(leerCarrito(localStorage)).toEqual({ 31: 3 });
  unmount();
  abrirAplicacion('/carrito');
  expect(await screen.findByRole('spinbutton', { name: 'Cantidad de Termo de acero' })).toHaveValue(3);
});

test('mantiene las cantidades hasta recibir el catálogo, aplica el precio nuevo y avisa si elimina un producto', async () => {
  guardarCarrito(localStorage, { 31: 2, 32: 1 });
  const peticion = diferida();
  productosApi.listarProductos.mockReturnValueOnce(peticion.promesa);
  abrirAplicacion('/carrito');
  expect(screen.getByRole('status')).toHaveTextContent('Cargando catálogo');
  expect(leerCarrito(localStorage)).toEqual({ 31: 2, 32: 1 });

  await act(async () => peticion.resolver([{ ...muestra[0], precio: 17500 }]));
  expect(screen.getByRole('heading', { name: 'Total: $35.000' })).toBeVisible();
  expect(screen.getByRole('alert')).toHaveTextContent('Se retiraron del carrito');
  expect(screen.queryByRole('heading', { name: muestra[1].nombre })).not.toBeInTheDocument();
  expect(leerCarrito(localStorage)).toEqual({ 31: 2 });
});

test('quita una línea y vacía las restantes desde la interfaz y el almacenamiento', async () => {
  guardarCarrito(localStorage, { 31: 2, 32: 1 });
  const { user } = abrirAplicacion('/carrito');
  const titulo = await screen.findByRole('heading', { name: muestra[0].nombre });
  await user.click(within(titulo.closest('article')).getByRole('button', { name: 'Quitar' }));
  expect(screen.getByRole('heading', { name: 'Total: $6.500' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
  expect(screen.getByText('Tu carrito está vacío.')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Ver productos' })).toHaveAttribute('href', '/productos');
  await waitFor(() => expect(leerCarrito(localStorage)).toEqual({}));
});
