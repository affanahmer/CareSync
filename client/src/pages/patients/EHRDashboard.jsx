import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import api from '../../utils/axios';
import { useAuth } from '../../context/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { FileText, Calendar, Activity, Pill } from 'lucide-react';
import { useToast } from '../../components/ui/Toast';

const EHRDashboard = () => {
  const { id } = useParams(); // For doctors viewing a patient
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  
  // If no ID in params, use the one from search params, or assume user is patient
  // For prototype simplicity:
  const patientId = id || searchParams.get('patientId') || (user.role === 'patient' ? user._id : '');

  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadData, setUploadData] = useState({
    documentType: 'Clinical Note', title: '', notes: '', fileUrl: ''
  });
  
  const { addToast } = useToast();

  const fetchTimeline = async () => {
    if (!patientId) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/ehr/${patientId}`);
      setTimeline(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch EHR' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimeline();
  }, [patientId]);

  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      await api.post('/ehr', { ...uploadData, patient: patientId });
      addToast({ type: 'success', title: 'Success', description: 'Document added to EHR' });
      setIsUploadOpen(false);
      fetchTimeline();
    } catch (error) {
      addToast({ type: 'error', title: 'Upload Failed', description: error.response?.data?.message || 'Error uploading' });
    }
  };

  const renderTimelineItem = (item, index) => {
    const { type, date, data } = item;
    let icon, title, details, color;

    switch (type) {
      case 'appointment':
        icon = <Calendar className="h-5 w-5 text-blue-600" />;
        title = `Appointment with Dr. ${data.doctor?.user?.name}`;
        details = data.reason;
        color = 'bg-blue-100';
        break;
      case 'prescription':
        icon = <Pill className="h-5 w-5 text-purple-600" />;
        title = `Prescription from Dr. ${data.doctor?.user?.name}`;
        details = data.medicines.map(m => `${m.medicine?.name} (${m.dosage})`).join(', ');
        color = 'bg-purple-100';
        break;
      case 'lab_test':
        icon = <Activity className="h-5 w-5 text-orange-600" />;
        title = `Lab Test: ${data.testName}`;
        details = `Status: ${data.status.replace('_', ' ')} ${data.results ? '| ' + data.results : ''}`;
        color = 'bg-orange-100';
        break;
      case 'document':
        icon = <FileText className="h-5 w-5 text-green-600" />;
        title = `Document: ${data.title} (${data.documentType})`;
        details = data.notes;
        color = 'bg-green-100';
        break;
      default:
        return null;
    }

    return (
      <div key={index} className="relative pl-8 sm:pl-32 py-6 group">
        <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-gray-200 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-primary-600 after:border-4 after:box-content after:border-white after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
          <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-primary-600 bg-primary-100 rounded-full">{new Date(date).toLocaleDateString()}</time>
          <div className="text-xl font-bold text-gray-900">{title}</div>
        </div>
        <div className="text-gray-600">{details}</div>
      </div>
    );
  };

  if (!patientId) return <div className="p-8 text-center">Patient ID required.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Electronic Health Record</h1>
        {(user.role === 'doctor' || user.role === 'admin') && (
          <Button onClick={() => setIsUploadOpen(true)}>Add Document / Note</Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Medical History Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading records...</div>
          ) : timeline.length === 0 ? (
            <div className="text-center py-10 text-gray-500">No medical history found.</div>
          ) : (
            <div className="space-y-0">
              {timeline.map((item, i) => renderTimelineItem(item, i))}
            </div>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title="Add to EHR">
        <form onSubmit={handleUpload} className="space-y-4 pt-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Document Type</label>
            <select 
              value={uploadData.documentType}
              onChange={(e) => setUploadData({...uploadData, documentType: e.target.value})}
              className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="Clinical Note">Clinical Note</option>
              <option value="Lab Report">Lab Report</option>
              <option value="Discharge Summary">Discharge Summary</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Title</label>
            <Input required value={uploadData.title} onChange={(e) => setUploadData({...uploadData, title: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Notes / Description</label>
            <textarea 
              value={uploadData.notes}
              onChange={(e) => setUploadData({...uploadData, notes: e.target.value})}
              className="flex w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows="3"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">File URL (Optional)</label>
            <Input value={uploadData.fileUrl} onChange={(e) => setUploadData({...uploadData, fileUrl: e.target.value})} placeholder="https://..." />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
            <Button type="submit">Save Record</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EHRDashboard;
