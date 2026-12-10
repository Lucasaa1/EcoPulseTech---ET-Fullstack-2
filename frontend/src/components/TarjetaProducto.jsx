import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { formatearPrecio } from '../utils/tienda.js';
export default function TarjetaProducto({ producto, onAgregar }) {
  const [agregado, setAgregado] = useState(false);
  function agregar() {
    onAgregar(producto.id);
    setAgregado(true);
  }
  return <Card as="article" className="tarjeta-producto h-100">
    <Card.Img src={producto.imagen} alt={producto.nombre} />
    <Card.Title as="h3">{producto.nombre}</Card.Title>
    <Card.Text>{producto.descripcion}</Card.Text>
    <Card.Text className="precio">Precio: ${formatearPrecio(producto.precio)}</Card.Text>
    <Button type="button" variant="ecopulse" className="boton-agregar" onClick={agregar}
      onBlur={() => setAgregado(false)}>{agregado ? 'Agregado' : 'Añadir al carrito'}</Button>
  </Card>;
}
