import { useState, useEffect, useCallback, useRef } from 'react';
import { getPostById } from '../services/posts.service';

/**
 * Custom hook que encapsula la lógica de obtener un post individual
 * por su ID, junto con sus estados de carga y error.
 *
 * Se usa tanto en PostDetailPage como en PostFormPage (modo edición),
 * por lo que cumple con el requisito de reutilización en al menos
 * 2 lugares distintos.
 */
export function usePostDetail(id) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState(null);

  // Contador de "versión" para evitar condiciones de carrera entre
  // distintas llamadas a refetch / cambios de id.
  const requestIdRef = useRef(0);

  const fetchPost = useCallback(async () => {
    if (!id) return;

    const currentRequestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);

    try {
      const data = await getPostById(id);
      if (currentRequestId === requestIdRef.current) {
        setPost(data);
      }
    } catch {
      if (currentRequestId === requestIdRef.current) {
        setError('No se pudo cargar el post solicitado.');
      }
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [id]);

  /* eslint-disable react-hooks/set-state-in-effect -- patrón estándar de fetch al montar/cambiar id */
  useEffect(() => {
    if (id) {
      fetchPost();
    }
  }, [id, fetchPost]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return { post, loading, error, refetch: fetchPost };
}
