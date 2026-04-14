import { Link, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';

function Header() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        <div style={{ display:'flex', alignItems:'center', gap:'2rem' }}>
          <Link to="/" className="brand-mark">
            <div className="brand-icon">OD</div>
            <div className="brand-text">
              <span className="brand-name">ODWORLD</span>
              <span className="brand-sub">Curated tech &amp; lifestyle</span>
            </div>
          </Link>
          <nav className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/cart" className="cart-badge">
              Cart
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </NavLink>
            {isAdmin && <NavLink to="/admin">Admin</NavLink>}
          </nav>
        </div>
        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <span className="welcome-pill">{user.fullName}</span>
              <button type="button" className="ghost-button" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="ghost-button">Sign in</Link>
              <Link to="/register" className="primary-button">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
