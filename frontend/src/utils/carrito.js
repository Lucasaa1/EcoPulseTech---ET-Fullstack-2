// Carrito con cantidades por producto, independiente de la interfaz.
export function agregarProducto(carrito, id) {
  return { ...carrito, [id]: (carrito[id] || 0) + 1 };
}
export function cambiarCantidad(carrito, id, cantidad) {
  const siguiente = { ...carrito };
  if (!Number.isInteger(cantidad) || cantidad <= 0) delete siguiente[id];
  else siguiente[id] = cantidad;
  return siguiente;
}
export function contarProductos(carrito) {
  return Object.values(carrito).reduce((total, cantidad) => total + cantidad, 0);
}
export function calcularTotal(carrito, productos) {
  return productos.reduce((total, producto) => total + producto.precio * (carrito[producto.id] || 0), 0);
}
export function leerCarrito(storage) {
  try {
    const valor = JSON.parse(storage.getItem('ecopulseCarrito') || '{}');
    if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return {};
    return Object.fromEntries(Object.entries(valor).filter(([id, cantidad]) => /^\d+$/.test(id) && Number.isSafeInteger(cantidad) && cantidad > 0));
  } catch { return {}; }
}
export function guardarCarrito(storage, carrito) {
  try { storage.setItem('ecopulseCarrito', JSON.stringify(carrito)); return true; }
  catch { return false; }
}
