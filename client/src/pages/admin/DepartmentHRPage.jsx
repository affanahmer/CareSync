import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Plus } from 'lucide-react';

const DepartmentHRPage = () => {
  const [departments, setDepartments] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [deptData, setDeptData] = useState({ name: '', description: '' });

  const { addToast } = useToast();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [deptRes, staffRes] = await Promise.all([
        api.get('/departments'),
        api.get('/departments/staff')
      ]);
      setDepartments(deptRes.data);
      setStaff(staffRes.data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch HR data' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddDept = async (e) => {
    e.preventDefault();
    try {
      await api.post('/departments', deptData);
      addToast({ type: 'success', title: 'Success', description: 'Department created' });
      setIsDeptModalOpen(false);
      fetchData();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to create department' });
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">HR & Departments</h1>
        <Button onClick={() => setIsDeptModalOpen(true)} className="flex items-center">
          <Plus className="mr-2 h-4 w-4" /> Add Department
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Departments List */}
        <Card>
          <CardHeader>
            <CardTitle>Departments</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-10 text-gray-500">Loading...</div>
            ) : (
              <div className="space-y-4">
                {departments.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No departments found.</p>
                ) : (
                  departments.map(dept => (
                    <div key={dept._id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <h3 className="font-bold text-gray-900 text-lg">{dept.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{dept.description}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Staff Directory */}
        <Card>
          <CardHeader>
            <CardTitle>Staff Directory</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-10 text-gray-500">Loading...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Email</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staff.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-4 text-gray-500">No staff found.</TableCell>
                    </TableRow>
                  ) : (
                    staff.map(user => (
                      <TableRow key={user._id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell className="capitalize text-primary-600 font-semibold">{user.role}</TableCell>
                        <TableCell className="text-gray-500">{user.email}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Modal isOpen={isDeptModalOpen} onClose={() => setIsDeptModalOpen(false)} title="Add Department">
        <form onSubmit={handleAddDept} className="space-y-4 pt-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Department Name</label>
            <Input required value={deptData.name} onChange={(e) => setDeptData({...deptData, name: e.target.value})} placeholder="e.g. Cardiology" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Description</label>
            <textarea 
              required
              value={deptData.description} 
              onChange={(e) => setDeptData({...deptData, description: e.target.value})}
              className="flex w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows="3"
            />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsDeptModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default DepartmentHRPage;
