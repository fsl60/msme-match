import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerInvestor, Role } from '../api';

interface RegisterInvestorPageProps {
  onAuthSuccess: (token: string, role: Role) => void;
}

const RegisterInvestorPage: React.FC<RegisterInvestorPageProps> = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    investmentRangeMin: '',
    investmentRangeMax: '',
    preferredIndustries: '',
    preferredLocation: '',
    riskAppetite: 'MEDIUM',
    investmentThesis: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await registerInvestor({
        email,
        password,
        ...form,
        investmentRangeMin: Number(form.investmentRangeMin),
        investmentRangeMax: Number(form.investmentRangeMax),
      });
      onAuthSuccess(res.token, res.role);
      navigate('/investor', { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Could not create investor account');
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
              <span className="pill-dot" /> <span>Investor Onboarding</span>
            </div>
            <h1 className="title">Create your investor profile</h1>
            <p className="subtitle">
              Define your ticket size, industries, and thesis so MSMEs can find the right fit.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-section-title">Access</div>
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

            <div className="form-section-title" style={{ marginTop: '1.1rem' }}>
              Investor Profile
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="label">Name</label>
                <input
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label className="label">Preferred Industries (comma separated)</label>
                <input
                  className="input"
                  value={form.preferredIndustries}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, preferredIndustries: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Investment Min (USD)</label>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={form.investmentRangeMin}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, investmentRangeMin: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Investment Max (USD)</label>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={form.investmentRangeMax}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, investmentRangeMax: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Preferred Location (optional)</label>
                <input
                  className="input"
                  value={form.preferredLocation}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, preferredLocation: e.target.value }))
                  }
                />
              </div>
              <div className="field">
                <label className="label">Risk Appetite</label>
                <select
                  className="select"
                  value={form.riskAppetite}
                  onChange={(e) => setForm((f) => ({ ...f, riskAppetite: e.target.value }))}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
            </div>
            <div className="field" style={{ marginTop: '0.9rem' }}>
              <label className="label">Investment Thesis</label>
              <textarea
                className="textarea"
                value={form.investmentThesis}
                onChange={(e) =>
                  setForm((f) => ({ ...f, investmentThesis: e.target.value }))
                }
                required
              />
              <p className="small">This text is designed to power future AI/RAG matching.</p>
            </div>

            {error && <div className="error">{error}</div>}
            <div className="actions">
              <button className="primary-btn" type="submit" disabled={loading}>
                {loading ? 'Creating account…' : 'Create investor account'}
              </button>
              <button type="button" className="secondary-link" onClick={() => navigate('/login')}>
                Already have an account? Log in
              </button>
            </div>
          </form>
        </div>

        <div className="right-panel">
          <div className="stat-pill">
            <span>Designed for clarity first</span>
          </div>
          <p className="small">
            Focus on simple rules today: ticket size, industry, and geography. Your thesis is
            stored separately so we can plug in embeddings later without changing this UI.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterInvestorPage;

