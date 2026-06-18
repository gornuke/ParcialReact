import { useReducer, useEffect, useCallback } from 'react';
import {
  getPosts,
  createPost as createPostService,
  updatePost as updatePostService,
  deletePost as deletePostService,
} from '../services/posts.service';
import { postsReducer, initialPostsState, postsActionTypes } from './postsReducer';

/**
 * Custom hook que encapsula toda la lógica de manejo de posts:
 * - Carga inicial desde la API.
 * - Estados de loading y error.
 * - Operaciones de crear, editar y eliminar, actualizando el
 *   estado local sin volver a pedir el listado completo.
 *
 * Se usa en PostsPage (listado) y en PostFormPage / PostDetailPage
 * (creación, edición y borrado).
 */
export function usePosts() {
  const [state, dispatch] = useReducer(postsReducer, initialPostsState);

  const fetchPosts = useCallback(async () => {
    dispatch({ type: postsActionTypes.FETCH_START });
    try {
      const data = await getPosts();
      dispatch({ type: postsActionTypes.FETCH_SUCCESS, payload: data });
    } catch {
      dispatch({
        type: postsActionTypes.FETCH_ERROR,
        payload: 'Ocurrió un error al cargar los posts. Intentá nuevamente más tarde.',
      });
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const addPost = useCallback(async (postData) => {
    const newPost = await createPostService(postData);
    // JSONPlaceholder siempre devuelve id: 101, lo agregamos al estado local
    dispatch({ type: postsActionTypes.ADD_POST, payload: newPost });
    return newPost;
  }, []);

  const editPost = useCallback(async (id, postData) => {
    const updatedPost = await updatePostService(id, postData);
    // Combinamos el id original con los datos devueltos por la API
    dispatch({
      type: postsActionTypes.UPDATE_POST,
      payload: { ...updatedPost, id },
    });
    return updatedPost;
  }, []);

  const removePost = useCallback(async (id) => {
    await deletePostService(id);
    dispatch({ type: postsActionTypes.DELETE_POST, payload: id });
  }, []);

  return {
    posts: state.posts,
    loading: state.loading,
    error: state.error,
    fetchPosts,
    addPost,
    editPost,
    removePost,
  };
}
