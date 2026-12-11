import { screen, within } from '@testing-library/react';
import { abrirAplicacion, admin, cliente, prepararApi, rechazoHttp, sesionApi } from './aplicacion.jsx';

async function ingresar(user, username = 'admin', clave = 'clave de prueba') {
  const campoUsuario = await screen.findByRole('textbox', { name: 'Usuario' });
  const campoClave = screen.getByLabelText('Contraseña');
  await user.type(campoUsuario, username);
  await user.type(campoClave, clave);
  await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
  return { campoUsuario, campoClave };
}

beforeEach(prepararApi);

test('redirige a un visitante al login y vuelve a la ruta de administración al autenticarse', async () => {
  sesionApi.consultarUsuario
    .mockRejectedValueOnce(rechazoHttp(401, 'Debes iniciar sesión.'))
    .mockResolvedValueOnce(admin);
  const { user } = abrirAplicacion('/admin');
  expect(await screen.findByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
  expect(screen.queryByRole('button', { name: 'Nuevo producto' })).not.toBeInTheDocument();
  await ingresar(user);
  expect(sesionApi.iniciarSesion).toHaveBeenCalledWith('admin', 'clave de prueba');
  expect(await screen.findByRole('heading', { name: 'Administración de productos' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Administración' })).toHaveAttribute('aria-current', 'page');
});

test('deniega acceso directo a un CLIENTE y omite el enlace de administración', async () => {
  sesionApi.consultarUsuario.mockResolvedValue(cliente);
  abrirAplicacion('/admin');
  expect(await screen.findByRole('heading', { name: 'Acceso restringido' })).toBeVisible();
  expect(screen.getByRole('alert')).toHaveTextContent('requiere el rol ADMIN');
  expect(screen.queryByRole('link', { name: 'Administración' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Nuevo producto' })).not.toBeInTheDocument();
});

test('restaura una sesión previa al montar la aplicación sin guardar datos de autenticación', async () => {
  sesionApi.consultarUsuario.mockResolvedValue(admin);
  abrirAplicacion('/admin');
  expect(await screen.findByRole('heading', { name: 'Administración de productos' })).toBeVisible();
  expect(sesionApi.consultarUsuario).toHaveBeenCalledTimes(1);
  expect(sesionApi.iniciarSesion).not.toHaveBeenCalled();
  expect(Object.keys(localStorage)).toEqual(['ecopulseCarrito']);
  expect(sessionStorage.length).toBe(0);
});

test('muestra el error de credenciales y borra la contraseña para el siguiente intento', async () => {
  sesionApi.iniciarSesion.mockRejectedValueOnce(rechazoHttp(401, 'Credenciales inválidas.'));
  const { user } = abrirAplicacion('/login');
  const { campoUsuario, campoClave } = await ingresar(user);
  expect(await screen.findByRole('alert')).toHaveTextContent('Credenciales inválidas.');
  expect(campoUsuario).toHaveValue('admin');
  expect(campoClave).toHaveValue('');
  expect(campoUsuario).toHaveAttribute('autocomplete', 'username');
  expect(campoClave).toHaveAttribute('autocomplete', 'current-password');
  expect(screen.queryByRole('button', { name: 'Cerrar sesión' })).not.toBeInTheDocument();
});

test('cierra la sesión desde el menú y retira el panel y sus enlaces', async () => {
  sesionApi.consultarUsuario.mockResolvedValue(admin);
  const { user } = abrirAplicacion('/admin');
  await screen.findByRole('heading', { name: 'Administración de productos' });
  const nav = within(screen.getByRole('navigation'));
  await user.click(nav.getByRole('button', { name: 'Cerrar sesión' }));
  expect(await nav.findByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login');
  expect(sesionApi.cerrarSesion).toHaveBeenCalledTimes(1);
  expect(nav.queryByRole('link', { name: 'Administración' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Administración de productos' })).not.toBeInTheDocument();
});

test('explica el fallo si el servidor acepta el login pero el navegador no conserva la sesión', async () => {
  const { user } = abrirAplicacion('/login');
  await ingresar(user);
  expect(await screen.findByRole('alert')).toHaveTextContent('Comprueba que el navegador acepte las cookies');
  expect(sesionApi.iniciarSesion).toHaveBeenCalledTimes(1);
  expect(sesionApi.consultarUsuario).toHaveBeenCalledTimes(2);
  expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
});


test('rechaza una contraseña que supera 72 bytes UTF-8 antes de iniciar sesión', async () => {
  const { user } = abrirAplicacion('/login');
  await ingresar(user, 'admin', 'á'.repeat(37));
  expect(await screen.findByRole('alert')).toHaveTextContent('La contraseña admite hasta 72 bytes UTF-8.');
  expect(sesionApi.iniciarSesion).not.toHaveBeenCalled();
});
