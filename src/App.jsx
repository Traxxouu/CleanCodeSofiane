import { useState } from 'react';
import ProductCard from './components/ProductCard/ProductCard';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import SuccessMessage from './components/SuccessMessage/SuccessMessage';
import './App.css';

// Import des images (assure-toi de les placer dans src/assets/)
import logoOM from './assets/logoOM.png';
import maillotStock from './assets/Maillot-OM-2024-2025.png';
import maillotHorsStock from './assets/Maillot-OM-Domicile-2025-2026.png';

/**
 * Données des produits
 */
const PRODUCTS = [
  {
    id: 1,
    name: 'Maillot OM Domicile 2024-2025',
    image: maillotStock,
    inStock: true
  },
  {
    id: 2,
    name: 'Maillot OM Domicile 2025-2026',
    image: maillotHorsStock,
    inStock: false
  }
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [registeredFirstName, setRegisteredFirstName] = useState('');

  /**
   * Ouvre le formulaire pour un produit
   */
  function handleNotifyClick(product) {
    setSelectedProduct(product);
  }

  /**
   * Ferme le formulaire
   */
  function handleCancelRegistration() {
    setSelectedProduct(null);
  }

  /**
   * Gère la validation du formulaire
   */
  function handleRegistrationSuccess(firstName) {
    setRegisteredFirstName(firstName);
    setSelectedProduct(null);
    setShowSuccessMessage(true);
  }

  /**
   * Ferme le message de succès
   */
  function handleCloseSuccessMessage() {
    setShowSuccessMessage(false);
    setRegisteredFirstName('');
  }

  return (
    <div className="app">
      <header className="header">
        <img src={logoOM} alt="Logo OM" className="logo" />
        <h1 className="site-title">OMStock</h1>
        <p className="site-subtitle">Boutique Officielle des Maillots OM</p>
      </header>

      <main className="main-content">
        <div className="products-grid">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              image={product.image}
              inStock={product.inStock}
              onNotifyClick={() => handleNotifyClick(product)}
            />
          ))}
        </div>
      </main>

      {selectedProduct && (
        <RegistrationForm
          productName={selectedProduct.name}
          onSuccess={handleRegistrationSuccess}
          onCancel={handleCancelRegistration}
        />
      )}

      {showSuccessMessage && (
        <SuccessMessage
          firstName={registeredFirstName}
          onClose={handleCloseSuccessMessage}
        />
      )}
    </div>
  );
}

export default App;