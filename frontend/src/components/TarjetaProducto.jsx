import { useState } from 'react';
import { formatearPrecio } from '../utils/tienda.js';
export default function TarjetaProducto({ producto, onAgregar }) {
  const [agregado, setAgregado] = useState(false);
  function agregar() {
    onAgregar(producto.id);
    setAgregado(true);
  }
  return <article className="tarjeta-producto h-100">
    <img src={producto.imagen} alt={producto.nombre} />
    <h3>{producto.nombre}</h3>
    <p>{producto.descripcion}</p>
    <p className="precio">Precio: ${formatearPrecio(producto.precio)}</p>
    <button type="button" className="boton-agregar" onClick={agregar} onBlur={() => setAgregado(false)}>{agregado ? 'Agregado' : 'Añadir al carrito'}</button>
  </article>;
}
