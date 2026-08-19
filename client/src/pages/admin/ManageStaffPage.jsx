import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Plus, MoreVertical, Edit, Power, PowerOff } from 'lucide-react';

const ManageStaffPage = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Forms
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'doctor',
    department: ''
  });

  const { addToast } = useToast();

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/staff');
      setStaff(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch staff data' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/staff', formData);
      addToast({ type: 'success', title: 'Staff Created', description: 'Credentials have been emailed.' });
      setIsAddModalOpen(false);
      setFormData({ fullName: '', email: '', phone: '', role: 'doctor', department: '' });
      fetchStaff();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to create staff' });
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    if (!window.confirm(`Are you sure you want to ${currentStatus ? 'deactivate' : 'reactivate'} this user?`)) return;
    try {
      await api.patch(`/admin/staff/${id}`, { isActive: !currentStatus });
      addToast({ type: 'success', title: 'Success', description: `User ${currentStatus ? 'deactivated' : 'reactivated'}` });
      fetchStaff();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to change status' });
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      superadmin: 'bg-red-100 text-red-800',
      admin: 'bg-orange-100 text-orange-800',
      doctor: 'bg-blue-100 text-blue-800',
      nurse: 'bg-purple-100 text-purple-800',
      receptionist: 'bg-green-100 text-green-800',
      pharmacist: 'bg-teal-100 text-teal-800',
      labTech: 'bg-indigo-100 text-indigo-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Manage Staff</h1>
        <Button onClick={() => setIsAddModalOpen(true)} className="flex items-center">
          <Plus className="mr-2 h-4 w-4" /> Add Staff Member
        </Button>
      </div>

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
                  <TableHead>Full Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4 text-gray-500">No staff found.</TableCell>
                  </TableRow>
                ) : (
                  staff.map(user => (
                    <TableRow key={user._id}>
                      <TableCell className="font-medium">{user.fullName}</TableCell>
                      <TableCell className="text-gray-500">{user.email}</TableCell>
                      <TableCell>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                          {user.role}
                        </span>
                      </TableCell>
                      <TableCell>
                        {user.isActive ? (
                          <span className="text-green-600 font-semibold text-sm">Active</span>
                        ) : (
                          <span className="text-red-500 font-semibold text-sm">Inactive</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => toggleStatus(user._id, user.isActive)}
                            className={`p-1 rounded-md ${user.isActive ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}`}
                            title={user.isActive ? "Deactivate" : "Reactivate"}
                          >
                            {user.isActive ? <PowerOff size={18} /> : <Power size={18} />}
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Staff Member">
        <form onSubmit={handleAddStaff} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Full Name</label>
              <Input name="fullName" required value={formData.fullName} onChange={handleInputChange} placeholder="John Doe" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="john@caresync.com" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Phone</label>
              <Input name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="123-456-7890" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Role</label>
              <select
                name="role"
                required
                value={formData.role}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="admin">Admin</option>
                <option value="doctor">Doctor</option>
                <option value="nurse">Nurse</option>
                <option value="receptionist">Receptionist</option>
                <option value="pharmacist">Pharmacist</option>
                <option value="labTech">Lab Technician</option>
                <option value="radiologyStaff">Radiology Staff</option>
                <option value="billingStaff">Billing Staff</option>
                <option value="hrStaff">HR Staff</option>
              </select>
            </div>
          </div>
          <p className="text-xs text-gray-500">
            A temporary password will be generated and emailed to the new staff member. They will be forced to change it upon first login.
          </p>
          <div className="flex justify-end pt-4">
            <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Staff</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default ManageStaffPage;
