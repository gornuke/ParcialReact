import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PostsPage from './pages/PostsPage';
import PostDetailPage from './pages/PostDetailPage';
import PostFormPage from './pages/PostFormPage';
import AboutPage from './pages/AboutPage';
import { PostsProvider } from './context/PostsContext';

/**
 * Componente raíz de la aplicación.
 * Define el Navbar (visible en todas las páginas) y las rutas
 * principales mediante React Router.
 */
function App() {
  return (
    <PostsProvider>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<PostsPage />} />
          <Route path="/posts/new" element={<PostFormPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/posts/:id/edit" element={<PostFormPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </PostsProvider>
  );
}

export default App;
