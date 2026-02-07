import React, { useState } from 'react';
import { searchInvestors, InvestorView } from '../api';

interface BusinessDashboardPageProps {
  onLogout: () => void;
}

const BusinessDashboardPage: React.FC<BusinessDashboardPageProps> = ({ onLogout }) => {
  const [industry, setIndustry] = useState('');
  const [results, setResults] = useState<InvestorView[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await searchInvestors(industry || undefined);
      setResults(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to search investors');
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
              <span className="pill-dot" /> <span>Business Dashboard</span>
            </div>
            <h1 className="title">Discover aligned investors</h1>
            <p className="subtitle">
              Search for investors whose ticket ranges and risk appetite match your stage and
              funding needs.
            </p>
          </div>
          <div className="actions">
            <button className="secondary-link" type="button" onClick={onLogout}>
              Log out
            </button>
          </div>

          <div style={{ marginTop: '1.2rem' }}>
            <div className="form-section-title">Search investors</div>
            <div className="form-grid">
              <div className="field">
                <label className="label">Industry</label>
                <input
                  className="input"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Fintech"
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
            <span>Matched Investors</span>
          </div>
          <div className="results-list">
            {results.map((i) => (
              <div key={i.id} className="result-card">
                <h4 className="result-title">{i.name}</h4>
                <p className="result-meta">
                  Ticket: ${i.investmentRangeMin.toLocaleString()} - $
                  {i.investmentRangeMax.toLocaleString()}
                </p>
                <p className="result-note">{i.investmentThesis}</p>
                <div className="badge-row">
                  <span className="badge">Industries: {i.preferredIndustries}</span>
                  {i.preferredLocation && <span className="badge">Location: {i.preferredLocation}</span>}
                  <span className="badge">Risk: {i.riskAppetite}</span>
                </div>
              </div>
            ))}
            {!loading && results.length === 0 && (
              <p className="small">No matches yet. Adjust industries or try again later.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboardPage;

