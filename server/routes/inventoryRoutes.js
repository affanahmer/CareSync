import express from 'express';
import {
  getInventory,
  addMedicine,
  updateMedicine,
  deleteMedicine,
} from '../controllers/inventoryController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getInventory)
  .post(restrictTo('admin', 'pharmacist'), addMedicine);

router.route('/:id')
  .put(restrictTo('admin', 'pharmacist'), updateMedicine)
  .delete(restrictTo('admin', 'superadmin'), deleteMedicine);

export default router;
