import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';

const StaffLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard-redirect');
    } catch (error) {
      addToast({
        title: 'Login Failed',
        description: error.response?.data?.message || 'Invalid email or password',
        type: 'error'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-500 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Portal Selection
        </Link>
        
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="mb-6 flex flex-col items-center">
            <div className="p-3 bg-gray-100 rounded-full text-gray-800 mb-4">
              <Building2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 text-center">Staff & Admin Login</h2>
            <p className="mt-2 text-sm text-gray-600 text-center">
              Enter your credentials to access the hospital management system.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email address</label>
              <div className="mt-1">
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="mt-1">
                <Input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Button type="submit" className="w-full">
                Sign in to Dashboard
              </Button>
            </div>
          </form>
          
          {/* Note: NO registration link here as per requirements */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Only Super Administrators can create staff accounts. Contact IT if you need access.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffLoginPage;
