import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { validarImagen } from '../utils/tienda.js';

const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre', placeholder: 'Ej. Botella reutilizable', maximo: 120 },
  { nombre: 'precio', etiqueta: 'Precio en pesos', placeholder: 'Ej. 12990', type: 'number' },
  { nombre: 'imagen', etiqueta: 'Ruta o URL de imagen', placeholder: 'Ej. /images/Taza.png', maximo: 500 },
  { nombre: 'descripcion', etiqueta: 'Descripción', placeholder: 'Describe el producto', maximo: 1000, as: 'textarea' }
];

export default function FormularioProducto({ producto, ocupado, error, erroresServidor, onCerrar, onGuardar }) {
  const [datos, setDatos] = useState(() =>
    Object.fromEntries(campos.map(({ nombre }) => [nombre, String(producto[nombre] ?? '')])));
  const [errores, setErrores] = useState({});
  const [editados, setEditados] = useState({});

  function enviar(evento) {
    evento.preventDefault();
    if (ocupado) return;
    const valores = Object.fromEntries(Object.entries(datos).map(([campo, valor]) => [campo, valor.trim()]));
    const validacion = {};
    for (const { nombre, etiqueta, maximo } of campos) {
      if (!valores[nombre]) validacion[nombre] = 'Este campo es obligatorio.';
      else if (maximo && valores[nombre].length > maximo) validacion[nombre] = `${etiqueta} admite hasta ${maximo} caracteres.`;
    }
    if (!validacion.imagen && !validarImagen(valores.imagen)) {
      validacion.imagen = 'Ingresa una ruta /images/ válida o una URL HTTP o HTTPS válida.';
    }
    const precio = Number(valores.precio);
    if (!validacion.precio && (!/^\d+$/.test(valores.precio) || precio <= 0 || precio > 2147483647)) {
      validacion.precio = 'Ingresa un precio entero entre 1 y 2.147.483.647.';
    }
    setErrores(validacion);
    if (Object.keys(validacion).length > 0) return;
    setEditados({});
    onGuardar({ ...valores, precio });
  }

  return <Modal show onHide={onCerrar} backdrop={ocupado ? 'static' : true} keyboard={!ocupado}
    aria-labelledby="tituloProducto">
    <Modal.Header closeButton={!ocupado}>
      <Modal.Title id="tituloProducto">{producto.id == null ? 'Nuevo producto' : 'Editar producto'}</Modal.Title>
    </Modal.Header>
    <Form onSubmit={enviar} noValidate autoComplete="off">
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        <fieldset disabled={ocupado}>
          {campos.map(({ nombre, etiqueta, placeholder, maximo, type, as }) => {
            const mensaje = errores[nombre] || (!editados[nombre] && erroresServidor[nombre]);
            return <Form.Group controlId={`producto-${nombre}`} className="mb-3" key={nombre}>
              <Form.Label>{etiqueta}</Form.Label>
              <Form.Control name={nombre} as={as} type={type} rows={as ? 3 : undefined} maxLength={maximo}
                min={type === 'number' ? 1 : undefined} step={type === 'number' ? 1 : undefined}
                placeholder={placeholder} value={datos[nombre]} required
                isInvalid={Boolean(mensaje)} aria-invalid={Boolean(mensaje)} aria-describedby={mensaje ? `error-${nombre}` : undefined}
                onChange={evento => {
                  setDatos({ ...datos, [nombre]: evento.target.value });
                  setErrores({ ...errores, [nombre]: undefined });
                  setEditados({ ...editados, [nombre]: true });
                }} />
              <Form.Control.Feedback id={`error-${nombre}`} type="invalid">{mensaje}</Form.Control.Feedback>
            </Form.Group>;
          })}
        </fieldset>
      </Modal.Body>
      <Modal.Footer>
        <Button type="button" variant="secondary" disabled={ocupado} onClick={onCerrar}>Cancelar</Button>
        <Button type="submit" variant="ecopulse" disabled={ocupado}>{ocupado ? 'Guardando…' : 'Guardar producto'}</Button>
      </Modal.Footer>
    </Form>
  </Modal>;
}
