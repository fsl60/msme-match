import React, { useState } from 'react';
import { searchBusinesses, BusinessView } from '../api';

interface InvestorDashboardPageProps {
  onLogout: () => void;
}

const InvestorDashboardPage: React.FC<InvestorDashboardPageProps> = ({ onLogout }) => {
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
  const [results, setResults] = useState<BusinessView[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await searchBusinesses(industry || undefined, location || undefined);
      setResults(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to search businesses');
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
              <span className="pill-dot" /> <span>Investor Dashboard</span>
            </div>
            <h1 className="title">Find MSMEs that match your thesis</h1>
            <p className="subtitle">
              Filter by industry, ticket size (handled server-side), and optional location. Rules
              stay simple so you can trust early matches.
            </p>
          </div>
          <div className="actions">
            <button className="secondary-link" type="button" onClick={onLogout}>
              Log out
            </button>
          </div>

          <div style={{ marginTop: '1.2rem' }}>
            <div className="form-section-title">Search businesses</div>
            <div className="form-grid">
              <div className="field">
                <label className="label">Industry</label>
                <input
                  className="input"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Fintech"
                  required
                />
              </div>
              <div className="field">
                <label className="label">Location (optional)</label>
                <input
                  className="input"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Nairobi"
                />
              </div>
            </div>
            {error && <div className="error">{error}</div>}
            <div className="actions">
              <button
                type="button"
                className="primary-btn"
                disabled={loading}
                onClick={handleSearch}
              >
                {loading ? 'Searching…' : 'Run search'}
              </button>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="stat-pill">
            <span>Matched MSMEs</span>
          </div>
          <div className="results-list">
            {results.map((b) => (
              <div key={b.id} className="result-card">
                <h4 className="result-title">{b.businessName}</h4>
                <p className="result-meta">
                  {b.industry} • {b.location} • Needs ${b.fundingRequired.toLocaleString()}
                </p>
                <p className="result-note">{b.businessDescription}</p>
                <div className="badge-row">
                  <span className="badge">Stage: {b.stage}</span>
                  {b.revenueRange && <span className="badge">Revenue: {b.revenueRange}</span>}
                </div>
              </div>
            ))}
            {!loading && results.length === 0 && (
              <p className="small">No matches yet. Try a broader query or different industry.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorDashboardPage;

