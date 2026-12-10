import { NavLink } from 'react-router-dom';
export default function Navbar({ cantidadCarrito }) {
  return <nav className="navegacion" aria-label="Navegación principal">
    <ul className="d-flex flex-wrap justify-content-center">
      <li><NavLink to="/" end className={({isActive}) => isActive ? 'activo' : ''}>Inicio</NavLink></li>
      <li><NavLink to="/productos" className={({isActive}) => isActive ? 'activo' : ''}>Productos</NavLink></li>
      <li><NavLink to="/contacto" className={({isActive}) => isActive ? 'activo' : ''}>Contacto</NavLink></li>
      <li><NavLink to="/carrito" className={({isActive}) => isActive ? 'activo' : ''}>Carrito ({cantidadCarrito})</NavLink></li>
    </ul>
  </nav>;
}
