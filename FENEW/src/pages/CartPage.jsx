import { Link } from 'react-router-dom';
import useCart from '../hooks/useCart';

function CartPage() {
  const { cart, removeFromCart, addToCart } = useCart();

  if (!cart.items?.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Pick some products and they&apos;ll appear here.</p>
        <Link to="/products" className="primary-button">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      {/* Items */}
      <div className="cart-panel">
        <div className="section-heading">
          <span>Cart</span>
          <h2>Your selected items</h2>
          <p>Adjust quantities or remove items before checkout.</p>
        </div>

        <div className="cart-list">
          {cart.items.map((item) => (
            <div key={item.productId} className="cart-row">
              <img src={item.imageUrl} alt={item.productName} className="cart-img" />
              <div className="cart-info">
                <h3>{item.productName}</h3>
                <span className="cart-price">${Number(item.price).toFixed(2)}</span>
              </div>
              <div className="cart-qty">
                <input
                  type="number" min="1"
                  value={item.quantity}
                  onChange={(e) => addToCart(item.productId, Number(e.target.value))}
                />
              </div>
              <button
                type="button"
                className="ghost-button btn-danger"
                style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem' }}
                onClick={() => removeFromCart(item.productId)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Summary sidebar */}
      <aside className="cart-summary">
        <h3>Order summary</h3>
        <div className="summary-lines">
          {cart.items.map((item) => (
            <div key={item.productId} className="summary-line">
              <span>{item.productName} × {item.quantity}</span>
              <strong>${(Number(item.price) * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>
        <hr className="summary-divider" />
        <div className="summary-total-row">
          <span>Total</span>
          <span className="summary-total-amount">${Number(cart.totalAmount).toFixed(2)}</span>
        </div>
        <Link to="/checkout" className="primary-button">Proceed to checkout →</Link>
      </aside>
    </div>
  );
}

export default CartPage;
