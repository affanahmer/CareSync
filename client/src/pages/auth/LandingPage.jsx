import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, UserCircle2 } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';

const LandingPage = () => {
  const { user } = useAuth();

  // If already logged in, redirect away from landing
  if (user) {
    return <Navigate to="/dashboard-redirect" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-primary-600">CareSync</h1>
        <h2 className="mt-4 text-2xl font-bold text-gray-900">Welcome to CareSync</h2>
        <p className="mt-2 text-sm text-gray-600">Please select your portal to continue.</p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Patient Portal Entry */}
          <Link to="/patient-auth">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary-500">
              <CardContent className="p-8 text-center flex flex-col items-center justify-center space-y-4">
                <div className="p-4 bg-primary-100 rounded-full text-primary-600">
                  <UserCircle2 className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Patient Portal</h3>
                <p className="text-gray-500 text-sm">
                  For patients booking appointments, viewing records, and self-registration.
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Staff Portal Entry */}
          <Link to="/staff-login">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-gray-800">
              <CardContent className="p-8 text-center flex flex-col items-center justify-center space-y-4">
                <div className="p-4 bg-gray-100 rounded-full text-gray-800">
                  <Building2 className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Staff & Admin Login</h3>
                <p className="text-gray-500 text-sm">
                  Secure access for hospital staff, doctors, and administration.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
