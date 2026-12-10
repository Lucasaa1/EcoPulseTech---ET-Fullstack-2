import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';
import Modal from 'react-bootstrap/Modal';
import EstadoCatalogo from '../components/EstadoCatalogo.jsx';
import FormularioProducto from '../components/FormularioProducto.jsx';
import { eliminarProducto, guardarProducto, obtenerProducto } from '../api/productos.js';
import { mensajeApi } from '../api/http.js';
import { formatearPrecio } from '../utils/tienda.js';

export default function Administracion({ catalogo, sesion }) {
  const [editor, setEditor] = useState(null);
  const [porEliminar, setPorEliminar] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [erroresServidor, setErroresServidor] = useState({});

  function limpiarMensajes() {
    setError('');
    setMensaje('');
    setErroresServidor({});
  }

  async function ejecutar(operacion) {
    if (ocupado) return;
    limpiarMensajes();
    setOcupado(true);
    try {
      await operacion();
    } catch (fallo) {
      const estado = fallo.response?.status;
      setError(mensajeApi(fallo));
      if (estado === 400) setErroresServidor(fallo.response.data?.errores ?? {});
      if (estado === 401) sesion.olvidar();
      if (estado === 403) sesion.restaurar(false).catch(() => {});
      if (estado === 404) {
        setEditor(null);
        setPorEliminar(null);
        catalogo.actualizar();
      }
    } finally {
      setOcupado(false);
    }
  }

  function guardar(datos) {
    ejecutar(async () => {
      await guardarProducto(editor.id, datos);
      setEditor(null);
      setMensaje(editor.id == null ? 'Producto creado.' : 'Producto actualizado.');
      catalogo.actualizar();
    });
  }

  function eliminar() {
    ejecutar(async () => {
      await eliminarProducto(porEliminar.id);
      setPorEliminar(null);
      setMensaje('Producto eliminado.');
      catalogo.actualizar();
    });
  }

  return <section>
    <h2>Administración de productos</h2>
    {mensaje && <Alert variant="success" role="status">{mensaje}</Alert>}
    {error && !editor && !porEliminar && <Alert variant="danger">{error}</Alert>}
    <div className="mb-3">
      <Button variant="ecopulse" disabled={ocupado} onClick={() => {
        limpiarMensajes();
        setEditor({});
      }}>Nuevo producto</Button>
    </div>
    <EstadoCatalogo catalogo={catalogo}>
      {catalogo.productos?.length === 0 && <p>No hay productos registrados.</p>}
      <ListGroup>
        {catalogo.productos?.map(producto => <ListGroup.Item key={producto.id}
          className="d-flex flex-wrap gap-2 justify-content-between align-items-center">
          <div className="text-break">
            <strong>{producto.nombre}</strong>
            <div>${formatearPrecio(producto.precio)}</div>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <Button size="sm" variant="outline-secondary" disabled={ocupado} aria-label={`Editar ${producto.nombre}`}
              onClick={() => ejecutar(async () => setEditor(await obtenerProducto(producto.id)))}>Editar</Button>
            <Button size="sm" variant="outline-danger" disabled={ocupado} aria-label={`Eliminar ${producto.nombre}`}
              onClick={() => {
                limpiarMensajes();
                setPorEliminar(producto);
              }}>Eliminar</Button>
          </div>
        </ListGroup.Item>)}
      </ListGroup>
    </EstadoCatalogo>
    {editor && <FormularioProducto producto={editor} ocupado={ocupado} error={error} erroresServidor={erroresServidor}
      onCerrar={() => { if (!ocupado) { setEditor(null); limpiarMensajes(); } }} onGuardar={guardar} />}
    {porEliminar && <Modal show aria-labelledby="tituloEliminar" backdrop={ocupado ? 'static' : true} keyboard={!ocupado}
      onHide={() => { if (!ocupado) { setPorEliminar(null); limpiarMensajes(); } }}>
      <Modal.Header closeButton={!ocupado}><Modal.Title id="tituloEliminar">Eliminar producto</Modal.Title></Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        ¿Deseas eliminar <strong>{porEliminar.nombre}</strong> del catálogo?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" disabled={ocupado} onClick={() => { setPorEliminar(null); limpiarMensajes(); }}>Cancelar</Button>
        <Button variant="danger" disabled={ocupado} onClick={eliminar}>{ocupado ? 'Eliminando…' : 'Confirmar eliminación'}</Button>
      </Modal.Footer>
    </Modal>}
  </section>;
}
