import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const PatientRegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: '', dob: '', gender: 'Male', contact: '', address: '', bloodGroup: 'A+',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Auto-save draft logic (simulated with localStorage)
  const timerRef = useRef(null);

  useEffect(() => {
    const savedDraft = localStorage.getItem('patientRegDraft');
    if (savedDraft) {
      setFormData(JSON.parse(savedDraft));
    }
  }, []);

  const handleChange = (e) => {
    const newData = { ...formData, [e.target.name]: e.target.value };
    setFormData(newData);
    
    // Auto-save every change with debounce
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      localStorage.setItem('patientRegDraft', JSON.stringify(newData));
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await api.post('/patients', formData);
      addToast({ type: 'success', title: 'Success', description: `Patient ${data.name} registered successfully. MRN: ${data.mrn}` });
      localStorage.removeItem('patientRegDraft');
      navigate(`/patient/${data._id}`);
    } catch (error) {
      addToast({ type: 'error', title: 'Registration Failed', description: error.response?.data?.message || 'Something went wrong.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">New Patient Registration</h1>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <Input name="name" value={formData.name} onChange={handleChange} required className="h-12 text-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                <Input name="dob" type="date" value={formData.dob} onChange={handleChange} required className="h-12 text-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Contact Number</label>
                <Input name="contact" type="tel" value={formData.contact} onChange={handleChange} required className="h-12 text-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="flex h-12 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Address</label>
                <Input name="address" value={formData.address} onChange={handleChange} className="h-12 text-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="flex h-12 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex justify-end pt-4 border-t border-gray-200">
              <Button type="button" variant="ghost" className="mr-4" onClick={() => navigate(-1)}>Cancel</Button>
              <Button type="submit" size="lg" isLoading={isLoading}>Register Patient</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientRegistrationPage;
