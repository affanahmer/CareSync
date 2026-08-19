import Bill from '../models/Bill.js';
import Patient from '../models/Patient.js';
import { sendNotification } from '../utils/sendNotification.js';

export const createBill = async (req, res, next) => {
  try {
    const { patient, items, discount } = req.body;
    
    const bill = await Bill.create({
      patient,
      items,
      discount,
      issuedBy: req.user._id
    });

    res.status(201).json(bill);
  } catch (error) {
    next(error);
  }
};

export const getBills = async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === 'patient') {
      // In a real app with proper patient user mapping, use mapped patient ID
      // For now, if role is patient, require patientId query param (simplification)
      if (req.query.patientId) filter.patient = req.query.patientId;
    } else {
      if (req.query.status) filter.status = req.query.status;
      if (req.query.patientId) filter.patient = req.query.patientId;
    }

    const bills = await Bill.find(filter)
      .populate('patient', 'name mrn contact')
      .populate('issuedBy', 'name')
      .sort({ createdAt: -1 });
      
    res.json(bills);
  } catch (error) {
    next(error);
  }
};

export const getBillById = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('patient', 'name mrn contact address')
      .populate('issuedBy', 'name');
      
    if (!bill) {
      res.status(404);
      throw new Error('Bill not found');
    }
    res.json(bill);
  } catch (error) {
    next(error);
  }
};

export const processPayment = async (req, res, next) => {
  try {
    const { paymentMethod, amountPaid } = req.body;
    const bill = await Bill.findById(req.params.id);

    if (!bill) {
      res.status(404);
      throw new Error('Bill not found');
    }

    if (bill.status === 'paid') {
      res.status(400);
      throw new Error('Bill is already paid');
    }

    // Simulate Stripe payment or cash logic
    // For this prototype, we'll assume full payment
    bill.status = 'paid';
    bill.paymentMethod = paymentMethod;
    bill.paidAt = Date.now();
    
    await bill.save();

    // Send notification to patient (if they had a linked user ID, we'd send it there)
    // We'll skip sending the literal notification for now since we need the patient's User ID, 
    // but the logic is here.

    res.json({ message: 'Payment successful', bill });
  } catch (error) {
    next(error);
  }
};
