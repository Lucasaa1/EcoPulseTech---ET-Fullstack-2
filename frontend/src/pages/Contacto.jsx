import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { validarContacto } from '../utils/tienda.js';
import { enviarContacto } from '../api/contacto.js';
import { mensajeApi } from '../api/http.js';
const inicial = { nombre: '', email: '', motivo: '', mensaje: '' };
export default function Contacto() {
  const [datos, setDatos] = useState(inicial);
  const [errores, setErrores] = useState({});
  const [exito, setExito] = useState('');
  const [errorEnvio, setErrorEnvio] = useState('');
  const [enviando, setEnviando] = useState(false);
  function cambiar(campo, valor) {
    const nuevos = { ...datos, [campo]: valor };
    setDatos(nuevos);
    setExito('');
    setErrorEnvio('');
    // Al editar, se vuelve a validar únicamente el campo ya marcado.
    if (Object.prototype.hasOwnProperty.call(errores, campo)) {
      setErrores(prev => ({ ...prev, [campo]: validarContacto(nuevos)[campo] || '' }));
    }
  }
  async function enviar(evento) {
    evento.preventDefault();
    if (enviando) return;
    const resultado = validarContacto(datos);
    setErrores(resultado);
    setExito('');
    setErrorEnvio('');
    if (Object.keys(resultado).length > 0) return;

    setEnviando(true);
    try {
      await enviarContacto(datos);
      setExito('Mensaje enviado correctamente.');
      setDatos(inicial);
    } catch (fallo) {
      setErrorEnvio(mensajeApi(fallo));
      if (fallo.response?.status === 400) setErrores(fallo.response.data?.errores ?? {});
    } finally {
      setEnviando(false);
    }
  }
  return <section><h2>Formulario de contacto</h2><p>Completa los siguientes datos y responderemos tu mensaje.</p>
    <Form id="formContacto" onSubmit={enviar} noValidate>
      <fieldset disabled={enviando}>
        <Form.Group controlId="nombre">
          <Form.Label>Nombre completo:</Form.Label>
          <Form.Control name="nombre" autoComplete="name" maxLength="100" placeholder="Ej: Juan Pérez" value={datos.nombre} required
            isInvalid={Boolean(errores.nombre)} aria-invalid={Boolean(errores.nombre)}
            aria-describedby="errorNombre" onChange={e => cambiar('nombre', e.target.value)} />
          <Form.Control.Feedback type="invalid" as="span" id="errorNombre" className="error">{errores.nombre}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group controlId="email">
          <Form.Label>Correo electrónico:</Form.Label>
          <Form.Control type="email" name="email" autoComplete="email" maxLength="100" placeholder="Ej: nombre@duoc.cl" value={datos.email} required
            isInvalid={Boolean(errores.email)} aria-invalid={Boolean(errores.email)}
            aria-describedby="errorEmail dominiosPermitidos" onChange={e => cambiar('email', e.target.value)} />
          <Form.Control.Feedback type="invalid" as="span" id="errorEmail" className="error">{errores.email}</Form.Control.Feedback>
          <Form.Text id="dominiosPermitidos">Dominios permitidos: @duoc.cl, @profesor.duoc.cl y @gmail.com</Form.Text>
        </Form.Group>
        <Form.Group controlId="motivo">
          <Form.Label>Motivo de contacto:</Form.Label>
          <Form.Select name="motivo" value={datos.motivo} isInvalid={Boolean(errores.motivo)} required
            aria-invalid={Boolean(errores.motivo)} aria-describedby="errorMotivo" onChange={e => cambiar('motivo', e.target.value)}>
            <option value="">Seleccione una opción</option><option value="consulta">Consulta general</option>
            <option value="producto">Consulta por un producto</option><option value="pedido">Problema con un pedido</option>
          </Form.Select>
          <Form.Control.Feedback type="invalid" as="span" id="errorMotivo" className="error">{errores.motivo}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group controlId="mensaje">
          <Form.Label>Comentario o mensaje:</Form.Label>
          <Form.Control as="textarea" name="mensaje" maxLength="500" rows="6" placeholder="Escriba aquí su mensaje"
            value={datos.mensaje} isInvalid={Boolean(errores.mensaje)} aria-invalid={Boolean(errores.mensaje)} required
            aria-describedby="errorMensaje limiteMensaje" onChange={e => cambiar('mensaje', e.target.value)} />
          <Form.Control.Feedback type="invalid" as="span" id="errorMensaje" className="error">{errores.mensaje}</Form.Control.Feedback>
          <Form.Text id="limiteMensaje"><span id="contadorMensaje">{datos.mensaje.length}</span>/500 caracteres</Form.Text>
        </Form.Group>
        <Button type="submit" variant="ecopulse">{enviando ? 'Enviando…' : 'Enviar mensaje'}</Button>
      </fieldset>
      {errorEnvio && <Alert variant="danger" className="mt-3 mb-0">{errorEnvio}</Alert>}
      <p id="mensajeExito" className="mensaje-exito" role="status">{exito}</p>
    </Form>
  </section>;
}
