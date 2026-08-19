import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const DoctorSchedulePage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const { addToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchSchedule = async () => {
    setLoading(true);
    try {
      const endpoint = user.role === 'doctor' 
        ? `/appointments?date=${date}`
        : `/appointments?date=${date}`; // For admins/receptionists, it fetches all. Can add doctorId filter here if needed.
        
      const { data } = await api.get(endpoint);
      setAppointments(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch schedule' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, [date]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}/status`, { status });
      addToast({ type: 'success', title: 'Success', description: `Appointment marked as ${status}` });
      fetchSchedule();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to update status' });
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {user.role === 'doctor' ? 'My Schedule' : 'All Appointments'}
        </h1>
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appointments on {date}</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading schedule...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Patient</TableHead>
                  {user.role !== 'doctor' && <TableHead>Doctor</TableHead>}
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6 text-gray-500">No appointments found for this date.</TableCell>
                  </TableRow>
                ) : (
                  appointments.map((apt) => (
                    <TableRow key={apt._id}>
                      <TableCell className="font-medium">{apt.time}</TableCell>
                      <TableCell>
                        <div className="font-medium">{apt.patient?.name}</div>
                        <div className="text-xs text-gray-500">{apt.patient?.mrn}</div>
                      </TableCell>
                      {user.role !== 'doctor' && (
                        <TableCell>{apt.doctor?.user?.name}</TableCell>
                      )}
                      <TableCell className="max-w-[200px] truncate">{apt.reason || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={apt.status === 'completed' ? 'secondary' : apt.status === 'cancelled' ? 'danger' : 'default'}
                        >
                          {apt.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {apt.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => updateStatus(apt._id, 'completed')}>Complete</Button>
                            <Button size="sm" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" onClick={() => navigate(`/telemedicine/${apt._id}`)}>
                              Join Call
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => updateStatus(apt._id, 'cancelled')}>Cancel</Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorSchedulePage;
