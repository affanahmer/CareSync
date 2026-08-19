import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Search, Plus } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';

const InventoryPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', genericName: '', category: '', manufacturer: '', batchNumber: '', expiryDate: '', quantityInStock: 0, unitPrice: 0, reorderLevel: 10
  });
  
  const { addToast } = useToast();

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/inventory?keyword=${keyword}`);
      setMedicines(data);
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: 'Failed to fetch inventory' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchInventory();
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inventory', formData);
      addToast({ type: 'success', title: 'Success', description: 'Medicine added' });
      setIsModalOpen(false);
      fetchInventory();
    } catch (error) {
      addToast({ type: 'error', title: 'Error', description: error.response?.data?.message || 'Failed to save' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Pharmacy Inventory</h1>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center">
          <Plus className="mr-2 h-4 w-4" /> Add Medicine
        </Button>
      </div>

      <Card>
        <CardHeader>
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search medicines..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading inventory...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medicine</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Expiry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {medicines.map((med) => (
                  <TableRow key={med._id}>
                    <TableCell>
                      <div className="font-medium text-gray-900">{med.name}</div>
                      <div className="text-xs text-gray-500">{med.genericName}</div>
                    </TableCell>
                    <TableCell>{med.category}</TableCell>
                    <TableCell>
                      <span className={med.quantityInStock <= med.reorderLevel ? 'text-red-600 font-bold' : ''}>
                        {med.quantityInStock}
                      </span>
                      {med.quantityInStock <= med.reorderLevel && (
                        <Badge variant="danger" className="ml-2 text-[10px]">Low Stock</Badge>
                      )}
                    </TableCell>
                    <TableCell>${med.unitPrice}</TableCell>
                    <TableCell>{new Date(med.expiryDate).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Medicine">
        <form onSubmit={handleSave} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Name</label>
              <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Generic Name</label>
              <Input required value={formData.genericName} onChange={(e) => setFormData({...formData, genericName: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Category</label>
              <Input required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Manufacturer</label>
              <Input required value={formData.manufacturer} onChange={(e) => setFormData({...formData, manufacturer: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Batch Number</label>
              <Input required value={formData.batchNumber} onChange={(e) => setFormData({...formData, batchNumber: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Expiry Date</label>
              <Input type="date" required value={formData.expiryDate} onChange={(e) => setFormData({...formData, expiryDate: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Quantity in Stock</label>
              <Input type="number" min="0" required value={formData.quantityInStock} onChange={(e) => setFormData({...formData, quantityInStock: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Unit Price ($)</label>
              <Input type="number" min="0" step="0.01" required value={formData.unitPrice} onChange={(e) => setFormData({...formData, unitPrice: e.target.value})} />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <Button type="button" variant="ghost" className="mr-2" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InventoryPage;
