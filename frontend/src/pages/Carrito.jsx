import { Link } from 'react-router-dom';
import { calcularTotal, contarProductos } from '../utils/carrito.js';
import { formatearPrecio } from '../utils/tienda.js';
export default function Carrito({ carrito, productos, onActualizar, onVaciar }) {
  const seleccionados = productos.filter(producto => carrito[producto.id] > 0);
  return <section className="pagina-carrito">
    <h2>Mi carrito</h2>
    {seleccionados.length === 0 ? <>
      <p>Tu carrito está vacío.</p>
      <Link className="boton" to="/productos">Ver productos</Link>
    </> : <>
      <div className="lista-carrito">
        {seleccionados.map(producto => <article className="fila-carrito" key={producto.id}>
          <img src={producto.imagen} alt={producto.nombre} />
          <div className="detalle-carrito">
            <h3>{producto.nombre}</h3>
            <p>Precio unitario: ${formatearPrecio(producto.precio)}</p>
            <label htmlFor={`cantidad-${producto.id}`}>Cantidad:</label>{' '}
            <input id={`cantidad-${producto.id}`} aria-label={`Cantidad de ${producto.nombre}`} type="number" min="1" max="99" value={carrito[producto.id]} onChange={e => {
              const valor = Number(e.target.value);
              if (Number.isInteger(valor) && valor >= 1 && valor <= 99) onActualizar(producto.id, valor);
            }} />
            <button type="button" className="boton-quitar" onClick={() => onActualizar(producto.id, 0)}>Quitar</button>
          </div>
          <strong className="subtotal-carrito">${formatearPrecio(producto.precio * carrito[producto.id])}</strong>
        </article>)}
      </div>
      <div className="totales-carrito" aria-live="polite">
        <p>Productos agregados: <strong>{contarProductos(carrito)}</strong></p>
        <h3>Total: ${formatearPrecio(calcularTotal(carrito, productos))}</h3>
        <button type="button" id="vaciarCarrito" onClick={onVaciar}>Vaciar carrito</button>
      </div>
    </>}
  </section>;
}
