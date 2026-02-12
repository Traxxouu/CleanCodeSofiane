import './SuccessMessage.css';

/**
 * Message de confirmation d'inscription
 * @param {Object} props
 * @param {string} props.firstName - Prénom de l'utilisateur
 * @param {function} props.onClose - Callback pour fermer le message
 */
function SuccessMessage({ firstName, onClose }) {
  return (
    <div className="success-overlay" onClick={onClose}>
      <div className="success-message" onClick={(e) => e.stopPropagation()}>
        <div className="success-icon">✓</div>
        <h2 className="success-title">Merci {firstName} !</h2>
        <p className="success-text">
          Vous serez notifié par email dès que le maillot sera disponible.
        </p>
        <button className="btn-close" onClick={onClose}>
          Fermer
        </button>
      </div>
    </div>
  );
}

export default SuccessMessage;