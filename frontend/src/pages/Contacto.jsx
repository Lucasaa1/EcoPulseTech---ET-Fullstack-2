import { useState } from 'react';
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
    <form id="formContacto" onSubmit={enviar} noValidate>
      <div><label htmlFor="nombre">Nombre completo:</label>
        <input id="nombre" name="nombre" maxLength="100" placeholder="Ej: Juan Pérez" value={datos.nombre} onChange={e => cambiar('nombre', e.target.value)} />
        <span id="errorNombre" className="error">{errores.nombre}</span></div>
      <div><label htmlFor="email">Correo electrónico:</label>
        <input type="email" id="email" name="email" maxLength="100" placeholder="Ej: nombre@duoc.cl" value={datos.email} onChange={e => cambiar('email', e.target.value)} />
        <span id="errorEmail" className="error">{errores.email}</span>
        <small>Dominios permitidos: @duoc.cl, @profesor.duoc.cl y @gmail.com</small></div>
      <div><label htmlFor="motivo">Motivo de contacto:</label>
        <select id="motivo" name="motivo" value={datos.motivo} onChange={e => cambiar('motivo', e.target.value)}>
          <option value="">Seleccione una opción</option><option value="consulta">Consulta general</option>
          <option value="producto">Consulta por un producto</option><option value="pedido">Problema con un pedido</option>
        </select><span id="errorMotivo" className="error">{errores.motivo}</span></div>
      <div><label htmlFor="mensaje">Comentario o mensaje:</label>
        <textarea id="mensaje" name="mensaje" maxLength="500" rows="6" placeholder="Escriba aquí su mensaje" value={datos.mensaje} onChange={e => cambiar('mensaje', e.target.value)} />
        <span id="errorMensaje" className="error">{errores.mensaje}</span>
        <small><span id="contadorMensaje">{datos.mensaje.length}</span>/500 caracteres</small></div>
      <button type="submit">Enviar mensaje</button>
      <p id="mensajeExito" className="mensaje-exito" role="status">{exito}</p>
    </form>
  </section>;
}
