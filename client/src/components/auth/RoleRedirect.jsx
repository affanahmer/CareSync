import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RoleRedirect = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  // If user must change password, intercept them here
  if (user.mustChangePassword) {
    return <Navigate to="/change-password" replace />;
  }

  // Standard role routing map based on project guidelines
  switch (user.role) {
    case 'superadmin':
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    case 'doctor':
      return <Navigate to="/doctor/dashboard" replace />;
    case 'patient':
      return <Navigate to="/patient/dashboard" replace />;
    case 'receptionist':
      return <Navigate to="/receptionist/dashboard" replace />;
    case 'pharmacist':
      return <Navigate to="/pharmacist/dashboard" replace />;
    case 'labTech':
    case 'lab_technician':
      return <Navigate to="/labTech/dashboard" replace />;
    case 'nurse':
      return <Navigate to="/nurse/dashboard" replace />;
    case 'billingStaff':
      return <Navigate to="/billingStaff/dashboard" replace />;
    case 'hrStaff':
      return <Navigate to="/hrStaff/dashboard" replace />;
    case 'radiologyStaff':
      return <Navigate to="/radiologyStaff/dashboard" replace />;
    default:
      return <Navigate to={`/${user.role}/dashboard`} replace />;
  }
};

export default RoleRedirect;
