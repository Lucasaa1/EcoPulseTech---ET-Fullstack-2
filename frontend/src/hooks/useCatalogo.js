import { useCallback, useEffect, useRef, useState } from 'react';
import { listarProductos } from '../api/productos.js';
import { mensajeApi } from '../api/http.js';

export default function useCatalogo(ruta) {
  const [productos, setProductos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const solicitud = useRef(null);

  const actualizar = useCallback(async () => {
    solicitud.current?.abort();
    const controlador = new AbortController();
    solicitud.current = controlador;
    setCargando(true);
    setError('');
    try {
      const datos = await listarProductos(controlador.signal);
      if (!controlador.signal.aborted) setProductos(datos);
    } catch (fallo) {
      if (!controlador.signal.aborted) setError(mensajeApi(fallo));
    } finally {
      if (!controlador.signal.aborted) setCargando(false);
    }
  }, []);

  useEffect(() => {
    actualizar();
    return () => solicitud.current?.abort();
  }, [ruta, actualizar]);

  return { productos, cargando, error, actualizar };
}
