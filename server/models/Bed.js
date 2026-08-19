import mongoose from 'mongoose';

const bedSchema = new mongoose.Schema(
  {
    wardName: { type: String, required: true },
    bedNumber: { type: String, required: true },
    type: { type: String, enum: ['General', 'ICU', 'VIP', 'Maternity'], required: true },
    status: {
      type: String,
      enum: ['Available', 'Occupied', 'Maintenance'],
      default: 'Available'
    },
    currentPatient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    admissionDate: { type: Date }
  },
  { timestamps: true }
);

// Compound index to ensure wardName + bedNumber is unique
bedSchema.index({ wardName: 1, bedNumber: 1 }, { unique: true });

const Bed = mongoose.model('Bed', bedSchema);
export default Bed;
