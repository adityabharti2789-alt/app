import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Next-Gen Electronics</h1>
        <p className="page-subtitle">Discover our premium selection of cutting-edge technology.</p>
      </div>
      
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
