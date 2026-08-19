import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { BedDouble, Users, Plus } from 'lucide-react';

const BedManagementPage = () => {
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wardFilter, setWardFilter] = useState('');
  
  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isAllocateOpen, setIsAllocateOpen] = useState(false);
  
  const [selectedBed, setSelectedBed] = useState(null);
  const [patientId, setPatientId] = useState('');
  const [formData, setFormData] = useState({ wardName: 'General A', bedNumber: '', type: 'General' });

  const { addToast } = useToast();

  const fetchBeds = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/beds?ward=${wardFilter}`);
      setBeds(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch beds' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBeds();
  }, [wardFilter]);

  const handleAddBed = async (e) => {
    e.preventDefault();
    try {
      await api.post('/beds', formData);
      addToast({ type: 'success', title: 'Success', description: 'Bed added successfully' });
      setIsAddOpen(false);
      fetchBeds();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to add bed' });
    }
  };

  const handleAllocate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/beds/${selectedBed._id}/allocate`, { patientId });
      addToast({ type: 'success', title: 'Success', description: 'Bed allocated to patient' });
      setIsAllocateOpen(false);
      fetchBeds();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to allocate bed' });
    }
  };

  const handleDischarge = async (id) => {
    try {
      await api.put(`/beds/${id}/discharge`);
      addToast({ type: 'success', title: 'Success', description: 'Patient discharged. Bed is now available.' });
      fetchBeds();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to discharge patient' });
    }
  };

  // Group beds by Ward for visual dashboard
  const groupedBeds = beds.reduce((acc, bed) => {
    if (!acc[bed.wardName]) acc[bed.wardName] = [];
    acc[bed.wardName].push(bed);
    return acc;
  }, {});

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Bed Management Dashboard</h1>
        <Button onClick={() => setIsAddOpen(true)} className="flex items-center">
          <Plus className="mr-2 h-4 w-4" /> Add New Bed
        </Button>
      </div>

      <div className="flex gap-4 mb-4">
        <select 
          value={wardFilter} 
          onChange={(e) => setWardFilter(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All Wards</option>
          <option value="General A">General A</option>
          <option value="ICU">ICU</option>
          <option value="Maternity">Maternity</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading beds...</div>
      ) : Object.keys(groupedBeds).length === 0 ? (
        <div className="text-center py-10 text-gray-500">No beds found in this ward.</div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedBeds).map(([ward, wardBeds]) => (
            <Card key={ward}>
              <CardHeader className="bg-gray-50 border-b border-gray-200">
                <CardTitle className="text-lg flex justify-between">
                  <span>{ward}</span>
                  <span className="text-sm font-normal text-gray-500">
                    {wardBeds.filter(b => b.status === 'Available').length} / {wardBeds.length} Available
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {wardBeds.map(bed => (
                    <div 
                      key={bed._id} 
                      className={`relative rounded-xl border-2 p-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
                        bed.status === 'Available' ? 'border-green-200 bg-green-50 hover:bg-green-100' :
                        bed.status === 'Occupied' ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-gray-50'
                      }`}
                      onClick={() => {
                        if (bed.status === 'Available') {
                          setSelectedBed(bed);
                          setIsAllocateOpen(true);
                        }
                      }}
                    >
                      <BedDouble className={`h-8 w-8 mb-2 ${
                        bed.status === 'Available' ? 'text-green-600' : 
                        bed.status === 'Occupied' ? 'text-red-500' : 'text-gray-400'
                      }`} />
                      <span className="font-bold text-gray-700">{bed.bedNumber}</span>
                      <span className="text-xs text-gray-500 mb-2">{bed.type}</span>
                      
                      {bed.status === 'Occupied' && (
                        <div className="mt-2 text-center w-full">
                          <div className="text-xs font-semibold text-gray-800 truncate" title={bed.currentPatient?.name}>
                            {bed.currentPatient?.name}
                          </div>
                          <Button 
                            variant="danger" 
                            size="sm" 
                            className="mt-2 text-[10px] h-6 px-2 w-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDischarge(bed._id);
                            }}
                          >
                            Discharge
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Bed Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New Bed">
        <form onSubmit={handleAddBed} className="space-y-4 pt-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Ward Name</label>
            <Input required value={formData.wardName} onChange={(e) => setFormData({...formData, wardName: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Bed Number</label>
            <Input required value={formData.bedNumber} onChange={(e) => setFormData({...formData, bedNumber: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Type</label>
            <select 
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="General">General</option>
              <option value="ICU">ICU</option>
              <option value="VIP">VIP</option>
              <option value="Maternity">Maternity</option>
            </select>
          </div>
          <div className="flex justify-end pt-4">
            <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>

      {/* Allocate Bed Modal */}
      <Modal isOpen={isAllocateOpen} onClose={() => setIsAllocateOpen(false)} title={`Allocate Bed ${selectedBed?.wardName} - ${selectedBed?.bedNumber}`}>
        <form onSubmit={handleAllocate} className="space-y-4 pt-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Patient ID</label>
            <Input required value={patientId} onChange={(e) => setPatientId(e.target.value)} placeholder="Enter Patient ObjectId" />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsAllocateOpen(false)}>Cancel</Button>
            <Button type="submit">Allocate</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default BedManagementPage;
