import mongoose from 'mongoose';

const ehrSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    documentType: {
      type: String,
      enum: ['Prescription', 'Lab Report', 'Clinical Note', 'Discharge Summary', 'Other'],
      required: true
    },
    title: { type: String, required: true },
    fileUrl: { type: String }, // Optional, for uploaded PDFs/images
    notes: { type: String }, // For clinical notes or summary
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

const EHR = mongoose.model('EHR', ehrSchema);
export default EHR;
