import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema(
  {
    mrn: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },
    address: {
      type: String,
    },
    emergencyContactName: {
      type: String,
    },
    emergencyContactPhone: {
      type: String,
    },
    bloodGroup: {
      type: String,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    },
    allergies: [String],
    medicalHistory: [String],
    admissionStatus: {
      type: String,
      enum: ['OPD', 'IPD', 'Discharged'],
      default: 'OPD',
    },
    assignedWard: {
      type: String,
    },
    assignedBed: {
      type: String,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save hook to generate MRN if it doesn't exist
patientSchema.pre('validate', async function () {
  if (!this.mrn) {
    // Basic MRN generator logic: MRN-YYYYMMDD-XXXX
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    this.mrn = `MRN-${datePart}-${randomPart}`;
  }
});

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
