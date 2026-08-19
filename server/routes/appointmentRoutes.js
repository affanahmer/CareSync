import express from 'express';
import {
  bookAppointment,
  getAppointments,
  updateAppointmentStatus,
  getAvailableSlots,
  getDoctors
} from '../controllers/appointmentController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('admin', 'receptionist', 'patient', 'doctor'), bookAppointment)
  .get(getAppointments);

router.get('/slots', getAvailableSlots);
router.get('/doctors', getDoctors);

router.route('/:id/status')
  .put(restrictTo('admin', 'receptionist', 'doctor'), updateAppointmentStatus);

export default router;
