import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contacto from '../src/pages/Contacto.jsx';
import { validarContacto } from '../src/utils/tienda.js';
import { enviarContacto } from '../src/api/contacto.js';

jest.mock('../src/api/contacto.js', () => ({ enviarContacto: jest.fn() }));

const datos = { nombre: 'Ana López', email: 'ana@duoc.cl', motivo: 'consulta', mensaje: 'Hola' };
const campos = () => ({
  nombre: screen.getByLabelText('Nombre completo:'),
  email: screen.getByLabelText('Correo electrónico:'),
  motivo: screen.getByLabelText('Motivo de contacto:'),
  mensaje: screen.getByLabelText('Comentario o mensaje:')
});

function abrirContacto() {
  const user = userEvent.setup();
  render(<Contacto />);
  return user;
}

async function completar(user) {
  const controles = campos();
  await user.type(controles.nombre, datos.nombre);
  await user.type(controles.email, datos.email);
  await user.selectOptions(controles.motivo, datos.motivo);
  await user.type(controles.mensaje, datos.mensaje);
  return controles;
}

beforeEach(() => enviarContacto.mockReset());

test('muestra los errores de los cuatro campos antes de intentar el envío', async () => {
  const user = abrirContacto();
  const { nombre, email, motivo, mensaje } = campos();
  await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
  expect(nombre).toHaveAccessibleDescription('El nombre completo es obligatorio.');
  expect(email).toHaveAccessibleDescription(expect.stringContaining('El correo electrónico es obligatorio.'));
  expect(motivo).toHaveAccessibleDescription('Seleccione un motivo de contacto.');
  expect(mensaje).toHaveAccessibleDescription(expect.stringContaining('El mensaje es obligatorio.'));
  expect(enviarContacto).not.toHaveBeenCalled();
});

test('rechaza un dominio inválido, actualiza su error al editar y cuenta los caracteres', async () => {
  const user = abrirContacto();
  const { email, mensaje } = campos();
  await user.type(email, 'ana@example.test');
  await user.type(mensaje, datos.mensaje);
  await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
  expect(email).toBeInvalid();
  expect(email).toHaveAccessibleDescription(expect.stringContaining('Utilice un correo @duoc.cl'));
  expect(mensaje).toHaveAccessibleDescription(/4\s*\/500 caracteres/);
  await user.clear(email);
  await user.type(email, datos.email);
  expect(email).toHaveAttribute('aria-invalid', 'false');
  expect(enviarContacto).not.toHaveBeenCalled();
});

test('envía los datos al servicio, bloquea otro envío mientras espera y limpia el formulario al confirmar', async () => {
  const user = abrirContacto();
  let confirmar;
  enviarContacto.mockReturnValueOnce(new Promise(resolve => { confirmar = resolve; }));
  const { nombre, email, motivo, mensaje } = await completar(user);

  await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
  expect(enviarContacto).toHaveBeenCalledTimes(1);
  expect(enviarContacto).toHaveBeenCalledWith(datos);
  expect(screen.getByRole('button', { name: 'Enviando…' })).toBeDisabled();
  expect(mensaje).toBeDisabled();

  await act(async () => confirmar());
  expect(screen.getByRole('status')).toHaveTextContent('Mensaje enviado correctamente.');
  for (const control of [nombre, email, motivo, mensaje]) expect(control).toHaveValue('');
  expect(screen.getByRole('button', { name: 'Enviar mensaje' })).toBeEnabled();
});

test('asocia la validación 400 del servidor al campo y conserva el mensaje para corregirlo', async () => {
  enviarContacto.mockRejectedValueOnce({
    response: { status: 400, data: { detail: 'Revisa los datos del formulario.', errores: { mensaje: 'El mensaje supera el límite.' } } }
  });
  const user = abrirContacto();
  const { mensaje } = await completar(user);
  await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Revisa los datos del formulario.');
  expect(mensaje).toHaveAccessibleDescription(expect.stringContaining('El mensaje supera el límite.'));
  expect(mensaje).toHaveValue(datos.mensaje);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

// Casos de frontera equivalentes a las restricciones del DTO del backend.
test.each([
  ['nombre', 'a'.repeat(101), 'El nombre admite hasta 100 caracteres.'],
  ['email', 'a'.repeat(91) + '@gmail.com', 'El correo admite hasta 100 caracteres.'],
  ['motivo', 'otro', 'Seleccione un motivo de contacto válido.'],
  ['mensaje', 'a'.repeat(501), 'El mensaje admite hasta 500 caracteres.']
])('rechaza valores fuera de las restricciones de %s', (campo, valor, esperado) => {
  expect(validarContacto({ ...datos, [campo]: valor })[campo]).toBe(esperado);
});

test('acepta los límites exactos y los motivos válidos', () => {
  for (const motivo of ['consulta', 'producto', 'pedido']) {
    expect(validarContacto({
      nombre: 'a'.repeat(100), email: 'a'.repeat(90) + '@gmail.com',
      motivo, mensaje: 'a'.repeat(500)
    })).toEqual({});
  }
});
