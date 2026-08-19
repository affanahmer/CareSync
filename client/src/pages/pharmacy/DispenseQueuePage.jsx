import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

const DispenseQueuePage = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/prescriptions?status=pending');
      setPrescriptions(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch dispense queue' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleDispense = async (id) => {
    try {
      await api.put(`/prescriptions/${id}/dispense`);
      addToast({ type: 'success', title: 'Success', description: 'Prescription dispensed successfully. Inventory updated.' });
      fetchQueue();
    } catch (error) {
      addToast({ type: 'error', title: 'Dispense Failed', description: error.response?.data?.message || 'Failed to dispense' });
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900">Dispense Queue</h1>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading queue...</div>
      ) : prescriptions.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-gray-500">No pending prescriptions in the queue.</CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {prescriptions.map((rx) => (
            <Card key={rx._id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Prescription for {rx.patient?.name}</CardTitle>
                  <p className="text-sm text-gray-500">MRN: {rx.patient?.mrn} | Prescribed by Dr. {rx.doctor?.user?.name}</p>
                </div>
                <Badge variant="warning">Pending</Badge>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-md p-4 mb-4">
                  <h4 className="font-semibold text-sm mb-2 text-gray-700">Medicines to Dispense</h4>
                  <ul className="space-y-2">
                    {rx.medicines.map((item, idx) => (
                      <li key={idx} className="flex justify-between items-center text-sm border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                        <div>
                          <span className="font-medium">{item.medicine?.name}</span>
                          <span className="text-gray-500 ml-2">({item.dosage}, {item.duration})</span>
                        </div>
                        <div className="font-bold text-gray-700">Qty: {item.quantityToDispense}</div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-end">
                  <Button onClick={() => handleDispense(rx._id)}>Dispense & Update Inventory</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default DispenseQueuePage;
