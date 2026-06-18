import { useRef, useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { usePostDetail } from '../hooks/usePostDetail';
import { usePostsContext } from '../context/PostsContext';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

/**
 * Página de detalle de un post individual.
 * - Usa useParams para obtener el ID desde la URL.
 * - Usa useRef para hacer scroll automático al top al entrar a la página.
 * - Permite eliminar el post, reflejando el cambio en el estado global
 *   (PostsContext) sin un nuevo GET.
 */
function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { post, loading, error } = usePostDetail(id);
  const { removePost } = usePostsContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const topRef = useRef(null);

  // useRef aplicado: scroll automático al top de la página al cambiar de ruta
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [id]);

  const handleDeleteConfirm = async () => {
    try {
      await removePost(post.id);
      setIsModalOpen(false);
      navigate('/');
    } catch {
      setDeleteError('No se pudo eliminar el post. Intentá nuevamente.');
      setIsModalOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-message">
        <div className="spinner"></div>
        <p>Cargando post...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <div className="error-message">{error}</div>
        <Link to="/" className="btn btn-secondary">
          Volver al listado
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div ref={topRef}></div>
      <h1 className="page-title">Detalle del Post</h1>

      {deleteError && <div className="error-message">{deleteError}</div>}

      <div className="post-detail">
        <h2>{post.title}</h2>
        <p className="post-meta">ID: {post.id} · Usuario: {post.userId}</p>
        <p>{post.body}</p>

        <div className="detail-actions">
          <Link to="/" className="btn btn-secondary">
            Volver al listado
          </Link>
          <Link to={`/posts/${post.id}/edit`} className="btn btn-primary">
            Editar
          </Link>
          <button onClick={() => setIsModalOpen(true)} className="btn btn-danger">
            Eliminar
          </button>
        </div>
      </div>

      <ConfirmDeleteModal
        isOpen={isModalOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default PostDetailPage;
