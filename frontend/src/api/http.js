import axios from 'axios';

export const http = axios.create({
  baseURL: '/api',
  withCredentials: true,
  withXSRFToken: false,
  timeout: 10000
});

let csrfPendiente;

function obtenerCsrf() {
  if (!csrfPendiente) {
    const solicitud = http.get('/auth/csrf').then(({ data }) => data).catch(error => {
      if (csrfPendiente === solicitud) csrfPendiente = undefined;
      throw error;
    });
    csrfPendiente = solicitud;
  }
  return csrfPendiente;
}

export function renovarCsrf() {
  csrfPendiente = undefined;
  return obtenerCsrf();
}

export async function escribirApi(metodo, url, datos, cabeceras = {}) {
  const solicitud = obtenerCsrf();
  const enviar = ({ headerName, token }) =>
    http.request({ method: metodo, url, data: datos, headers: { ...cabeceras, [headerName]: token } });

  try {
    return await enviar(await solicitud);
  } catch (error) {
    if (error.response?.status !== 403 || error.response.data?.codigo !== 'CSRF_INVALIDO') throw error;
    const vigente = csrfPendiente === solicitud ? renovarCsrf() : obtenerCsrf();
    return enviar(await vigente);
  }
}

export function mensajeApi(error) {
  const { status, data } = error.response || {};
  if ([400, 401, 403, 404].includes(status) && typeof data?.detail === 'string') return data.detail;
  return status ? 'El servidor no pudo completar la solicitud.' : 'No se pudo conectar con el servidor.';
}
