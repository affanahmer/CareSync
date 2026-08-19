import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

const PatientBillsPage = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchBills = async () => {
    setLoading(true);
    try {
      // In a real app, backend uses req.user._id if properly mapped, 
      // but we currently require patientId. We'll fetch all and filter or simulate if we don't have proper patient linking.
      // Assuming backend uses auth context mapping for demo:
      const { data } = await api.get('/billing');
      setBills(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch bills' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleOnlinePayment = async (id, amount) => {
    // Simulate Stripe Redirect / Payment flow
    addToast({ type: 'success', title: 'Redirecting to Stripe...', description: `Processing payment of $${amount}` });
    
    // Simulate immediate success for prototype
    setTimeout(async () => {
      try {
        await api.put(`/billing/${id}/pay`, { paymentMethod: 'online', amountPaid: amount });
        addToast({ type: 'success', title: 'Payment Successful', description: 'Your bill has been paid via Stripe (Simulated).' });
        fetchBills();
      } catch (error) {
        addToast({ type: 'error', title: 'Payment Failed', description: 'Failed to process simulated payment.' });
      }
    }, 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900">My Bills</h1>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading bills...</div>
      ) : bills.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-gray-500">You have no bills.</CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {bills.map((bill) => (
            <Card key={bill._id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Invoice #{bill._id.slice(-6).toUpperCase()}</CardTitle>
                  <p className="text-sm text-gray-500">{new Date(bill.createdAt).toLocaleDateString()}</p>
                </div>
                <Badge variant={bill.status === 'paid' ? 'success' : 'danger'}>
                  {bill.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4 border-b border-gray-100 pb-4">
                  {bill.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.description}</span>
                      <span className="font-medium">${item.amount}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-semibold text-gray-900 text-lg">Total Due</span>
                  <span className="font-bold text-gray-900 text-xl">${bill.finalAmount}</span>
                </div>
                {bill.status === 'unpaid' && (
                  <Button className="w-full" onClick={() => handleOnlinePayment(bill._id, bill.finalAmount)}>
                    Pay Now with Stripe (Simulated)
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientBillsPage;
