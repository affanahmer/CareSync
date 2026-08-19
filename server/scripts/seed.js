import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load models
import User from '../models/User.js';
import Department from '../models/Department.js';
import Bed from '../models/Bed.js';
import Patient from '../models/Patient.js';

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
        fullName: 'System Admin',
        email: 'superadmin@caresync.com',
        password,
        role: 'superadmin',
        isActive: true
      },
      {
        fullName: 'Hospital Admin',
        email: 'admin@caresync.com',
        password,
        role: 'admin',
        isActive: true
      },
      {
        fullName: 'Front Desk',
        email: 'receptionist@caresync.com',
        password,
        role: 'receptionist',
        isActive: true
      },
      {
        fullName: 'Dr. Sarah Connor',
        email: 'doctor@caresync.com',
        password,
        role: 'doctor',
        department: deptCardiology._id,
        isActive: true
      },
      {
        fullName: 'Phil Pharmacist',
        email: 'pharmacist@caresync.com',
        password,
        role: 'pharmacist',
        department: deptPharmacy._id,
        isActive: true
      },
      {
        fullName: 'Larry LabTech',
        email: 'lab@caresync.com',
        password,
        role: 'labTech',
        department: deptPathology._id,
        isActive: true
      },
      {
        fullName: 'John Doe',
        email: 'patient@caresync.com',
        password,
        role: 'patient',
        isActive: true
      }
    ];

    await User.insertMany(users);
    console.log('Created default users (Password: password123).');
    
    const createdPatientUser = await User.findOne({ email: 'patient@caresync.com' });
    if (createdPatientUser) {
      await Patient.deleteMany();
      await Patient.create({
        user: createdPatientUser._id,
        fullName: 'John Doe',
        email: 'patient@caresync.com',
        dob: new Date('1990-01-01'),
        gender: 'Male',
        contact: '1234567890',
        bloodGroup: 'O+',
        createdBy: createdPatientUser._id, // self-registered concept
      });
      console.log('Created default patient record.');
    }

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
