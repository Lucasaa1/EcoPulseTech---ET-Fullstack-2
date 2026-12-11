import { useCallback, useEffect, useRef, useState } from 'react';
import { cerrarSesion, consultarUsuario, iniciarSesion } from '../api/autenticacion.js';
import { mensajeApi } from '../api/http.js';

export default function useSesion() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const consultaActual = useRef(0);

  const restaurar = useCallback(async (mostrarCarga = true) => {
    const consulta = ++consultaActual.current;
    if (mostrarCarga) setCargando(true);
    setError('');
    try {
      const actual = await consultarUsuario();
      if (consulta !== consultaActual.current) return null;
      setUsuario(actual);
      return actual;
    } catch (fallo) {
      if (consulta !== consultaActual.current) return null;
      setUsuario(null);
      if (fallo.response?.status !== 401) {
        setError(mensajeApi(fallo));
        throw fallo;
      }
      return null;
    } finally {
      if (consulta === consultaActual.current) setCargando(false);
    }
  }, []);

  useEffect(() => {
    restaurar().catch(() => {});
    return () => { consultaActual.current += 1; };
  }, [restaurar]);

  async function entrar(username, password) {
    await iniciarSesion(username, password);
    return restaurar(false);
  }

  async function salir() {
    await cerrarSesion();
    olvidar();
  }

  function olvidar() {
    consultaActual.current += 1;
    setUsuario(null);
    setCargando(false);
    setError('');
  }

  return { usuario, cargando, error, restaurar, entrar, salir, olvidar };
}
