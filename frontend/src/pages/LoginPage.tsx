import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, Role } from '../api';

interface LoginPageProps {
  onAuthSuccess: (token: string, role: Role) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await login(email, password);
      onAuthSuccess(res.token, res.role);
      navigate(res.role === 'INVESTOR' ? '/investor' : '/business', { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="card">
        <div>
          <div className="card-header">
            <div className="pill">
              <span className="pill-dot" /> <span>MSME • Investor Matching</span>
            </div>
            <h1 className="title">Welcome back</h1>
            <p className="subtitle">
              Sign in to reach your investor or MSME dashboard and run rule-based matches.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-section-title">Login</div>
            <div className="form-grid">
              <div className="field">
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label className="label">Password</label>
                <input
                  className="input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            {error && <div className="error">{error}</div>}
            <div className="actions">
              <button className="primary-btn" type="submit" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
              <span className="small">
                or{' '}
                <Link to="/register/investor" className="secondary-link">
                  create an investor account
                </Link>{' '}
                /{' '}
                <Link to="/register/business" className="secondary-link">
                  business account
                </Link>
              </span>
            </div>
          </form>
        </div>

        <div className="right-panel">
          <div className="stat-pill">
            <span>Matches are rule-based today</span>
          </div>
          <p className="small">
            Investors see MSMEs filtered by ticket size, industry, and location. MSMEs see
            investors whose ranges and risk appetite fit their stage. Rich text fields are
            already wired for future AI/RAG.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

