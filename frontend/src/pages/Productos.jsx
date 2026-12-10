import ListaProductos from '../components/ListaProductos.jsx';
export default function Productos({ productos, onAgregar }) {
  return <section id="catalogo"><h2>Catálogo de productos</h2>
    <p>Selecciona los productos que quieras agregar al carrito.</p>
    <ListaProductos productos={productos} onAgregar={onAgregar} />
  </section>;
}
