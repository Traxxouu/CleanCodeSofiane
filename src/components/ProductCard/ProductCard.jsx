import './ProductCard.css';

/**
 * Carte produit affichant un maillot
 * @param {Object} props
 * @param {string} props.name - Nom du produit
 * @param {string} props.image - URL de l'image
 * @param {boolean} props.inStock - Disponibilité du produit
 * @param {function} props.onNotifyClick - Callback quand on clique sur "Me notifier"
 */
function ProductCard({ name, image, inStock, onNotifyClick }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />
        {!inStock && <div className="out-of-stock-badge">Rupture de stock BEBEWW</div>}
      </div>
      
      <h2 className="product-name">{name}</h2>
      
      {inStock ? (
        <button className="btn-primary" disabled>
          En stock
        </button>
      ) : (
        <button className="btn-secondary" onClick={onNotifyClick}>
          Me notifier quand disponible
        </button>
      )}
    </div>
  );
}

export default ProductCard;