import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';

function ProductCard({ product }) {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-card-img-wrap">
        <img src={product.imageUrl} alt={product.name} className="product-card-image" />
        {product.featured && <span className="product-card-badge">Featured</span>}
        {product.category && <span className="product-card-cat">{product.category}</span>}
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-footer">
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          <div className="product-card-actions">
            <Link to={`/products/${product.id}`} className="ghost-button">View</Link>
            {isAuthenticated && (
              <button type="button" className="primary-button" onClick={() => addToCart(product.id, 1)}>
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
