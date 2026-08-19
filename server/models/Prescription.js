import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    medicines: [
      {
        medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
        dosage: { type: String, required: true }, // e.g., "1-0-1" or "500mg"
        duration: { type: String, required: true }, // e.g., "5 days"
        instructions: { type: String }, // e.g., "After meals"
        quantityToDispense: { type: Number, required: true },
      }
    ],
    status: {
      type: String,
      enum: ['pending', 'dispensed'],
      default: 'pending'
    },
    dispensedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    dispensedAt: { type: Date }
  },
  { timestamps: true }
);

const Prescription = mongoose.model('Prescription', prescriptionSchema);
export default Prescription;
