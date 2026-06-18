import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { usePostDetail } from '../hooks/usePostDetail';
import { usePostsContext } from '../context/PostsContext';

/**
 * Página que maneja tanto la creación como la edición de posts.
 * - Si la ruta incluye un :id, carga el post existente (modo edición)
 *   reutilizando el hook usePostDetail.
 * - Si no hay :id, se comporta como formulario de creación.
 *
 * Usa el PostsContext para que las mutaciones (crear/editar) actualicen
 * el estado local global sin necesidad de un nuevo GET.
 */
function PostFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const { post, loading, error } = usePostDetail(isEditMode ? id : null);
  const { addPost, editPost } = usePostsContext();

  const [submitError, setSubmitError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleSubmit = async (formData) => {
    setSubmitError(null);
    setSuccessMessage(null);

    try {
      if (isEditMode) {
        await editPost(id, { ...formData, id: Number(id), userId: post?.userId || 1 });
        setSuccessMessage('Post actualizado correctamente.');
        setTimeout(() => navigate(`/posts/${id}`), 1000);
      } else {
        const newPost = await addPost({ ...formData, userId: 1 });
        setSuccessMessage('Post creado correctamente.');
        setTimeout(() => navigate(`/posts/${newPost.id}`), 1000);
      }
    } catch {
      setSubmitError(
        isEditMode
          ? 'No se pudo actualizar el post. Intentá nuevamente.'
          : 'No se pudo crear el post. Intentá nuevamente.'
      );
    }
  };

  if (isEditMode && loading) {
    return (
      <div className="loading-message">
        <div className="spinner"></div>
        <p>Cargando datos del post...</p>
      </div>
    );
  }

  if (isEditMode && error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div>
      <h1 className="page-title">{isEditMode ? 'Editar Post' : 'Crear Post'}</h1>

      {submitError && <div className="error-message">{submitError}</div>}
      {successMessage && <div className="form-success">{successMessage}</div>}

      <PostForm
        initialData={isEditMode ? post : null}
        onSubmit={handleSubmit}
        submitLabel={isEditMode ? 'Guardar cambios' : 'Crear post'}
      />
    </div>
  );
}

export default PostFormPage;
