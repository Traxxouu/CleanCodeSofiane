import { describe, it, expect, jest } from '@jest/globals';
import { render, screen, fireEvent } from '@testing-library/react';
import SuccessMessage from './SuccessMessage';

describe('SuccessMessage', () => {
  it('affiche le prénom dans le message', () => {
    const mockOnClose = jest.fn();
    
    render(
      <SuccessMessage
        firstName="Antoine"
        onClose={mockOnClose}
      />
    );
    
    expect(screen.getByText(/Merci Antoine/i)).toBeInTheDocument();
  });

  it('appelle onClose quand on clique sur Fermer', () => {
    const mockOnClose = jest.fn();
    
    render(
      <SuccessMessage
        firstName="Antoine"
        onClose={mockOnClose}
      />
    );
    
    const closeButton = screen.getByText('Fermer');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('affiche le message de confirmation', () => {
    const mockOnClose = jest.fn();
    
    render(
      <SuccessMessage
        firstName="Antoine"
        onClose={mockOnClose}
      />
    );
    
    expect(screen.getByText(/notifié par email/i)).toBeInTheDocument();
  });
});