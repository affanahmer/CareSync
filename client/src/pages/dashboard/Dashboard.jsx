import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, Calendar, TrendingUp, BedDouble } from 'lucide-react';
import api from '../../utils/axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Only fetch analytics if user is admin/superadmin (simplification)
    if (['admin', 'superadmin', 'receptionist'].includes(user.role)) {
      api.get('/analytics')
        .then(res => setStats(res.data))
        .catch(err => console.error('Failed to load stats', err));
    }
  }, [user]);

  const mockData = [
    { name: 'Jan', revenue: 4000, appointments: 240 },
    { name: 'Feb', revenue: 3000, appointments: 139 },
    { name: 'Mar', revenue: 2000, appointments: 980 },
    { name: 'Apr', revenue: 2780, appointments: 390 },
    { name: 'May', revenue: 1890, appointments: 480 },
    { name: 'Jun', revenue: 2390, appointments: 380 },
    { name: 'Jul', revenue: 3490, appointments: 430 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        Welcome back, {user.name}!
      </h1>

      {['admin', 'superadmin', 'receptionist'].includes(user.role) && stats ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard 
              title="Total Patients" 
              value={stats.totalPatients} 
              icon={<Users className="h-6 w-6 text-white" />} 
              color="bg-blue-500" 
            />
            <StatCard 
              title="Appointments" 
              value={stats.totalAppointments} 
              icon={<Calendar className="h-6 w-6 text-white" />} 
              color="bg-green-500" 
            />
            <StatCard 
              title="Revenue" 
              value={`$${stats.totalRevenue}`} 
              icon={<TrendingUp className="h-6 w-6 text-white" />} 
              color="bg-purple-500" 
            />
            <StatCard 
              title="Bed Occupancy" 
              value={`${stats.bedOccupancy.occupied}/${stats.bedOccupancy.total}`} 
              icon={<BedDouble className="h-6 w-6 text-white" />} 
              color="bg-orange-500" 
            />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Revenue & Appointments Trend</h2>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center text-gray-500">
          <p className="text-lg">Dashboard analytics are customized for your role.</p>
          <p className="mt-2">Use the navigation menu to access your specific modules.</p>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex items-center">
    <div className={`p-4 rounded-full ${color}`}>
      {icon}
    </div>
    <div className="ml-4">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

export default Dashboard;
