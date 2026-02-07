import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Role } from './api';
import LoginPage from './pages/LoginPage';
import RegisterInvestorPage from './pages/RegisterInvestorPage';
import RegisterBusinessPage from './pages/RegisterBusinessPage';
import InvestorDashboardPage from './pages/InvestorDashboardPage';
import BusinessDashboardPage from './pages/BusinessDashboardPage';

const App: React.FC = () => {
  const [role, setRole] = useState<Role | null>(() => {
    const stored = localStorage.getItem('role');
    return stored === 'INVESTOR' || stored === 'BUSINESS' ? stored : null;
  });

  const handleAuthSuccess = (token: string, newRole: Role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('role', newRole);
    setRole(newRole);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setRole(null);
  };

  const RequireRole: React.FC<{ required: Role; children: React.ReactElement }> = ({
    required,
    children,
  }) => {
    if (!role) {
      return <Navigate to="/login" replace />;
    }
    if (role !== required) {
      return <Navigate to={role === 'INVESTOR' ? '/investor' : '/business'} replace />;
    }
    return children;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage onAuthSuccess={handleAuthSuccess} />} />
        <Route
          path="/register/investor"
          element={<RegisterInvestorPage onAuthSuccess={handleAuthSuccess} />}
        />
        <Route
          path="/register/business"
          element={<RegisterBusinessPage onAuthSuccess={handleAuthSuccess} />}
        />
        <Route
          path="/investor"
          element={
            <RequireRole required="INVESTOR">
              <InvestorDashboardPage onLogout={handleLogout} />
            </RequireRole>
          }
        />
        <Route
          path="/business"
          element={
            <RequireRole required="BUSINESS">
              <BusinessDashboardPage onLogout={handleLogout} />
            </RequireRole>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

