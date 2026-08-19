import express from 'express';
import {
  createBed,
  getBeds,
  allocateBed,
  dischargeBed
} from '../controllers/bedController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('admin', 'superadmin'), createBed)
  .get(getBeds);

router.route('/:id/allocate')
  .put(restrictTo('admin', 'receptionist'), allocateBed);

router.route('/:id/discharge')
  .put(restrictTo('admin', 'receptionist', 'doctor'), dischargeBed);

export default router;
