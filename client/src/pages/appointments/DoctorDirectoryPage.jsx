import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';

const DoctorDirectoryPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await api.get('/appointments/doctors');
        setDoctors(data);
      } catch (error) {
        addToast({ type: 'error', title: 'Error', description: 'Failed to fetch doctors' });
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900">Doctor Directory</h1>
      
      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading doctors...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <Card key={doctor._id}>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xl">
                    {doctor.user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <CardTitle>{doctor.user?.name}</CardTitle>
                    <p className="text-sm text-gray-500">{doctor.specialization}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p><span className="font-semibold">Fee:</span> ${doctor.consultationFee}</p>
                  <p><span className="font-semibold">Qualifications:</span> {doctor.qualifications?.join(', ') || 'N/A'}</p>
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => navigate(`/book-appointment?doctor=${doctor._id}`)}
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          ))}
          {doctors.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-500">No doctors found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorDirectoryPage;
