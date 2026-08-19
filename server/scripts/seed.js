import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load models
import User from '../models/User.js';
import Department from '../models/Department.js';
import Bed from '../models/Bed.js';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/caresync');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Department.deleteMany();
    await Bed.deleteMany();
    console.log('Cleared existing data.');

    // 1. Create Departments
    const deptCardiology = await Department.create({ name: 'Cardiology', description: 'Heart and cardiovascular system' });
    const deptNeurology = await Department.create({ name: 'Neurology', description: 'Brain and nervous system' });
    const deptPharmacy = await Department.create({ name: 'Pharmacy', description: 'Medication management' });
    const deptPathology = await Department.create({ name: 'Pathology', description: 'Laboratory diagnostics' });

    console.log('Created departments.');

    // 2. Create Users
    const password = await bcrypt.hash('password123', 10);

    const users = [
      {
        name: 'System Admin',
        email: 'superadmin@caresync.com',
        password,
        role: 'superadmin',
        isActive: true
      },
      {
        name: 'Hospital Admin',
        email: 'admin@caresync.com',
        password,
        role: 'admin',
        isActive: true
      },
      {
        name: 'Front Desk',
        email: 'receptionist@caresync.com',
        password,
        role: 'receptionist',
        isActive: true
      },
      {
        name: 'Dr. Sarah Connor',
        email: 'doctor@caresync.com',
        password,
        role: 'doctor',
        department: deptCardiology._id,
        isActive: true
      },
      {
        name: 'Phil Pharmacist',
        email: 'pharmacist@caresync.com',
        password,
        role: 'pharmacist',
        department: deptPharmacy._id,
        isActive: true
      },
      {
        name: 'Larry LabTech',
        email: 'lab@caresync.com',
        password,
        role: 'lab_technician',
        department: deptPathology._id,
        isActive: true
      },
      {
        name: 'John Doe',
        email: 'patient@caresync.com',
        password,
        role: 'patient',
        isActive: true
      }
    ];

    await User.insertMany(users);
    console.log('Created default users (Password: password123).');

    // 3. Create Beds
    const beds = [];
    for (let i = 1; i <= 5; i++) {
      beds.push({ wardName: 'General A', bedNumber: `A-${i}`, type: 'General' });
    }
    for (let i = 1; i <= 5; i++) {
      beds.push({ wardName: 'ICU', bedNumber: `ICU-${i}`, type: 'ICU' });
    }
    await Bed.insertMany(beds);
    console.log('Created standard beds.');

    console.log('Data seeding complete!');
    process.exit();
  } catch (error) {
    console.error(`Error with seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
