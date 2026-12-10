import Nav from 'react-bootstrap/Nav';
import { NavLink } from 'react-router-dom';
export default function Navbar({ cantidadCarrito }) {
  return <nav className="navegacion" aria-label="Navegación principal">
    <Nav as="ul" className="justify-content-center">
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link></Nav.Item>
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/productos">Productos</Nav.Link></Nav.Item>
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/contacto">Contacto</Nav.Link></Nav.Item>
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/carrito">Carrito ({cantidadCarrito})</Nav.Link></Nav.Item>
    </Nav>
  </nav>;
}
