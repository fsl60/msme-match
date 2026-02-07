import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerBusiness, Role } from '../api';

interface RegisterBusinessPageProps {
  onAuthSuccess: (token: string, role: Role) => void;
}

const RegisterBusinessPage: React.FC<RegisterBusinessPageProps> = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    businessName: '',
    industry: '',
    location: '',
    fundingRequired: '',
    revenueRange: '',
    stage: 'EARLY',
    businessDescription: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await registerBusiness({
        email,
        password,
        ...form,
        fundingRequired: Number(form.fundingRequired),
      });
      onAuthSuccess(res.token, res.role);
      navigate('/business', { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Could not create business account');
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
              <span className="pill-dot" /> <span>Business Onboarding</span>
            </div>
            <h1 className="title">Tell investors about your MSME</h1>
            <p className="subtitle">
              Capture the stage, funding needs, and a clear description so matching stays simple.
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
              Business Profile
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="label">Business Name</label>
                <input
                  className="input"
                  value={form.businessName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, businessName: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Industry</label>
                <input
                  className="input"
                  value={form.industry}
                  onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label className="label">Location</label>
                <input
                  className="input"
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label className="label">Funding Required (USD)</label>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={form.fundingRequired}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fundingRequired: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label className="label">Revenue Range (optional)</label>
                <input
                  className="input"
                  value={form.revenueRange}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, revenueRange: e.target.value }))
                  }
                />
              </div>
              <div className="field">
                <label className="label">Stage</label>
                <select
                  className="select"
                  value={form.stage}
                  onChange={(e) => setForm((f) => ({ ...f, stage: e.target.value }))}
                >
                  <option value="IDEA">Idea</option>
                  <option value="EARLY">Early</option>
                  <option value="GROWTH">Growth</option>
                </select>
              </div>
            </div>
            <div className="field" style={{ marginTop: '0.9rem' }}>
              <label className="label">Business Description</label>
              <textarea
                className="textarea"
                value={form.businessDescription}
                onChange={(e) =>
                  setForm((f) => ({ ...f, businessDescription: e.target.value }))
                }
                required
              />
              <p className="small">Focus on problem, solution, traction, and how capital is used.</p>
            </div>

            {error && <div className="error">{error}</div>}
            <div className="actions">
              <button className="primary-btn" type="submit" disabled={loading}>
                {loading ? 'Creating account…' : 'Create business account'}
              </button>
              <button type="button" className="secondary-link" onClick={() => navigate('/login')}>
                Already have an account? Log in
              </button>
            </div>
          </form>
        </div>

        <div className="right-panel">
          <div className="stat-pill">
            <span>Stage-aware matching</span>
          </div>
          <p className="small">
            Your funding requirement, industry, and stage drive rule-based matching with the
            right investors today. The long-form description is preserved for future AI search.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterBusinessPage;

