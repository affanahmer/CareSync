import mongoose from 'mongoose';

const billSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    items: [
      {
        description: { type: String, required: true },
        amount: { type: Number, required: true },
        type: { type: String, enum: ['consultation', 'pharmacy', 'lab', 'bed', 'other'], required: true },
        referenceId: { type: mongoose.Schema.Types.ObjectId } // Optional reference to Appointment, Prescription, or LabTest
      }
    ],
    totalAmount: { type: Number, required: true, default: 0 },
    discount: { type: Number, default: 0 },
    finalAmount: { type: Number, required: true, default: 0 },
    status: {
      type: String,
      enum: ['unpaid', 'partially_paid', 'paid'],
      default: 'unpaid'
    },
    paymentMethod: { type: String, enum: ['cash', 'card', 'online', 'insurance'] },
    paidAt: { type: Date },
    issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

// Pre-save to calculate totals
billSchema.pre('save', function (next) {
  this.totalAmount = this.items.reduce((acc, item) => acc + item.amount, 0);
  this.finalAmount = this.totalAmount - this.discount;
  next();
});

const Bill = mongoose.model('Bill', billSchema);
export default Bill;
