import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Inicio from './pages/Inicio.jsx';
import Productos from './pages/Productos.jsx';
import Contacto from './pages/Contacto.jsx';
import Carrito from './pages/Carrito.jsx';
import { productos } from './data/productos.js';
import { agregarProducto, cambiarCantidad, contarProductos, leerCarrito, guardarCarrito } from './utils/carrito.js';
const subtitulos = { '/': 'Productos útiles a buenos precios', '/productos': 'Conoce todos nuestros productos', '/contacto': 'Estamos disponibles para ayudarte', '/carrito': 'Revisa los productos que agregaste' };
export default function App() {
  const { pathname } = useLocation();
  const [carrito, setCarrito] = useState(() => leerCarrito(window.localStorage));
  useEffect(() => { guardarCarrito(window.localStorage, carrito); }, [carrito]);
  const agregar = id => setCarrito(actual => agregarProducto(actual, id));
  const actualizar = (id, cantidad) => setCarrito(actual => cambiarCantidad(actual, id, cantidad));
  const vaciar = () => setCarrito({});
  return <>
    <Header subtitulo={subtitulos[pathname] || subtitulos['/']} />
    <Navbar cantidadCarrito={contarProductos(carrito)} />
    <Container as="main" className="ecopulse-main">
      <Routes>
        <Route path="/" element={<Inicio productos={productos} onAgregar={agregar} />} />
        <Route path="/productos" element={<Productos productos={productos} onAgregar={agregar} />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/carrito" element={<Carrito carrito={carrito} productos={productos} onActualizar={actualizar} onVaciar={vaciar} />} />
        <Route path="*" element={<Inicio productos={productos} onAgregar={agregar} />} />
      </Routes>
    </Container>
    <Footer />
  </>;
}
