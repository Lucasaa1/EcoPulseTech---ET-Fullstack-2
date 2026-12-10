import TarjetaProducto from './TarjetaProducto.jsx';
export default function ListaProductos({ productos, onAgregar }) {
  return <div className="row g-3 mt-2 contenedor-productos">
    {productos.map(producto => <div className="col-12 col-md-6 col-lg-4" key={producto.id}>
      <TarjetaProducto producto={producto} onAgregar={onAgregar} />
    </div>)}
  </div>;
}
