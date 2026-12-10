import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { validarContacto } from '../utils/tienda.js';
const inicial = { nombre: '', email: '', motivo: '', mensaje: '' };
export default function Contacto() {
  const [datos, setDatos] = useState(inicial);
  const [errores, setErrores] = useState({});
  const [exito, setExito] = useState('');
  function cambiar(campo, valor) {
    const nuevos = { ...datos, [campo]: valor };
    setDatos(nuevos);
    setExito('');
    // Al editar, se vuelve a validar únicamente el campo ya marcado.
    if (Object.prototype.hasOwnProperty.call(errores, campo)) {
      setErrores(prev => ({ ...prev, [campo]: validarContacto(nuevos)[campo] || '' }));
    }
  }
  function enviar(evento) {
    evento.preventDefault();
    const resultado = validarContacto(datos);
    setErrores(resultado);
    if (Object.keys(resultado).length === 0) {
      setExito('Mensaje enviado correctamente.');
      setDatos(inicial);
    } else setExito('');
  }
  return <section><h2>Formulario de contacto</h2><p>Completa los siguientes datos y responderemos tu mensaje.</p>
    <Form id="formContacto" onSubmit={enviar} noValidate>
      <Form.Group controlId="nombre">
        <Form.Label>Nombre completo:</Form.Label>
        <Form.Control name="nombre" maxLength="100" placeholder="Ej: Juan Pérez" value={datos.nombre}
          isInvalid={Boolean(errores.nombre)} aria-invalid={Boolean(errores.nombre)}
          aria-describedby="errorNombre" onChange={e => cambiar('nombre', e.target.value)} />
        <Form.Control.Feedback type="invalid" as="span" id="errorNombre" className="error">{errores.nombre}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group controlId="email">
        <Form.Label>Correo electrónico:</Form.Label>
        <Form.Control type="email" name="email" maxLength="100" placeholder="Ej: nombre@duoc.cl" value={datos.email}
          isInvalid={Boolean(errores.email)} aria-invalid={Boolean(errores.email)}
          aria-describedby="errorEmail dominiosPermitidos" onChange={e => cambiar('email', e.target.value)} />
        <Form.Control.Feedback type="invalid" as="span" id="errorEmail" className="error">{errores.email}</Form.Control.Feedback>
        <Form.Text id="dominiosPermitidos">Dominios permitidos: @duoc.cl, @profesor.duoc.cl y @gmail.com</Form.Text>
      </Form.Group>
      <Form.Group controlId="motivo">
        <Form.Label>Motivo de contacto:</Form.Label>
        <Form.Select name="motivo" value={datos.motivo} isInvalid={Boolean(errores.motivo)}
          aria-invalid={Boolean(errores.motivo)} aria-describedby="errorMotivo" onChange={e => cambiar('motivo', e.target.value)}>
          <option value="">Seleccione una opción</option><option value="consulta">Consulta general</option>
          <option value="producto">Consulta por un producto</option><option value="pedido">Problema con un pedido</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid" as="span" id="errorMotivo" className="error">{errores.motivo}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group controlId="mensaje">
        <Form.Label>Comentario o mensaje:</Form.Label>
        <Form.Control as="textarea" name="mensaje" maxLength="500" rows="6" placeholder="Escriba aquí su mensaje"
          value={datos.mensaje} isInvalid={Boolean(errores.mensaje)} aria-invalid={Boolean(errores.mensaje)}
          aria-describedby="errorMensaje limiteMensaje" onChange={e => cambiar('mensaje', e.target.value)} />
        <Form.Control.Feedback type="invalid" as="span" id="errorMensaje" className="error">{errores.mensaje}</Form.Control.Feedback>
        <Form.Text id="limiteMensaje"><span id="contadorMensaje">{datos.mensaje.length}</span>/500 caracteres</Form.Text>
      </Form.Group>
      <Button type="submit" variant="ecopulse">Enviar mensaje</Button>
      <p id="mensajeExito" className="mensaje-exito" role="status">{exito}</p>
    </Form>
  </section>;
}
