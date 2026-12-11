import { act, screen, waitFor, within } from '@testing-library/react';
import { abrirAplicacion, admin, diferida, muestra, prepararApi, productosApi, rechazoHttp, sesionApi } from './aplicacion.jsx';

const nuevo = {
  nombre: 'Vaso acero',
  precio: 8500,
  imagen: '/images/Taza.png',
  descripcion: 'Reutilizable.'
};

async function abrirPanel() {
  const vista = abrirAplicacion('/admin');
  await screen.findByRole('heading', { name: 'Administración de productos' });
  await screen.findByRole('button', { name: 'Editar Termo de acero' });
  return vista;
}

async function abrirEditor(user, boton = 'Nuevo producto') {
  await user.click(screen.getByRole('button', { name: boton }));
  return within(await screen.findByRole('dialog'));
}

async function completarProducto(user, dialogo, producto = nuevo) {
  await user.type(dialogo.getByLabelText('Nombre'), producto.nombre);
  await user.type(dialogo.getByLabelText('Precio en pesos'), String(producto.precio));
  await user.type(dialogo.getByLabelText('Ruta o URL de imagen'), producto.imagen);
  await user.type(dialogo.getByLabelText('Descripción'), producto.descripcion);
}

beforeEach(() => {
  prepararApi();
  sesionApi.consultarUsuario.mockResolvedValue(admin);
});

test('marca los campos inválidos y evita guardar un producto con precio cero', async () => {
  const { user } = await abrirPanel();
  const dialogo = await abrirEditor(user);
  await user.click(dialogo.getByRole('button', { name: 'Guardar producto' }));
  expect(dialogo.getByLabelText('Nombre')).toHaveAccessibleDescription('Este campo es obligatorio.');
  await completarProducto(user, dialogo, { ...nuevo, precio: 0 });
  await user.click(dialogo.getByRole('button', { name: 'Guardar producto' }));
  expect(dialogo.getByRole('spinbutton', { name: 'Precio en pesos' })).toHaveAccessibleDescription(
    'Ingresa un precio entero entre 1 y 2.147.483.647.'
  );
  expect(productosApi.guardarProducto).not.toHaveBeenCalled();
});

