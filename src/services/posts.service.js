const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Capa de servicios: aquí, y solo aquí, se realizan las llamadas a la API
 * con fetch. Los componentes y hooks nunca llaman a fetch directamente.
 */

// GET /posts -> lista todos los posts
export async function getPosts() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('No se pudieron obtener los posts.');
  }

  return response.json();
}

// GET /posts/:id -> obtiene el detalle de un post
export async function getPostById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error(`No se pudo obtener el post con id ${id}.`);
  }

  return response.json();
}

// POST /posts -> crea un nuevo post
export async function createPost(postData) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });

  if (!response.ok) {
    throw new Error('No se pudo crear el post.');
  }

  return response.json();
}

// PUT /posts/:id -> edita un post existente
export async function updatePost(id, postData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });

  if (!response.ok) {
    throw new Error(`No se pudo actualizar el post con id ${id}.`);
  }

  return response.json();
}

// DELETE /posts/:id -> elimina un post
export async function deletePost(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`No se pudo eliminar el post con id ${id}.`);
  }

  return response.json();
}
