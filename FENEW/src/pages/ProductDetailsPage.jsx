import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/productApi';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';

function ProductDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => { getProductById(id).then(setProduct); }, [id]);

  if (!product) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⟳</div>
        <h2>Loading product</h2>
        <p>Fetching details from the server…</p>
      </div>
    );
  }

  return (
    <div className="details-grid">
      <div className="details-img-wrap">
        <img src={product.imageUrl} alt={product.name} className="details-image" />
      </div>

      <div className="details-copy">
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="desc">{product.description}</p>

        <div className="details-price-row">
          <strong className="details-price">${Number(product.price).toFixed(2)}</strong>
          <span className="details-price-label">USD</span>
        </div>

        {(product.tags || []).length > 0 && (
          <div className="chip-row">
            {product.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
          </div>
        )}

        <p className="stock-info">
          {product.stock} units in stock
        </p>

        {isAuthenticated ? (
          <div className="inline-actions">
            <input
              className="qty-input"
              type="number" min="1" max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
            <button type="button" className="primary-button"
              style={{ flex: 1 }}
              onClick={() => addToCart(product.id, quantity)}>
              Add to cart
            </button>
          </div>
        ) : (
          <p className="helper-text">Sign in to add this product to your cart.</p>
        )}
      </div>
    </div>
  );
}

export default ProductDetailsPage;
