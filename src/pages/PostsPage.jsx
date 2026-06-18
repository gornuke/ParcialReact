import { usePostsContext } from '../context/PostsContext';
import PostCard from '../components/PostCard';

/**
 * Página principal: muestra el listado de posts obtenidos de la API.
 * Toda la lógica de obtención de datos vive en el hook usePosts;
 * esta página solo se encarga de renderizar la UI según el estado.
 */
function PostsPage() {
  const { posts, loading, error } = usePostsContext();

  if (loading) {
    return (
      <div className="loading-message">
        <div className="spinner"></div>
        <p>Cargando posts...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div>
      <h1 className="page-title">Listado de Posts</h1>

      {posts.length === 0 ? (
        <p className="empty-message">No hay posts para mostrar.</p>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PostsPage;
