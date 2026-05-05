import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="product-card glass">
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-image-container">
          <img src={product.imageUrl} alt={product.name} className="product-image" />
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-desc">{product.description}</p>
        </div>
      </Link>
      <div className="product-footer-card">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <button className="btn btn-primary" onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          alert(`Added ${product.name} to cart!`);
        }}>
          <ShoppingCart size={18} />
          Buy
        </button>
      </div>
    </div>
  );
}
