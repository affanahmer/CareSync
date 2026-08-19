import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Users, Calendar, Activity, AlertTriangle, FileText, Pill } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  
  const getCardsForRole = (role) => {
    switch (role) {
      case 'doctor':
        return [
          { title: "Today's Appointments", value: "0", icon: Calendar, color: "text-blue-500" },
          { title: "Pending Reports", value: "0", icon: FileText, color: "text-orange-500" },
          { title: "Total Patients", value: "0", icon: Users, color: "text-green-500" },
        ];
      case 'admin':
      case 'superadmin':
        return [
          { title: "Total Patients Today", value: "0", icon: Users, color: "text-blue-500" },
          { title: "Active Doctors", value: "0", icon: Activity, color: "text-green-500" },
          { title: "Pending Bills", value: "$0", icon: FileText, color: "text-red-500" },
          { title: "Occupied Beds", value: "0", icon: AlertTriangle, color: "text-orange-500" },
        ];
      case 'pharmacist':
        return [
          { title: "Pending Prescriptions", value: "0", icon: Pill, color: "text-blue-500" },
          { title: "Low Stock Alerts", value: "0", icon: AlertTriangle, color: "text-red-500" },
        ];
      case 'patient':
        return [
          { title: "Upcoming Appointments", value: "0", icon: Calendar, color: "text-blue-500" },
          { title: "Unpaid Bills", value: "$0", icon: FileText, color: "text-red-500" },
        ];
      default:
        return [
          { title: "Welcome back", value: "", icon: Activity, color: "text-primary-500" },
        ];
    }
  };

  const cards = getCardsForRole(user?.role);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card className="min-h-[300px] flex items-center justify-center bg-gray-50/50 border-dashed">
          <p className="text-gray-400">Data visualization placeholder</p>
        </Card>
        <Card className="min-h-[300px] flex items-center justify-center bg-gray-50/50 border-dashed">
          <p className="text-gray-400">Recent activity placeholder</p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
