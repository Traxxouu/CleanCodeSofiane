import { describe, it, expect } from '@jest/globals';
import {
  isNotEmpty,
  isValidEmail,
  isValidBirthdate,
  validateRegistrationForm
} from './validation';

describe('isNotEmpty', () => {
  it('retourne true pour une chaîne non vide', () => {
    expect(isNotEmpty('Antoine')).toBe(true);
  });
  
  it('retourne false pour une chaîne vide', () => {
    expect(isNotEmpty('')).toBe(false);
  });
  
  it('retourne false pour des espaces', () => {
    expect(isNotEmpty('   ')).toBe(false);
  });
});

describe('isValidEmail', () => {
  it('retourne true pour un email valide', () => {
    expect(isValidEmail('antoine@om.fr')).toBe(true);
  });
  
  it('retourne false pour un email sans @', () => {
    expect(isValidEmail('antoinenom.fr')).toBe(false);
  });
  
  it('retourne false pour un email sans point', () => {
    expect(isValidEmail('antoine@omfr')).toBe(false);
  });
});

describe('isValidBirthdate', () => {
  it('retourne true pour une date valide (25 ans)', () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 25);
    expect(isValidBirthdate(date.toISOString().split('T')[0])).toBe(true);
  });
  
  it('retourne false pour une date future', () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    expect(isValidBirthdate(date.toISOString().split('T')[0])).toBe(false);
  });
});

describe('validateRegistrationForm', () => {
  it('valide un formulaire correct', () => {
    const formData = {
      firstName: 'Antoine',
      lastName: 'Dupont',
      email: 'antoine@om.fr',
      birthdate: '2000-01-01'
    };
    
    const result = validateRegistrationForm(formData);
    expect(result.isValid).toBe(true);
    expect(Object.keys(result.errors)).toHaveLength(0);
  });
  
  it('détecte un prénom manquant', () => {
    const formData = {
      firstName: '',
      lastName: 'Dupont',
      email: 'antoine@om.fr',
      birthdate: '2000-01-01'
    };
    
    const result = validateRegistrationForm(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.firstName).toBeDefined();
  });
});