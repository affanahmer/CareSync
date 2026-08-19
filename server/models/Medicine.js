import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    genericName: { type: String, required: true },
    category: { type: String, required: true },
    manufacturer: { type: String, required: true },
    batchNumber: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    quantityInStock: { type: Number, required: true, min: 0 },
    unitPrice: { type: Number, required: true, min: 0 },
    reorderLevel: { type: Number, required: true, default: 10 },
  },
  { timestamps: true }
);

const Medicine = mongoose.model('Medicine', medicineSchema);
export default Medicine;
