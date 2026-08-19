import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Placeholder Dashboards
const DashboardPlaceholder = ({ role }) => (
  <div className="flex h-screen items-center justify-center bg-gray-50">
    <h1 className="text-3xl font-bold text-gray-800">{role.charAt(0).toUpperCase() + role.slice(1)} Dashboard</h1>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Protected Dashboard Routes (Roles) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<DashboardPlaceholder role="admin" />} />
            <Route path="/doctor/dashboard" element={<DashboardPlaceholder role="doctor" />} />
            <Route path="/patient/dashboard" element={<DashboardPlaceholder role="patient" />} />
            <Route path="/receptionist/dashboard" element={<DashboardPlaceholder role="receptionist" />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
