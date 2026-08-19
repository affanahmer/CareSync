import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setIsSent(true);
      addToast({ type: 'success', title: 'OTP Sent', description: 'Check your email for the OTP.' });
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Something went wrong.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-primary-600">Forgot Password</CardTitle>
          <p className="text-sm text-gray-500 mt-2">Enter your email to receive an OTP</p>
        </CardHeader>
        <CardContent>
          {!isSent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full" isLoading={isLoading}>Send OTP</Button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <p className="text-sm text-green-600">OTP has been sent to {email}. Check your console for the mock email.</p>
              <Link to={`/reset-password?email=${email}`}>
                <Button variant="secondary" className="w-full mt-4">Proceed to Reset Password</Button>
              </Link>
            </div>
          )}
          <div className="mt-4 text-center">
            <Link to="/login" className="text-sm text-primary-600 hover:underline">Back to Login</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPasswordPage;
