import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

import RoleRedirect from './components/auth/RoleRedirect';

// Auth Pages
import LandingPage from './pages/auth/LandingPage';
import StaffLoginPage from './pages/auth/StaffLoginPage';
import PatientAuthPage from './pages/auth/PatientAuthPage';
import ChangePasswordPage from './pages/auth/ChangePasswordPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Dashboards
import Dashboard from './pages/dashboard/Dashboard';

// Patient Management
import PatientListPage from './pages/patients/PatientListPage';
import PatientRegistrationPage from './pages/patients/PatientRegistrationPage';
import PatientProfilePage from './pages/patients/PatientProfilePage';
import EHRDashboard from './pages/patients/EHRDashboard';

// Appointments
import DoctorDirectoryPage from './pages/appointments/DoctorDirectoryPage';
import AppointmentBookingPage from './pages/appointments/AppointmentBookingPage';
import DoctorSchedulePage from './pages/appointments/DoctorSchedulePage';

// Pharmacy & Prescriptions
import InventoryPage from './pages/pharmacy/InventoryPage';
import DispenseQueuePage from './pages/pharmacy/DispenseQueuePage';
import PrescriptionBuilderPage from './pages/doctor/PrescriptionBuilderPage';

// Billing
import BillingDashboard from './pages/billing/BillingDashboard';
import PatientBillsPage from './pages/billing/PatientBillsPage';

// Laboratory
import LabDashboard from './pages/lab/LabDashboard';
import OrderLabTestPage from './pages/lab/OrderLabTestPage';

// Telemedicine
import TelemedicineRoom from './pages/telemedicine/TelemedicineRoom';

// Admin / HR
import BedManagementPage from './pages/admin/BedManagementPage';
import ManageStaffPage from './pages/admin/ManageStaffPage';

// Internal
import MessagesPage from './pages/messages/MessagesPage';

// Settings & Audit
import SettingsPage from './pages/settings/SettingsPage';
import AuditLogsPage from './pages/admin/AuditLogsPage';

// Placeholders for other pages
const Placeholder = ({ title }) => (
  <div className="flex h-full items-center justify-center">
    <h1 className="text-2xl text-gray-500">{title} Component Placeholder</h1>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/staff-login" element={<StaffLoginPage />} />
          <Route path="/patient-auth" element={<PatientAuthPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/dashboard-redirect" element={<RoleRedirect />} />

          {/* Special Auth Routes (require login but no dashboard) */}
          <Route path="/change-password" element={<ChangePasswordPage />} />

          {/* Protected Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/:role/dashboard" element={<Dashboard />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              
              {/* Patient Management (Shared across roles) */}
              <Route path="/patients" element={<PatientListPage />} />
              <Route path="/patients/new" element={<PatientRegistrationPage />} />
              <Route path="/patient/:id" element={<PatientProfilePage />} />
              <Route path="/patient/:id/ehr" element={<EHRDashboard />} />
              
              {/* Shared Appointment Routes */}
              <Route path="/doctors" element={<DoctorDirectoryPage />} />
              <Route path="/book-appointment" element={<AppointmentBookingPage />} />
              <Route path="/telemedicine/:roomId" element={<TelemedicineRoom />} />
              
              {/* Admin specific */}
              <Route path="/admin/staff" element={<ManageStaffPage />} />
              <Route path="/admin/reports" element={<Placeholder title="Reports" />} />
              <Route path="/admin/beds" element={<BedManagementPage />} />
              <Route path="/admin/audit" element={<AuditLogsPage />} />
              
              {/* Billing (Admin/Receptionist) */}
              <Route path="/billing" element={<BillingDashboard />} />
              
              {/* Doctor specific */}
              <Route path="/doctor/appointments" element={<DoctorSchedulePage />} />
              <Route path="/doctor/prescriptions" element={<PrescriptionBuilderPage />} />
              <Route path="/doctor/labs" element={<OrderLabTestPage />} />
              
              {/* Patient specific */}
              <Route path="/patient/appointments" element={<DoctorSchedulePage />} />
              <Route path="/patient/records" element={<EHRDashboard />} />
              <Route path="/patient/bills" element={<PatientBillsPage />} />
              
              {/* Receptionist specific */}
              <Route path="/receptionist/appointments" element={<DoctorSchedulePage />} />
              
              {/* Pharmacist specific */}
              <Route path="/pharmacist/dispense" element={<DispenseQueuePage />} />
              <Route path="/pharmacist/inventory" element={<InventoryPage />} />
              
              {/* Lab Technician specific */}
              <Route path="/lab_technician/dashboard" element={<LabDashboard />} />
            </Route>
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
