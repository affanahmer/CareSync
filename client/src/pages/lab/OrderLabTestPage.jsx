import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const OrderLabTestPage = () => {
  const [patientId, setPatientId] = useState('');
  const [testName, setTestName] = useState('');
  const [category, setCategory] = useState('Pathology');
  const [loading, setLoading] = useState(false);
  
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const payload = { patient: patientId, testName, category };
      await api.post('/lab', payload);
      addToast({ type: 'success', title: 'Success', description: 'Lab test ordered successfully.' });
      navigate('/doctor/dashboard');
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to order lab test' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Order Lab Test</h1>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Patient ID (ObjectId)</label>
              <Input 
                value={patientId} 
                onChange={(e) => setPatientId(e.target.value)} 
                required 
                placeholder="Enter Patient ObjectId" 
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Test Name</label>
              <Input 
                value={testName} 
                onChange={(e) => setTestName(e.target.value)} 
                required 
                placeholder="e.g. Complete Blood Count (CBC)" 
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="Pathology">Pathology</option>
                <option value="Radiology">Radiology</option>
                <option value="Hematology">Hematology</option>
                <option value="Microbiology">Microbiology</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <Button type="submit" className="w-full" isLoading={loading}>
              Submit Lab Order
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderLabTestPage;
