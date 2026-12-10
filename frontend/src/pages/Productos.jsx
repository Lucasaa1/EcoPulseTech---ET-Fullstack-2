import ListaProductos from '../components/ListaProductos.jsx';
import EstadoCatalogo from '../components/EstadoCatalogo.jsx';
export default function Productos({ productos, catalogo, onAgregar }) {
  return <section id="catalogo"><h2>Catálogo de productos</h2>
    <p>Selecciona los productos que quieras agregar al carrito.</p>
    <EstadoCatalogo catalogo={catalogo}><ListaProductos productos={productos} onAgregar={onAgregar} /></EstadoCatalogo>
  </section>;
}
