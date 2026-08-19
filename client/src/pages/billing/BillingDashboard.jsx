import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';

const BillingDashboard = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  
  // Payment Modal State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const { addToast } = useToast();

  const fetchBills = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/billing?status=${statusFilter}`);
      setBills(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch bills' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, [statusFilter]);

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/billing/${selectedBill._id}/pay`, { 
        paymentMethod, 
        amountPaid: selectedBill.finalAmount 
      });
      addToast({ type: 'success', title: 'Payment Successful', description: 'Bill marked as paid.' });
      setIsPaymentModalOpen(false);
      fetchBills();
    } catch (error) {
      addToast({ type: 'error', title: 'Payment Failed', description: error.response?.data?.message || 'Error processing payment' });
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Billing Dashboard</h1>
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All Bills</option>
          <option value="unpaid">Unpaid</option>
          <option value="paid">Paid</option>
        </select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading bills...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Total ($)</TableHead>
                  <TableHead>Discount ($)</TableHead>
                  <TableHead>Final ($)</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bills.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6 text-gray-500">No bills found.</TableCell>
                  </TableRow>
                ) : (
                  bills.map((bill) => (
                    <TableRow key={bill._id}>
                      <TableCell>
                        <div className="font-medium text-gray-900">{bill.patient?.name}</div>
                        <div className="text-xs text-gray-500">{bill.patient?.mrn}</div>
                      </TableCell>
                      <TableCell>{bill.totalAmount}</TableCell>
                      <TableCell>{bill.discount}</TableCell>
                      <TableCell className="font-bold text-gray-900">{bill.finalAmount}</TableCell>
                      <TableCell>
                        <Badge variant={bill.status === 'paid' ? 'success' : 'danger'}>
                          {bill.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {bill.status === 'unpaid' && (
                          <Button 
                            size="sm" 
                            onClick={() => {
                              setSelectedBill(bill);
                              setIsPaymentModalOpen(true);
                            }}
                          >
                            Process Payment
                          </Button>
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

      <Modal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} title="Process Payment">
        {selectedBill && (
          <form onSubmit={handlePayment} className="space-y-4 pt-4">
            <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
              <p className="text-sm text-gray-500">Patient: <span className="font-medium text-gray-900">{selectedBill.patient?.name}</span></p>
              <p className="text-sm text-gray-500 mt-1">Amount Due: <span className="font-bold text-lg text-gray-900">${selectedBill.finalAmount}</span></p>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium">Payment Method</label>
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="cash">Cash</option>
                <option value="card">Credit/Debit Card</option>
                <option value="insurance">Insurance</option>
              </select>
            </div>

            <div className="flex justify-end pt-4">
              <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsPaymentModalOpen(false)}>Cancel</Button>
              <Button type="submit">Confirm Payment</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default BillingDashboard;
