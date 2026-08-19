import Patient from '../models/Patient.js';

export const createPatient = async (req, res, next) => {
  try {
    const patientData = { ...req.body, createdBy: req.user._id };
    const patient = await Patient.create(patientData);
    res.status(201).json(patient);
  } catch (error) {
    next(error);
  }
};

export const getPatients = async (req, res, next) => {
  try {
    const pageSize = Number(req.query.pageSize) || 10;
    const page = Number(req.query.page) || 1;
    
    const keyword = req.query.keyword
      ? {
          $or: [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { mrn: { $regex: req.query.keyword, $options: 'i' } },
            { contact: { $regex: req.query.keyword, $options: 'i' } },
          ],
        }
      : {};

    const statusFilter = req.query.status ? { admissionStatus: req.query.status } : {};
    
    const query = { ...keyword, ...statusFilter, isDeleted: false };
    
    const count = await Patient.countDocuments(query);
    const patients = await Patient.find(query)
      .populate('createdBy', 'name')
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });

    res.json({ patients, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) {
    next(error);
  }
};

export const getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (patient && !patient.isDeleted) {
      res.json(patient);
    } else {
      res.status(404);
      throw new Error('Patient not found');
    }
  } catch (error) {
    next(error);
  }
};

export const updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (patient && !patient.isDeleted) {
      res.json(patient);
    } else {
      res.status(404);
      throw new Error('Patient not found');
    }
  } catch (error) {
    next(error);
  }
};

export const deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (patient) {
      patient.isDeleted = true;
      await patient.save();
      res.json({ message: 'Patient removed' });
    } else {
      res.status(404);
      throw new Error('Patient not found');
    }
  } catch (error) {
    next(error);
  }
};

export const updateAdmissionStatus = async (req, res, next) => {
  try {
    const { status, ward, bed } = req.body;
    const patient = await Patient.findById(req.params.id);
    
    if (patient && !patient.isDeleted) {
      patient.admissionStatus = status;
      if (status === 'IPD') {
        patient.assignedWard = ward;
        patient.assignedBed = bed;
      } else if (status === 'Discharged') {
        patient.assignedWard = undefined;
        patient.assignedBed = undefined;
      }
      
      await patient.save();
      res.json(patient);
    } else {
      res.status(404);
      throw new Error('Patient not found');
    }
  } catch (error) {
    next(error);
  }
};
