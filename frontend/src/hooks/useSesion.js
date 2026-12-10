import { useCallback, useEffect, useState } from 'react';
import { cerrarSesion, consultarUsuario, iniciarSesion } from '../api/autenticacion.js';
import { mensajeApi } from '../api/http.js';

export default function useSesion() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const restaurar = useCallback(async (mostrarCarga = true) => {
    if (mostrarCarga) setCargando(true);
    setError('');
    try {
      const actual = await consultarUsuario();
      setUsuario(actual);
      return actual;
    } catch (fallo) {
      setUsuario(null);
      if (fallo.response?.status !== 401) {
        setError(mensajeApi(fallo));
        throw fallo;
      }
      return null;
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { restaurar().catch(() => {}); }, [restaurar]);

  async function entrar(username, password) {
    await iniciarSesion(username, password);
    return restaurar(false);
  }

  async function salir() {
    await cerrarSesion();
    olvidar();
  }

  function olvidar() {
    setUsuario(null);
    setError('');
  }

  return { usuario, cargando, error, restaurar, entrar, salir, olvidar };
}
