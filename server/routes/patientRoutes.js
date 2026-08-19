import express from 'express';
import {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  updateAdmissionStatus,
} from '../controllers/patientController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // All routes require auth

router.route('/')
  .post(restrictTo('admin', 'receptionist', 'doctor'), createPatient)
  .get(getPatients);

router.route('/:id')
  .get(getPatientById)
  .put(restrictTo('admin', 'receptionist', 'doctor'), updatePatient)
  .delete(restrictTo('admin', 'superadmin'), deletePatient);

router.route('/:id/admission')
  .put(restrictTo('admin', 'receptionist', 'doctor', 'nurse'), updateAdmissionStatus);

export default router;
