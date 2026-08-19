import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../context/AuthContext';

const PatientProfilePage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmitModalOpen, setIsAdmitModalOpen] = useState(false);
  const [admissionData, setAdmissionData] = useState({ status: 'IPD', ward: '', bed: '' });
  
  const { addToast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const fetchPatient = async () => {
    try {
      const { data } = await api.get(`/patients/${id}`);
      setPatient(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch patient data' });
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const handleAdmissionChange = async () => {
    try {
      await api.put(`/patients/${id}/admission`, admissionData);
      addToast({ type: 'success', title: 'Success', description: 'Admission status updated' });
      setIsAdmitModalOpen(false);
      fetchPatient();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to update' });
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
  if (!patient) return null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Patient Profile: {patient.name}</h1>
        <div className="flex gap-2">
          {['admin', 'receptionist', 'doctor', 'nurse'].includes(user?.role) && (
            <Button onClick={() => setIsAdmitModalOpen(true)}>Update Admission Status</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div><span className="font-semibold text-gray-500">MRN:</span> {patient.mrn}</div>
            <div><span className="font-semibold text-gray-500">DOB:</span> {new Date(patient.dob).toLocaleDateString()}</div>
            <div><span className="font-semibold text-gray-500">Gender:</span> {patient.gender}</div>
            <div><span className="font-semibold text-gray-500">Blood Group:</span> {patient.bloodGroup || 'N/A'}</div>
            <div><span className="font-semibold text-gray-500">Contact:</span> {patient.contact}</div>
            <div><span className="font-semibold text-gray-500">Status:</span> 
              <Badge className="ml-2" variant={patient.admissionStatus === 'IPD' ? 'danger' : patient.admissionStatus === 'Discharged' ? 'secondary' : 'default'}>
                {patient.admissionStatus}
              </Badge>
            </div>
            {patient.admissionStatus === 'IPD' && (
              <>
                <div><span className="font-semibold text-gray-500">Ward:</span> {patient.assignedWard}</div>
                <div><span className="font-semibold text-gray-500">Bed:</span> {patient.assignedBed}</div>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Clinical Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Allergies</h3>
                {patient.allergies?.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map((allergy, idx) => (
                      <Badge key={idx} variant="warning">{allergy}</Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No known allergies</p>
                )}
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Timeline</h3>
                <div className="border-l-2 border-gray-200 pl-4 py-2 space-y-4">
                  {/* Placeholders for upcoming modules */}
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-primary-500"></div>
                    <p className="text-sm font-medium text-gray-900">Patient Registered</p>
                    <p className="text-xs text-gray-500">{new Date(patient.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="relative opacity-50">
                    <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300"></div>
                    <p className="text-sm font-medium text-gray-900">Appointments (Pending Module)</p>
                  </div>
                  <div className="relative opacity-50">
                    <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300"></div>
                    <p className="text-sm font-medium text-gray-900">Lab Results (Pending Module)</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Modal isOpen={isAdmitModalOpen} onClose={() => setIsAdmitModalOpen(false)} title="Update Admission Status">
        <div className="space-y-4 pt-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Status</label>
            <select 
              value={admissionData.status} 
              onChange={(e) => setAdmissionData({...admissionData, status: e.target.value})}
              className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="OPD">OPD</option>
              <option value="IPD">IPD</option>
              <option value="Discharged">Discharged</option>
            </select>
          </div>
          {admissionData.status === 'IPD' && (
            <>
              <div className="space-y-1">
                <label className="text-sm font-medium">Ward</label>
                <input 
                  type="text" 
                  value={admissionData.ward} 
                  onChange={(e) => setAdmissionData({...admissionData, ward: e.target.value})}
                  className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="e.g. General Ward A"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Bed</label>
                <input 
                  type="text" 
                  value={admissionData.bed} 
                  onChange={(e) => setAdmissionData({...admissionData, bed: e.target.value})}
                  className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  placeholder="e.g. 101-B"
                />
              </div>
            </>
          )}
          <div className="flex justify-end pt-4">
            <Button onClick={handleAdmissionChange}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PatientProfilePage;
