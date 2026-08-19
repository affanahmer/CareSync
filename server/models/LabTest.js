import mongoose from 'mongoose';

const labTestSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    testName: { type: String, required: true },
    category: { type: String, enum: ['Pathology', 'Radiology', 'Hematology', 'Microbiology', 'Other'], required: true },
    sampleCollected: { type: Boolean, default: false },
    sampleCollectedAt: { type: Date },
    results: { type: String }, // Can store a summary or link to S3 document
    status: {
      type: String,
      enum: ['pending', 'sample_collected', 'completed'],
      default: 'pending'
    },
    technician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    completedAt: { type: Date }
  },
  { timestamps: true }
);

const LabTest = mongoose.model('LabTest', labTestSchema);
export default LabTest;
