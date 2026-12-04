import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, Eye, EyeOff, Mail, LockKeyhole, Gauge } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

import './auth.css';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const change = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setMessage('');
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.email.trim()) next.email = 'Please enter your email.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Please enter your password.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    setMessage('');
    try {
      await signIn(form.email.trim(), form.password);
      navigate(location.state?.from || '/overview', { replace: true });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <aside className="auth-brand">
          <Link className="auth-logo" to="/login">
            <span>
              <Gauge size={20} />
            </span>
            CloudPulse
          </Link>
          <div>
            <span className="auth-eyebrow">Infrastructure operations</span>
            <h1>Stay ahead of every system event.</h1>
            <p>
              Monitor infrastructure, respond to alerts, and keep your cloud
              environment healthy.
            </p>
          </div>
          <div className="auth-feature">
            <Activity size={18} />
            <span>
              <strong>Operational visibility</strong>
              <small>Demo dashboard with protected access</small>
            </span>
          </div>
        </aside>
        <div className="auth-form-panel">
          <div className="auth-mobile-logo">
            <Gauge size={18} /> CloudPulse
          </div>
          <div className="auth-form-header">
            <h2>Welcome back</h2>
            <p>Sign in to your CloudPulse workspace.</p>
          </div>
          {message && (
            <div className="auth-message error" role="alert">
              {message}
            </div>
          )}
          <form onSubmit={submit} noValidate>
            <label className="auth-field">
              Email address
              <span className="auth-input">
                <Mail size={17} />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={change}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </span>
              {errors.email && <small>{errors.email}</small>}
            </label>
            <label className="auth-field">
              Password
              <span className="auth-input">
                <LockKeyhole size={17} />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={change}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
              {errors.password && <small>{errors.password}</small>}
            </label>
            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="auth-switch">
            New to CloudPulse?{' '}
            <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}