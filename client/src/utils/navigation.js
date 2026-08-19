import {
  LayoutDashboard,
  Calendar,
  Users,
  Pill,
  Settings,
  Activity,
  FileText,
  CreditCard,
  Briefcase
} from 'lucide-react';

export const getNavItems = (role) => {
  const commonNav = [
    { name: 'Dashboard', path: `/${role}/dashboard`, icon: LayoutDashboard }
  ];

  const roleSpecificNav = {
    superadmin: [
      { name: 'Staff Directory', path: '/admin/staff', icon: Briefcase },
      { name: 'All Patients', path: '/patients', icon: Users },
      { name: 'Billing', path: '/billing', icon: CreditCard },
      { name: 'Reports', path: '/admin/reports', icon: FileText }
    ],
    admin: [
      { name: 'Staff Directory', path: '/admin/staff', icon: Briefcase },
      { name: 'All Patients', path: '/patients', icon: Users },
      { name: 'Billing', path: '/billing', icon: CreditCard },
      { name: 'Reports', path: '/admin/reports', icon: FileText }
    ],
    doctor: [
      { name: 'My Appointments', path: '/doctor/appointments', icon: Calendar },
      { name: 'Patients', path: '/patients', icon: Users },
      { name: 'Prescriptions', path: '/doctor/prescriptions', icon: FileText },
      { name: 'Order Lab Test', path: '/doctor/labs', icon: Activity }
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
      { name: 'Billing', path: '/billing', icon: CreditCard }
    ],
    pharmacist: [
      { name: 'Dispense Queue', path: '/pharmacist/dispense', icon: Pill },
      { name: 'Inventory', path: '/pharmacist/inventory', icon: FileText }
    ],
  };

  return [...commonNav, ...(roleSpecificNav[role] || [])];
};
