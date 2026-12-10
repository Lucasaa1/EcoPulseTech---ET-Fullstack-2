import { Link } from 'react-router-dom';
import ListaProductos from '../components/ListaProductos.jsx';
export default function Inicio({ productos, onAgregar }) {
  return <>
    <section className="banner row align-items-center g-4">
      <div className="col-12 col-md-6">
        <h2>Bienvenidos a nuestra tienda</h2>
        <p>Encuentra productos seleccionados para acompañarte todos los días.</p>
        <Link className="boton" to="/productos">Ver productos</Link>
      </div>
      <div className="col-12 col-md-6"><img src="/images/portada.jpg" alt="Portada tienda" /></div>
    </section>
    <section><h2>Sobre nosotros</h2><p>Somos una tienda online creada para ofrecer productos prácticos, accesibles y de buena calidad. Nuestro objetivo es entregar una experiencia de compra sencilla y cercana.</p></section>
    <section><h2>Productos destacados</h2><ListaProductos productos={productos.slice(0, 3)} onAgregar={onAgregar} /></section>
    <section><h2>Conoce más sobre nosotros</h2><p>Revisa este breve video de presentación de nuestra tienda.</p>
      <video className="video-promocional" controls><source src="/video/forest.mp4" type="video/mp4" />Tu navegador no permite reproducir este video.</video>
    </section>
  </>;
}
