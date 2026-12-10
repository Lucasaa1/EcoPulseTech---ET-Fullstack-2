import { escribirApi } from './http.js';

export function enviarContacto(datos) {
  return escribirApi('post', '/contacto', datos);
}
