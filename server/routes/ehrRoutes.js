import express from 'express';
import {
  uploadDocument,
  getPatientHistory
} from '../controllers/ehrController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('doctor', 'admin'), uploadDocument);

router.route('/:patientId')
  .get(getPatientHistory); // Allow patients to see their own history (auth logic in a real app would check if req.user._id matches patient's mapped user)

export default router;
