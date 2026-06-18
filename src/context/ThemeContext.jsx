import { createContext, useContext, useState, useEffect } from 'react';

// Creamos el contexto que vamos a compartir entre componentes
const ThemeContext = createContext();

const THEME_STORAGE_KEY = 'parcial-react-theme';

/**
 * Provider que envuelve la aplicación y comparte el estado del tema
 * (claro/oscuro) junto con la función para alternarlo.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme === 'dark' ? 'dark' : 'light';
  });

  // Cada vez que cambia el tema, lo aplicamos al documento y lo guardamos
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook personalizado para consumir el ThemeContext de forma más simple
 * en cualquier componente.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
}
