import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

/**
 * Barra de navegación principal. Muestra enlaces a todas las
 * secciones de la aplicación y un botón para alternar el tema
 * claro/oscuro, consumiendo el ThemeContext.
 */
function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        ParcialReact
      </Link>

      <div className="navbar-links">
        <Link to="/">Inicio</Link>
        <Link to="/posts/new">Crear post</Link>
        <Link to="/about">Acerca de</Link>
        <button onClick={toggleTheme} className="theme-toggle-btn">
          {theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
