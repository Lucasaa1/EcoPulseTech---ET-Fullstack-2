import { Link } from 'react-router-dom';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';
import ListaProductos from '../components/ListaProductos.jsx';
import EstadoCatalogo from '../components/EstadoCatalogo.jsx';
export default function Inicio({ productos, catalogo, onAgregar }) {
  return <>
    <Row as="section" className="banner align-items-center g-4">
      <Col xs={12} md={6}>
        <h2>Bienvenidos a nuestra tienda</h2>
        <p>Encuentra productos seleccionados para acompañarte todos los días.</p>
        <Link className="btn btn-ecopulse" to="/productos">Ver productos</Link>
      </Col>
      <Col xs={12} md={6}><Image src="/images/portada.jpg" alt="Portada tienda" /></Col>
    </Row>
    <section><h2>Sobre nosotros</h2><p>Somos una tienda online creada para ofrecer productos prácticos, accesibles y de buena calidad. Nuestro objetivo es entregar una experiencia de compra sencilla y cercana.</p></section>
    <section><h2>Productos destacados</h2>
      <EstadoCatalogo catalogo={catalogo}>
        <ListaProductos productos={productos.slice(0, 3)} onAgregar={onAgregar} />
      </EstadoCatalogo>
    </section>
    <section><h2>Conoce más sobre nosotros</h2><p>Revisa este breve video de presentación de nuestra tienda.</p>
      <video className="video-promocional" controls><source src="/video/forest.mp4" type="video/mp4" />Tu navegador no permite reproducir este video.</video>
    </section>
  </>;
}
