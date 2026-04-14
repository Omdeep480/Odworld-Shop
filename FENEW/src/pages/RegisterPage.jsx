import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const set = (key) => (e) => setFormData((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-header">
          <span className="eyebrow">New account</span>
          <h1>Join ODWORLD</h1>
          <p>Create your account in seconds</p>
        </div>
        <div className="auth-fields">
          <div className="field">
            <label htmlFor="fullName">Full name</label>
            <input id="fullName" type="text" placeholder="Your name"
              value={formData.fullName} onChange={set('fullName')} required />
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" placeholder="you@example.com"
              value={formData.email} onChange={set('email')} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Create a password"
              value={formData.password} onChange={set('password')} required />
          </div>
        </div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="primary-button">Create account</button>
        <p className="auth-footer">
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
