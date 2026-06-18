import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';

/**
 * Punto de entrada de la aplicación.
 *
 * Se utiliza HashRouter (en lugar de BrowserRouter) porque el proyecto
 * se despliega en GitHub Pages, que sirve archivos estáticos y no
 * soporta rutas del lado del cliente con BrowserRouter al recargar.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </StrictMode>
);
