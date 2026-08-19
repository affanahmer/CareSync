import {
  LayoutDashboard,
  Calendar,
  Users,
  Pill,
  Settings,
  Activity,
  FileText,
  CreditCard,
  Briefcase,
  BedDouble,
  MessageSquare,
  ShieldAlert
} from 'lucide-react';

export const getNavItems = (role) => {
  const commonNav = [
    { name: 'Dashboard', path: `/${role}/dashboard`, icon: LayoutDashboard },
    { name: 'Settings', path: '/settings', icon: Settings }
  ];

  const roleSpecificNav = {
    superadmin: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Staff & Departments', path: '/admin/staff', icon: Briefcase },
      { name: 'Bed Management', path: '/admin/beds', icon: BedDouble },
      { name: 'All Patients', path: '/patients', icon: Users },
      { name: 'Billing', path: '/billing', icon: CreditCard },
      { name: 'System Audit', path: '/admin/audit', icon: ShieldAlert },
      { name: 'Reports', path: '/admin/reports', icon: FileText },
      { name: 'Messages', path: '/messages', icon: MessageSquare }
    ],
    admin: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Staff & Departments', path: '/admin/staff', icon: Briefcase },
      { name: 'Bed Management', path: '/admin/beds', icon: BedDouble },
      { name: 'All Patients', path: '/patients', icon: Users },
      { name: 'Billing', path: '/billing', icon: CreditCard },
      { name: 'Reports', path: '/admin/reports', icon: FileText },
      { name: 'Messages', path: '/messages', icon: MessageSquare }
    ],
    doctor: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'My Appointments', path: '/doctor/appointments', icon: Calendar },
      { name: 'Patients', path: '/patients', icon: Users },
      { name: 'Prescriptions', path: '/doctor/prescriptions', icon: FileText },
      { name: 'Order Lab Test', path: '/doctor/labs', icon: Activity },
      { name: 'Messages', path: '/messages', icon: MessageSquare }
    ],
    patient: [
      { name: 'My Appointments', path: '/patient/appointments', icon: Calendar },
      { name: 'My Health Records', path: '/patient/records', icon: Activity },
      { name: 'My Bills', path: '/patient/bills', icon: CreditCard }
    ],
    receptionist: [
      { name: 'Appointments', path: '/receptionist/appointments', icon: Calendar },
      { name: 'Patients', path: '/patients', icon: Users },
      { name: 'Register Patient', path: '/patients/new', icon: Users },
      { name: 'Billing', path: '/billing', icon: CreditCard },
      { name: 'Messages', path: '/messages', icon: MessageSquare }
    ],
    pharmacist: [
      { name: 'Dispense Queue', path: '/pharmacist/dispense', icon: Pill },
      { name: 'Inventory', path: '/pharmacist/inventory', icon: LayoutDashboard },
      { name: 'Messages', path: '/messages', icon: MessageSquare }
    ],
    lab_technician: [
      { name: 'Dashboard', path: '/lab_technician/dashboard', icon: Activity },
      { name: 'Messages', path: '/messages', icon: MessageSquare }
    ]
  };

  return [...commonNav, ...(roleSpecificNav[role] || [])];
};
