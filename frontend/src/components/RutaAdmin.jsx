import Alert from 'react-bootstrap/Alert';
import { Link, Navigate } from 'react-router-dom';
import EstadoSesion from './EstadoSesion.jsx';

export default function RutaAdmin({ sesion, children }) {
  const { usuario } = sesion;
  return <EstadoSesion sesion={sesion}>
    {!usuario
      ? <Navigate to="/login" replace state={{ desde: '/admin' }} />
      : usuario.roles.includes('ADMIN')
        ? children
        : <Alert variant="warning">
          <h2>Acceso restringido</h2>
          <p>La administración del catálogo requiere el rol ADMIN.</p>
          <Link to="/">Volver al inicio</Link>
        </Alert>}
  </EstadoSesion>;
}
