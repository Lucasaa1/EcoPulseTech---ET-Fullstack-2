import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';

export default function EstadoSesion({ sesion, children }) {
  if (sesion.cargando) return <p role="status">Comprobando sesión…</p>;
  if (sesion.error) return <Alert variant="warning">
    <p>{sesion.error}</p>
    <Button type="button" variant="outline-dark" onClick={() => sesion.restaurar().catch(() => {})}>Reintentar</Button>
  </Alert>;
  return children;
}
