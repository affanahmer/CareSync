import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';

export const bookAppointment = async (req, res, next) => {
  try {
    const { patient, doctor, date, time, reason } = req.body;

    // Check for conflict
    const existing = await Appointment.findOne({ doctor, date, time, status: { $ne: 'cancelled' } });
    if (existing) {
      res.status(400);
      throw new Error('This time slot is already booked for this doctor');
    }

    const appointment = await Appointment.create({
      patient,
      doctor,
      date,
      time,
      reason,
      createdBy: req.user._id,
      status: 'pending'
    });

    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
};

export const getAppointments = async (req, res, next) => {
  try {
    // If doctor, get their appointments. If patient, get theirs. Otherwise (admin/receptionist) get all based on filters.
    let filter = {};
    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user._id });
      if (!doctor) {
        res.status(404);
        throw new Error('Doctor profile not found for this user');
      }
      filter.doctor = doctor._id;
    } else if (req.user.role === 'patient') {
      // Assuming patient role maps directly, but for now let's just allow passing patient ID
      // If we implement proper patient user mapping we'd do it here
      if (req.query.patientId) filter.patient = req.query.patientId;
    } else {
      if (req.query.doctorId) filter.doctor = req.query.doctorId;
      if (req.query.patientId) filter.patient = req.query.patientId;
    }

    if (req.query.date) filter.date = req.query.date;
    if (req.query.status) filter.status = req.query.status;

    const appointments = await Appointment.find(filter)
      .populate('patient', 'name mrn contact')
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } })
      .sort({ date: 1, time: 1 });

    res.json(appointments);
  } catch (error) {
    next(error);
  }
};

export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
      appointment.status = status;
      await appointment.save();
      res.json(appointment);
    } else {
      res.status(404);
      throw new Error('Appointment not found');
    }
  } catch (error) {
    next(error);
  }
};

export const getAvailableSlots = async (req, res, next) => {
  try {
    const { doctorId, date } = req.query;
    
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      res.status(404);
      throw new Error('Doctor not found');
    }

    // In a real system, we'd calculate slots based on doctor.availability and check against booked appointments
    // For now, return a mock list of slots for demonstration
    const allSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'];
    
    const bookedAppointments = await Appointment.find({ doctor: doctorId, date, status: { $ne: 'cancelled' } });
    const bookedTimes = bookedAppointments.map(app => app.time);
    
    const availableSlots = allSlots.filter(slot => !bookedTimes.includes(slot));
    
    res.json(availableSlots);
  } catch (error) {
    next(error);
  }
};

export const getDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find({}).populate('user', 'name email department');
    res.json(doctors);
  } catch (error) {
    next(error);
  }
};
