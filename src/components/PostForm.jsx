import { useRef, useEffect, useState } from 'react';

/**
 * Formulario reutilizable para crear y editar posts.
 *
 * Implementa useRef para enfocar automáticamente el primer campo
 * (título) cuando el formulario se monta, mejorando la experiencia
 * de usuario al crear o editar un post.
 *
 * El componente solo maneja el estado del formulario y la validación
 * básica; la lógica de guardado (llamadas a la API) la maneja la página
 * que lo utiliza (PostFormPage).
 */
function PostForm({ initialData, onSubmit, submitLabel }) {
  const titleInputRef = useRef(null);

  const [title, setTitle] = useState(initialData?.title || '');
  const [body, setBody] = useState(initialData?.body || '');
  const [errors, setErrors] = useState({});

  // useRef aplicado: foco automático en el primer input al montar el formulario
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'El título es obligatorio.';
    }

    if (!body.trim()) {
      newErrors.body = 'El contenido es obligatorio.';
    } else if (body.trim().length < 10) {
      newErrors.body = 'El contenido debe tener al menos 10 caracteres.';
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit({ title: title.trim(), body: body.trim() });
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Título</label>
        <input
          id="title"
          type="text"
          ref={titleInputRef}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Escribí el título del post"
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="body">Contenido</label>
        <textarea
          id="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Escribí el contenido del post"
        />
        {errors.body && <span className="field-error">{errors.body}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default PostForm;
