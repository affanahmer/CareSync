import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';

const LabDashboard = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [results, setResults] = useState('');
  
  const { addToast } = useToast();

  const fetchTests = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/lab');
      setTests(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch lab tests' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const updateStatus = async (id, status, resultsData = '') => {
    try {
      await api.put(`/lab/${id}/status`, { status, results: resultsData });
      addToast({ type: 'success', title: 'Success', description: `Test updated to ${status}` });
      setIsResultModalOpen(false);
      setResults('');
      fetchTests();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to update test' });
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900">Laboratory Dashboard</h1>

      <Card>
        <CardHeader>
          <CardTitle>Lab Test Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading tests...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test Name</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Ordered By</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-6 text-gray-500">No lab tests found.</TableCell>
                  </TableRow>
                ) : (
                  tests.map((test) => (
                    <TableRow key={test._id}>
                      <TableCell>
                        <div className="font-medium text-gray-900">{test.testName}</div>
                        <div className="text-xs text-gray-500">{test.category}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{test.patient?.name}</div>
                        <div className="text-xs text-gray-500">{test.patient?.mrn}</div>
                      </TableCell>
                      <TableCell>Dr. {test.doctor?.user?.name}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={test.status === 'completed' ? 'success' : test.status === 'sample_collected' ? 'warning' : 'default'}
                        >
                          {test.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {test.status === 'pending' && (
                          <Button size="sm" onClick={() => updateStatus(test._id, 'sample_collected')}>
                            Mark Sample Collected
                          </Button>
                        )}
                        {test.status === 'sample_collected' && (
                          <Button 
                            size="sm" 
                            variant="secondary"
                            onClick={() => {
                              setSelectedTest(test);
                              setIsResultModalOpen(true);
                            }}
                          >
                            Enter Results
                          </Button>
                        )}
                        {test.status === 'completed' && (
                          <Button size="sm" variant="ghost" onClick={() => alert(test.results)}>
                            View Results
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

      <Modal isOpen={isResultModalOpen} onClose={() => setIsResultModalOpen(false)} title="Enter Lab Results">
        {selectedTest && (
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              updateStatus(selectedTest._id, 'completed', results);
            }} 
            className="space-y-4 pt-4"
          >
            <div className="space-y-1">
              <label className="text-sm font-medium">Test Results / Findings</label>
              <textarea 
                required
                value={results} 
                onChange={(e) => setResults(e.target.value)}
                className="flex w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[150px]"
                placeholder="Enter detailed lab findings or parameters..."
              />
            </div>
            <div className="flex justify-end pt-4">
              <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsResultModalOpen(false)}>Cancel</Button>
              <Button type="submit">Save Results & Complete</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default LabDashboard;
