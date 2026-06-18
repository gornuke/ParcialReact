/**
 * Reducer que centraliza toda la lógica de actualización del estado
 * de los posts: carga inicial, errores y mutaciones (crear, editar, borrar).
 *
 * Usar useReducer acá tiene sentido porque el estado de "posts" tiene
 * varias variantes (loading, error, datos) y varias acciones distintas
 * que lo modifican, en lugar de un simple contador.
 */

export const postsActionTypes = {
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
  ADD_POST: 'ADD_POST',
  UPDATE_POST: 'UPDATE_POST',
  DELETE_POST: 'DELETE_POST',
};

export const initialPostsState = {
  posts: [],
  loading: false,
  error: null,
};

export function postsReducer(state, action) {
  switch (action.type) {
    case postsActionTypes.FETCH_START:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case postsActionTypes.FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: action.payload,
      };

    case postsActionTypes.FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case postsActionTypes.ADD_POST:
      // Agregamos el nuevo post (simulado por la API) al principio del listado
      return {
        ...state,
        posts: [action.payload, ...state.posts],
      };

    case postsActionTypes.UPDATE_POST:
      // Reemplazamos el post editado dentro del estado local, sin nuevo GET
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.id ? { ...post, ...action.payload } : post
        ),
      };

    case postsActionTypes.DELETE_POST:
      // Quitamos el post eliminado del estado local
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.payload),
      };

    default:
      return state;
  }
}
