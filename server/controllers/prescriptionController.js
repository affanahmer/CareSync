import Prescription from '../models/Prescription.js';
import Medicine from '../models/Medicine.js';
import Doctor from '../models/Doctor.js';

export const createPrescription = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) {
      res.status(403);
      throw new Error('Only doctors can create prescriptions');
    }

    const prescription = await Prescription.create({
      ...req.body,
      doctor: doctor._id
    });

    res.status(201).json(prescription);
  } catch (error) {
    next(error);
  }
};

export const getPrescriptions = async (req, res, next) => {
  try {
    const statusFilter = req.query.status ? { status: req.query.status } : {};
    
    const prescriptions = await Prescription.find(statusFilter)
      .populate('patient', 'name mrn')
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name' } })
      .populate('medicines.medicine', 'name genericName')
      .sort({ createdAt: -1 });
      
    res.json(prescriptions);
  } catch (error) {
    next(error);
  }
};

export const dispensePrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findById(req.params.id).populate('medicines.medicine');
    
    if (!prescription) {
      res.status(404);
      throw new Error('Prescription not found');
    }
    
    if (prescription.status === 'dispensed') {
      res.status(400);
      throw new Error('Prescription already dispensed');
    }

    // Check inventory and deduct
    for (const item of prescription.medicines) {
      const medicine = await Medicine.findById(item.medicine._id);
      if (medicine.quantityInStock < item.quantityToDispense) {
        res.status(400);
        throw new Error(`Insufficient stock for ${medicine.name}. Have ${medicine.quantityInStock}, need ${item.quantityToDispense}.`);
      }
    }

    // Actually deduct
    for (const item of prescription.medicines) {
      await Medicine.findByIdAndUpdate(item.medicine._id, {
        $inc: { quantityInStock: -item.quantityToDispense }
      });
    }

    prescription.status = 'dispensed';
    prescription.dispensedBy = req.user._id;
    prescription.dispensedAt = Date.now();
    await prescription.save();

    res.json(prescription);
  } catch (error) {
    next(error);
  }
};
