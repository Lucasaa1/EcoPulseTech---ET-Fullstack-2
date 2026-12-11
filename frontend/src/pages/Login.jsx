import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import EstadoSesion from '../components/EstadoSesion.jsx';
import { mensajeApi } from '../api/http.js';
import { bytesUtf8 } from '../utils/tienda.js';

export default function Login({ sesion }) {
  const { state } = useLocation();
  const destino = state?.desde === '/admin' ? '/admin' : '/';
  const [error, setError] = useState('');
  const [pendiente, setPendiente] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    if (pendiente) return;
    const formulario = evento.currentTarget;
    const campos = new FormData(formulario);
    const username = campos.get('username').trim();
    const password = campos.get('password');
    if (!username || !password) {
      setError('Ingresa tu usuario y contraseña.');
      return;
    }
    if (bytesUtf8(password) > 72) {
      setError('La contraseña admite hasta 72 bytes UTF-8.');
      return;
    }
    setError('');
    setPendiente(true);
    try {
      const usuario = await sesion.entrar(username, password);
      if (!usuario) setError('No se pudo mantener la sesión. Comprueba que el navegador acepte las cookies del sitio.');
    } catch (fallo) {
      setError(mensajeApi(fallo));
    } finally {
      formulario.elements.password.value = '';
      setPendiente(false);
    }
  }

  return <EstadoSesion sesion={sesion}>
    {sesion.usuario ? <Navigate to={destino} replace /> : <Row className="justify-content-center">
      <Col md={8} lg={6}>
        <section>
          <h2>Iniciar sesión</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={enviar}>
            <fieldset disabled={pendiente}>
              <Form.Group controlId="loginUsuario" className="mb-3">
                <Form.Label>Usuario</Form.Label>
                <Form.Control name="username" autoComplete="username" placeholder="Tu usuario" maxLength={64}
                  autoCapitalize="none" required />
              </Form.Group>
              <Form.Group controlId="loginClave" className="mb-3">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control type="password" name="password" autoComplete="current-password"
                  placeholder="Tu contraseña" maxLength={72} required />
              </Form.Group>
              <Button type="submit" variant="ecopulse">{pendiente ? 'Ingresando…' : 'Iniciar sesión'}</Button>
            </fieldset>
          </Form>
        </section>
      </Col>
    </Row>}
  </EstadoSesion>;
}
