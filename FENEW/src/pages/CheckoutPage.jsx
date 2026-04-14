import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../api/orderApi';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';

const initialState = {
  customerName: '', customerEmail: '',
  shippingAddress: '', city: '', postalCode: '', country: ''
};

function CheckoutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, refreshCart } = useCart();
  const [formData, setFormData] = useState({
    ...initialState,
    customerName: user?.fullName || '',
    customerEmail: user?.email || ''
  });
  const [message, setMessage] = useState('');

  const handle = (e) => setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createOrder(formData);
    await refreshCart();
    setMessage('Order placed successfully.');
    setTimeout(() => navigate('/products'), 1200);
  };

  return (
    <div className="checkout-grid">
      {/* Form */}
      <div className="checkout-form-panel">
        <div className="section-heading">
          <span>Checkout</span>
          <h2>Complete your order</h2>
          <p>Enter your shipping information to confirm the purchase.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Full name</label>
              <input name="customerName" placeholder="Your full name"
                value={formData.customerName} onChange={handle} required />
            </div>
            <div className="field">
              <label>Email address</label>
              <input name="customerEmail" type="email" placeholder="you@example.com"
                value={formData.customerEmail} onChange={handle} required />
            </div>
            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label>Street address</label>
              <input name="shippingAddress" placeholder="123 Main St"
                value={formData.shippingAddress} onChange={handle} required />
            </div>
            <div className="field">
              <label>City</label>
              <input name="city" placeholder="City"
                value={formData.city} onChange={handle} required />
            </div>
            <div className="field">
              <label>Postal code</label>
              <input name="postalCode" placeholder="ZIP / Postal code"
                value={formData.postalCode} onChange={handle} required />
            </div>
            <div className="field">
              <label>Country</label>
              <input name="country" placeholder="Country"
                value={formData.country} onChange={handle} required />
            </div>
          </div>

          {message && <p className="success-text" style={{ marginTop: '1rem' }}>✓ {message}</p>}

          <div className="form-submit-row">
            <button type="submit" className="primary-button">Place order →</button>
          </div>
        </form>
      </div>

      {/* Summary */}
      <aside className="checkout-sidebar">
        <h3>Order summary</h3>
        {(cart.items || []).map((item) => (
          <div key={item.productId} className="summary-row">
            <span>{item.productName} × {item.quantity}</span>
            <strong>${(Number(item.price) * item.quantity).toFixed(2)}</strong>
          </div>
        ))}
        <div className="summary-total">
          <span>Total</span>
          <strong>${Number(cart.totalAmount).toFixed(2)}</strong>
        </div>
      </aside>
    </div>
  );
}

export default CheckoutPage;
