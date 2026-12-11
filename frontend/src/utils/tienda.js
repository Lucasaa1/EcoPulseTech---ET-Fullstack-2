// Funciones compartidas por el catálogo y el formulario de contacto.
export const formatearPrecio = precio => Number(precio).toLocaleString('es-CL');

export function validarContacto(datos) {
  const errores = {};
  const nombre = datos.nombre.trim();
  if (!nombre) errores.nombre = 'El nombre completo es obligatorio.';
  else if (nombre.length > 100) errores.nombre = 'El nombre admite hasta 100 caracteres.';
  const correo = datos.email.trim().toLowerCase();
  if (!correo) errores.email = 'El correo electrónico es obligatorio.';
  else if (correo.length > 100) errores.email = 'El correo admite hasta 100 caracteres.';
  else if (!/^[^\s@]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/.test(correo)) {
    errores.email = 'Utilice un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.';
  }
  const motivo = datos.motivo.trim();
  if (!motivo) errores.motivo = 'Seleccione un motivo de contacto.';
  else if (!['consulta', 'producto', 'pedido'].includes(motivo)) {
    errores.motivo = 'Seleccione un motivo de contacto válido.';
  }
  const mensaje = datos.mensaje.trim();
  if (!mensaje) errores.mensaje = 'El mensaje es obligatorio.';
  else if (mensaje.length > 500) errores.mensaje = 'El mensaje admite hasta 500 caracteres.';
  return errores;
}

// Rutas de recursos locales o URLs web absolutas, sin credenciales ni espacios.
const patronImagen = new RegExp("^(?:/images/(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(?:[jJ][pP][eE]?[gG]|[pP][nN][gG]|[wW][eE][bB][pP]|[gG][iI][fF]|[sS][vV][gG]|[aA][vV][iI][fF])|[hH][tT][tT][pP][sS]?://[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*(?::(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5]))?(?:[/?#](?:[A-Za-z0-9._~!$&\\'()*+,;=:@/?#-]|%[0-9A-Fa-f]{2})*)?)$");

export function validarImagen(valor) {
  return typeof valor === 'string' && valor.length <= 500 && patronImagen.test(valor) && !/[\r\n]/.test(valor);
}

// BCrypt admite como máximo 72 bytes UTF-8, no 72 caracteres Unicode.
export function bytesUtf8(valor) {
  return Array.from(valor).reduce((total, caracter) => {
    const punto = caracter.codePointAt(0);
    return total + (punto <= 0x7f ? 1 : punto <= 0x7ff ? 2 : punto <= 0xffff ? 3 : 4);
  }, 0);
}
