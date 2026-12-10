import { Link } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Image from 'react-bootstrap/Image';
import { calcularTotal, contarProductos } from '../utils/carrito.js';
import { formatearPrecio } from '../utils/tienda.js';
import EstadoCatalogo from '../components/EstadoCatalogo.jsx';
export default function Carrito({ carrito, productos, catalogo, aviso, onCerrarAviso, onActualizar, onVaciar }) {
  const seleccionados = productos.filter(producto => carrito[producto.id] > 0);
  return <section className="pagina-carrito">
    <h2>Mi carrito</h2>
    {aviso && <Alert variant="info" dismissible onClose={onCerrarAviso}>
      Se retiraron del carrito los productos que ya no están disponibles.
    </Alert>}
    <EstadoCatalogo catalogo={catalogo}>
      {seleccionados.length === 0 ? <>
        <p>Tu carrito está vacío.</p>
        <Link className="btn btn-ecopulse" to="/productos">Ver productos</Link>
      </> : <>
        <div className="lista-carrito">
          {seleccionados.map(producto => <article className="fila-carrito" key={producto.id}>
            <Image src={producto.imagen} alt={producto.nombre} />
            <div className="detalle-carrito">
              <h3>{producto.nombre}</h3>
              <p>Precio unitario: ${formatearPrecio(producto.precio)}</p>
              <Form.Label htmlFor={`cantidad-${producto.id}`} className="mb-0">Cantidad:</Form.Label>{' '}
              <Form.Control id={`cantidad-${producto.id}`} aria-label={`Cantidad de ${producto.nombre}`}
                className="d-inline-block" type="number" min="1" max="99" value={carrito[producto.id]} onChange={e => {
                const valor = Number(e.target.value);
                if (Number.isInteger(valor) && valor >= 1 && valor <= 99) onActualizar(producto.id, valor);
              }} />
              <Button type="button" variant="ecopulse" className="boton-quitar"
                onClick={() => onActualizar(producto.id, 0)}>Quitar</Button>
            </div>
            <strong className="subtotal-carrito">${formatearPrecio(producto.precio * carrito[producto.id])}</strong>
          </article>)}
        </div>
        <div className="totales-carrito" aria-live="polite">
          <p>Productos agregados: <strong>{contarProductos(carrito)}</strong></p>
          <h3>Total: ${formatearPrecio(calcularTotal(carrito, productos))}</h3>
          <Button type="button" variant="ecopulse" id="vaciarCarrito" onClick={onVaciar}>Vaciar carrito</Button>
        </div>
      </>}
    </EstadoCatalogo>
  </section>;
}
