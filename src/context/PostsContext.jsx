import { createContext, useContext } from 'react';
import { usePosts } from '../hooks/usePosts';

/**
 * Context que comparte el estado global de los posts (listado, loading,
 * error y las funciones de mutación) entre PostsPage, PostDetailPage
 * y PostFormPage.
 *
 * Esto permite que, al crear, editar o eliminar un post desde cualquier
 * página, el listado se actualice en el estado local sin necesidad de
 * hacer un nuevo GET, tal como exige la consigna.
 */
const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const postsState = usePosts();

  return (
    <PostsContext.Provider value={postsState}>
      {children}
    </PostsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePostsContext() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePostsContext debe usarse dentro de un PostsProvider');
  }
  return context;
}
