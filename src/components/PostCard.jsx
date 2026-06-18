import { Link } from 'react-router-dom';

/**
 * Tarjeta que muestra un resumen de un post: título, un fragmento
 * del contenido y un botón para ver el detalle.
 * Este componente solo recibe props y pinta la UI: no contiene
 * lógica de negocio ni llamadas a fetch.
 */
function PostCard({ post }) {
  const excerpt =
    post.body.length > 100 ? `${post.body.substring(0, 100)}...` : post.body;

  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <p>{excerpt}</p>
      <div className="card-actions">
        <Link to={`/posts/${post.id}`} className="btn btn-primary">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}

export default PostCard;
