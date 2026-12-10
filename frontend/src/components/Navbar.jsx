import Nav from 'react-bootstrap/Nav';
import { NavLink } from 'react-router-dom';
export default function Navbar({ cantidadCarrito, usuario, cerrando, onSalir }) {
  return <nav className="navegacion" aria-label="Navegación principal">
    <Nav as="ul" className="justify-content-center">
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link></Nav.Item>
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/productos">Productos</Nav.Link></Nav.Item>
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/contacto">Contacto</Nav.Link></Nav.Item>
      <Nav.Item as="li"><Nav.Link as={NavLink} to="/carrito">Carrito ({cantidadCarrito})</Nav.Link></Nav.Item>
      {usuario?.roles.includes('ADMIN') &&
        <Nav.Item as="li"><Nav.Link as={NavLink} to="/admin">Administración</Nav.Link></Nav.Item>}
      <Nav.Item as="li">{usuario
        ? <button className="nav-link" type="button" disabled={cerrando} onClick={onSalir}>
          {cerrando ? 'Cerrando sesión…' : 'Cerrar sesión'}
        </button>
        : <Nav.Link as={NavLink} to="/login">Iniciar sesión</Nav.Link>}
      </Nav.Item>
    </Nav>
  </nav>;
}
