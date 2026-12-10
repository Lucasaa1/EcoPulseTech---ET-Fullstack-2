import { escribirApi, http, renovarCsrf } from './http.js';

export async function consultarUsuario() {
  const { data } = await http.get('/auth/me');
  return data;
}

export async function iniciarSesion(username, password) {
  await escribirApi('post', '/auth/login', new URLSearchParams({ username, password }), {
    'Content-Type': 'application/x-www-form-urlencoded'
  });
  // La sesión ya cambió aunque temporalmente falle la consulta del token nuevo.
  renovarCsrf().catch(() => {});
}

export async function cerrarSesion() {
  await escribirApi('post', '/auth/logout');
  renovarCsrf().catch(() => {});
}
