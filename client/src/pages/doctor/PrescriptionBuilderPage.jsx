import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Plus, Trash2 } from 'lucide-react';

const PrescriptionBuilderPage = () => {
  const [patientId, setPatientId] = useState('');
  const [medicinesList, setMedicinesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([
    { medicine: '', dosage: '', duration: '', instructions: '', quantityToDispense: 1 }
  ]);
  
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMeds = async () => {
      try {
        const { data } = await api.get('/inventory');
        setMedicinesList(data);
      } catch (error) {
        addToast({ type: 'error', title: 'Error', description: 'Failed to fetch medicine directory' });
      }
    };
    fetchMeds();
  }, []);

  const handleRowChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const addRow = () => {
    setRows([...rows, { medicine: '', dosage: '', duration: '', instructions: '', quantityToDispense: 1 }]);
  };

  const removeRow = (index) => {
    if (rows.length === 1) return;
    const newRows = rows.filter((_, i) => i !== index);
    setRows(newRows);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const payload = {
        patient: patientId,
        medicines: rows,
      };
      
      await api.post('/prescriptions', payload);
      addToast({ type: 'success', title: 'Success', description: 'Prescription sent to pharmacy queue.' });
      navigate('/doctor/dashboard');
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to create prescription' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">E-Prescription Builder</h1>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1 max-w-sm">
              <label className="text-sm font-medium">Patient ID</label>
              <Input 
                value={patientId} 
                onChange={(e) => setPatientId(e.target.value)} 
                required 
                placeholder="Enter Patient ObjectId" 
              />
            </div>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="p-3 font-semibold">Medicine</th>
                    <th className="p-3 font-semibold">Dosage (e.g. 1-0-1)</th>
                    <th className="p-3 font-semibold">Duration</th>
                    <th className="p-3 font-semibold">Total Qty</th>
                    <th className="p-3 font-semibold w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 last:border-0">
                      <td className="p-2">
                        <select 
                          required
                          value={row.medicine}
                          onChange={(e) => handleRowChange(index, 'medicine', e.target.value)}
                          className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                        >
                          <option value="">Select Medicine</option>
                          {medicinesList.map(med => (
                            <option key={med._id} value={med._id}>{med.name} ({med.genericName})</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-2">
                        <Input required value={row.dosage} onChange={(e) => handleRowChange(index, 'dosage', e.target.value)} placeholder="1-0-1" />
                      </td>
                      <td className="p-2">
                        <Input required value={row.duration} onChange={(e) => handleRowChange(index, 'duration', e.target.value)} placeholder="5 days" />
                      </td>
                      <td className="p-2">
                        <Input required type="number" min="1" value={row.quantityToDispense} onChange={(e) => handleRowChange(index, 'quantityToDispense', e.target.value)} />
                      </td>
                      <td className="p-2">
                        <Button type="button" variant="ghost" className="text-red-500 p-2" onClick={() => removeRow(index)} disabled={rows.length === 1}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-2 bg-gray-50 border-t border-gray-200">
                <Button type="button" variant="secondary" size="sm" onClick={addRow} className="flex items-center">
                  <Plus className="h-4 w-4 mr-2" /> Add Medicine
                </Button>
              </div>
            </div>

            <Button type="submit" className="w-full" isLoading={loading}>
              Submit Prescription to Pharmacy
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrescriptionBuilderPage;
