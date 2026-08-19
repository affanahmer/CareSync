import express from 'express';
import {
  createPrescription,
  getPrescriptions,
  dispensePrescription,
} from '../controllers/prescriptionController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getPrescriptions)
  .post(restrictTo('doctor'), createPrescription);

router.route('/:id/dispense')
  .put(restrictTo('pharmacist', 'admin'), dispensePrescription);

export default router;
