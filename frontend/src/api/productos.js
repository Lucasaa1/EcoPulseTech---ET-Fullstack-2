import { escribirApi, http } from './http.js';

export async function listarProductos(signal) {
  const { data } = await http.get('/productos', { signal });
  if (!Array.isArray(data)) throw new Error('Respuesta de catálogo inválida.');
  return data;
}

export async function obtenerProducto(id) {
  const { data } = await http.get(`/productos/${id}`);
  return data;
}

export function guardarProducto(id, datos) {
  return id == null
    ? escribirApi('post', '/productos', datos)
    : escribirApi('put', `/productos/${id}`, datos);
}

export function eliminarProducto(id) {
  return escribirApi('delete', `/productos/${id}`);
}
