import Bed from '../models/Bed.js';
import Patient from '../models/Patient.js';

export const createBed = async (req, res, next) => {
  try {
    const bed = await Bed.create(req.body);
    res.status(201).json(bed);
  } catch (error) {
    next(error);
  }
};

export const getBeds = async (req, res, next) => {
  try {
    const filter = req.query.ward ? { wardName: req.query.ward } : {};
    const beds = await Bed.find(filter).populate('currentPatient', 'name mrn').sort({ wardName: 1, bedNumber: 1 });
    res.json(beds);
  } catch (error) {
    next(error);
  }
};

export const allocateBed = async (req, res, next) => {
  try {
    const { patientId } = req.body;
    const bed = await Bed.findById(req.params.id);

    if (!bed) {
      res.status(404);
      throw new Error('Bed not found');
    }

    if (bed.status === 'Occupied') {
      res.status(400);
      throw new Error('Bed is already occupied');
    }

    const patient = await Patient.findById(patientId);
    if (!patient) {
      res.status(404);
      throw new Error('Patient not found');
    }

    bed.status = 'Occupied';
    bed.currentPatient = patientId;
    bed.admissionDate = Date.now();
    await bed.save();

    // Optionally update Patient's admission status
    patient.admissionStatus = 'Admitted';
    patient.roomNumber = `${bed.wardName} - ${bed.bedNumber}`;
    await patient.save();

    res.json(bed);
  } catch (error) {
    next(error);
  }
};

export const dischargeBed = async (req, res, next) => {
  try {
    const bed = await Bed.findById(req.params.id);

    if (!bed) {
      res.status(404);
      throw new Error('Bed not found');
    }

    if (bed.status !== 'Occupied') {
      res.status(400);
      throw new Error('Bed is not currently occupied');
    }

    const patientId = bed.currentPatient;

    bed.status = 'Available';
    bed.currentPatient = undefined;
    bed.admissionDate = undefined;
    await bed.save();

    if (patientId) {
      await Patient.findByIdAndUpdate(patientId, { admissionStatus: 'Discharged' });
    }

    res.json(bed);
  } catch (error) {
    next(error);
  }
};
