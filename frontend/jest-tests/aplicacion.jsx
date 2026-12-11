import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import * as sesionApi from '../src/api/autenticacion.js';
import * as productosApi from '../src/api/productos.js';

jest.mock('../src/api/autenticacion.js', () => ({
  consultarUsuario: jest.fn(),
  iniciarSesion: jest.fn(),
  cerrarSesion: jest.fn()
}));
jest.mock('../src/api/productos.js', () => ({
  listarProductos: jest.fn(),
  obtenerProducto: jest.fn(),
  guardarProducto: jest.fn(),
  eliminarProducto: jest.fn()
}));

export { productosApi, sesionApi };

export const muestra = [
  { id: 31, nombre: 'Termo de acero', precio: 12000, imagen: '/images/Taza.png', descripcion: 'Mantiene la temperatura.' },
  { id: 32, nombre: 'Botella reutilizable', precio: 6500, imagen: '/images/funda.jpg', descripcion: 'Para llevar a diario.' },
  { id: 33, nombre: 'Bolsa de tela', precio: 9900, imagen: '/images/mouse.jpg', descripcion: 'Fabricada en algodón.' },
  { id: 34, nombre: 'Libreta reciclada', precio: 3700, imagen: '/images/teclado.jpg', descripcion: 'Hojas de papel reciclado.' }
];
export const admin = { username: 'admin', roles: ['ADMIN'] };
export const cliente = { username: 'cliente', roles: ['CLIENTE'] };

export function rechazoHttp(status, detail, propiedades) {
  return { response: { status, data: { detail, ...propiedades } } };
}

export function diferida() {
  let resolver;
  const promesa = new Promise(resolve => { resolver = resolve; });
  return { promesa, resolver };
}

export function prepararApi() {
  localStorage.clear();
  sesionApi.consultarUsuario.mockReset().mockRejectedValue(rechazoHttp(401, 'Debes iniciar sesión.'));
  sesionApi.iniciarSesion.mockReset().mockResolvedValue(undefined);
  sesionApi.cerrarSesion.mockReset().mockResolvedValue(undefined);
  productosApi.listarProductos.mockReset().mockResolvedValue(muestra);
  productosApi.obtenerProducto.mockReset();
  productosApi.guardarProducto.mockReset().mockResolvedValue(undefined);
  productosApi.eliminarProducto.mockReset().mockResolvedValue(undefined);
}

export function abrirAplicacion(ruta) {
  const user = userEvent.setup();
  const vista = render(
    <MemoryRouter initialEntries={[ruta]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );
  return { ...vista, user };
}
