import express from 'express';
import {
  createBill,
  getBills,
  getBillById,
  processPayment
} from '../controllers/billingController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(restrictTo('admin', 'receptionist'), createBill)
  .get(getBills);

router.route('/:id')
  .get(getBillById);

router.route('/:id/pay')
  .put(restrictTo('admin', 'receptionist', 'patient'), processPayment);

export default router;
