import { validarImagen, bytesUtf8 } from '../src/utils/tienda.js';

test('acepta rutas de las imágenes originales del catálogo', () => {
  expect(validarImagen('/images/Taza.png')).toBe(true);
  expect(validarImagen('/images/productos/foto-1.jpg')).toBe(true);
});

test('acepta URLs HTTP y HTTPS absolutas con parámetros', () => {
  expect(validarImagen('https://example.com/foto.jpg?size=200')).toBe(true);
  expect(validarImagen('http://localhost:3000/foto.png')).toBe(true);
});

test('rechaza rutas y URLs mal formadas o esquemas no admitidos', () => {
  for (const valor of ['texto', '//example.com/foto.jpg', '/images/../foto.png', 'ftp://example.com/foto.png', 'https://', 'https://example.com:99999/foto.png', 'https://example.com/a b', 'https://example.com/%ZZ', '/images/foto.png\n']) {
    expect(validarImagen(valor)).toBe(false);
  }
});

test('calcula el límite BCrypt en bytes UTF-8', () => {
  expect(bytesUtf8('a'.repeat(72))).toBe(72);
  expect(bytesUtf8('a'.repeat(73))).toBe(73);
  expect(bytesUtf8('á'.repeat(37))).toBe(74);
  expect(bytesUtf8('😀')).toBe(4);
});