test('crea un producto con precio numérico y muestra el registro devuelto al actualizar el listado', async () => {
  productosApi.listarProductos.mockResolvedValueOnce(muestra).mockResolvedValueOnce([...muestra, { id: 99, ...nuevo }]);
  const { user } = await abrirPanel();
  const dialogo = await abrirEditor(user);
  await completarProducto(user, dialogo);
  await user.click(dialogo.getByRole('button', { name: 'Guardar producto' }));

  expect(productosApi.guardarProducto).toHaveBeenCalledTimes(1);
  expect(productosApi.guardarProducto).toHaveBeenCalledWith(undefined, nuevo);
  expect(await screen.findByRole('button', { name: 'Editar Vaso acero' })).toBeVisible();
  expect(screen.getByRole('status')).toHaveTextContent('Producto creado.');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('consulta el detalle antes de editar y guarda el nuevo precio asociado al ID existente', async () => {
  const ficha = { ...muestra[0], precio: 13000 };
  productosApi.obtenerProducto.mockResolvedValueOnce(ficha);
  productosApi.listarProductos.mockResolvedValueOnce(muestra).mockResolvedValueOnce([{ ...ficha, precio: 14500 }, ...muestra.slice(1)]);
  const { user } = await abrirPanel();
  const dialogo = await abrirEditor(user, 'Editar Termo de acero');
  expect(productosApi.obtenerProducto).toHaveBeenCalledWith(31);
  const precio = dialogo.getByLabelText('Precio en pesos');
  expect(precio).toHaveValue(13000);
  await user.clear(precio);
  await user.type(precio, '14500');
  await user.click(dialogo.getByRole('button', { name: 'Guardar producto' }));

  const { id, ...datos } = ficha;
  expect(productosApi.guardarProducto).toHaveBeenCalledWith(id, { ...datos, precio: 14500 });
  expect(await screen.findByText('$14.500')).toBeVisible();
  expect(screen.getByRole('status')).toHaveTextContent('Producto actualizado.');
});

test('solo elimina el producto después de confirmar y vuelve a consultar el catálogo', async () => {
  productosApi.listarProductos.mockResolvedValueOnce(muestra).mockResolvedValueOnce(muestra.slice(1));
  const { user } = await abrirPanel();
  await user.click(screen.getByRole('button', { name: 'Eliminar Termo de acero' }));
  let confirmacion = within(await screen.findByRole('dialog', { name: 'Eliminar producto' }));
  await user.click(confirmacion.getByRole('button', { name: 'Cancelar' }));
  expect(productosApi.eliminarProducto).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Eliminar Termo de acero' }));
  confirmacion = within(await screen.findByRole('dialog', { name: 'Eliminar producto' }));
  await user.click(confirmacion.getByRole('button', { name: 'Confirmar eliminación' }));

  expect(productosApi.eliminarProducto).toHaveBeenCalledTimes(1);
  expect(productosApi.eliminarProducto).toHaveBeenCalledWith(31);
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Editar Termo de acero' })).not.toBeInTheDocument());
  expect(screen.getByRole('status')).toHaveTextContent('Producto eliminado.');
});

test('si el detalle devuelve 404, informa que el producto ya no existe y lo retira del listado', async () => {
  productosApi.obtenerProducto.mockRejectedValueOnce(rechazoHttp(404, 'El producto ya no existe.'));
  productosApi.listarProductos.mockResolvedValueOnce(muestra).mockResolvedValueOnce(muestra.slice(1));
  const { user } = await abrirPanel();
  await user.click(screen.getByRole('button', { name: 'Editar Termo de acero' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('El producto ya no existe.');
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Editar Termo de acero' })).not.toBeInTheDocument());
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('si la escritura devuelve 401, vuelve al login y elimina el acceso al panel', async () => {
  productosApi.eliminarProducto.mockRejectedValueOnce(rechazoHttp(401, 'La sesión venció.'));
  const { user } = await abrirPanel();
  await user.click(screen.getByRole('button', { name: 'Eliminar Termo de acero' }));
  const dialogo = within(await screen.findByRole('dialog'));
  await user.click(dialogo.getByRole('button', { name: 'Confirmar eliminación' }));
  expect(await screen.findByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
  expect(screen.queryByRole('link', { name: 'Administración' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Nuevo producto' })).not.toBeInTheDocument();
});

test('una consulta de sesión iniciada por un 403 no recupera el acceso después de cerrar sesión', async () => {
  const comprobacion = diferida();
  sesionApi.consultarUsuario.mockResolvedValueOnce(admin).mockReturnValueOnce(comprobacion.promesa);
  productosApi.obtenerProducto.mockRejectedValueOnce(rechazoHttp(403, 'No tienes permiso.'));
  const { user } = await abrirPanel();
  await user.click(screen.getByRole('button', { name: 'Editar Termo de acero' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('No tienes permiso.');
  expect(sesionApi.consultarUsuario).toHaveBeenCalledTimes(2);
  await user.click(screen.getByRole('button', { name: 'Cerrar sesión' }));
  await screen.findByRole('link', { name: 'Iniciar sesión' });

  await act(async () => comprobacion.resolver(admin));
  expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toBeVisible();
  expect(screen.queryByRole('link', { name: 'Administración' })).not.toBeInTheDocument();
});


test('rechaza una ruta de imagen inválida antes de invocar la API', async () => {
  const { user } = await abrirPanel();
  const dialogo = await abrirEditor(user);
  await completarProducto(user, dialogo, { ...nuevo, imagen: 'imagen incorrecta' });
  await user.click(dialogo.getByRole('button', { name: 'Guardar producto' }));
  expect(dialogo.getByLabelText('Ruta o URL de imagen')).toHaveAccessibleDescription(
    'Ingresa una ruta /images/ válida o una URL HTTP o HTTPS válida.'
  );
  expect(productosApi.guardarProducto).not.toHaveBeenCalled();
});
