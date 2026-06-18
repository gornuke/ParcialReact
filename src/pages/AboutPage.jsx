/**
 * Página adicional "Acerca de", elegida como tercera ruta obligatoria.
 * Brinda información sobre el proyecto, la consigna y la tecnología
 * utilizada.
 */
function AboutPage() {
  return (
    <div>
      <h1 className="page-title">Acerca de este proyecto</h1>
      <div className="about-content">
        <p>
          <strong>ParcialReact</strong> es una Single Page Application (SPA)
          desarrollada con React y Vite para la materia Programación Web II.
        </p>
        <p>
          La aplicación consume la API pública{' '}
          <a
            href="https://jsonplaceholder.typicode.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            JSONPlaceholder
          </a>{' '}
          y permite realizar operaciones CRUD completas sobre el recurso{' '}
          <code>/posts</code>: listar, ver el detalle, crear, editar y
          eliminar publicaciones.
        </p>
        <p>Tecnologías y herramientas utilizadas:</p>
        <ul>
          <li>React + Vite</li>
          <li>React Router (navegación entre páginas)</li>
          <li>Fetch API (capa de servicios)</li>
          <li>useReducer (estado global de posts)</li>
          <li>useContext (tema claro/oscuro y estado compartido)</li>
          <li>useRef (foco automático y scroll al cambiar de ruta)</li>
        </ul>
        <p>Desarrollado por: Fabricio Rios y Tiago Zagaglia.</p>
      </div>
    </div>
  );
}

export default AboutPage;
