import LabTest from '../models/LabTest.js';
import Doctor from '../models/Doctor.js';

export const createLabTest = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) {
      res.status(403);
      throw new Error('Only doctors can order lab tests');
    }

    const labTest = await LabTest.create({
      ...req.body,
      doctor: doctor._id
    });

    res.status(201).json(labTest);
  } catch (error) {
    next(error);
  }
};

export const getLabTests = async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user._id });
      if (doctor) filter.doctor = doctor._id;
    }
    
    if (req.query.status) filter.status = req.query.status;
    if (req.query.patientId) filter.patient = req.query.patientId;

    const tests = await LabTest.find(filter)
      .populate('patient', 'name mrn')
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name' } })
      .populate('technician', 'name')
      .sort({ createdAt: -1 });
      
    res.json(tests);
  } catch (error) {
    next(error);
  }
};

export const updateLabTestStatus = async (req, res, next) => {
  try {
    const { status, results } = req.body;
    const test = await LabTest.findById(req.params.id);

    if (!test) {
      res.status(404);
      throw new Error('Lab test not found');
    }

    test.status = status;
    
    if (status === 'sample_collected') {
      test.sampleCollected = true;
      test.sampleCollectedAt = Date.now();
      test.technician = req.user._id;
    } else if (status === 'completed') {
      test.results = results;
      test.completedAt = Date.now();
      test.technician = req.user._id;
    }

    await test.save();
    res.json(test);
  } catch (error) {
    next(error);
  }
};
