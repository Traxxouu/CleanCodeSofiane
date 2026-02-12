import { describe, it, expect, jest } from '@jest/globals';
import { render, screen, fireEvent } from '@testing-library/react';
import RegistrationForm from './RegistrationForm';

describe('RegistrationForm', () => {
  it('affiche le nom du produit', () => {
    const mockOnSuccess = jest.fn();
    const mockOnCancel = jest.fn();
    
    render(
      <RegistrationForm
        productName="Maillot OM 2024-2025"
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );
    
    expect(screen.getByText('Maillot OM 2024-2025')).toBeInTheDocument();
  });

  it('affiche tous les champs du formulaire', () => {
    const mockOnSuccess = jest.fn();
    const mockOnCancel = jest.fn();
    
    render(
      <RegistrationForm
        productName="Maillot OM 2024-2025"
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );
    
    expect(screen.getByLabelText('Prénom *')).toBeInTheDocument();
    expect(screen.getByLabelText('Nom *')).toBeInTheDocument();
    expect(screen.getByLabelText('Email *')).toBeInTheDocument();
    expect(screen.getByLabelText('Date de naissance *')).toBeInTheDocument();
  });

  it('affiche des erreurs si le formulaire est vide', () => {
    const mockOnSuccess = jest.fn();
    const mockOnCancel = jest.fn();
    
    render(
      <RegistrationForm
        productName="Maillot OM 2024-2025"
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );
    
    const submitButton = screen.getByText("M'inscrire");
    fireEvent.click(submitButton);
    
    expect(screen.getByText(/prénom est obligatoire/i)).toBeInTheDocument();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('appelle onSuccess avec le prénom quand le formulaire est valide', () => {
    const mockOnSuccess = jest.fn();
    const mockOnCancel = jest.fn();
    
    render(
      <RegistrationForm
        productName="Maillot OM 2024-2025"
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );
    
    fireEvent.change(screen.getByLabelText('Prénom *'), {
      target: { value: 'Antoine' }
    });
    fireEvent.change(screen.getByLabelText('Nom *'), {
      target: { value: 'Dupont' }
    });
    fireEvent.change(screen.getByLabelText('Email *'), {
      target: { value: 'antoine@om.fr' }
    });
    fireEvent.change(screen.getByLabelText('Date de naissance *'), {
      target: { value: '2000-01-01' }
    });
    
    const submitButton = screen.getByText("M'inscrire");
    fireEvent.click(submitButton);
    
    expect(mockOnSuccess).toHaveBeenCalledWith('Antoine');
  });

  it('appelle onCancel quand on clique sur Annuler', () => {
    const mockOnSuccess = jest.fn();
    const mockOnCancel = jest.fn();
    
    render(
      <RegistrationForm
        productName="Maillot OM 2024-2025"
        onSuccess={mockOnSuccess}
        onCancel={mockOnCancel}
      />
    );
    
    const cancelButton = screen.getByText('Annuler');
    fireEvent.click(cancelButton);
    
    expect(mockOnCancel).toHaveBeenCalled();
  });
});