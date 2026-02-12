/**
 * Valide qu'un champ n'est pas vide
 * @param {string} value - La valeur à valider
 * @returns {boolean}
 */
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Valide le format d'un email
 * @param {string} email - L'email à valider
 * @returns {boolean}
 */
export function isValidEmail(email) {
  if (!isNotEmpty(email)) return false;
  return email.includes('@') && email.includes('.');
}

/**
 * Valide qu'une date de naissance est valide (entre 1 et 120 ans)
 * @param {string} dateString - La date au format YYYY-MM-DD
 * @returns {boolean}
 */
export function isValidBirthdate(dateString) {
  if (!dateString) return false;
  
  const birthdate = new Date(dateString);
  const today = new Date();
  const age = today.getFullYear() - birthdate.getFullYear();
  
  return age >= 1 && age <= 120;
}

/**
 * Valide toutes les données du formulaire
 * @param {Object} formData - Les données du formulaire
 * @returns {Object} - Objet avec isValid et errors
 */
export function validateRegistrationForm(formData) {
  const errors = {};
  
  if (!isNotEmpty(formData.firstName)) {
    errors.firstName = 'Le prénom est obligatoire';
  }
  
  if (!isNotEmpty(formData.lastName)) {
    errors.lastName = 'Le nom est obligatoire';
  }
  
  if (!isValidEmail(formData.email)) {
    errors.email = 'Email invalide (doit contenir @ et .)';
  }
  
  if (!isValidBirthdate(formData.birthdate)) {
    errors.birthdate = 'Date de naissance invalide (âge entre 1 et 120 ans)';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}