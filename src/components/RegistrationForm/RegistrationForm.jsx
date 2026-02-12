import { useState } from 'react';
import { validateRegistrationForm } from '../../utils/validation';
import './RegistrationForm.css';

/**
 * Formulaire d'inscription pour être notifié
 * @param {Object} props
 * @param {string} props.productName - Nom du produit
 * @param {function} props.onSuccess - Callback appelé après inscription réussie
 * @param {function} props.onCancel - Callback pour annuler
 */
function RegistrationForm({ productName, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    birthdate: ''
  });
  
  const [errors, setErrors] = useState({});

  /**
   * Met à jour les données du formulaire
   */
  function handleInputChange(fieldName, value) {
    setFormData({
      ...formData,
      [fieldName]: value
    });
    
    // Efface l'erreur du champ modifié
    if (errors[fieldName]) {
      setErrors({
        ...errors,
        [fieldName]: undefined
      });
    }
  }

  /**
   * Soumet le formulaire après validation
   */
  function handleSubmit(event) {
    event.preventDefault();
    
    const validation = validateRegistrationForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    onSuccess(formData.firstName);
  }

  return (
    <div className="form-overlay" onClick={onCancel}>
      <div className="form-container" onClick={(e) => e.stopPropagation()}>
        <h2 className="form-title">Être notifié pour</h2>
        <p className="form-product">{productName}</p>
        
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="firstName">Prénom *</label>
            <input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className={errors.firstName ? 'input-error' : ''}
            />
            {errors.firstName && (
              <span className="error-message">{errors.firstName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Nom *</label>
            <input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className={errors.lastName ? 'input-error' : ''}
            />
            {errors.lastName && (
              <span className="error-message">{errors.lastName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="birthdate">Date de naissance *</label>
            <input
              id="birthdate"
              type="date"
              value={formData.birthdate}
              onChange={(e) => handleInputChange('birthdate', e.target.value)}
              className={errors.birthdate ? 'input-error' : ''}
            />
            {errors.birthdate && (
              <span className="error-message">{errors.birthdate}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Annuler
            </button>
            <button type="submit" className="btn-submit">
              M'inscrire
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;