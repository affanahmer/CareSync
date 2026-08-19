import EHR from '../models/EHR.js';
import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';
import LabTest from '../models/LabTest.js';

export const uploadDocument = async (req, res, next) => {
  try {
    const ehr = await EHR.create({
      ...req.body,
      uploadedBy: req.user._id
    });
    res.status(201).json(ehr);
  } catch (error) {
    next(error);
  }
};

export const getPatientHistory = async (req, res, next) => {
  try {
    const patientId = req.params.patientId;

    // Fetch all related records for a comprehensive timeline
    const documents = await EHR.find({ patient: patientId }).populate('uploadedBy', 'name role').sort({ date: -1 });
    const appointments = await Appointment.find({ patient: patientId, status: 'completed' }).populate({ path: 'doctor', populate: { path: 'user', select: 'name' } }).sort({ date: -1 });
    const prescriptions = await Prescription.find({ patient: patientId }).populate({ path: 'doctor', populate: { path: 'user', select: 'name' } }).populate('medicines.medicine', 'name').sort({ createdAt: -1 });
    const labTests = await LabTest.find({ patient: patientId }).populate({ path: 'doctor', populate: { path: 'user', select: 'name' } }).sort({ createdAt: -1 });

    // Combine and sort by date descending
    const timeline = [
      ...documents.map(d => ({ type: 'document', date: d.date, data: d })),
      ...appointments.map(a => ({ type: 'appointment', date: new Date(a.date), data: a })),
      ...prescriptions.map(p => ({ type: 'prescription', date: p.createdAt, data: p })),
      ...labTests.map(l => ({ type: 'lab_test', date: l.createdAt, data: l }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(timeline);
  } catch (error) {
    next(error);
  }
};
