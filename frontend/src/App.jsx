import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Container from 'react-bootstrap/Container';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Inicio from './pages/Inicio.jsx';
import Productos from './pages/Productos.jsx';
import Contacto from './pages/Contacto.jsx';
import Carrito from './pages/Carrito.jsx';
import Login from './pages/Login.jsx';
import Administracion from './pages/Administracion.jsx';
import RutaAdmin from './components/RutaAdmin.jsx';
import useCatalogo from './hooks/useCatalogo.js';
import useSesion from './hooks/useSesion.js';
import { mensajeApi } from './api/http.js';
import { agregarProducto, cambiarCantidad, contarProductos, leerCarrito, guardarCarrito } from './utils/carrito.js';
const subtitulos = {
  '/': 'Productos útiles a buenos precios',
  '/productos': 'Conoce todos nuestros productos',
  '/contacto': 'Estamos disponibles para ayudarte',
  '/carrito': 'Revisa los productos que agregaste',
  '/login': 'Accede a tu cuenta',
  '/admin': 'Gestiona el catálogo de la tienda'
};

export default function App() {
  const { pathname } = useLocation();
  const navegar = useNavigate();
  const catalogo = useCatalogo(pathname);
  const sesion = useSesion();
  const { productos } = catalogo;
  const productosDisponibles = productos ?? [];
  const [carrito, setCarrito] = useState(() => leerCarrito(window.localStorage));
  const [avisoCarrito, setAvisoCarrito] = useState(false);
  const [cerrando, setCerrando] = useState(false);
  const [errorSalida, setErrorSalida] = useState('');
  useEffect(() => { guardarCarrito(window.localStorage, carrito); }, [carrito]);

  useEffect(() => {
    if (productos === null) return;
    const disponibles = new Set(productos.map(producto => String(producto.id)));
    if (Object.keys(carrito).some(id => !disponibles.has(id))) {
      setCarrito(actual => Object.fromEntries(Object.entries(actual).filter(([id]) => disponibles.has(id))));
      setAvisoCarrito(true);
    }
  }, [productos, carrito]);

  const agregar = id => setCarrito(actual => agregarProducto(actual, id));
  const actualizar = (id, cantidad) => setCarrito(actual => cambiarCantidad(actual, id, cantidad));
  const vaciar = () => setCarrito({});

  async function salir() {
    setErrorSalida('');
    setCerrando(true);
    try {
      await sesion.salir();
      if (pathname === '/admin') navegar('/', { replace: true });
    } catch (fallo) {
      setErrorSalida(mensajeApi(fallo));
    } finally {
      setCerrando(false);
    }
  }

  return <>
    <Header subtitulo={subtitulos[pathname] || subtitulos['/']} />
    <Navbar cantidadCarrito={contarProductos(carrito)} usuario={sesion.usuario} cerrando={cerrando} onSalir={salir} />
    <Container as="main" className="ecopulse-main">
      {errorSalida && <Alert variant="warning" dismissible onClose={() => setErrorSalida('')}>{errorSalida}</Alert>}
      <Routes>
        <Route path="/" element={<Inicio productos={productosDisponibles} catalogo={catalogo} onAgregar={agregar} />} />
        <Route path="/productos" element={<Productos productos={productosDisponibles} catalogo={catalogo} onAgregar={agregar} />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/carrito" element={<Carrito carrito={carrito} productos={productosDisponibles} catalogo={catalogo}
          aviso={avisoCarrito} onCerrarAviso={() => setAvisoCarrito(false)} onActualizar={actualizar} onVaciar={vaciar} />} />
        <Route path="/login" element={<Login sesion={sesion} />} />
        <Route path="/admin" element={<RutaAdmin sesion={sesion}>
          <Administracion catalogo={catalogo} sesion={sesion} />
        </RutaAdmin>} />
        <Route path="*" element={<Inicio productos={productosDisponibles} catalogo={catalogo} onAgregar={agregar} />} />
      </Routes>
    </Container>
    <Footer />
  </>;
}
