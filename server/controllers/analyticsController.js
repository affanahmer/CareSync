import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';
import Bill from '../models/Bill.js';
import Bed from '../models/Bed.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalPatients = await Patient.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    
    // Revenue logic
    const paidBills = await Bill.find({ status: 'paid' });
    const totalRevenue = paidBills.reduce((acc, bill) => acc + bill.finalAmount, 0);

    // Bed availability
    const totalBeds = await Bed.countDocuments();
    const occupiedBeds = await Bed.countDocuments({ status: 'Occupied' });

    res.json({
      totalPatients,
      totalAppointments,
      totalRevenue,
      bedOccupancy: {
        total: totalBeds,
        occupied: occupiedBeds,
        available: totalBeds - occupiedBeds
      }
    });
  } catch (error) {
    next(error);
  }
};
