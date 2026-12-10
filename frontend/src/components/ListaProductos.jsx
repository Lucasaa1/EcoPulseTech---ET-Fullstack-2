import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import TarjetaProducto from './TarjetaProducto.jsx';
export default function ListaProductos({ productos, onAgregar }) {
  if (productos.length === 0) return <p>No hay productos disponibles.</p>;
  return <Row className="g-3 mt-2 contenedor-productos">
    {productos.map(producto => <Col xs={12} md={6} lg={4} key={producto.id}>
      <TarjetaProducto producto={producto} onAgregar={onAgregar} />
    </Col>)}
  </Row>;
}
