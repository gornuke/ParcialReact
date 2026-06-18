/**
 * Modal de confirmación para eliminar un post.
 * Componente puramente visual: recibe props y dispara callbacks.
 */
function ConfirmDeleteModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>¿Eliminar este post?</h3>
        <p>Esta acción no se puede deshacer.</p>
        <div className="modal-actions">
          <button onClick={onCancel} className="btn btn-secondary">
            Cancelar
          </button>
          <button onClick={onConfirm} className="btn btn-danger">
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
