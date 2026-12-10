import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';

export default function EstadoCatalogo({ catalogo, children }) {
  if (!catalogo) return children;
  const { productos, cargando, error, actualizar } = catalogo;
  return <>
    {cargando && <p role="status">{productos === null ? 'Cargando catálogo…' : 'Actualizando catálogo…'}</p>}
    {error && <Alert variant="warning">
      {error} {productos !== null && 'Se muestra la última versión disponible.'}
    </Alert>}
    {!cargando && <Button type="button" size="sm" variant="outline-secondary" className="mb-3" onClick={actualizar}>
      {error ? 'Reintentar' : 'Actualizar catálogo'}
    </Button>}
    {productos !== null && children}
  </>;
}
