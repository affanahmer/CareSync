import express from 'express';
import {
  createLabTest,
  getLabTests,
  updateLabTestStatus
} from '../controllers/labController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('doctor'), createLabTest)
  .get(getLabTests);

router.route('/:id/status')
  .put(restrictTo('lab_technician', 'admin'), updateLabTestStatus);

export default router;
