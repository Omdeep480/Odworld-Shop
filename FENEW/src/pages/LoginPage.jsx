import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(formData);
      navigate(location.state?.from?.pathname || '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const set = (key) => (e) => setFormData((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-header">
          <span className="eyebrow">Welcome back</span>
          <h1>Sign in</h1>
          <p>Access your ODWORLD account</p>
        </div>
        <div className="auth-fields">
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" placeholder="you@example.com"
              value={formData.email} onChange={set('email')} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="••••••••"
              value={formData.password} onChange={set('password')} required />
          </div>
        </div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="primary-button">Sign in to account</button>
        <p className="auth-footer">
          Don&apos;t have an account? <Link to="/register">Create one free</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
