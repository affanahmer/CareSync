import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { KeyRound } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';
import axios from 'axios';

const ChangePasswordPage = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { user, token, logout, login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      addToast({ title: 'Error', description: 'Passwords do not match', type: 'error' });
      return;
    }
    
    // Check basic strength
    if (password.length < 8) {
      addToast({ title: 'Error', description: 'Password must be at least 8 characters long', type: 'error' });
      return;
    }

    try {
      // We will use the updateProfile endpoint which handles password changes.
      // Make sure we pass headers with the token
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const res = await axios.put('http://localhost:5000/api/auth/profile', { password }, config);
      
      addToast({
        title: 'Success',
        description: 'Password changed successfully.',
        type: 'success'
      });

      // Instead of manual state updates, we can just log them out to force a clean re-login, 
      // or we can update the user context if we expose a setUser method in AuthContext.
      // Since login sets everything cleanly:
      // Actually updateProfile returns a new token and user object, but we need to update AuthContext.
      // For simplicity, we just force logout so they login with new password.
      await logout();
      navigate('/staff-login');
      addToast({
        title: 'Re-authenticate',
        description: 'Please login with your new password.',
        type: 'info'
      });
      
    } catch (error) {
      addToast({
        title: 'Failed',
        description: error.response?.data?.message || 'Failed to change password',
        type: 'error'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <div className="mb-6 flex flex-col items-center">
          <div className="p-3 bg-yellow-100 rounded-full text-yellow-600 mb-4">
            <KeyRound className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 text-center">Change Password Required</h2>
          <p className="mt-2 text-sm text-gray-600 text-center">
            As a new staff member, you must change your temporary password before accessing the system.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">New Password</label>
            <Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
            <Input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>

          <div>
            <Button type="submit" className="w-full">Update Password</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
