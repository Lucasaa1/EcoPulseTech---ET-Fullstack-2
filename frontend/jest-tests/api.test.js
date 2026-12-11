jest.mock('axios', () => ({
  __esModule: true,
  default: { create: jest.fn(() => ({ get: jest.fn(), request: jest.fn() })) }
}));

const csrf = token => ({ data: { headerName: 'X-CSRF-TOKEN', token } });
let axios, http, escribirApi, autenticar;

beforeEach(() => {
  jest.resetModules();
  axios = require('axios').default;
  ({ http, escribirApi } = require('../src/api/http.js'));
  autenticar = require('../src/api/autenticacion.js');
});

test('usa cookies, envía el login con URL encoding y obtiene tokens nuevos tras iniciar y cerrar sesión', async () => {
  http.get.mockResolvedValueOnce(csrf('anonimo')).mockResolvedValueOnce(csrf('autenticado'))
    .mockResolvedValueOnce({ data: { username: 'admin', roles: ['ADMIN'] } }).mockResolvedValueOnce(csrf('tras-salir'));
  http.request.mockResolvedValue({ status: 204 });

  await autenticar.iniciarSesion('admin', 'clave + &');
  const usuario = await autenticar.consultarUsuario();
  await autenticar.cerrarSesion();

  expect(axios.create).toHaveBeenCalledWith(expect.objectContaining({ baseURL: '/api', withCredentials: true }));
  expect(http.request).toHaveBeenCalledTimes(2);
  const [login] = http.request.mock.calls[0];
  expect(login).toMatchObject({
    method: 'post', url: '/auth/login',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-CSRF-TOKEN': 'anonimo' }
  });
  expect(login.data.toString()).toBe('username=admin&password=clave+%2B+%26');
  expect(usuario).toEqual({ username: 'admin', roles: ['ADMIN'] });
  expect(http.request).toHaveBeenLastCalledWith(expect.objectContaining({
    method: 'post', url: '/auth/logout', headers: { 'X-CSRF-TOKEN': 'autenticado' }
  }));
  expect(http.get.mock.calls).toEqual([['/auth/csrf'], ['/auth/csrf'], ['/auth/me'], ['/auth/csrf']]);
});

test('repite una escritura una vez con el token nuevo cuando el servidor marca el CSRF como inválido', async () => {
  http.get.mockResolvedValueOnce(csrf('vencido')).mockResolvedValueOnce(csrf('nuevo'));
  http.request.mockRejectedValueOnce({ response: { status: 403, data: { codigo: 'CSRF_INVALIDO' } } })
    .mockResolvedValueOnce({ status: 201 });
  const datos = { mensaje: 'Prueba' };
  await expect(escribirApi('post', '/contacto', datos)).resolves.toEqual({ status: 201 });
  expect(http.request.mock.calls).toEqual([
    [{ method: 'post', url: '/contacto', data: datos, headers: { 'X-CSRF-TOKEN': 'vencido' } }],
    [{ method: 'post', url: '/contacto', data: datos, headers: { 'X-CSRF-TOKEN': 'nuevo' } }]
  ]);
});

test('propaga el 403 de autorización sin renovar CSRF ni repetir la escritura', async () => {
  const prohibido = { response: { status: 403, data: { detail: 'No tienes permiso.' } } };
  http.get.mockResolvedValueOnce(csrf('vigente'));
  http.request.mockRejectedValueOnce(prohibido);
  await expect(escribirApi('delete', '/productos/31')).rejects.toBe(prohibido);
  expect(http.request).toHaveBeenCalledTimes(1);
  expect(http.get).toHaveBeenCalledTimes(1);
});
