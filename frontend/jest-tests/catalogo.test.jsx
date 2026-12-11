import { act, screen, waitFor, within } from '@testing-library/react';
import { abrirAplicacion, diferida, muestra, prepararApi, productosApi } from './aplicacion.jsx';

beforeEach(prepararApi);

test('muestra tres destacados y navega por los enlaces reales al catálogo completo y a contacto', async () => {
  const { user } = abrirAplicacion('/');
  const cabecera = screen.getByRole('banner');
  expect(within(cabecera).getByRole('heading', { level: 1 })).toHaveTextContent('EcoPulse Tech');
  expect(within(cabecera).getByText('Productos útiles a buenos precios')).toBeVisible();
  expect(screen.getByRole('contentinfo')).toHaveTextContent('Todos los derechos reservados.');
  await screen.findByRole('heading', { name: muestra[2].nombre });
  expect(screen.queryByRole('heading', { name: muestra[3].nombre })).not.toBeInTheDocument();
  const nav = within(screen.getByRole('navigation', { name: 'Navegación principal' }));
  await user.click(nav.getByRole('link', { name: 'Productos' }));
  expect(await screen.findByRole('heading', { name: muestra[3].nombre })).toBeVisible();
  expect(nav.getByRole('link', { name: 'Productos' })).toHaveAttribute('aria-current', 'page');
  await user.click(nav.getByRole('link', { name: 'Contacto' }));
  expect(await screen.findByRole('heading', { name: 'Formulario de contacto' })).toBeVisible();
});

test('espera la respuesta real del servicio para mostrar nombre, precio e imagen de una tarjeta', async () => {
  const peticion = diferida();
  productosApi.listarProductos.mockReturnValueOnce(peticion.promesa);
  abrirAplicacion('/productos');
  expect(screen.getByRole('status')).toHaveTextContent('Cargando catálogo');
  expect(screen.queryByRole('article')).not.toBeInTheDocument();
  await act(async () => peticion.resolver([muestra[1]]));
  const tarjeta = within(screen.getByRole('article'));
  expect(tarjeta.getByRole('heading', { name: 'Botella reutilizable' })).toBeVisible();
  expect(tarjeta.getByText('Precio: $6.500')).toBeVisible();
  expect(tarjeta.getByRole('img', { name: 'Botella reutilizable' })).toHaveAttribute('src', muestra[1].imagen);
});

test('conserva el último catálogo si falla una actualización y lo reemplaza al reintentar', async () => {
  productosApi.listarProductos
    .mockResolvedValueOnce([muestra[0]])
    .mockRejectedValueOnce(new Error('sin conexión'))
    .mockResolvedValueOnce([muestra[1]]);
  const { user } = abrirAplicacion('/productos');
  await screen.findByRole('heading', { name: muestra[0].nombre });
  await user.click(screen.getByRole('button', { name: 'Actualizar catálogo' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Se muestra la última versión disponible.');
  expect(screen.getByRole('heading', { name: muestra[0].nombre })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByRole('heading', { name: muestra[1].nombre })).toBeVisible();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: muestra[0].nombre })).not.toBeInTheDocument();
});

test('distingue un fallo inicial de un catálogo vacío tras reintentar', async () => {
  productosApi.listarProductos.mockRejectedValueOnce(new Error('sin conexión')).mockResolvedValueOnce([]);
  const { user } = abrirAplicacion('/productos');
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar con el servidor.');
  expect(screen.queryByText('No hay productos disponibles.')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByText('No hay productos disponibles.')).toBeVisible();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test('descarta una respuesta antigua cuando la navegación inicia otra consulta', async () => {
  const peticion = diferida();
  productosApi.listarProductos.mockReturnValueOnce(peticion.promesa).mockResolvedValueOnce([muestra[1]]);
  const { user } = abrirAplicacion('/');
  await waitFor(() => expect(productosApi.listarProductos).toHaveBeenCalledTimes(1));
  const [senal] = productosApi.listarProductos.mock.calls[0];
  await user.click(screen.getByRole('link', { name: 'Productos' }));
  expect(await screen.findByRole('heading', { name: muestra[1].nombre })).toBeVisible();
  expect(senal.aborted).toBe(true);
  await act(async () => peticion.resolver([muestra[0]]));
  expect(screen.getByRole('heading', { name: muestra[1].nombre })).toBeVisible();
  expect(screen.queryByRole('heading', { name: muestra[0].nombre })).not.toBeInTheDocument();
});
