# ParcialReact

Aplicación web SPA (Single Page Application) desarrollada con **React** y **Vite** para la materia **Programación Web II**. Consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com) y permite realizar operaciones **CRUD completas** (Crear, Leer, Editar y Eliminar) sobre el recurso `/posts`.

## Integrantes

- Fabricio Rios
- Tiago Zagaglia

## Tecnologías utilizadas

- React 19 + Vite
- React Router (HashRouter)
- Fetch API (sin librerías externas de HTTP)
- useReducer (manejo del estado global de posts)
- useContext (tema claro/oscuro y estado compartido entre páginas)
- useRef (foco automático en formularios y scroll al cambiar de ruta)

## Estructura del proyecto

```
src/
├── main.jsx              # Punto de entrada, HashRouter + Providers
├── App.jsx               # Rutas principales
├── index.css             # Estilos globales (incluye tema claro/oscuro)
├── pages/
│   ├── PostsPage.jsx        # Listado de posts (ruta "/")
│   ├── PostDetailPage.jsx   # Detalle de un post (ruta "/posts/:id")
│   ├── PostFormPage.jsx     # Crear/editar post ("/posts/new" y "/posts/:id/edit")
│   └── AboutPage.jsx        # Página adicional "Acerca de" ("/about")
├── components/
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   ├── PostForm.jsx
│   └── ConfirmDeleteModal.jsx
├── hooks/
│   ├── usePosts.js          # useReducer: estado global de posts
│   ├── postsReducer.js       # Reducer con acciones (FETCH, ADD, UPDATE, DELETE)
│   └── usePostDetail.js      # Hook reutilizable para obtener un post por id
├── services/
│   └── posts.service.js      # Todas las llamadas fetch a la API
└── context/
    ├── ThemeContext.jsx       # Tema claro/oscuro (useContext)
    └── PostsContext.jsx       # Comparte el estado de posts entre páginas
```

## Instalación y ejecución local

1. Cloná o descomprimí el proyecto.
2. Instalá las dependencias:

```bash
npm install
```

3. Ejecutá el servidor de desarrollo:

```bash
npm run dev
```

4. Abrí el navegador en la dirección que indica la terminal (por defecto `http://localhost:5173`).

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/` con los archivos listos para desplegar.

## Despliegue en GitHub Pages

```bash
npm run deploy
```

Este comando ejecuta `npm run build` y luego publica la carpeta `dist/` en la rama `gh-pages` del repositorio, usando la librería `gh-pages`.

La aplicación queda disponible en:

```
https://TU-USUARIO.github.io/ParcialReact/
```

> Se utiliza `HashRouter` (en lugar de `BrowserRouter`) porque GitHub Pages sirve archivos estáticos y no soporta rutas del lado del cliente al recargar la página.

## Funcionalidades implementadas

- **CRUD completo sobre `/posts`** usando `fetch` (GET, GET por id, POST, PUT, DELETE), todo en `services/posts.service.js`.
- **React Router** con 4 rutas: listado (`/`), detalle (`/posts/:id`), formulario de creación/edición (`/posts/new` y `/posts/:id/edit`) y página adicional "Acerca de" (`/about`).
- **useReducer**: maneja el estado de los posts (carga, error, agregar, editar, eliminar) sin volver a pedir el listado completo tras cada mutación.
- **useContext**:
  - `ThemeContext` para alternar entre modo claro/oscuro, persistido en `localStorage`.
  - `PostsContext` para compartir el estado de posts entre el listado, el detalle y el formulario.
- **useRef**:
  - Foco automático en el campo "Título" al abrir el formulario de creación/edición.
  - Scroll automático al inicio de la página al entrar al detalle de un post.
- **Estados de carga y error** con spinner y mensajes amigables.
- **Diseño responsive** (mobile y desktop).
