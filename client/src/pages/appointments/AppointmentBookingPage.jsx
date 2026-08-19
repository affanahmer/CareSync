import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';

const AppointmentBookingPage = () => {
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get('doctor');
  
  const [date, setDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [reason, setReason] = useState('');
  const [patientId, setPatientId] = useState(''); // For receptionists/admins
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);
  
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (doctorId && date) {
      fetchSlots();
    }
  }, [doctorId, date]);

  const fetchSlots = async () => {
    setSlotsLoading(true);
    try {
      const { data } = await api.get(`/appointments/slots?doctorId=${doctorId}&date=${date}`);
      setAvailableSlots(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch slots' });
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedSlot) return addToast({ type: 'error', title: 'Error', description: 'Please select a slot' });

    setLoading(true);
    try {
      const payload = {
        doctor: doctorId,
        date,
        time: selectedSlot,
        reason,
        patient: user.role === 'patient' ? user._id : patientId // In real app, we need patient's actual ObjectId, not user._id if they are distinct models. Assuming patientId is provided for non-patients.
      };
      
      await api.post('/appointments', payload);
      addToast({ type: 'success', title: 'Success', description: 'Appointment booked successfully!' });
      navigate(user.role === 'patient' ? '/patient/appointments' : '/receptionist/appointments');
    } catch (error) {
      addToast({ type: 'error', title: 'Booking Failed', description: error.response?.data?.message || 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  if (!doctorId) {
    return <div className="p-8 text-center text-gray-500">Please select a doctor from the directory first.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleBook} className="space-y-6">
            {user.role !== 'patient' && (
              <div className="space-y-1">
                <label className="text-sm font-medium">Patient ID (ObjectId)</label>
                <Input 
                  value={patientId} 
                  onChange={(e) => setPatientId(e.target.value)} 
                  required 
                  placeholder="Enter Patient ObjectId" 
                />
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-sm font-medium">Date</label>
              <Input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                required 
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {date && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Available Time Slots</label>
                {slotsLoading ? (
                  <div className="text-sm text-gray-500">Loading slots...</div>
                ) : availableSlots.length === 0 ? (
                  <div className="text-sm text-red-500">No slots available for this date.</div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {availableSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-2 text-sm rounded-md border text-center transition-colors ${
                          selectedSlot === slot 
                            ? 'bg-primary-600 text-white border-primary-600' 
                            : 'bg-white text-gray-700 border-gray-300 hover:border-primary-500'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium">Reason for Visit</label>
              <textarea 
                value={reason} 
                onChange={(e) => setReason(e.target.value)}
                className="flex w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="3"
                placeholder="Briefly describe the symptoms or reason for visit..."
              />
            </div>

            <Button type="submit" className="w-full" isLoading={loading} disabled={!selectedSlot}>
              Confirm Booking
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AppointmentBookingPage;
