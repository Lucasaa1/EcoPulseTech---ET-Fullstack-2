// Funciones compartidas por el catálogo y el formulario de contacto.
export const formatearPrecio = precio => Number(precio).toLocaleString('es-CL');

export function validarContacto(datos) {
  const errores = {};
  if (!datos.nombre.trim()) errores.nombre = 'El nombre completo es obligatorio.';
  const correo = datos.email.trim().toLowerCase();
  if (!correo) errores.email = 'El correo electrónico es obligatorio.';
  else if (!/^[^\s@]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/.test(correo)) {
    errores.email = 'Utilice un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.';
  }
  if (!datos.motivo) errores.motivo = 'Seleccione un motivo de contacto.';
  if (!datos.mensaje.trim()) errores.mensaje = 'El mensaje es obligatorio.';
  return errores;
}
