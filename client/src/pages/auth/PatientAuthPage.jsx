import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PatientAuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    dob: '',
    gender: 'Male',
    address: '',
    bloodGroup: 'O+',
    emergencyContactName: '',
    emergencyContactPhone: ''
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(loginEmail, loginPassword);
      navigate('/dashboard-redirect');
    } catch (error) {
      addToast({
        title: 'Login Failed',
        description: error.response?.data?.message || 'Invalid email or password',
        type: 'error'
      });
    }
  };

  const handleRegisterChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/patient/register', formData);
      addToast({
        title: 'Registration Successful',
        description: `Your MRN is ${res.data.mrn}. You can now login.`,
        type: 'success'
      });
      setIsLogin(true); // Switch to login tab
    } catch (error) {
      addToast({
        title: 'Registration Failed',
        description: error.response?.data?.message || 'An error occurred during registration',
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
            <div className="p-3 bg-primary-100 rounded-full text-primary-600 mb-4">
              <UserCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 text-center">Patient Portal</h2>
          </div>

          <div className="flex border-b border-gray-200 mb-6">
            <button
              className={`flex-1 py-2 text-center font-medium text-sm ${isLogin ? 'border-b-2 border-primary-500 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`flex-1 py-2 text-center font-medium text-sm ${!isLogin ? 'border-b-2 border-primary-500 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          {isLogin ? (
            <form className="space-y-6" onSubmit={handleLoginSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email address</label>
                <div className="mt-1">
                  <Input type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <div className="mt-1">
                  <Input type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
                </div>
              </div>

              <div>
                <Button type="submit" className="w-full">Sign in</Button>
              </div>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleRegisterSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <Input type="text" name="fullName" required value={formData.fullName} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <Input type="email" name="email" required value={formData.email} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <Input type="password" name="password" required value={formData.password} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <Input type="text" name="phone" required value={formData.phone} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                  <Input type="date" name="dob" required value={formData.dob} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Gender</label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleRegisterChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2 border"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                  <select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleRegisterChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2 border"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <Input type="text" name="address" value={formData.address} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Emergency Contact Name</label>
                  <Input type="text" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleRegisterChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Emergency Contact Phone</label>
                  <Input type="text" name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleRegisterChange} />
                </div>
              </div>
              
              <div>
                <Button type="submit" className="w-full mt-4">Register as Patient</Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientAuthPage;
